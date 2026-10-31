# Select

Field-styled native select for choosing one value from a short list.

**Source.** Added. Uses the native control for reliable mobile and screen-reader behaviour; a custom listbox ships with Menu in stage 3b.

**Anatomy.** Label → control [icon start · value · chevron] → helper or error.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `options` | List |  |
| `placeholder` | Text |  |
| `iconStart` | Instance swap |  |
| `state` | Variant | default · focus · error · disabled |

## States

As TextField; placeholder shown in tertiary text.

## Responsive

Fills its column.

## Accessibility

- Every field has a visible label; placeholder is never the label.
- Helper and error text are linked with `aria-describedby`; errors set `aria-invalid`.
- Errors say what to do, with an icon so colour isn't the only cue.
- Prefer RadioGroup or OptionList when there are fewer than 5 options.

## Tokens

- **container:** `color-surface-raised`, `color-border-strong`, `radius-md`, `size-control-sm`, `size-control-md`, `size-control-lg`
- **focus:** `color-focus-ring`, `color-feedback-success-bg`
- **error:** `color-feedback-error-fg`, `color-feedback-error-bg`
- **disabled:** `color-action-disabled`, `color-action-on-disabled`
- **text:** `color-text-primary`, `color-text-tertiary`, `body-md`, `label-sm`, `body-sm`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§4, §6). Use the standard terms: 'Only you', 'People you invite', 'Anyone with the link'.

## Figma

 Component set `Select`: State variants, same Auto Layout as TextField with a trailing chevron instance.
