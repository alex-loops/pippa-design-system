# Switch

On/off control for settings that take effect immediately; the olive 'on' signal.

**Source.** PDF: toggle (knob echoes the Pipon). Added: visible On/Off text, check in knob, small size, settings row layout.

**Anatomy.** [Row: label + description] → state text → track → knob (check when on).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `checked` | Boolean |  |
| `label / description` | Text | Row layout when set |
| `showState` | Boolean | Default true |
| `size` | Variant | sm · md |
| `state` | Variant | default · hover · focus · disabled |

## States

On = olive track, knob right, check in knob, 'On' text. Off = neutral track, knob left, 'Off'.

## Responsive

Rows: text left, switch right, at every width. Never stack the switch under the label.

## Accessibility

- `role=switch` with `aria-checked`; label linked with `aria-labelledby`.
- Three non-colour cues: knob position, check, On/Off text.
- Change applies immediately; no Save button needed.

## Tokens

- **track:** `color-control-on`, `color-control-track`
- **knob:** `color-surface-raised`, `shadow-sm`
- **text:** `color-text-primary`, `color-text-secondary`, `color-text-tertiary`
- **focus:** `color-focus-ring`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§6, §10). Label names the feature; description says what changes or what data is kept: 'Keep recordings so you can replay them'.

## Figma

 Component set `Switch`: Checked × Size × State. Track 56×32 (44×26 sm), radius full, knob 26 (20) with 3px inset; use Smart Animate between Checked variants. `SwitchRow` wraps it: Auto Layout horizontal, space-between, Fill × Hug, min height 44.

## v2 materials

On track = `gradient-toggle`; knob is cream with the spark glyph (ink when on, muted when off) and `shadow-soft`.
