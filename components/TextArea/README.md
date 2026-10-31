# TextArea

Multi-line input that grows with its content, with optional character count.

**Source.** Added (the PDF's 'What's on your mind?' composer becomes a Pippa-specific Composer in stage 3d, built on this).

**Anatomy.** Label → control (textarea) → helper or error · count.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `rows` | Number | Starting height, default 3 |
| `autoResize` | Boolean | Default on |
| `maxLength` | Number | Shows count |
| `state` | Variant | as TextField |

## States

As TextField.

## Responsive

Fills its column; max ~70 characters per line for comfortable reading.

## Accessibility

- Every field has a visible label; placeholder is never the label.
- Helper and error text are linked with `aria-describedby`; errors set `aria-invalid`.
- Errors say what to do, with an icon so colour isn't the only cue.

## Tokens

- **container:** `color-surface-raised`, `color-border-strong`, `radius-md`, `size-control-sm`, `size-control-md`, `size-control-lg`
- **focus:** `color-focus-ring`, `color-feedback-success-bg`
- **error:** `color-feedback-error-fg`, `color-feedback-error-bg`
- **disabled:** `color-action-disabled`, `color-action-on-disabled`
- **text:** `color-text-primary`, `color-text-tertiary`, `body-md`, `label-sm`, `body-sm`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§6, §8). Placeholder is a prompt, never the label. Count shows only when a limit matters.

## Figma

 Component set `TextArea`: State variants, Auto Layout vertical, control padding 12×16, min height 96, Hug height.
