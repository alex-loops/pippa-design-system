# RadialMenu

Pippa's petal menu: six destinations around the central mark.

**Source.** PDF: Discover / Connect / Create / Plan / Choose / Explore petals around the Pipon.

**Anatomy.** Centre IconButton (brand `pipon`) → ring of petal buttons (icon + label).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `items` | List | value, label, icon (brand concepts), 4–8 |
| `size` | Variant | md 320 · sm 260 |
| `treatment` | Variant | solid · glass (over imagery) |
| `open` | Boolean |  |

## States

Current petal = ink. Closing collapses petals into the centre.

## Responsive

sm on phones; it's a home-screen moment, not primary navigation (BottomNav stays).

## Accessibility

- Centre button has `aria-expanded`; petals are `menuitem`s in reading order starting at the top.
- Arrow keys move around the ring; Esc closes.

## Tokens

- **petals:** `color-surface-default`, `color-border-subtle`, `shadow-sm`, `color-surface-glass`
- **current:** `color-current-bg`, `color-current-fg`
- **centre:** `color-action-primary`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§4). Destinations use the standard verbs: Discover, Connect, Create, Plan, Choose, Explore.

## Figma

 Component `RadialMenu` with absolutely positioned `Petal` instances (Current × Treatment) at 60° steps, radius 116 (sm 92). Not Auto Layout (circular).
