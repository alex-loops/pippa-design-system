# TrustDial

Lets people set how much Pip may do on its own, on a dial with clear stops.

**Source.** PDF: 'Your world. Your choice.' dial with tick scale and the Pipon at the centre.

**Anatomy.** Tick scale → track arc → olive fill to the current stop → knob → stop labels → value and description.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `stops` | List | label, short, description (3–5) |
| `value` | Number | Stop index |
| `label` | Text | Accessible name |

## States

Fill and active ticks use the olive on/active colour (it's a setting that is switched on to a level). Knob ring shows focus.

## Responsive

Scales to its container, max 360px.

## Accessibility

- `role=slider` with `aria-valuetext` naming the stop.
- Arrow keys, Home, End; drag and click snap to stops.
- Default is the most protective stop.

## Tokens

- **track:** `color-control-track`
- **fill:** `color-control-on`
- **knob:** `color-surface-raised`
- **ticks:** `color-border-strong`, `color-text-secondary`
- **type:** `title-md`, `body-sm`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§11). Each level says what Pip will and won't do. Default is 'Ask me first'.

## Figma

 Component `TrustDial`: Value (one variant per stop). Fixed 320×200 vector; value and description in a vertical Auto Layout below.
