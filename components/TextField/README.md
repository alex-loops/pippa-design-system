# TextField

Single-line input with label, optional icons, helper or error text and a character count.

**Source.** PDF: labelled 'Name' field with focus border. Added: error, read-only, icons, required/optional marks, count, sizes. Dec 2026 fix: 16px text below 600px (it was 15px, which makes iOS zoom into the field).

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

Rest: white fill (`color-surface-raised`), 1px ink border (`color-text-primary`), 8px corners (`radius-xs`). Focus: the ink border stays and a 3px `color-focus-halo` ring appears. Error: terracotta border and a 3px `color-feedback-error-bg` ring on focus, plus icon and message. Disabled: flat fill, no border. Read-only: sunken fill, selectable text.

**Dec 2026.** Below 600px every field input is 16px (TextField, TextArea, Select, SearchField, Listbox, sm included); desktop keeps 15px (sm 13px).

## Responsive

Fields fill their column. In forms, one column below `bp-md`; two max on desktop. Labels stay above the field at every width.

Phones: 16px text in every field (`field.css`, `@media (max-width: 599px)`).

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

None. Fields stay flat: white fill and an ink hairline, no gradient and no shadow (changed 2 Nov 2026, matching the Pippa Labs builder). The Composer is the only input with a filled background.
