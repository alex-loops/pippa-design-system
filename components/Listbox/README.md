# Listbox

Custom dropdown select for choosing one or several values with icons and descriptions.

**Source.** Added; completes the form Select with a styled popup. Use native Select when options are plain text. Dec 2026 fix: the chevron sat 1px from the border (the select control drops its right padding for the native chevron); the Listbox trigger now has 16px (sm 12px) right padding, matching Select.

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

**Dec 2026.** Chevron inset: 16px at md and lg, 12px at sm, same as the native Select. The open list is never narrower than the trigger (see Menu).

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
- **trigger:** `space-4`, `space-3`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§4, §6). Placeholder asks plainly: 'Choose a calendar'. Errors say what to pick.

## Figma

 Reuse `TextField` control as the trigger (State adds Open). Popover = `Menu` container; `ListboxOption`: Selected × State × Description. Same Auto Layout as MenuItem with a trailing 20px check slot.
