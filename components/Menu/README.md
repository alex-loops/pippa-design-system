# Menu

A short list of actions that opens from a button: options, sorting, view settings.

**Source.** Added (the PDF has a 'more' affordance but no menu design). Dec 2026 (audit bug list): opens upward when there's no room below, never narrower than its trigger, compact size for sm triggers.

**Anatomy.** Trigger (Button or IconButton) → popover → items (icon · label · description · shortcut), groups, separators, checkable items.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `label` | Text | Trigger label / menu name |
| `iconOnly` | Boolean | Trigger is an IconButton |
| `items` | List | item · checkbox · radio · group · separator; danger, disabled, shortcut |
| `align` | Variant | start · end |
| `treatment` | Variant | solid (default) · glass (over imagery only) |
| `placement` | Variant | bottom (default) · top (`pp-menu--up` or `data-placement="top"` / `"top-end"`) |
| `size` | Variant | md (44px rows) · sm (`pp-popover--sm`, 36px rows) |

## States

Active item = sunken fill (focus ring when moved by keyboard). Danger = terracotta text, error fill when active. Checked items use the selection signal: lilac fill + check.

**Dec 2026.** Up: anchored to the trigger's top edge (6px gap), grows from the bottom (`pp-pop-up`, off with reduced motion). Width: `min-width: max(220px, 100%)` of the trigger's wrapper, so a wide trigger gets a menu at least as wide.

## Responsive

Popover 220–320px, max 320px tall then scrolls. On phones, long or complex menus should open as a bottom sheet (stage 3c).

**Placement needs a script change (not made here).** `js/core.js` does not position menus; the app (and `reference/react`) should measure on open: if `trigger.bottom + menu.offsetHeight + 8 > innerHeight` and there is more room above, set `data-placement="top"` (or `top-end` with align end) on the menu, and clear it on close. Re-check on resize and scroll while open.

## Accessibility

- `aria-haspopup=menu`, `aria-expanded`; `role=menu`, `menuitem`, `menuitemcheckbox`, `menuitemradio`.
- Arrow keys, Home, End, type-ahead; Enter or Space selects; Esc closes and returns focus to the trigger; click outside closes.
- Destructive items are never first and say what they delete.
- Opening upward doesn't change keyboard order: ArrowDown still moves to the next item, Home / End to first / last.

## Tokens

- **popover:** `color-surface-raised`, `color-border-subtle`, `shadow-md`, `radius-lg`, `z-dropdown`
- **glass:** `color-surface-glass`, `color-border-glass`, `blur-md`, `shadow-glass`
- **items:** `color-surface-sunken`, `color-text-secondary`, `radius-md`, `size-control-md`
- **checked:** `color-selection-bg`, `color-selection-fg`, `color-control-checked`
- **danger:** `color-feedback-error-fg`, `color-feedback-error-bg`
- **placement:** `space-2`, `radius-sm` (sm rows), `size-control-sm`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§5). Items are verbs ('Edit plan', 'Duplicate', 'Delete plan'). Destructive items are last and name what they delete.

## Figma

 Component `Menu` (popover): Auto Layout vertical, Hug × Hug (min 220), padding 6, gap 0, radius lg, effect shadow-md. `MenuItem`: Type (item/checkbox/radio) × State (default/active/disabled) × Danger, horizontal, Fill × Hug (min 44), padding H 12, gap 12, radius md. `MenuSeparator`, `MenuGroupLabel` as separate components.
