# Menu

A short list of actions that opens from a button: options, sorting, view settings.

**Source.** Added (the PDF has a 'more' affordance but no menu design).

**Anatomy.** Trigger (Button or IconButton) → popover → items (icon · label · description · shortcut), groups, separators, checkable items.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `label` | Text | Trigger label / menu name |
| `iconOnly` | Boolean | Trigger is an IconButton |
| `items` | List | item · checkbox · radio · group · separator; danger, disabled, shortcut |
| `align` | Variant | start · end |
| `treatment` | Variant | solid (default) · glass (over imagery only) |

## States

Active item = sunken fill (focus ring when moved by keyboard). Danger = terracotta text, error fill when active. Checked items use the selection signal: lilac fill + check.

## Responsive

Popover 220–320px, max 320px tall then scrolls. On phones, long or complex menus should open as a bottom sheet (stage 3c).

## Accessibility

- `aria-haspopup=menu`, `aria-expanded`; `role=menu`, `menuitem`, `menuitemcheckbox`, `menuitemradio`.
- Arrow keys, Home, End, type-ahead; Enter or Space selects; Esc closes and returns focus to the trigger; click outside closes.
- Destructive items are never first and say what they delete.

## Tokens

- **popover:** `color-surface-raised`, `color-border-subtle`, `shadow-md`, `radius-lg`, `z-dropdown`
- **glass:** `color-surface-glass`, `color-border-glass`, `blur-md`, `shadow-glass`
- **items:** `color-surface-sunken`, `color-text-secondary`, `radius-md`, `size-control-md`
- **checked:** `color-selection-bg`, `color-selection-fg`, `color-control-checked`
- **danger:** `color-feedback-error-fg`, `color-feedback-error-bg`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§5). Items are verbs ('Edit plan', 'Duplicate', 'Delete plan'). Destructive items are last and name what they delete.

## Figma

 Component `Menu` (popover): Auto Layout vertical, Hug × Hug (min 220), padding 6, gap 0, radius lg, effect shadow-md. `MenuItem`: Type (item/checkbox/radio) × State (default/active/disabled) × Danger, horizontal, Fill × Hug (min 44), padding H 12, gap 12, radius md. `MenuSeparator`, `MenuGroupLabel` as separate components.
