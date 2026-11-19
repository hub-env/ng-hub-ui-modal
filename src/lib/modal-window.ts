import { DOCUMENT } from '@angular/common';
import {
	afterNextRender,
	ChangeDetectionStrategy,
	Component,
	ElementRef,
	inject,
	Injector,
	input,
	NgZone,
	OnDestroy,
	OnInit,
	output,
	viewChild,
	ViewEncapsulation
} from '@angular/core';
import { getFocusableBoundaryElements, hubRunTransition, isString, reflow, TransitionOptions } from 'ng-hub-ui-utils';
import { fromEvent, Observable, Subject, zip } from 'rxjs';
import { filter, switchMap, take, takeUntil, tap } from 'rxjs/operators';
import { ModalDismissReasons } from './modal-dismiss-reasons';
import { HubModalPlacement } from './modal-placement';

/**
 * The internal component representing the modal window.
 * It renders the modal dialog structure, handles ARIA attributes, encapsulates the projected content,
 * and manages interactions like keyboard dismissals and backdrop clicks.
 */
@Component({
	selector: 'hub-modal-window',
	imports: [],
	changeDetection: ChangeDetectionStrategy.OnPush,
	host: {
		'[class]':
			'"hub-modal" + hostPlacementClass + (variant() ? " hub-modal--" + variant() : "") + (windowClass() ? " " + windowClass() : "")',
		'[class.fade]': 'animation()',
		role: 'dialog',
		tabindex: '-1',
		'[attr.aria-modal]': 'true',
		'[attr.aria-labelledby]': 'ariaLabelledBy()',
		'[attr.aria-describedby]': 'ariaDescribedBy()'
	},
	template: `
		<div
			#dialog
			[class]="
				'hub-modal__dialog' +
				(size() ? ' hub-modal__dialog--' + size() : '') +
				placementClass +
				centeredClass +
				fullscreenClass +
				(scrollable() ? ' hub-modal__dialog--scrollable' : '') +
				(modalDialogClass() ? ' ' + modalDialogClass() : '')
			"
			role="document"
		>
			<div #content class="hub-modal__content hub-glass-surface">
				@if (singleContent) {
					<div #bodyContainer class="hub-modal__body"></div>
				} @else {
					<div class="hub-modal__header">
						<div #headingContainer class="hub-modal__heading"></div>
						@if (closeButton()) {
							<button
								#closeButton
								type="button"
								class="hub-modal__close"
								[attr.aria-label]="closeAriaLabel()"
								(click)="dismiss(null)"
							></button>
						}
					</div>
					<div #bodyContainer class="hub-modal__body"></div>
					<div #footerContainer class="hub-modal__footer"></div>
				}
			</div>
		</div>
	`,
	// Reason 1 of CODING_RULES: most of this stylesheet dresses elements that are not in this
	// component's view and can never carry its marker attribute — `body.hub-modal-open`, the
	// `:root` block the backdrop reads, and `.hub-modal__backdrop`, which is a sibling component
	// created on the container element rather than a descendant of the window. Every selector it
	// emits stays under the library's own `hub-modal` prefix.
	encapsulation: ViewEncapsulation.None,
	styleUrl: './modal.scss'
})
export class HubModalWindow implements OnInit, OnDestroy {
	private _document = inject(DOCUMENT);
	private _elRef = inject(ElementRef<HTMLElement>);
	private _zone = inject(NgZone);
	private _injector = inject(Injector);

	private _closed$ = new Subject<void>();
	private _elWithFocus: Element | null = null; // element that is focused prior to modal opening

	private readonly _dialogEl = viewChild.required<ElementRef<HTMLElement>>('dialog');
	private readonly _headingContainerEl = viewChild<ElementRef<HTMLElement>>('headingContainer');
	private readonly _bodyContainerEl = viewChild<ElementRef<HTMLElement>>('bodyContainer');
	private readonly _footerContainerEl = viewChild<ElementRef<HTMLElement>>('footerContainer');
	private readonly _closeButtonEl = viewChild<ElementRef<HTMLButtonElement>>('closeButton');
	private readonly _contentEl = viewChild<ElementRef<HTMLElement>>('content');

	/**
	 * Determines whether the modal window should animate its entry and exit.
	 */
	readonly animation = input<boolean>(true);

