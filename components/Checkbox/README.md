# Checkbox

Square checkbox for independent on/off choices and lists, with indeterminate parent state.

**Source.** PDF: lilac checkbox (made accessible with `color-control-checked`). Added: indeterminate, description, error.

**Anatomy.** Box → check or dash → label → [description].

## Properties

| Property | Figma type | Values |
|---|---|---|
| `checked` | Boolean |  |
| `indeterminate` | Boolean |  |
| `label / description` | Text |  |
| `state` | Variant | default · hover · focus · disabled · error |

## States

Checked: lilac fill with white check (selection signal). Indeterminate: lilac with dash. Error: terracotta border plus message.

## Responsive

Rows keep 44px min height; label wraps under itself, not under the box.

## Accessibility

- Native checkbox input wrapped in its label.
- Use Switch, not Checkbox, for settings that take effect immediately.

## Tokens

- **box:** `color-border-strong`, `color-surface-raised`, `color-control-checked`, `color-action-on-primary`, `stroke-control`
- **text:** `color-text-primary`, `color-text-tertiary`
- **focus:** `color-focus-ring`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§6, §10). Consent is never pre-ticked. Labels in the person's voice where they state agreement: 'I agree to the terms'.

## Figma

 Component set `Checkbox`: Checked (false/true/mixed) × State, booleans Description. Auto Layout horizontal, gap 12, padding V 11, box 22×22 radius 7, stroke 1.5.

## v2 materials

Checked = `gradient-lilac` square (radius 24% of the box) with the kit spark glyph in `color-selection-fg` instead of a tick.
