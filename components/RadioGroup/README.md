# RadioGroup

Set of mutually exclusive choices with a group label.

**Source.** PDF: radio in the selection set. Added: descriptions, horizontal layout, disabled options.

**Anatomy.** Fieldset → legend → radio rows (circle · label · description).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `label` | Text | Group legend |
| `options` | List | value, label, description, disabled |
| `orientation` | Variant | vertical · horizontal |
| `disabled` | Boolean |  |

## States

Selected: lilac circle with white dot.

## Responsive

Horizontal groups wrap and become vertical below `bp-md` when labels are long.

## Accessibility

- Native radios share a name; arrow keys move selection.
- Legend is required (can be visually hidden).

## Tokens

- **same as Checkbox:** `color-control-checked`, `color-border-strong`, `color-surface-raised`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§4, §6). Options are parallel and specific ('5 min', '15 min'). No 'Option 1' placeholders.

## Figma

 Component `Radio` (Checked × State) plus `RadioGroup` Auto Layout vertical gap 0 (rows carry 44px height), or horizontal gap 24 with wrap.

## v2 materials

Selected = olive ring (`color-control-on`, now `palette-olive-500`), cream gap, `gradient-toggle` dot.
