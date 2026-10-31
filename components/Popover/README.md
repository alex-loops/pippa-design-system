# Popover

Non-modal floating panel anchored to a trigger, for explanations or small quick edits.

**Source.** Added (PDF 'Why this?' explanation pattern in the planner).

**Anatomy.** Trigger → panel (title · close → body → footer actions).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `trigger` | Slot | Any button |
| `title` | Text |  |
| `footer` | Slot | Small buttons |
| `placement` | Variant | bottom · top |
| `align` | Variant | start · center · end |
| `treatment` | Variant | solid · glass (over imagery) |

## States

Opens on click, focus moves inside; Esc or outside click closes and returns focus.

## Responsive

260–340px wide. On phones, longer content should use a Sheet.

## Accessibility

- `role=dialog` (non-modal), labelled by its title; trigger has `aria-expanded` and `aria-haspopup=dialog`.
- Inputs inside stay solid even when the panel is glass.

## Tokens

- **surface:** `color-surface-raised`, `color-border-subtle`, `shadow-md`, `radius-lg`
- **glass:** `color-surface-glass`, `color-border-glass`, `blur-md`, `shadow-glass`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§11). 'Why this suggestion?' answers in the person's own terms and states 'Ranked by fit, never by payment.'

## Figma

 Component `Popover`: Treatment × Footer. Auto Layout vertical, Hug (min 260, max 340), padding 16, gap 8, radius lg.
