# Modal

Focused dialog that blocks the page until the person decides; also destructive confirmations.

**Source.** PDF: 'Save your day' approval card (Save to calendar / Edit). Added: sizes, destructive alertdialog, glass option, mobile bottom presentation. Dec 2026: confirm-dialog layout (`pp-modal--confirm`) and two fixes at 420px and below: the close button no longer takes a row of its own when there's no icon, and actions share a row instead of always stacking.

**Anatomy.** Scrim → dialog (icon · title · description · close → body → footer ButtonGroup).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `open / onClose` | Boolean |  |
| `size` | Variant | sm 400 · md 520 · lg 720 |
| `tone` | Variant | default · danger (alertdialog) · confirm (`pp-modal--confirm`) |
| `icon` | Instance swap |  |
| `treatment` | Variant | solid (default) · glass (over imagery) |
| `dismissible` | Boolean | Scrim click closes (never for danger) |

## States

Enters with a 240ms rise and scale. Danger: terracotta icon, safe action focused first, scrim click does nothing.

**Dec 2026.** Confirm: 400px, no icon and no close button, title + one-line consequence, Cancel then the action, both filling the row; `role="alertdialog"`, no scrim dismiss. **Focus starts on Cancel** (mark it `data-autofocus`; the app focuses it on open), so Enter never confirms by accident; Esc cancels. At ≤ 420px (container) and on phones (≤ 599px) actions share the row (`flex: 1 1 auto`) and wrap with the primary on top only when the labels don't fit.

## Responsive

Below 600px it docks to the bottom as a sheet with stacked full-width buttons (primary on top).

Narrow fix: with no icon, title and close share the first row; with an icon, icon and close share it and the title moves below.

## Accessibility

- `role=dialog`/`alertdialog`, `aria-modal`, labelled and described.
- Focus moves in (`data-autofocus` or first control), Tab is trapped, Esc closes, focus returns to the trigger, page scroll locks.
- One modal at a time.
- Confirm: `alertdialog` with `aria-describedby` on the consequence; initial focus on Cancel (the safe action); focus returns to the trigger on close.

## Tokens

- **scrim:** `color-surface-scrim`, `z-overlay`
- **dialog:** `color-surface-raised`, `shadow-lg`, `radius-xl`, `z-modal`
- **glass:** `color-surface-glass`, `color-border-glass`, `blur-md`, `shadow-glass`
- **icon:** `color-surface-accent`, `color-feedback-error-bg`, `color-feedback-error-fg`
- **type:** `title-md`, `body-md`
- **confirm:** `space-5`, `space-6`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§5, §8, §11). Title is the decision; description states the consequence and who can see it. Destructive: question title, consequence, 'Keep …' before 'Delete …'. Dec 2026: Confirm: the title asks the question ('Leave Design team?'), the description states the consequence, the action repeats the verb ('Leave room'), the other button is 'Cancel'.

## Figma

 Component set `Modal`: Size × Tone × Treatment, booleans Icon / Body / Footer. Auto Layout vertical, Fill (max per size) × Hug, padding 24, gap 20, radius xl, effect shadow-lg. Scrim is a separate `Overlay` frame; use Figma 'Open overlay' with background dim.
