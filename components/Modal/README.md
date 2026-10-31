# Modal

Focused dialog that blocks the page until the person decides; also destructive confirmations.

**Source.** PDF: 'Save your day' approval card (Save to calendar / Edit). Added: sizes, destructive alertdialog, glass option, mobile bottom presentation.

**Anatomy.** Scrim → dialog (icon · title · description · close → body → footer ButtonGroup).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `open / onClose` | Boolean |  |
| `size` | Variant | sm 400 · md 520 · lg 720 |
| `tone` | Variant | default · danger (alertdialog) |
| `icon` | Instance swap |  |
| `treatment` | Variant | solid (default) · glass (over imagery) |
| `dismissible` | Boolean | Scrim click closes (never for danger) |

## States

Enters with a 240ms rise and scale. Danger: terracotta icon, safe action focused first, scrim click does nothing.

## Responsive

Below 600px it docks to the bottom as a sheet with stacked full-width buttons (primary on top).

## Accessibility

- `role=dialog`/`alertdialog`, `aria-modal`, labelled and described.
- Focus moves in (`data-autofocus` or first control), Tab is trapped, Esc closes, focus returns to the trigger, page scroll locks.
- One modal at a time.

## Tokens

- **scrim:** `color-surface-scrim`, `z-overlay`
- **dialog:** `color-surface-raised`, `shadow-lg`, `radius-xl`, `z-modal`
- **glass:** `color-surface-glass`, `color-border-glass`, `blur-md`, `shadow-glass`
- **icon:** `color-surface-accent`, `color-feedback-error-bg`, `color-feedback-error-fg`
- **type:** `title-md`, `body-md`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§5, §8, §11). Title is the decision; description states the consequence and who can see it. Destructive: question title, consequence, 'Keep …' before 'Delete …'.

## Figma

 Component set `Modal`: Size × Tone × Treatment, booleans Icon / Body / Footer. Auto Layout vertical, Fill (max per size) × Hug, padding 24, gap 20, radius xl, effect shadow-lg. Scrim is a separate `Overlay` frame; use Figma 'Open overlay' with background dim.