	/** Watches the content box so a change in its height can be animated rather than jumped. */
	private _resizeObserver: ResizeObserver | null = null;
	private _lastHeight: number | null = null;
	private _resizeAnimation: Animation | null = null;
	private _resizeFrame: number | null = null;

	/**
	 * Identifier to apply to the `aria-labelledby` attribute of the modal.
	 */
	readonly ariaLabelledBy = input<string>();

	/**
	 * Identifier to apply to the `aria-describedby` attribute of the modal.
	 */
	readonly ariaDescribedBy = input<string>();

	/**
	 * Accessible name of the dismiss button drawn in the built-in header.
	 *
	 * The glyph is painted by CSS, so the button has no text node and this attribute is
	 * the only name assistive technology can read.
	 */
	readonly closeAriaLabel = input<string>('Close');

	/**
	 * Whether the built-in header draws its dismiss button.
	 *
	 * `false` leaves it out of the DOM rather than hiding it, which is the whole point: a
	 * button hidden with CSS is still announced by a screen reader and still reached by the
	 * tab order, so the dialog would keep offering a way out it does not have.
	 */
	readonly closeButton = input<boolean>(true);

	/**
	 * Configures the presence and behavior of the modal backdrop (`true`, `false`, or `'static'`).
	 */
	readonly backdrop = input<boolean | string>(true);

	/**
	 * If `true`, the modal dialog will be centered vertically.
	 */
	readonly centered = input<boolean>();

	/**
	 * Specifies the modal placement inside the viewport.
	 */
	readonly placement = input<HubModalPlacement>(HubModalPlacement.Center);

	/**
	 * Opens the dialog as a drawer against the edge named by {@link placement}.
	 */
	readonly offcanvas = input<boolean>(false);

	/**
	 * Enables fullscreen mode for the modal, either always (`true`) or below specific breakpoints.
	 */
	readonly fullscreen = input<string | boolean>();

	/**
	 * If `true`, pressing the ESC key will close the modal.
	 */
	readonly keyboard = input(true);

	/**
	 * If `true`, the modal content will be scrollable when it exceeds the viewport height.
	 */
	readonly scrollable = input<boolean>();

	/**
	 * Specifies the size of the modal (`'sm'`, `'lg'`, `'xl'`, etc.).
	 */
	readonly size = input<string>();

	/**
	 * Semantic accent of the modal (`'primary'`, `'success'`, `'danger'`,
	 * `'warning'`, `'info'`, or any custom token name). Applies the
	 * `hub-modal--<variant>` class, which tints the dialog surface, its borders
	 * and its title with that accent.
	 */
	readonly variant = input<string>();

	/**
	 * A custom CSS class to append to the modal window wrapper.
	 */
	readonly windowClass = input<string>();

	/**
	 * A custom CSS class to append to the inner modal dialog element.
	 */
	readonly modalDialogClass = input<string>();

	singleContent!: boolean;

	/**
	 * Emits when the user dismisses the modal (e.g. via ESC, backdrop click, or custom close buttons).
	 */
	readonly dismissEvent = output({ alias: 'dismiss' });

	/**
	 * Emits and completes once the modal window is fully visible and its transition has ended.
	 */
	shown = new Subject<void>();

	/**
	 * Emits and completes once the modal is fully hidden and its DOM elements are ready to be destroyed.
	 */
	hidden = new Subject<void>();

	/**
	 * Computes the CSS class for fullscreen behavior based on the `fullscreen` input.
	 */
	get fullscreenClass(): string {
		const fullscreen = this.fullscreen();
		return fullscreen === true
			? ' hub-modal__dialog--fullscreen'
			: isString(fullscreen)
				? ` hub-modal__dialog--fullscreen-${fullscreen}-down`
				: '';
	}

	/**
	 * Computes the CSS class corresponding to the requested modal placement.
	 */
	get placementClass(): string {
		const placement = this.effectivePlacement;
		return placement && placement !== HubModalPlacement.Center ? ` hub-modal__dialog--placement-${placement}` : '';
	}

	/**
	 * The placement the dialog is actually anchored to.
	 *
	 * A drawer with no edge is not a drawer, so asking for `offcanvas` without a placement
	 * resolves to the end edge rather than leaving the mode inert against a centred dialog.
	 * That is what makes opening one a single decision.
	 */
	get effectivePlacement(): HubModalPlacement {
		const placement = this.placement();

		if (this.offcanvas() && (!placement || placement === HubModalPlacement.Center)) {
			return HubModalPlacement.End;
		}

		return placement;
	}

