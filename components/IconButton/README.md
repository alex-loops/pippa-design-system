# IconButton

A circular button with one icon and a required accessible label, for compact or repeated actions.

**Source.** PDF: round arrow and play/pause/stop/record controls. Added: ghost and outline variants, label requirement, toggle (`pressed`) support.

**Anatomy.** Circle container → icon → [spinner].

## Properties

| Property | Figma type | Values |
|---|---|---|
| `icon` | Instance swap | Icon name |
| `label` | Text (hidden) | Required; becomes `aria-label` and tooltip |
| `variant` | Variant | primary · tonal · outline · accent · ghost |
| `size` | Variant | sm 36 · md 44 · lg 56 |
| `pressed` | Boolean | Toggle buttons only (e.g. mute) |
| `state` | Variant | as Button |

## States

Same as Button. Toggle icon buttons also expose `aria-pressed` and change icon (mic ↔ mic-off).

## Responsive

Fixed size; keep at least `space-2` between neighbours.

## Accessibility

- Always provide `label`.
- Use `pressed` only for true toggles; for voice record use the Voice components (stage 3d).
- Group related controls with `ButtonGroup` and a group label.

## Tokens

- **same as Button:** `color-action-*`, `radius-full`, `size-control-*`, `size-icon-*`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§5, §13). Accessible name is a full action in the same style: 'Start listening', 'Remove stop', 'Close'.

## Figma

 Component set `IconButton`: Variant × Size × State. Auto Layout horizontal, Fixed 36/44/56 square, padding 0, center, radius full. Icon instance swap. Label as a hidden text layer or component description for handoff.

## v2 materials

Same materials as Button (`gradient-dark`, `gradient-cream`, `gradient-sage`) with `shadow-soft`.
