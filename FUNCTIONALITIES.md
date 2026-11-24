# Functionalities of Modal Library

This table details the functionalities of the `ng-hub-ui-modal` library and indicates which ones are covered by interactive examples.

"Example Covered" means an example **registered on the documentation page** demonstrates it. A source file that exists but is not registered does not count — nobody reading the docs can reach it.

## Opening Modals

| Category          | Functionality                      | Example Covered |
| :---------------- | :--------------------------------- | :-------------: |
| **Content Types** | Open with `TemplateRef`            |       ✅        |
|                   | Open with `Component` type         |       ✅        |
|                   | Open with `string` content         |       ✅        |
| **Service**       | `HubModal.open()` method           |       ✅        |
|                   | `HubModal.dismissAll()` method     |       ❌        |
|                   | `HubModal.hasOpenModals()` boolean |       ❌        |

## Configuration & Options

| Category          | Functionality                                                | Example Covered |
| :---------------- | :----------------------------------------------------------- | :-------------: |
| **Appearance**    | Size (`sm`, `lg`, `xl`, custom)                              |       ✅        |
|                   | `centered` (vertically)                                      |       ✅        |
|                   | `scrollable` content                                         |       ✅        |
|                   | `placement` — a floating dialog entering from an edge        |       ✅        |
|                   | `offcanvas` — a drawer flush against that edge               |       ✅        |
|                   | `--hub-modal-offcanvas-width` / `-height` / `-border-radius` |       ❌        |
|                   | `fullscreen: true` (always)                                  |       ✅        |
|                   | `fullscreen` below a breakpoint (`'sm'` … `'xxl'`)           |       ❌        |
|                   | `variant` — semantic accent (nine compiled variants)         |       ✅        |
|                   | `windowClass`                                                |       ✅        |
|                   | `modalDialogClass`                                           |       ❌        |
|                   | `backdropClass`                                              |       ✅        |
| **Content slots** | `headerSelector` / `footerSelector`                          |       ✅        |
|                   | `bodySelector`                                               |       ✅        |
|                   | `dismissSelector` / `closeSelector`                          |       ❌        |
|                   | `closeAriaLabel` — name of the built-in close button         |       ✅        |
|                   | `closeButton: false` — no dismiss button in the header       |       ✅        |
| **Behavior**      | `backdrop` (true, false, 'static')                           |       ✅        |
|                   | `keyboard` (Esc to close)                                    |       ✅        |
|                   | `closeOnNavigation` (closes when the URL changes)            |       ✅        |
|                   | `closeOnBack` (browser Back closes the top modal)            |       ✅        |
|                   | `animation` (fade in/out)                                    |       ❌        |
|                   | `beforeDismiss` guard                                        |       ❌        |
|                   | `container` / `injector`                                     |       ❌        |
| **Payload**       | `data` + `HUB_MODAL_DATA` / `HubActiveModal<D>.data`         |       ✅        |
| **Global Config** | `HubModalConfig` injection token                             |       ❌        |

## Theming

| Category   | Functionality                                                         | Example Covered |
| :--------- | :-------------------------------------------------------------------- | :-------------: |
| **Tokens** | `--hub-modal-*` overrides scoped with `windowClass` / `backdropClass` |       ✅        |
|            | Derived tokens follow their parent on the dialog element              |       ✅        |
|            | Heading layout: `--hub-modal-heading-*` / `-header-align-items`       |       ❌        |
| **Accent** | Accent roles (`-emphasis`, `-subtle`, `-on`, `-border`)               |       ✅        |
|            | Custom accent in one rule (`.hub-modal--brand`)                       |       ✅        |
|            | `--hub-modal-accent-bar-width` — the opt-in top bar (ships at `0`)    |       ❌        |
| **Sass**   | `hub-modal-theme()` one-call mixin                                    |       ❌        |

## Modal Reference (HubModalRef)

| Category    | Functionality                  | Example Covered |
| :---------- | :----------------------------- | :-------------: |
| **Control** | `.close(result)`               |       ✅        |
|             | `.dismiss(reason)`             |       ✅        |
|             | `.update(options)`             |       ❌        |
| **State**   | `result` Promise               |       ✅        |
|             | `componentInstance` access     |       ❌        |
| **Events**  | `closed` Observable            |       ❌        |
|             | `dismissed` Observable         |       ❌        |
|             | `shown` / `hidden` Observables |       ❌        |

## Active Modal (HubActiveModal)

| Category    | Functionality                                   | Example Covered |
| :---------- | :---------------------------------------------- | :-------------: |
| **Usage**   | Injecting `HubActiveModal` in content component |       ✅        |
| **Methods** | `.close(result)`                                |       ✅        |
|             | `.dismiss(reason)`                              |       ✅        |
|             | `.update(options)`                              |       ❌        |

## Stack Management

| Category     | Functionality               | Example Covered |
| :----------- | :-------------------------- | :-------------: |
| **Stacking** | Multiple modals stacked     |       ✅        |
|              | Recent modal receives focus |       ✅        |

## Glass

| Category   | Functionality                                              | Example Covered |
| :--------- | :--------------------------------------------------------- | :-------------: |
| **Dialog** | `hub-glass-surface` content with tint, sheen, blur and rim |       ❌        |
|            | Footer on `--hub-sys-glass-inner-opacity`                  |       ❌        |
