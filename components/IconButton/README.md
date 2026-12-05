# IconButton

A circular button with one icon and a required accessible label, for compact or repeated actions.

**Source.** PDF: round arrow and play/pause/stop/record controls. Added: ghost and outline variants, label requirement, toggle (`pressed`) support. Dec 2026: soft, text (xs 28px) and danger ghost variants and the done state, as Button (PR #17 `gap-soft`, PR #18 `rm-tbtn is-icon`, reskin `rk-text-danger`).

**Anatomy.** Circle container → icon → [spinner].

## Properties

| Property | Figma type | Values |
|---|---|---|
| `icon` | Instance swap | Icon name |
| `label` | Text (hidden) | Required; becomes `aria-label` and tooltip |
| `variant` | Variant | primary · tonal · outline · accent · ghost · soft · text · danger-ghost |
| `size` | Variant | xs 28 · sm 36 · md 44 · lg 56 |
| `pressed` | Boolean | Toggle buttons only (e.g. mute) |
| `state` | Variant | as Button |

## States

Same as Button. Toggle icon buttons also expose `aria-pressed` and change icon (mic ↔ mic-off).

**Dec 2026.** Soft, text and danger ghost behave as in Button. xs is 28 × 28 with 14px icons (row tools: copy, reply, more). Done swaps the icon for a check and the label for the past tense ('Copied').

## Responsive

Fixed size; keep at least `space-2` between neighbours.

xs keeps a 44px hit area on touch (`::after`).

## Accessibility

- Always provide `label`.
- Use `pressed` only for true toggles; for voice record use the Voice components (stage 3d).
- Group related controls with `ButtonGroup` and a group label.
- xs icon buttons sit close together; give each a Tooltip and keep at least 4px between them.

## Tokens

- **same as Button:** `color-action-*`, `radius-full`, `size-control-*`, `size-icon-*`
- **soft:** `color-text-primary` (color-mix 5 / 9%)
- **text:** `color-list-hover`, `color-list-selected`, `radius-xs`
- **danger-ghost:** `color-feedback-error-fg`, `color-feedback-error-bg`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§5, §13). Accessible name is a full action in the same style: 'Start listening', 'Remove stop', 'Close'.

## Figma

 Component set `IconButton`: Variant × Size × State. Auto Layout horizontal, Fixed 36/44/56 square, padding 0, center, radius full. Icon instance swap. Label as a hidden text layer or component description for handoff.

## v2 materials

Same materials as Button (`gradient-dark`, `gradient-cream`, `gradient-sage`) with `shadow-soft`.
