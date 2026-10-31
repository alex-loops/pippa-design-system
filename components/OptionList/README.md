# OptionList

Pippa's pill options for picking one or several items, with large tap targets.

**Source.** PDF: 'Buy food / Gym / Invest' option pills and the New Plan checklist on glass. Added: multiple mode, descriptions, trailing text, disabled.

**Anatomy.** Group label → option pills (indicator · label · description · trailing).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `type` | Variant | single (radio) · multiple (checkbox) |
| `options` | List |  |
| `surface` | Variant | solid · glass |
| `state` | Variant | per option: default · hover · focus · selected · disabled |

## States

Selected = lilac fill, medium weight, and the indicator shows the Checkbox's selected mark: lilac gloss fill with a `color-selection-fg` ring and 14px spark, the same in solid, glass and dark. Ring and spark are one vector mask on the 22px indicator grid (`--pp-spark-ring`, `--pp-spark-square`), so they stay concentric at any zoom or display scale.

## Responsive

Full width of its container; max 480px. Long labels wrap inside the pill.

## Accessibility

- Single: `role=radiogroup`, roving tabindex, arrow keys change selection.
- Multiple: each option is `role=checkbox`.
- Spark mark and weight change make selection clear without colour.

## Tokens

- **pill:** `color-action-secondary`, `color-action-secondary-hover`, `radius-full`, `size-control-md`
- **selected:** `color-selection-bg`, `color-selection-fg`, `color-control-checked`
- **glass:** `color-surface-glass`, `color-border-glass`. Round indicators in every mode (ring in the text colour); checked = row tinted `color-state-hover` (`color-state-hover-inverse` in dark) and the indicator uses the same selected mark as every other context. No lilac row fill on glass.

## Copy

Source of truth: `pippa-voice-and-tone.md` (§2, §6). Options read as real choices with an optional consequence line: 'Calm: fewer stops, more breaks'.

## Figma

 Component set `Option`: Type × Selected × State, booleans Description / Trailing. Auto Layout horizontal, Fill × Hug (min 44), padding L 12 R 16, gap 12, radius full. `OptionList` vertical, gap 8.

## v2 materials

Options are cream gloss; selected is `gradient-lilac` with the spark indicator (the kit's diamond of nodes, 14px), the same mark as Checkbox and the Switch knob.