	/**
	 * Computes the CSS class applied to the modal host to control viewport anchoring.
	 */
	get hostPlacementClass(): string {
		const placement = this.effectivePlacement;
		const placementClass = placement && placement !== HubModalPlacement.Center ? ` hub-modal--placement-${placement}` : '';

		return this.offcanvas() ? `${placementClass} hub-modal--offcanvas` : placementClass;
	}

	/**
	 * Computes the CSS class used to center the modal on the secondary axis, depending on its placement.
	 */
	get centeredClass(): string {
		if (!this.centered()) {
			return '';
		}

		switch (this.placement()) {
			case HubModalPlacement.Start:
			case HubModalPlacement.End:
				return ' hub-modal__dialog--centered-vertical';
			case HubModalPlacement.Top:
			case HubModalPlacement.Bottom:
				return '';
			case HubModalPlacement.Center:
			default:
				return ' hub-modal__dialog--centered';
		}
	}

	/**
	 * Dismisses the modal by emitting the `dismissEvent` with the provided reason.
	 *
	 * @param reason The reason the modal was dismissed (e.g. 'ESC', 'BACKDROP_CLICK', or custom data).
	 */
	dismiss(reason: any): void {
		this.dismissEvent.emit(reason);
	}

	/**
	 * Attaches the projected content nodes into their respective structural containers
	 * (header, body, and footer) within the modal dialog.
	 *
	 * Header nodes go into the heading container, which sits inside the header next to the
	 * close button. The heading's direction, gap and alignment therefore apply to them alone,
	 * and the button stays the header's last child whatever the caller projects.
	 *
	 * @param contentNodes A nested array containing nodes segmented into header, body, and footer parts.
	 */
	attachContent([headerNodes, bodyNodes, footerNodes]: Node[][]): void {
		const bodyContainer = this._bodyContainerEl()?.nativeElement;
		if (!bodyContainer) {
			return;
		}

		if (this.singleContent) {
			this._appendNodes(bodyContainer, bodyNodes);
			return;
		}

		const headingContainer = this._headingContainerEl()?.nativeElement;
		const footerContainer = this._footerContainerEl()?.nativeElement;

		if (headingContainer) {
			this._appendNodes(headingContainer, headerNodes);
		}
		this._appendNodes(bodyContainer, bodyNodes);
		if (footerContainer) {
			this._appendNodes(footerContainer, footerNodes);
		}
	}

	ngOnInit() {
		this._elWithFocus = this._document.activeElement;
		// Defer until the window's own DOM is laid out, then run the entry transition and
		// arm the Escape / backdrop-click handlers.
		//
		// This used to wait on `NgZone.onStable`. Under `provideZonelessChangeDetection`
		// the injected zone is a `NoopNgZone` whose `onStable` never emits, so `_show()`
		// never ran: the window never got its `show` class and — far worse — never called
		// `_enableEventHandling()`, leaving every modal in a zoneless app unclosable by
		// Escape or by clicking the backdrop. `afterNextRender` is the zone-agnostic hook
		// for "the DOM exists now", and fires in both modes.
		afterNextRender(
			() => {
				this._show();
				this._observeResize();
			},
			{ injector: this._injector }
		);
	}

	ngOnDestroy() {
		this._disableEventHandling();
		this._resizeObserver?.disconnect();
		this._resizeObserver = null;
		this._cancelResizeFrame();
		this._resizeAnimation?.cancel();
	}

	private _cancelResizeFrame(): void {
		if (this._resizeFrame !== null) {
			cancelAnimationFrame(this._resizeFrame);
			this._resizeFrame = null;
		}
	}

