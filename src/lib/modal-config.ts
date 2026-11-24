import { Injectable, Injector } from '@angular/core';
import { HubModalPlacement } from './modal-placement';
// import { HubConfig } from '../hub-config';

/**
 * Options available when opening new modal windows with `HubModal.open()` method.
 *
 * The optional generic parameter `D` types the `data` payload delivered to the
 * modal content through `HubActiveModal<D>.data` / the `HUB_MODAL_DATA` token.
 */
export interface HubModalOptions<D = unknown> {
	/**
	 * If `true`, modal opening and closing will be animated.
	 *
	 * @since 8.0.0
	 */
	animation?: boolean;

	/**
	 * `aria-labelledby` attribute value to set on the modal window.
	 *
	 * @since 2.2.0
	 */
	ariaLabelledBy?: string;

	/**
	 * `aria-describedby` attribute value to set on the modal window.
	 *
	 * @since 6.1.0
	 */
	ariaDescribedBy?: string;

	/**
	 * Accessible name of the dismiss button the modal draws in its own header.
	 *
	 * That button carries no text — its glyph is painted by CSS — so this string is the
	 * whole of what a screen reader announces. It ships in English, which leaves a
	 * localized application with a control it cannot translate; pass the translated
	 * string here, or set the default once on `HubModalConfig`.
	 *
	 * Default value is `'Close'`.
	 */
	closeAriaLabel?: string;

	/**
	 * Whether the dialog draws the dismiss button in its own header.
	 *
	 * `false` for a dialog there is no free way out of — a choice that has to be made, a
	 * wizard that provisions something on its way out and says so on the button that does
	 * it. The button is left out of the DOM rather than hidden, because a button hidden
	 * with CSS is still announced by a screen reader and still reached by the tab order,
	 * which is the hiding that consumers were writing by hand.
	 *
	 * It governs the built-in button alone: `backdrop: 'static'` and `keyboard: false` are
	 * the other two ways out, and each is still its own decision.
	 *
	 * Default value is `true`.
	 */
	closeButton?: boolean;

	/**
	 * If `true`, the backdrop element will be created for a given modal.
	 *
	 * Alternatively, specify `'static'` for a backdrop which doesn't close the modal on click.
	 *
	 * Default value is `true`.
	 */
	backdrop?: boolean | 'static';

	/**
	 * Callback right before the modal will be dismissed.
	 *
	 * If this function returns:
	 * * `false`
	 * * a promise resolved with `false`
	 * * a promise that is rejected
	 *
	 * then the modal won't be dismissed.
	 */
	beforeDismiss?: () => boolean | Promise<boolean>;

	/**
	 * If `true`, the modal will be centered vertically.
	 *
	 * Default value is `false`.
	 *
	 * @since 1.1.0
	 */
	centered?: boolean;

	/**
	 * Controls where the modal is placed within the viewport.
	 *
	 * Default value is `'center'`.
	 */
	placement?: HubModalPlacement;

	/**
	 * Opens the dialog as a drawer: flush against the edge named by `placement`, square on
	 * that side, stretched to the full height (or width, from the top or bottom), and
	 * scrolling in the body so the header and footer stay put.
	 *
	 * Separate from `placement` rather than implied by it. An edge placement already ships
	 * and already means "a floating dialog that enters from this side"; making it mean
	 * "drawer" would change what every consumer of it sees, with nothing to catch it — a
	 * silent visual break is worse than an extra option.
	 *
	 * With no `placement`, this opens from the end edge, so a drawer is one decision.
	 *
	 * Default value is `false`.
	 */
	offcanvas?: boolean;

	/**
	 * Dismisses the modal when the application navigates away from the screen that opened it.
	 *
	 * A dialog belongs to the screen underneath it. Left alone it outlives that screen: the new
	 * one renders behind a backdrop that swallows every click, and nothing on it explains why the
	 * page stopped responding. Closing it is what a reader expects and what the CDK's dialog has
	 * done for years, so it is the default here too.
	 *
	 * A change of path or query string counts, because either one replaces the screen under the
	 * dialog. A change of anchor does not: it moves the reader inside that same screen. A wizard
	 * that drives navigation itself, and stays open across it, is the case for turning this off.
	 *
	 * The dismissal reason is `ModalDismissReasons.NAVIGATION`.
	 *
	 * Default value is `true`.
	 */
	closeOnNavigation?: boolean;

