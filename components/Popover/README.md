# Popover

Non-modal floating panel anchored to a trigger, for explanations or small quick edits.

**Source.** Added (PDF 'Why this?' explanation pattern in the planner). Dec 2026: anchored panel above the composer (reskin `rk-emoji` / `rk-atmenu`, PR #19), and `data-placement` for opening upward (shared with Menu).

**Anatomy.** Trigger → panel (title · close → body → footer actions).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `trigger` | Slot | Any button |
| `title` | Text |  |
| `footer` | Slot | Small buttons |
| `placement` | Variant | bottom · top (`pp-popover--top` or `data-placement="top"`) · anchored (`pp-popover--anchored`, top-start above the composer) |
| `align` | Variant | start · center · end |
| `treatment` | Variant | solid · glass (over imagery) |

## States

Opens on click, focus moves inside; Esc or outside click closes and returns focus.

**Dec 2026.** Anchored: opens top-start from its positioned anchor (inside the Composer, or `pp-popover-anchor`), 8px above, as wide as the anchor up to 360px, at most 360px or half the screen tall; the head (`pp-popover__head`) is sticky while the list scrolls, with a hairline under it. Grows from the bottom (off with reduced motion).

## Responsive

260–340px wide. On phones, longer content should use a Sheet.

On phones the anchored panel is the composer's width; `overscroll-behavior: contain` keeps the page from scrolling behind it. Flip logic: see Menu README (`js/core.js` does not position popovers).

## Accessibility

- `role=dialog` (non-modal), labelled by its title; trigger has `aria-expanded` and `aria-haspopup=dialog`.
- Inputs inside stay solid even when the panel is glass.
- Anchored panel: focus moves to the first item; Esc closes and returns focus to the trigger (the plus); the composer keeps its value.

## Tokens

- **surface:** `color-surface-raised`, `color-border-subtle`, `shadow-md`, `radius-lg`
- **glass:** `color-surface-glass`, `color-border-glass`, `blur-md`, `shadow-glass`
- **anchored:** `radius-md`, `space-2`, `space-3`, `color-border-subtle`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§11). 'Why this suggestion?' answers in the person's own terms and states 'Ranked by fit, never by payment.'

## Figma

 Component `Popover`: Treatment × Footer. Auto Layout vertical, Hug (min 260, max 340), padding 16, gap 8, radius lg.