	/**
	 * Animates the dialog between heights instead of letting it jump.
	 *
	 * A modal is sized by whatever it holds, so its height is `auto` before a change and `auto`
	 * after it. CSS transitions never fire on that — the specified value did not change, only the
	 * content did — and `interpolate-size` does not help for the same reason: it interpolates
	 * *to* a keyword, it does not notice a box growing underneath one. So the two heights are
	 * measured and animated explicitly, which also keeps the behaviour identical in every
	 * browser rather than only where `interpolate-size` has shipped.
	 */
	private _observeResize(): void {
		const content = this._contentEl()?.nativeElement;

		if (!content || typeof ResizeObserver === 'undefined') {
			return;
		}

		// The body runs a frame later: animating the height inside the callback changes layout
		// again before the browser finishes delivering observations, which raises «ResizeObserver
		// loop completed with undelivered notifications» on every growth.
		this._resizeObserver = new ResizeObserver(() => {
			this._cancelResizeFrame();
			this._resizeFrame = requestAnimationFrame(() => {
				this._resizeFrame = null;
				this._onContentResized(content);
			});
		});

		this._resizeObserver.observe(content);
	}

	private _onContentResized(content: HTMLElement): void {
		// While our own animation drives the box, every one of its frames comes back through
		// here. Reacting would cancel and restart it on each frame, which reads as a stutter
		// rather than a movement.
		if (this._resizeAnimation) {
			return;
		}

		const next = content.getBoundingClientRect().height;
		const previous = this._lastHeight;
		this._lastHeight = next;

		// The first callback is the modal arriving, which the entry transition already owns.
		if (previous === null || Math.abs(next - previous) < 1 || !this._shouldAnimateResize()) {
			return;
		}

		this._animateHeight(content, previous, next);
	}

	/** Honours both the modal's own opt-out and the reader's. */
	private _shouldAnimateResize(): boolean {
		return this.animation() && !this._document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches;
	}

	/**
	 * @param content - The box being resized.
	 * @param from - Height it is leaving, in pixels.
	 * @param to - Height it has already reached, in pixels.
	 */
	private _animateHeight(content: HTMLElement, from: number, to: number): void {
		const styles = getComputedStyle(content);
		const duration = parseFloat(styles.getPropertyValue('--hub-modal-resize-duration')) || 200;
		const easing = styles.getPropertyValue('--hub-modal-resize-easing').trim() || 'ease-in-out';

		content.style.overflow = 'hidden';

		const animation = content.animate([{ height: `${from}px` }, { height: `${to}px` }], { duration, easing });
		this._resizeAnimation = animation;

		const settle = () => {
			content.style.overflow = '';

			if (this._resizeAnimation !== animation) {
				return;
			}

			this._resizeAnimation = null;
			// The content may have moved again while this ran, so record where it truly ended:
			// the next change has to measure from the real height, not the one we aimed at.
			this._lastHeight = content.getBoundingClientRect().height;
		};

		animation.finished.then(settle).catch(settle);
	}

	/**
	 * Determines the focus element, blocks further interactions, configures the exit transition context,
	 * removes 'show' CSS classes from the modal, and restores focus back to the previously focused element.
	 *
	 * @returns An observable that emits when the exit transition completely finishes.
	 */
	hide(): Observable<any> {
		const { nativeElement } = this._elRef;
		const context: TransitionOptions<any> = {
			animation: this.animation(),
			runningTransition: 'stop'
		};

		const windowTransition$ = hubRunTransition(
			this._zone,
			nativeElement,
			() => nativeElement.classList.remove('show'),
			context
		);
		const dialogTransition$ = hubRunTransition(this._zone, this._dialogEl().nativeElement, () => {}, context);

		const transitions$ = zip(windowTransition$, dialogTransition$);
		transitions$.subscribe(() => {
			this.hidden.next();
			this.hidden.complete();
		});

		this._disableEventHandling();
		this._restoreFocus();

		return transitions$;
	}

	private _show() {
		const context: TransitionOptions<any> = {
			animation: this.animation(),
			runningTransition: 'continue'
		};

		const windowTransition$ = hubRunTransition(
			this._zone,
			this._elRef.nativeElement,
			(element: HTMLElement, animation: boolean) => {
				if (animation) {
					reflow(element);
				}
				element.classList.add('show');
			},
			context
		);
		const dialogTransition$ = hubRunTransition(this._zone, this._dialogEl().nativeElement, () => {}, context);

		zip(windowTransition$, dialogTransition$).subscribe(() => {
			this.shown.next();
			this.shown.complete();
		});

		this._enableEventHandling();
		this._setFocus();
	}