	/**
	 * Makes the browser's Back button close the modal instead of leaving the page under it.
	 *
	 * Opening the dialog pushes a history entry with the same URL, so Back lands on that entry and
	 * the router sees no navigation. Back then dismisses the top dialog with
	 * `ModalDismissReasons.ESC`, so `beforeDismiss` still gets to ask; the entry is restored at
	 * once and only removed when the dialog really closes, which keeps a "stay" answer from
	 * costing the next Back press. A dialog closed by navigation leaves its entry in place, since
	 * going back would undo the page change.
	 *
	 * Turn it off for a dialog that must not touch the browser history.
	 *
	 * Default value is `true`.
	 */
	closeOnBack?: boolean;

	/**
	 * A selector specifying the element all new modal windows should be appended to.
	 * Since v5.3.0 it is also possible to pass the reference to an `HTMLElement`.
	 *
	 * If not specified, will be `body`.
	 */
	container?: string | HTMLElement;

	/**
	 * If `true` modal will always be displayed in fullscreen mode.
	 *
	 * For values like `'md'` it means that modal will be displayed in fullscreen mode
	 * only if the viewport width is below `'md'`. For custom strings (ex. when passing `'mysize'`)
	 * it will add a `'modal-fullscreen-mysize-down'` class.
	 *
	 * If not specified will be `false`.
	 *
	 * @since 12.1.0
	 */
	fullscreen?: 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | boolean | string;

	/**
	 * The `Injector` to use for modal content.
	 */
	injector?: Injector;

	/**
	 * If `true`, the modal will be closed when `Escape` key is pressed
	 *
	 * Default value is `true`.
	 */
	keyboard?: boolean;

	/**
	 * Scrollable modal content (false by default).
	 *
	 * @since 5.0.0
	 */
	scrollable?: boolean;

	/**
	 * Size of a new modal window.
	 */
	size?: 'sm' | 'lg' | 'xl' | string;

	/**
	 * Semantic accent of the modal, for meaningful dialogs (a destructive
	 * confirmation, a success notice…). Applies the `hub-modal--<variant>` class
	 * to the window, which tints the dialog surface, its outer and header/footer
	 * borders, and its title.
	 *
	 * The built-in values (`'primary'` · `'success'` · `'danger'` · `'warning'`
	 * · `'info'`) map to the design-system colours, but **any string is accepted**
	 * — the modal reads `--hub-sys-color-<variant>` from the host application.
	 *
	 * A top accent bar is available too, but ships at zero width: set
	 * `--hub-modal-accent-bar-width` to turn it on.
	 *
	 * If not specified, the modal is rendered neutral.
	 */
	variant?: 'primary' | 'success' | 'danger' | 'warning' | 'info' | (string & {});

	/**
	 * A custom class to append to the modal window.
	 */
	windowClass?: string;

	/**
	 * A custom class to append to the modal dialog.
	 *
	 * @since 9.1.0
	 */
	modalDialogClass?: string;

	/**
	 * A custom class to append to the modal backdrop.
	 *
	 * @since 1.1.0
	 */
	backdropClass?: string;

	/**
	 * Allows to specify a custom selector for the header element of the modal window. This can be useful if you want to target
	 * a specific element within the modal to act as the header, for example, to apply custom styling or functionality to it. By
	 * providing a CSS selector string, you can target the desired	header element within the modal content.
	 */
	headerSelector?: string;

	/**
	 * Allows to specify a custom selector for the footer element of the modal window. This can be useful if you want to target
	 * a specific element within the modal to act as the footer, for example, to apply custom styling or functionality to it. By
	 * providing a CSS selector string, you can target the desired footer element within the modal content.
	 */
	footerSelector?: string;

