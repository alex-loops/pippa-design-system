# Slider

Choose a value along a range, such as volume or session length.

**Source.** PDF: volume slider. Added: value readout, icons at ends, formatted value text.

**Anatomy.** Label · value → [icon] track (filled olive portion) with thumb [icon].

## Properties

| Property | Figma type | Values |
|---|---|---|
| `min / max / step` | Number |  |
| `label` | Text |  |
| `showValue` | Boolean |  |
| `iconStart / iconEnd` | Instance swap |  |
| `state` | Variant | default · focus · disabled |

## States

Filled portion uses the olive 'on' colour. Focus ring on the thumb.

## Responsive

Fills its container; keep at least 200px wide.

## Accessibility

- Native range input with `aria-valuetext` (e.g. '25 min').
- 44px tall hit area.

## Tokens

- **track:** `color-control-on`, `color-control-track`
- **thumb:** `color-surface-raised`, `shadow-sm`
- **value:** `mono-sm`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§13). Value text is spelled for screen readers: '25 minutes'.

## Figma

 Component set `Slider`: State, with a 0–100% fill controlled by a nested frame width. Auto Layout vertical, gap 8; row horizontal, gap 12, height 44.

## v2 materials

Fill in olive (`color-control-on`), thumb cream with a hairline border and `shadow-soft`.