	private _enableEventHandling() {
		const { nativeElement } = this._elRef;
		this._zone.runOutsideAngular(() => {
			fromEvent<KeyboardEvent>(nativeElement, 'keydown')
				.pipe(
					takeUntil(this._closed$),
					filter((e) => e.key === 'Escape')
				)
				.subscribe((event) => {
					if (this.keyboard()) {
						requestAnimationFrame(() => {
							if (!event.defaultPrevented) {
								this._zone.run(() => this.dismiss(ModalDismissReasons.ESC));
							}
						});
					} else if (this.backdrop() === 'static') {
						this._bumpBackdrop();
					}
				});

			// We're listening to 'mousedown' and 'mouseup' to prevent modal from closing when pressing the mouse
			// inside the modal dialog and releasing it outside
			let preventClose = false;
			fromEvent<MouseEvent>(this._dialogEl().nativeElement, 'mousedown')
				.pipe(
					takeUntil(this._closed$),
					tap(() => (preventClose = false)),
					switchMap(() => fromEvent<MouseEvent>(nativeElement, 'mouseup').pipe(takeUntil(this._closed$), take(1))),
					filter(({ target }) => nativeElement === target)
				)
				.subscribe(() => {
					preventClose = true;
				});

			// We're listening to 'click' to dismiss modal on modal window click, except when:
			// 1. clicking on modal dialog itself
			// 2. closing was prevented by mousedown/up handlers
			// 3. clicking on scrollbar when the viewport is too small and modal doesn't fit (click is not triggered at all)
			fromEvent<MouseEvent>(nativeElement, 'click')
				.pipe(takeUntil(this._closed$))
				.subscribe(({ target }) => {
					if (nativeElement === target) {
						const backdrop = this.backdrop();
						if (backdrop === 'static') {
							this._bumpBackdrop();
						} else if (backdrop === true && !preventClose) {
							this._zone.run(() => this.dismiss(ModalDismissReasons.BACKDROP_CLICK));
						}
					}

					preventClose = false;
				});
		});
	}

	private _disableEventHandling() {
		this._closed$.next();
	}

	private _setFocus() {
		const { nativeElement } = this._elRef;
		if (!nativeElement.contains(document.activeElement)) {
			const autoFocusable = nativeElement.querySelector(`[hubAutofocus]`) as HTMLElement;

			// The dialog's own dismiss button is skipped when choosing where focus
			// lands. It is the first focusable element in the DOM, so it used to take
			// the focus on every open: a destructive confirm opened with the caret on
			// «cancel this dialog» rather than on what it asks, and the browser drew its
			// default focus ring over the header. Whoever wants it focused can still say
			// so with `hubAutofocus`, and a dialog whose only focusable element is the
			// close button falls through to the dialog itself, which carries
			// `tabindex="-1"` for exactly this.
			const closeButton = this._closeButtonEl()?.nativeElement ?? null;
			const firstFocusable = getFocusableBoundaryElements(nativeElement).find((element) => element !== closeButton);

			const elementToFocus = autoFocusable || firstFocusable || nativeElement;
			elementToFocus.focus();
		}
	}

	private _restoreFocus() {
		const body = this._document.body;
		const elWithFocus = this._elWithFocus;

		let elementToFocus: HTMLElement;
		if (elWithFocus instanceof HTMLElement && body.contains(elWithFocus)) {
			elementToFocus = elWithFocus;
		} else {
			elementToFocus = body as unknown as HTMLElement;
		}
		this._zone.runOutsideAngular(() => {
			setTimeout(() => elementToFocus.focus());
			this._elWithFocus = null;
		});
	}

	private _bumpBackdrop() {
		if (this.backdrop() === 'static') {
			hubRunTransition(
				this._zone,
				this._elRef.nativeElement,
				({ classList }) => {
					classList.add('hub-modal--static');
					return () => classList.remove('hub-modal--static');
				},
				{ animation: this.animation(), runningTransition: 'continue' }
			);
		}
	}

	/**
	 * Moves each node, in order, to the end of a slot container. `appendChild` takes a node out
	 * of wherever it is, so the caller's content leaves its original host as it lands here.
	 *
	 * @param container The slot element receiving the nodes.
	 * @param nodes The nodes collected for that slot.
	 */
	private _appendNodes(container: HTMLElement, nodes: Node[]): void {
		nodes.forEach((node) => container.appendChild(node));
	}
}
