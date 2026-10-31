# Sheet

Panel that slides in from the bottom (mobile) or side (desktop) for options, filters and secondary tasks.

**Source.** PDF: bottom-anchored voice and plan surfaces. Added: side drawers, glass option. The expressive-glass voice sheet is a stage 3d component built on this.

**Anatomy.** Scrim → sheet (grab handle on bottom → title · close → scrolling body → sticky footer).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `side` | Variant | bottom · right · left |
| `open / onClose` | Boolean |  |
| `title / description` | Text |  |
| `footer` | Slot |  |
| `treatment` | Variant | solid (default) · glass (subtle, over imagery) |

## States

Slides in over 320ms; scrim click, close or Esc dismisses.

## Responsive

Phones: bottom, full width, max 85% height. Desktop: right drawer 420px. Left drawer for navigation on tablets.

## Accessibility

- Same dialog behaviour as Modal (focus trap, Esc, return focus, scroll lock).
- Grab handle is decorative; a labelled close button is always present.

## Tokens

- **surface:** `color-surface-raised`, `shadow-lg`, `radius-xl`, `z-modal`
- **glass:** `color-surface-glass`, `color-border-glass`, `blur-lg`
- **handle:** `color-border-default`
- **footer:** `color-border-subtle`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§6). Title names the task ('Plan options', 'Filters'); footer action names the result ('Show results', 'Done').

## Figma

 Component set `Sheet`: Side × Treatment. Bottom: Auto Layout vertical, Fill × Hug (max 85%), radius xl top only. Side: Fixed 420 × Fill. Body frame clips and scrolls; footer pinned.