	/**
	 * Selector for the block whose children become the modal's **body**.
	 *
	 * The body is the one slot that has always been implicit: whatever was left over once the
	 * header and the footer had been taken out. That works while the three parts are written
	 * in order, and stops working the moment the content has anything else in it — a
	 * `<ng-container>` holding state, a comment, a stray text node — because leftovers are
	 * defined by what they are *not*.
	 *
	 * Naming it makes the body an ordinary slot like the other two. Nothing is ever dropped:
	 * whatever matches this selector goes into the body first, and anything left unclaimed by
	 * any of the three follows it, so adding the selector to existing content cannot lose a
	 * node.
	 *
	 * @example
	 * this.modal.open(MyModalComponent, {
	 *   headerSelector: '[hubModalHeader]',
	 *   bodySelector: '[hubModalBody]',
	 *   footerSelector: '[hubModalFooter]'
	 * });
	 */
	bodySelector?: string;

	/** Used to specify a custom selector for elements that can trigger the dismissal of the modal window. By providing a CSS selector
	 * string for `dismissSelector`, you can target specific elements within the modal content that, when interacted with (e.g., clicked),
	 * will close or dismiss the modal window.
	 */
	dismissSelector?: string;

	/**
	 * Used to specify a custom selector for elements that can trigger the closing of the modal window. By providing a CSS selector
	 * string for `closeSelector`, you can target specific elements within the modal content that, when interacted with (e.g., clicked),
	 * will close the modal window. This allows for customization of the elements that can act as close buttons for the modal.
	 */
	closeSelector?: string;

	/** Used to store any additional data that needs to be passed to the modal window when it is opened. This property allows you
	 * to provide custom data to the modal component, which can then be accessed and utilized within the modal content or logic.
	 * It provides flexibility for passing dynamic information to the modal window based on the specific use case or requirements.
	 */
	data?: D;
}

/**
 * Options that can be changed on an opened modal with `HubModalRef.update()` and `HubActiveModal.update()` methods.
 *
 * @since 14.2.0
 */
export type HubModalUpdatableOptions = Pick<
	HubModalOptions,
	| 'ariaLabelledBy'
	| 'ariaDescribedBy'
	| 'centered'
	| 'placement'
	| 'offcanvas'
	| 'fullscreen'
	| 'backdropClass'
	| 'size'
	| 'variant'
	| 'windowClass'
	| 'modalDialogClass'
>;

/**
 * A configuration service for the [`HubModal`](#/components/modal/api#HubModal) service.
 *
 * You can inject this service, typically in your root component, and customize the values of its properties in
 * order to provide default values for all modals used in the application.
 *
 * @since 3.1.0
 */
@Injectable({ providedIn: 'root' })
export class HubModalConfig implements Required<HubModalOptions> {
	// private _hubConfig = inject(HubConfig);
	private _animation?: boolean;

	ariaLabelledBy!: string;
	ariaDescribedBy!: string;
	closeAriaLabel = 'Close';
	closeButton = true;
	backdrop: boolean | 'static' = true;
	beforeDismiss!: () => boolean | Promise<boolean>;
	centered!: boolean;
	closeOnNavigation = true;
	closeOnBack = true;
	placement: HubModalPlacement = HubModalPlacement.Center;
	offcanvas = false;
	container!: string | HTMLElement;
	fullscreen: 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | boolean | string = false;
	injector!: Injector;
	keyboard = true;
	scrollable!: boolean;
	size!: 'sm' | 'lg' | 'xl' | string;
	variant!: 'primary' | 'success' | 'danger' | 'warning' | 'info' | (string & {});
	windowClass!: string;
	modalDialogClass!: string;
	backdropClass!: string;
	headerSelector!: string;
	footerSelector!: string;
	bodySelector!: string;
	dismissSelector: string = '[data-dismiss="modal"]';
	closeSelector: string = '[data-close="modal"]';
	data: any;

	get animation(): boolean {
		return this._animation ?? true; /* this._hubConfig.animation */
	}
	set animation(animation: boolean) {
		this._animation = animation;
	}
}
