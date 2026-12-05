# Sheet

Panel that slides in from the bottom (mobile) or side (desktop) for options, filters and secondary tasks.

**Source.** PDF: bottom-anchored voice and plan surfaces. Added: side drawers, glass option. The expressive-glass voice sheet is a stage 3d component built on this. Dec 2026 (PR #19 Whisper on phones): right side at partial width (78%, 'Right, partial'), a non-modal half-height drawer from below (the Whisper drawer, 56dvh), sub-views with Back and a sticky search, keyboard inset.

**Anatomy.** Scrim → sheet (grab handle on bottom → title · close → scrolling body → sticky footer).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `side` | Variant | bottom · right · left; right may be partial (`pp-sheet--partial`, 78%) |
| `open / onClose` | Boolean |  |
| `title / description` | Text |  |
| `footer` | Slot |  |
| `treatment` | Variant | solid (default) · glass (subtle, over imagery) |
| `modal` | Boolean | true (scrim, focus trap) · false: `pp-sheet--half`, 56dvh drawer, no scrim, the room stays live |
| `subview` | Slot | `pp-sheet__subhead`: Back + title, then a search that stays on top |

## States

Slides in over 320ms; scrim click, close or Esc dismisses.

**Dec 2026.** Half: fixed to the bottom, 56dvh, grab handle, `shadow-lg`, no scrim; the content above stays scrollable and tappable (`pp-sheet--contained` keeps it inside a frame). Partial right: `min(78%, 420px)` so the room shows at the left edge. Sub-view: Back returns to the first level without closing the sheet; the subhead is sticky with a hairline under it.

## Responsive

Phones: bottom, full width, max 85% height. Desktop: right drawer 420px. Left drawer for navigation on tablets.

Bottom and half sheets pad for the on-screen keyboard where the browser reports it (`env(keyboard-inset-height)`, VirtualKeyboard API) as well as the safe area.

## Accessibility

- Same dialog behaviour as Modal (focus trap, Esc, return focus, scroll lock).
- Grab handle is decorative; a labelled close button is always present.
- Half (non-modal): `role="dialog"` `aria-modal="false"`, no focus trap; focus moves in on open, Esc closes and returns focus to the trigger.
- Sub-view Back is labelled with where it goes ('Back to Room settings').

## Tokens

- **surface:** `color-surface-raised`, `shadow-lg`, `radius-xl`, `z-modal`
- **glass:** `color-surface-glass`, `color-border-glass`, `blur-lg`
- **handle:** `color-border-default`
- **footer:** `color-border-subtle`
- **half:** `shadow-lg`, `radius-xl`, `z-overlay`, `duration-slow`
- **subview:** `size-control-md`, `color-border-subtle`, `space-2`, `space-4`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§6). Title names the task ('Plan options', 'Filters'); footer action names the result ('Show results', 'Done').

## Figma

 Component set `Sheet`: Side × Treatment. Bottom: Auto Layout vertical, Fill × Hug (max 85%), radius xl top only. Side: Fixed 420 × Fill. Body frame clips and scrolls; footer pinned.
