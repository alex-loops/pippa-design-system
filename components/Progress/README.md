# Progress

Shows how far a task has got, as a bar or a ring; the ring also renders the PDF score dials.

**Source.** PDF: dial style. The PDF's personal scores (Clarity, Control, Confidence) are replaced with task progress (stops confirmed, replies received, profile set up), because Pippa doesn't score people. Added: linear bar, indeterminate states, sizes. Ring is exported as `ProgressRing`.

**Anatomy.** Linear: label · value → track → fill → helper. Ring: track circle → fill arc → centre number (+ caption at lg).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `value / max` | Number | Omit value for indeterminate |
| `label / helperText` | Text |  |
| `size` | Variant | Linear sm 4 · md 6 · lg 10; Ring sm 40 · md 72 · lg 112 |
| `formatValue` | Function | e.g. '4 of 6 sessions' |
| `caption` | Text | Ring lg only |

## States

Fill uses the olive on/active colour. Indeterminate bar slides; indeterminate ring spins. Reduced motion shows a static half-opacity fill.

## Responsive

Bars fill their container; rings keep fixed sizes.

## Accessibility

- `role=progressbar` with `aria-valuenow`, `aria-valuetext` and a label.
- Indeterminate sets `aria-busy`.
- Don't use rings for data comparisons that need axes; use charts.

## Tokens

- **fill:** `color-control-on`
- **track:** `color-control-track`
- **text:** `color-text-secondary`, `color-text-tertiary`, `mono-sm`, `numeral-lg`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§9). Name what's happening ('Pip is finding options', 'Saving voice note'); add time only if true; never hold people hostage.

## Figma

 Component set `Progress`: Size × Indeterminate; fill is a child frame with width bound to a number variable or set per instance. `ProgressRing`: Size × Value (0/25/50/75/100) using an arc (Figma ellipse arc sweep), centre text property.
