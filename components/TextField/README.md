# TextField

Single-line input with label, optional icons, helper or error text and a character count.

**Source.** PDF: labelled 'Name' field with focus border. Added: error, read-only, icons, required/optional marks, count, sizes.

**Anatomy.** Label (+ Required/Optional) → control [icon start · input · icon end] → helper or error · count.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `label` | Text | Required |
| `size` | Variant | sm · md · lg |
| `state` | Variant | default · hover · focus · filled · error · disabled · read-only |
| `iconStart / iconEnd` | Boolean + instance swap |  |
| `helperText / error` | Text |  |
| `required / optional` | Boolean |  |
| `maxLength + showCount` | Number + Boolean |  |

## States

Hover darkens the border. Focus: border becomes `color-focus-ring` with a soft green halo. Error: terracotta border, icon and message. Disabled: flat fill, no border. Read-only: sunken fill, selectable text.

## Responsive

Fields fill their column. In forms, one column below `bp-md`; two max on desktop. Labels stay above the field at every width.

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

Source of truth: `pippa-voice-and-tone.md` (§6, §8). Label is a noun ('Plan name'). Helper text states a consequence ('Shown on plans you share'). Errors say how to fix: 'Add a full address, like alex@pippa.app.'

## Figma

 Component set `TextField`: Size × State, booleans Icon start / Icon end / Helper / Count, text properties Label, Value, Helper. Outer Auto Layout vertical, gap 6, Fill × Hug. Control: horizontal, Fill × Fixed 36/44/56, padding H 12/16/16, gap 8, radius md (sm at size sm), stroke 1.5 inside.

## v2 materials

Field well `gradient-input` with `color-border-subtle`; the accessible focus ring is unchanged.
