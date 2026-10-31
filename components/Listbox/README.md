# Listbox

Custom dropdown select for choosing one or several values with icons and descriptions.

**Source.** Added; completes the form Select with a styled popup. Use native Select when options are plain text.

**Anatomy.** Label → field-styled trigger (icon · value · chevron) → popover listbox → options (icon · label · description · check).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `options` | List | value, label, icon, description, disabled |
| `multiple` | Boolean | Stays open while choosing |
| `placeholder / helperText / error` | Text |  |
| `treatment` | Variant | solid · glass |
| `size` | Variant | sm · md · lg (as TextField) |

## States

Selected options use the selection signal: lilac fill, check, medium weight. Keyboard-active option gets an outline (ring inside the lilac when also selected).

## Responsive

Popup matches trigger width. On phones with many options, prefer a bottom sheet (stage 3c).

## Accessibility

- Button with `aria-haspopup=listbox`; `role=listbox`, `option`, `aria-selected`, `aria-activedescendant`.
- Arrows, Home, End, type-ahead, Enter/Space, Esc.
- Label linked to trigger; errors linked via `aria-describedby`.

## Tokens

- **trigger:** `(as TextField)`
- **popover:** `color-surface-raised`, `shadow-md`, `radius-lg`
- **selected:** `color-selection-bg`, `color-selection-fg`, `color-control-checked`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§4, §6). Placeholder asks plainly: 'Choose a calendar'. Errors say what to pick.

## Figma

 Reuse `TextField` control as the trigger (State adds Open). Popover = `Menu` container; `ListboxOption`: Selected × State × Description. Same Auto Layout as MenuItem with a trailing 20px check slot.
