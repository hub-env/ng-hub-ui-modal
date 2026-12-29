> [!IMPORTANT]
> **This repository has moved.** The code of `ng-hub-ui-modal` lives in [`hub-ui`](https://github.com/hub-env/hub-ui/tree/main/projects/modal), with the other Hub UI packages. Issues and pull requests go there. The npm package is the same.

# ng-hub-ui-modal

[Español](./README.es.md) | **English**

[![NPM Version](https://img.shields.io/npm/v/ng-hub-ui-modal.svg)](https://www.npmjs.com/package/ng-hub-ui-modal)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Angular](https://img.shields.io/badge/Angular-22-red.svg)](https://angular.dev)

> A standalone, fully-featured Angular modal library with flexible content projection, placement support, and full CSS variable theming. No Bootstrap or ng-bootstrap dependency required.

---

## Documentation and Live Examples

This package is part of [Hub UI](https://hubui.dev/en/), a collection of Angular component libraries for standalone apps.

- Docs: https://hubui.dev/en/modal/overview/
- Live examples: https://hubui.dev/en/modal/examples/
- Hub UI: https://hubui.dev/en/
- Hub UI on GitHub (issues, roadmap and contributing): https://github.com/hub-env/hub-ui

---

## 🧩 Library Family `ng-hub-ui`

This library is part of the **ng-hub-ui** ecosystem:

- [**ng-hub-ui-accordion**](https://www.npmjs.com/package/ng-hub-ui-accordion) _(deprecated — use ng-hub-ui-panels)_
- [**ng-hub-ui-action-sheet**](https://www.npmjs.com/package/ng-hub-ui-action-sheet)
- [**ng-hub-ui-avatar**](https://www.npmjs.com/package/ng-hub-ui-avatar)
- [**ng-hub-ui-board**](https://www.npmjs.com/package/ng-hub-ui-board)
- [**ng-hub-ui-breadcrumbs**](https://www.npmjs.com/package/ng-hub-ui-breadcrumbs)
- [**ng-hub-ui-calendar**](https://www.npmjs.com/package/ng-hub-ui-calendar)
- [**ng-hub-ui-dropdown**](https://www.npmjs.com/package/ng-hub-ui-dropdown)
- [**ng-hub-ui-ds**](https://www.npmjs.com/package/ng-hub-ui-ds)
- [**ng-hub-ui-forms**](https://www.npmjs.com/package/ng-hub-ui-forms)
- [**ng-hub-ui-history**](https://www.npmjs.com/package/ng-hub-ui-history)
- [**ng-hub-ui-milestones**](https://www.npmjs.com/package/ng-hub-ui-milestones)
- [**➡️ ng-hub-ui-modal**](https://www.npmjs.com/package/ng-hub-ui-modal) ← _you are here_
- [**ng-hub-ui-nav**](https://www.npmjs.com/package/ng-hub-ui-nav)
- [**ng-hub-ui-paginable**](https://www.npmjs.com/package/ng-hub-ui-paginable)
- [**ng-hub-ui-panels**](https://www.npmjs.com/package/ng-hub-ui-panels)
- [**ng-hub-ui-portal**](https://www.npmjs.com/package/ng-hub-ui-portal)
- [**ng-hub-ui-skeleton**](https://www.npmjs.com/package/ng-hub-ui-skeleton)
- [**ng-hub-ui-sortable**](https://www.npmjs.com/package/ng-hub-ui-sortable)
- [**ng-hub-ui-spreadsheet**](https://www.npmjs.com/package/ng-hub-ui-spreadsheet)
- [**ng-hub-ui-stepper**](https://www.npmjs.com/package/ng-hub-ui-stepper)
- [**ng-hub-ui-utils**](https://www.npmjs.com/package/ng-hub-ui-utils)

---

## 📋 Table of Contents

- [Features](#features)
- [Installation](#installation)
- [Upgrading from 1.x](#upgrading-from-1x)
- [Quick Start](#quick-start)
- [Examples](#examples)
    - [Open with TemplateRef](#open-with-templateref)
    - [Open with Component](#open-with-component)
    - [Open with String](#open-with-string)
    - [Placement](#placement)
    - [Size and Fullscreen](#size-and-fullscreen)
    - [Scrollable Content](#scrollable-content)
    - [Static Backdrop](#static-backdrop)
    - [Before Dismiss Guard](#before-dismiss-guard)
    - [HubActiveModal in Content Component](#hubactivemodal-in-content-component)
    - [Dismiss and Close Selectors](#dismiss-and-close-selectors)
    - [Multiple Stacked Modals](#multiple-stacked-modals)
    - [Observables: dismissAll and hasOpenModals](#observables-dismissall-and-hasopenmodals)
- [API Reference](#api-reference)
    - [HubModal Service](#hubmodal-service)
    - [HubModalRef](#hubmodalref)
    - [HubActiveModal](#hubactivemodal-1)
    - [HubModalOptions](#hubmodaloptions)
    - [HubModalUpdatableOptions](#hubmodalupdatableoptions)
    - [HubModalPlacement](#hubmodalplacement-1)
    - [ModalDismissReasons](#modaldismissreasons)
    - [HubModalConfig](#hubmodalconfig)
- [Styling](#styling)
- [Server-Side Rendering](#server-side-rendering)
- [Contributing](#contributing)
- [Support & License](#support--license)

---

## Features

- **No UI framework underneath**: no ng-bootstrap, no Bootstrap JS. The one peer besides Angular is `ng-hub-ui-utils`, this family's own toolbox (focus boundaries, transitions), installed alongside the package.
- **Three content types**: Open modals with a `TemplateRef`, a `Component` class, or a plain `string`.
- **Flexible content projection**: Use CSS selectors to route content to `header`, `body`, and `footer` slots. The header's nodes share one box, which CSS variables can turn into a column for a title with its subtitle.
- **Placement support**: Anchor modals to any viewport edge — `start`, `end`, `top`, `bottom` — or keep them `center`.
- **Modal stacking**: Open multiple modals; focus management and aria-hidden are handled automatically.
- **Programmatic dismiss/close guards**: The `beforeDismiss` callback lets you intercept and prevent dismissal.
- **Full keyboard & backdrop interaction**: ESC key, static backdrop, backdrop click — all configurable.
- **CSS Variable theming**: Deep customization without overriding internal classes.
- **BEM class architecture**: All structural classes use the `hub-modal__*` prefix to avoid conflicts.
- **Lifecycle Observables**: `shown`, `hidden`, `closed`, `dismissed` streams for precise reactive flow.
- **Global defaults**: Inject `HubModalConfig` to set application-wide defaults.

---

## Installation

```bash
npm install ng-hub-ui-modal ng-hub-ui-utils
```

`ng-hub-ui-utils` (`>=22.0.0`) is a peer dependency: the library imports its focus, transition and
type helpers. Package managers that do not install peers automatically will otherwise fail to
resolve `ng-hub-ui-utils` at build time.

> **Theming (optional).** Every `--hub-modal-*` default falls back to a shared `--hub-sys-*` or
> `--hub-ref-*` token, so installing the design tokens makes the dialog read the same palette and
> dark-mode colours as the rest of the family:
>
> ```bash
> npm install ng-hub-ui-ds
> ```
>
> It is declared as an **optional** peer (`>=22.0.0`): every token this library reads is written
> with its own fallback value, so a project that themes on its own installs nothing and sees no
> warning.

---

## Upgrading from 1.x

If you are coming from `1.x` and you overrode the `.modal` or `.modal-dialog` CSS classes in your global stylesheets, read [BREAKING_CHANGES.md](./BREAKING_CHANGES.md) first: `21.0.0` moved the dialog to the `hub-modal` BEM classes, so those overrides no longer match anything.

---

## Quick Start

### Standalone (recommended)

```typescript
import { Component, inject, TemplateRef } from '@angular/core';
import { HubModal } from 'ng-hub-ui-modal';

@Component({
	selector: 'app-root',
	standalone: true,
	template: `
		<button (click)="open(tpl)">Open Modal</button>

		<ng-template #tpl let-close="close">
			<div class="hub-modal__header"><h5>Hello!</h5></div>
			<div class="hub-modal__body">Modal content goes here.</div>
			<div class="hub-modal__footer">
				<button (click)="close('done')">Close</button>
			</div>
		</ng-template>
	`
})
export class AppComponent {
	private modal = inject(HubModal);

	open(tpl: TemplateRef<unknown>) {
		this.modal
			.open(tpl, { headerSelector: '.hub-modal__header', footerSelector: '.hub-modal__footer' })
			.result.catch(() => {});
	}
}
```

### NgModule (classic) — deprecated

> **`HubModalModule` is deprecated and will be removed in 23.0.0.** Its whole body is
> `providers: [HubModal]`, and `HubModal` is `providedIn: 'root'` — so the import never enabled the
> service, it only added a second instance in that injector. Inject `HubModal` and drop the import;
> everything below works the same in a module-based application.

```typescript
import { HubModalModule } from 'ng-hub-ui-modal';

@NgModule({
	imports: [HubModalModule]
})
export class AppModule {}
```

---

## Examples

### Open with TemplateRef

Open a modal whose content is defined inline as a template.
The template context exposes `close` and `dismiss` functions.

```typescript
import { Component, inject, TemplateRef } from '@angular/core';
import { HubModal } from 'ng-hub-ui-modal';

@Component({
	selector: 'app-example',
	standalone: true,
	template: `
		<button (click)="open(tpl)">Open Template Modal</button>

		<ng-template #tpl let-close="close" let-dismiss="dismiss">
			<div class="hub-modal__body">
				<p>This is a template modal.</p>
				<button (click)="dismiss('cancel')">Cancel</button>
				<button (click)="close('ok')">OK</button>
			</div>
		</ng-template>
	`
})
export class TemplateModalComponent {
	private modal = inject(HubModal);

	open(tpl: TemplateRef<unknown>) {
		this.modal
			.open(tpl)
			.result.then((result) => console.log('Closed with', result))
			.catch((reason) => console.log('Dismissed:', reason));
	}
}
```

---

### Open with Component

Pass any Angular component class to display it inside the modal.
The component can inject `HubActiveModal` to close or dismiss the modal from within.

```typescript
import { Component, inject } from '@angular/core';
import { HubModal, HubActiveModal } from 'ng-hub-ui-modal';

/** Content component displayed inside the modal */
@Component({
	selector: 'app-confirm-dialog',
	standalone: true,
	template: `
		<div class="hub-modal__header"><h5>Confirm action</h5></div>
		<div class="hub-modal__body">Are you sure you want to proceed?</div>
		<div class="hub-modal__footer">
			<button (click)="activeModal.dismiss('no')">Cancel</button>
			<button (click)="activeModal.close(true)">Confirm</button>
		</div>
	`
})
export class ConfirmDialogComponent {
	activeModal = inject(HubActiveModal);
}

/** Host component that opens the modal */
@Component({ selector: 'app-host', standalone: true, template: `<button (click)="openConfirm()">Delete</button>` })
export class HostComponent {
	private modal = inject(HubModal);

	openConfirm() {
		this.modal
			.open(ConfirmDialogComponent, {
				headerSelector: '.hub-modal__header',
				footerSelector: '.hub-modal__footer'
			})
			.result.then((confirmed) => {
				if (confirmed) {
					/* perform deletion */
				}
			})
			.catch(() => {});
	}
}
```

---

### Open with String

Display a quick text message without any additional component or template.

```typescript
this.modal.open('This is a simple string modal.');
```

---

### Placement

Anchor the modal to any edge of the viewport using `HubModalPlacement`.

```typescript
import { HubModal, HubModalPlacement } from 'ng-hub-ui-modal';

// Right side panel
this.modal.open(MyComponent, { placement: HubModalPlacement.End });

// Bottom sheet
this.modal.open(MyComponent, { placement: HubModalPlacement.Bottom });

// Left drawer, vertically centered
this.modal.open(MyComponent, {
	placement: HubModalPlacement.Start,
	centered: true
});
```

| Value                      | Effect                        |
| -------------------------- | ----------------------------- |
| `HubModalPlacement.Center` | Centred in viewport (default) |
| `HubModalPlacement.Start`  | Left-anchored drawer          |
| `HubModalPlacement.End`    | Right-anchored drawer         |
| `HubModalPlacement.Top`    | Top sheet                     |
| `HubModalPlacement.Bottom` | Bottom sheet                  |

#### Offcanvas: a drawer that touches its edge

`placement` slides a _floating_ dialog in from an edge and keeps everything a floating dialog has:
margins, rounding on all four corners, and a height taken from its content. Right for a dialog that
happens to enter from the side, wrong for a drawer — the margins leave a strip of page showing along
the bottom, the rounding detaches it from its own edge, and a short panel opens as a half-height box.

`offcanvas: true` settles all of it:

```typescript
// One decision. With no placement it opens from the end edge.
this.modal.open(MyComponent, { offcanvas: true });

// Or name the edge.
this.modal.open(MyComponent, { offcanvas: true, placement: HubModalPlacement.Start });
```

Flush against its edge, square on the side it is attached to, stretched to the full height (or width,
from the top or bottom), and scrolling in the body so the header and footer stay put. It is separate
from `placement` on purpose: passing `placement` alone still gives exactly what it always gave.

Its width does not come from the size scale — `size: 'lg'` is 800px, which on a narrow window covers
the document the drawer is meant to be read against. Three tokens carry it instead:

| Token                                 | Default            | Effect                                                                               |
| ------------------------------------- | ------------------ | ------------------------------------------------------------------------------------ |
| `--hub-modal-offcanvas-width`         | `min(28rem, 100%)` | Width of a start/end drawer                                                          |
| `--hub-modal-offcanvas-height`        | `min(60vh, 100%)`  | Height of a top/bottom sheet                                                         |
| `--hub-modal-offcanvas-border-radius` | `0`                | Rounding of the content; set `0 1rem 1rem 0` to round the far side of a start drawer |

---

### Size and Fullscreen

```typescript
// Predefined sizes
this.modal.open(MyComponent, { size: 'sm' }); // 'sm' | 'lg' | 'xl'

// Always fullscreen
this.modal.open(MyComponent, { fullscreen: true });

// Fullscreen only below 'md' breakpoint
this.modal.open(MyComponent, { fullscreen: 'md' });
```

---

### Scrollable Content

When the modal content overflows, enable internal scrolling.

```typescript
this.modal.open(LongContentComponent, { scrollable: true });
```

---

### Static Backdrop

Prevent dismissal when clicking outside the modal.

```typescript
this.modal.open(MyComponent, { backdrop: 'static' });

// Also disable ESC key
this.modal.open(MyComponent, { backdrop: 'static', keyboard: false });
```

---

### Before Dismiss Guard

Use `beforeDismiss` to prevent or delay modal closure, e.g. to show a confirmation first.

```typescript
this.modal.open(MyFormComponent, {
	beforeDismiss: () => {
		if (this.formIsDirty) {
			return confirm('You have unsaved changes. Really close?');
		}
		return true;
	}
});

// Async guard using a Promise
this.modal.open(MyComponent, {
	beforeDismiss: () => this.confirmService.ask('Discard changes?')
});
```

---

### HubActiveModal in Content Component

Inject `HubActiveModal` into any component used as modal content to control it from within.

```typescript
import { Component, inject } from '@angular/core';
import { HubActiveModal, HubModalUpdatableOptions } from 'ng-hub-ui-modal';

@Component({
	selector: 'app-my-modal',
	standalone: true,
	template: `
		<div class="hub-modal__body">
			<button (click)="save()">Save</button>
			<button (click)="cancel()">Cancel</button>
		</div>
	`
})
export class MyModalComponent {
	activeModal = inject(HubActiveModal);

	save() {
		this.activeModal.close({ saved: true });
	}

	cancel() {
		this.activeModal.dismiss('user_cancelled');
	}
}
```

---

### Typed Data Payload

Pass a `data` payload when opening and read it back **typed** inside the content component via `HUB_MODAL_DATA` (or `HubActiveModal<D>.data`):

```typescript
import { inject } from '@angular/core';
import { HubModal, HUB_MODAL_DATA, HubActiveModal } from 'ng-hub-ui-modal';

interface EditUserData {
	userId: string;
}

// Opening the modal:
inject(HubModal).open(EditUserComponent, { data: { userId: '42' } });

// Inside EditUserComponent:
export class EditUserComponent {
	protected readonly data = inject<EditUserData>(HUB_MODAL_DATA);
	// or: private readonly ref = inject<HubActiveModal<EditUserData>>(HubActiveModal); → this.ref.data
}
```

---

### Dismiss and Close Selectors

Automatically bind dismiss/close behaviour to DOM elements inside the modal content using CSS selectors.

```typescript
this.modal.open(MyComponent, {
	dismissSelector: '[data-dismiss="modal"]',
	closeSelector: '[data-close="modal"]'
});
```

```html
<!-- Inside MyComponent template -->
<button data-dismiss="modal">Cancel</button>
<button data-close="modal">OK</button>
```

---

### Multiple Stacked Modals

Open modals from within a modal — the stack is managed automatically and focus is trapped to the topmost one.

```typescript
@Component({ ... })
export class ParentModalComponent {
  private modal = inject(HubModal);

  openNested() {
    this.modal.open(ChildModalComponent);
  }
}
```

---

### Observables: dismissAll and hasOpenModals

Use the service methods to interact with the entire modal stack.

```typescript
import { HubModal } from 'ng-hub-ui-modal';

export class AppComponent {
	private modal = inject(HubModal);

	closeAll() {
		this.modal.dismissAll('route_change');
	}

	get anyOpen(): boolean {
		return this.modal.hasOpenModals();
	}
}
```

Listen to `activeInstances` for reactive updates:

```typescript
this.modal.activeInstances.subscribe((refs) => {
	console.log(`${refs.length} modals open`);
});
```

---

## API Reference

### HubModal Service

The main entry point for opening and managing modals.

| Method            | Signature                                             | Description                                           |
| ----------------- | ----------------------------------------------------- | ----------------------------------------------------- |
| `open`            | `open<C, R, D>(content, options?): HubModalRef<C, R>` | Opens a new modal with the given content and options. |
| `dismissAll`      | `dismissAll(reason?): void`                           | Dismisses all currently open modals.                  |
| `hasOpenModals`   | `hasOpenModals(): boolean`                            | Returns `true` if at least one modal is open.         |
| `activeInstances` | `EventEmitter<HubModalRef[]>`                         | Emits whenever the stack of open modals changes.      |

`C` is inferred from the component class you pass as `content`, `R` types the result flow and `D` the `data` payload. All generics default to the previous loose types (`any` / `unknown`), so untyped call sites compile unchanged.

#### Typed results

```typescript
const ref = this.modal.open<ConfirmDialogComponent, boolean>(ConfirmDialogComponent);

ref.componentInstance; // ConfirmDialogComponent | void — no `as unknown as` casts
ref.result.then((confirmed) => {
	// confirmed: boolean
});

// Inside the content component:
inject<HubActiveModal<unknown, boolean>>(HubActiveModal).close(true); // close(result?: boolean)
```

---

### HubModalRef

A reference to an open modal returned by `HubModal.open()`. Generic in the content
component and the result type — `HubModalRef<C = any, R = any>`.

| Member              | Type               | Description                                                 |
| ------------------- | ------------------ | ----------------------------------------------------------- |
| `result`            | `Promise<R>`       | Resolves on `close()`, rejects on `dismiss()`.              |
| `componentInstance` | `C \| void`        | Instance of the content component (if used).                |
| `close(result?: R)` | `void`             | Closes the modal and resolves `result`.                     |
| `dismiss(reason?)`  | `void`             | Dismisses the modal and rejects `result`.                   |
| `update(options)`   | `void`             | Updates modal options after opening.                        |
| `closed`            | `Observable<R>`    | Emits when the modal is closed via `close()`.               |
| `dismissed`         | `Observable<any>`  | Emits when dismissed via `dismiss()` or user interaction.   |
| `shown`             | `Observable<void>` | Emits once the open animation finishes.                     |
| `hidden`            | `Observable<void>` | Emits once the close animation finishes and DOM is removed. |

---

### HubActiveModal

Inject into your content component to control the modal from within. Generic in the
payload and result types — `HubActiveModal<D = unknown, R = any>`.

| Member              | Description                                                                                                                                            |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `data`              | Read-only payload passed through the `data` option, typed `D`. Equivalent to `inject(HUB_MODAL_DATA)`; resolves to `null` when no `data` was supplied. |
| `close(result?: R)` | Closes the modal with an optional result.                                                                                                              |
| `dismiss(reason?)`  | Dismisses the modal with an optional reason.                                                                                                           |
| `update(options)`   | Updates live options (same as `HubModalRef.update`).                                                                                                   |

> **Typed payload.** Prefer `inject(HUB_MODAL_DATA)` or `inject(HubActiveModal<MyData>).data` over reading a `data` field off the component instance. The legacy `Object.assign(instance, { data })` monkey-patch is **deprecated** and kept for one release only.

---

### HubModalOptions

All options accepted by `HubModal.open()`. Generic in the payload type —
`HubModalOptions<D = unknown>` types the `data` option, pairing with `HubActiveModal<D>.data`.

| Option              | Type                                                                  | Default                  | Description                                                                                                                                                                                                                                                                                                                                                                                                              |
| ------------------- | --------------------------------------------------------------------- | ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `animation`         | `boolean`                                                             | `true`                   | Enables fade in/out transitions.                                                                                                                                                                                                                                                                                                                                                                                         |
| `ariaLabelledBy`    | `string`                                                              | —                        | ID of the element that labels the modal.                                                                                                                                                                                                                                                                                                                                                                                 |
| `ariaDescribedBy`   | `string`                                                              | —                        | ID of the element that describes the modal.                                                                                                                                                                                                                                                                                                                                                                              |
| `closeAriaLabel`    | `string`                                                              | `'Close'`                | Accessible name of the dismiss button the library draws in its own header. The button carries no text — its glyph is painted by CSS — so this string is the whole of what a screen reader announces. Pass the translated string, or set the default once on `HubModalConfig`.                                                                                                                                            |
| `closeButton`       | `boolean`                                                             | `true`                   | Whether the built-in header draws its dismiss button. `false` leaves it out of the DOM rather than hiding it, which is what a dialog with no free way out needs: a button hidden with CSS is still announced by a screen reader and still reached by the tab order. It governs that button alone — `backdrop: 'static'` and `keyboard: false` are the other two ways out.                                                |
| `backdrop`          | `boolean \| 'static'`                                                 | `true`                   | `false` = no backdrop, `'static'` = click does not close.                                                                                                                                                                                                                                                                                                                                                                |
| `beforeDismiss`     | `() => boolean \| Promise<boolean>`                                   | —                        | Guard called before dismissal. Return `false` to cancel.                                                                                                                                                                                                                                                                                                                                                                 |
| `centered`          | `boolean`                                                             | `false`                  | Centers modal on the cross-axis for side placements.                                                                                                                                                                                                                                                                                                                                                                     |
| `placement`         | `HubModalPlacement`                                                   | `Center`                 | Viewport anchor for the modal.                                                                                                                                                                                                                                                                                                                                                                                           |
| `offcanvas`         | `boolean`                                                             | `false`                  | Opens the dialog as a drawer flush against the edge named by `placement`: square on that side, stretched to the full height (or width), body scrolling. Its width comes from `--hub-modal-offcanvas-width`, not from the size scale. With no `placement` it opens from the end edge.                                                                                                                                     |
| `closeOnBack`       | `boolean`                                                             | `true`                   | Makes the browser's Back button close the top dialog, dismissing it with `ModalDismissReasons.ESC` so `beforeDismiss` still asks, instead of leaving the page under it. Each dialog pushes a history entry with the same URL and removes it when it closes; a dialog closed by navigation leaves it in place. Turn it off for a dialog that must not touch the history.                                                  |
| `closeOnNavigation` | `boolean`                                                             | `true`                   | Dismisses the dialog when the application's URL changes, with `ModalDismissReasons.NAVIGATION`. A dialog belongs to the screen that opened it; left alone it outlives that screen and its backdrop swallows every click on the next one. A change of path or query string counts; a change of anchor does not, since it moves the reader inside the same screen. Turn it off for a dialog that drives navigation itself. |
| `container`         | `string \| HTMLElement`                                               | `body`                   | CSS selector or element to which modals are appended.                                                                                                                                                                                                                                                                                                                                                                    |
| `fullscreen`        | `boolean \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl' \| string`          | `false`                  | Fullscreen always or below a specific breakpoint.                                                                                                                                                                                                                                                                                                                                                                        |
| `injector`          | `Injector`                                                            | —                        | Custom injector for content component dependencies.                                                                                                                                                                                                                                                                                                                                                                      |
| `keyboard`          | `boolean`                                                             | `true`                   | Whether ESC key dismisses the modal.                                                                                                                                                                                                                                                                                                                                                                                     |
| `scrollable`        | `boolean`                                                             | `false`                  | Makes the modal body scroll internally.                                                                                                                                                                                                                                                                                                                                                                                  |
| `size`              | `'sm' \| 'lg' \| 'xl' \| string`                                      | —                        | Controls the width of the modal dialog.                                                                                                                                                                                                                                                                                                                                                                                  |
| `variant`           | `'primary' \| 'success' \| 'danger' \| 'warning' \| 'info' \| string` | —                        | Semantic accent for meaningful dialogs: accent-tinted surface, borders and title (plus an opt-in top bar). Nine variants ship compiled and read `--hub-sys-color-<variant>` from the host; any other string applies the `hub-modal--<variant>` class, which you give a meaning with one rule (see [Styling](#semantic-variants)).                                                                                        |
| `windowClass`       | `string`                                                              | —                        | Extra class added to the `hub-modal` host element.                                                                                                                                                                                                                                                                                                                                                                       |
| `modalDialogClass`  | `string`                                                              | —                        | Extra class added to the `hub-modal__dialog` element.                                                                                                                                                                                                                                                                                                                                                                    |
| `backdropClass`     | `string`                                                              | —                        | Extra class added to the `hub-modal__backdrop` element.                                                                                                                                                                                                                                                                                                                                                                  |
| `headerSelector`    | `string`                                                              | —                        | CSS selector for nodes to project into the header slot. They land in `.hub-modal__heading`, beside the built-in close button.                                                                                                                                                                                                                                                                                            |
| `footerSelector`    | `string`                                                              | —                        | CSS selector for nodes to project into the footer slot.                                                                                                                                                                                                                                                                                                                                                                  |
| `bodySelector`      | `string`                                                              | —                        | CSS selector for nodes to project into the body slot. Without it the body is whatever the other slots left behind; with it the body is placed deliberately, and anything unclaimed still follows it.                                                                                                                                                                                                                     |
| `dismissSelector`   | `string`                                                              | `[data-dismiss="modal"]` | Selector for elements that auto-dismiss the modal on click.                                                                                                                                                                                                                                                                                                                                                              |
| `closeSelector`     | `string`                                                              | `[data-close="modal"]`   | Selector for elements that auto-close the modal on click.                                                                                                                                                                                                                                                                                                                                                                |
| `data`              | `D`                                                                   | —                        | Typed payload delivered to the content component via `inject(HUB_MODAL_DATA)` or `inject(HubActiveModal).data` (the legacy instance-field monkey-patch is deprecated).                                                                                                                                                                                                                                                   |

---

### HubModalUpdatableOptions

A subset of `HubModalOptions` that can be updated on an already-open modal via `HubModalRef.update()`.

`ariaLabelledBy`, `ariaDescribedBy`, `centered`, `placement`, `offcanvas`, `fullscreen`, `backdropClass`, `size`, `variant`, `windowClass`, `modalDialogClass`.

---

### HubModalPlacement

```typescript
import { HubModalPlacement } from 'ng-hub-ui-modal';
```

| Value                      | CSS class applied             | Description                              |
| -------------------------- | ----------------------------- | ---------------------------------------- |
| `HubModalPlacement.Center` | _(none)_                      | Modal centred in the viewport (default). |
| `HubModalPlacement.Start`  | `hub-modal--placement-start`  | Left edge anchor.                        |
| `HubModalPlacement.End`    | `hub-modal--placement-end`    | Right edge anchor.                       |
| `HubModalPlacement.Top`    | `hub-modal--placement-top`    | Top edge anchor.                         |
| `HubModalPlacement.Bottom` | `hub-modal--placement-bottom` | Bottom edge anchor.                      |

---

### ModalDismissReasons

Built-in dismiss reason constants.

```typescript
import { ModalDismissReasons } from 'ng-hub-ui-modal';

modalRef.dismissed.subscribe((reason) => {
	if (reason === ModalDismissReasons.ESC) {
		/* ESC key */
	}
	if (reason === ModalDismissReasons.BACKDROP_CLICK) {
		/* backdrop */
	}
	if (reason === ModalDismissReasons.NAVIGATION) {
		/* the application's URL changed under the dialog */
	}
});
```

---

### HubModalConfig

Inject `HubModalConfig` to provide application-wide default options.

```typescript
import { HubModalConfig } from 'ng-hub-ui-modal';

@Injectable({ providedIn: 'root' })
export class AppModalDefaults {
	constructor(config: HubModalConfig) {
		config.animation = true;
		config.keyboard = false;
		config.backdrop = 'static';
		config.closeAriaLabel = 'Cerrar';
	}
}
```

---

## Glass

With the glass layer of `ng-hub-ui-ds` on (an ancestor with `data-hub-glass` or `data-theme="glass"`), the dialog takes a translucent background, a sheen, a backdrop blur and a light rim, and the footer lets the dialog's tint show through instead of adding its own. Without the layer nothing changes. The layer comes from `ng-hub-ui-ds`; `provideHubGlassLight()` from `ng-hub-ui-utils` makes the sheen follow the pointer.

## Styling

There is nothing to import. The modal window component carries its own stylesheet with
`ViewEncapsulation.None`, so the library's CSS is injected into the document the first time a
dialog opens. That also decides how you override it, and it is worth one paragraph:

> **Where the defaults are declared.** Since 22.10.0 every `--hub-modal-*` default is declared on
> `:where(.hub-modal)` — the dialog element itself, matched through a zero-specificity wrapper.
> Two things follow. Anything you write on that element wins, whatever the source order, because
> `:where()` contributes no specificity and the library's runtime-injected sheet can no longer
> beat you on order. And every token derived from another one — the header's padding from
> `--hub-modal-padding-x`, the footer's background from `--hub-modal-bg`, the accent roles from
> `--hub-modal-accent` — resolves against the value that won **on that element**, so re-basing a
> parent token carries the whole family with it.
>
> So assign on a selector that matches the dialog: `.hub-modal`, `hub-modal-window`, or the class
> you pass as `windowClass`. Assigning on `:root`, `html` or `body` does **not** work — the
> library's own element-level default is closer to the dialog and wins. The exceptions are the
> six tokens the backdrop and the stacking order need (`--hub-modal-zindex`,
> `--hub-modal-backdrop-zindex`, `--hub-modal-backdrop-bg`, `--hub-modal-backdrop-opacity`,
> `--hub-modal-backdrop-opacity-hidden`, `--hub-modal-backdrop-transition`): `.hub-modal__backdrop`
> is a sibling of the dialog, not a descendant, so those stay on `:root` and are themed there.

### CSS Variables

All visual aspects are controlled via `--hub-modal-*` tokens.
Full reference: [docs/css-variables-reference.md](./docs/css-variables-reference.md)

**Quick reference (most common tokens):**

| Variable                       | Default            | Description                |
| ------------------------------ | ------------------ | -------------------------- |
| `--hub-modal-max-width`        | `500px`            | Max dialog width           |
| `--hub-modal-border-radius`    | `0.5rem`           | Dialog corner radius       |
| `--hub-modal-bg`               | system surface     | Background color           |
| `--hub-modal-color`            | system text        | Text color                 |
| `--hub-modal-padding-x`        | `1rem`             | Content horizontal padding |
| `--hub-modal-padding-y`        | `1rem`             | Content vertical padding   |
| `--hub-modal-backdrop-opacity` | `0.5`              | Backdrop opacity           |
| `--hub-modal-transition`       | `0.2s ease-in-out` | Animation speed            |

### Customization Example

```scss
/* Dialog tokens go on the dialog. `hub-modal-window` and `.hub-modal` both match it. */
hub-modal-window {
	--hub-modal-max-width: 720px;
	--hub-modal-border-radius: 1rem;
}

/* Backdrop tokens do NOT: the backdrop is a sibling of the dialog, not a descendant,
   so it never sees a value declared here. Put them on `:root`, or on the class you
   pass as `backdropClass`. */
:root {
	--hub-modal-backdrop-opacity: 0.7;
}
```

### Header Layout

What `headerSelector` projects lands in `.hub-modal__heading`, a flex box that sits before the
close button and takes the room the button leaves. Four variables lay it out, and like every other
dialog token they go on the dialog: `.hub-modal`, `hub-modal-window` or your `windowClass`.

| Variable                          | Default                       | Description                                                                                              |
| --------------------------------- | ----------------------------- | -------------------------------------------------------------------------------------------------------- |
| `--hub-modal-heading-direction`   | `row`                         | Direction of the projected nodes. `column` stacks them.                                                  |
| `--hub-modal-heading-align-items` | `center`                      | Their cross-axis alignment. A `column` heading usually wants `stretch`, so each line starts at the edge. |
| `--hub-modal-heading-gap`         | `var(--hub-modal-header-gap)` | Space between them. Follows the header's gap until you set it.                                           |
| `--hub-modal-header-align-items`  | `center`                      | How the heading and the close button line up. `flex-start` pins the button to the top.                   |

The defaults give one centred row, which suits a title on its own or a title with a badge beside
it. For a title with a subtitle under it, stack the heading and pin the close button to the top:

```scss
/* Global stylesheet: the dialog is appended to the document body, outside your component. */
.titled-dialog {
	--hub-modal-heading-direction: column;
	--hub-modal-heading-align-items: stretch;
	--hub-modal-heading-gap: 0.25rem;
	--hub-modal-header-align-items: flex-start;
}

.dialog-subtitle {
	margin: 0;
}
```

```html
<div hubModalHeader>
	<h5 class="hub-modal__title">Edit customer</h5>
	<p class="dialog-subtitle">Changes are saved when you press Save.</p>
</div>
```

```typescript
this.modal.open(EditCustomerComponent, { windowClass: 'titled-dialog', headerSelector: '[hubModalHeader]' });
```

### Semantic Variants

Set `variant` to give a dialog a semantic accent (a destructive confirm, a success notice…). A variant recolours the whole dialog: an accent-tinted background, accent-tinted borders (outer + header/footer rules) and an accent title. A top accent bar comes with it but ships at zero width — set `--hub-modal-accent-bar-width` to turn it on.

```typescript
this.modal.open(ConfirmDialogComponent, { variant: 'danger' });
```

Nine variants ship compiled — `primary` · `secondary` · `success` · `danger` · `warning` · `info` · `neutral` · `light` · `dark` — one per canonical design-system accent, each reading `--hub-sys-color-<variant>` from the host application. The option's type also accepts any other string, and the window applies the matching `hub-modal--<variant>` class for it; giving that class a meaning is one rule you write, and the next section is that rule. The variant is updatable via `HubModalRef.update()` / `HubActiveModal.update()`, and can be applied directly with `windowClass: 'hub-modal--<variant>'`.

These tokens drive the accent system. A variant re-bases `--hub-modal-accent` alone; every role below is derived from it **on the dialog element**, so the whole family follows:

| Variable                       | Default                                                        | Description                                                                                                                                                                                                             |
| ------------------------------ | -------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `--hub-modal-accent`           | `var(--hub-sys-color-primary, #0d6efd)`                        | Base accent. A variant re-bases it from `--hub-sys-color-<v>`. Paints the variant's title and its (opt-in) top bar, and the close button's focus ring.                                                                  |
| `--hub-modal-accent-emphasis`  | `oklch(from accent clamp(emphasis-min, l, emphasis-max) c h)`  | The accent held inside the theme's emphasis window, so it reads as text on the page and on the accent tint, in light and dark themes. Variant titles use it.                                                                                                    |
| `--hub-modal-accent-subtle`    | `color-mix(in oklch, accent 12%, var(--hub-sys-surface-page))` | Accent-tinted surface. Under a variant it becomes `--hub-modal-bg`, and the footer follows it.                                                                                                                          |
| `--hub-modal-accent-on`        | `oklch(from accent clamp(0, (0.62 - l) * 1000, 1) 0 h)`        | Contrast colour for an accent-filled surface: black on a light accent, white on a dark one. Exposed for consumers — unused by the library.                                                                              |
| `--hub-modal-accent-border`    | `color-mix(in oklch, accent 35%, var(--hub-sys-surface-page))` | Accent-tinted border colour (outer + header/footer rules).                                                                                                                                                              |
| `--hub-modal-accent-bar-width` | `0`                                                            | Thickness of the top accent bar. Ships at `0`, so the bar is off until a host sets it. Assign it on the dialog: `.hub-modal` for every dialog, or a `windowClass` for some. Not on `:root`, which loses to the element. |
| `--hub-modal-title-color`      | `var(--hub-modal-color)`                                       | Title colour; a variant re-points it to `--hub-modal-accent-emphasis`. Read on a heading you class `modal-title` or `hub-modal__title` — the library styles both, because the heading is yours to write.                                   |

#### A custom accent, in one rule

The set of variants is open. A `brand` accent the host app added to its own design system — anything outside the nine — needs no recompilation of this library and no fork: give the class its accent and point the dialog's surface tokens at the derived roles.

```scss
.hub-modal--brand {
	--hub-modal-accent: var(--hub-sys-color-brand);
	--hub-modal-bg: var(--hub-modal-accent-subtle);
	--hub-modal-border-color: var(--hub-modal-accent-border);
	--hub-modal-title-color: var(--hub-modal-accent-emphasis);
}
```

```typescript
this.modal.open(ConfirmDialogComponent, { variant: 'brand' });
// or, without the option: { windowClass: 'hub-modal--brand' }
```

`--hub-modal-accent-subtle` and `--hub-modal-accent-border` are declared on the dialog, so they re-mix from whichever accent wins there — the first line above is what moves them. That is exactly what the nine compiled variants do; there is no private path they use and you do not.

The one thing they have that this rule does not is the top-bar rule, which is drawn by a selector rather than carried by a token (and stays invisible until `--hub-modal-accent-bar-width` is set). Add it if you want your accent to have one too:

```scss
.hub-modal--brand .hub-modal__content {
	border-top: var(--hub-modal-accent-bar-width) solid var(--hub-modal-accent);
}
```

> This is new in **22.10.0**. The escape hatch was documented from 22.2.0 on and did not work: the roles were declared on `:root`, where they resolved against the root's accent and reached the dialog already mixed. So `--hub-modal-bg: var(--hub-modal-accent-subtle)` painted the tint of the _previous_ accent and only the title changed colour. See the [changelog](./CHANGELOG.md).

### Sass theme mixin

For full one-call theming, use the `hub-modal-theme()` mixin. Every parameter is optional and defaults to `null`, so only the ones you pass are emitted as `--hub-modal-*` overrides; the rest keep their defaults. Apply it to the class you pass as `windowClass` (or to `.hub-modal` to theme every dialog).

```scss
@use 'ng-hub-ui-modal/styles/mixins/modal-theme' as *;

.branded-dialog {
	@include hub-modal-theme(
		$accent: var(--hub-sys-color-success),
		$bg: #f6fff9,
		$border-color: #b7e4c7,
		$border-radius: 0.75rem,
		$box-shadow: 0 1.5rem 4rem rgba(0, 0, 0, 0.2)
	);
}

// this.modal.open(MyDialog, { windowClass: 'branded-dialog' });
```

It covers accent, surfaces, colour, title, borders/radius/shadow, header/body/footer padding & gaps and the backdrop — token-based, with no Bootstrap dependency.

`$accent` now carries the whole accent family with it: the mixin emits it on the dialog element, which is where `--hub-modal-accent-subtle` / `-emphasis` / `-on` / `-border` re-mix from it. Until 22.10.0 those roles were declared on `:root` and stayed on the old accent, which is why `$accent-subtle` and `$accent-border` had to be passed alongside `$accent` just to keep them in step. Pass them now only to break the derivation on purpose — a tint that is not a percentage of the accent. What the accent actually paints is still the variant's decision: the tinted surface, the accent title and the opt-in top bar come from a `hub-modal--<variant>` class or from a rule of your own, as above.

### Bootstrap Integration (optional)

```scss
hub-modal-window {
	--hub-modal-bg: var(--bs-body-bg);
	--hub-modal-color: var(--bs-body-color);
	--hub-modal-border-color: var(--bs-border-color);
}
```

### BEM Class Reference

| Class                            | Element               |
| -------------------------------- | --------------------- |
| `.hub-modal`                     | Modal window host     |
| `.hub-modal__backdrop`           | Backdrop overlay      |
| `.hub-modal__dialog`             | Dialog container      |
| `.hub-modal__content`            | Content wrapper       |
| `.hub-modal__header`             | Header region         |
| `.hub-modal__heading`            | Projected header box  |
| `.hub-modal__body`               | Body region           |
| `.hub-modal__footer`             | Footer region         |
| `.hub-modal__close`              | Built-in close button |
| `.hub-modal--placement-{value}`  | Placement modifier    |
| `.hub-modal__dialog--centered`   | Vertical centering    |
| `.hub-modal__dialog--scrollable` | Scrollable body       |
| `.hub-modal__dialog--fullscreen` | Fullscreen modifier   |

---

## Server-Side Rendering

**Not verified.** A dialog only exists after a gesture, so the prerender that stands as running
proof for the libraries which render markup on the page never draws one, and there is nothing here
to promise on. `HubModalStack` reaches for `document` the moment `open()` is called: if you call it
during server rendering, guard the call yourself.

---

## Contributing

### Development Setup

```bash
git clone https://github.com/hub-env/ng-hub-ui-modal.git
cd ng-hub-ui-modal
npm install
```

Build the library in watch mode:

```bash
ng build modal --watch
```

Serve the demo application:

```bash
ng serve
```

### Testing

```bash
ng test modal
```

### Commit Guidelines

Commits follow the [Conventional Commits](https://www.conventionalcommits.org/) format:

```
feat(modal): add new placement option
fix(modal): correct backdrop z-index
docs(modal): update CSS variable table
```

---

## Commercial support

These libraries are maintained by [Carlos Morcillo Fernández](https://www.carlosmorcillo.com), a freelance frontend architect working with teams that build and maintain Angular applications.

If your team depends on Hub-UI and needs more than an issue thread can solve, that is my day job: architecture audits, design systems, Angular migrations and team mentoring. For projects that also need design and a full team, I run them through [Frog Hub](https://froghub.es), my development studio.

Have a look at [the services](https://www.carlosmorcillo.com/en/services/) or [tell me about your project](https://www.carlosmorcillo.com/en/contact/).

## Support & License

If this library saves you time, consider supporting further development:

☕ [Buy me a coffee](https://www.buymeacoffee.com/carlosmorcillo)

**MIT License** — © [Carlos Morcillo Fernández](https://www.carlosmorcillo.com)
