# StatCard

Card with a titled set of activity counts, e.g. matches this week and accepted.

**Source.** PDF: glass metric cards (layout kept). The PDF's Observe / Posture / Represent rates are replaced with real Pippa activity: matches, requests, connections, plans, voice notes. Examples use sample data.

**Anatomy.** Icon ring · title (`title-sm`: Medium 500, 17/24) → metric list (label · large value · unit).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `title / icon` | Text / instance swap |  |
| `metrics` | List | label, value, unit (max 3) |
| `onClick` | Boolean | Whole card becomes a button |
| `treatment` | Variant | solid · glass |

## States

Interactive cards: hover lifts to shadow-md, press scales 99%, focus ring.

## Responsive

Metrics wrap; keep 2 metrics on phones.

## Accessibility

- Metrics are a description list (`dl/dt/dd`).
- Units are words ('plans'), not just symbols.

## Tokens

- **surface:** `color-surface-default`, `color-surface-glass`, `radius-xl`, `shadow-md`
- **icon:** `color-border-strong`
- **type:** `title-sm`, `numeral-lg`, `body-sm`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§3). Specific numbers with spelled-out units: '18 months'.

## Figma

 Component `StatCard`: Treatment × Metrics (1–3) × Interactive. Vertical Auto Layout, padding 20, gap 16; metric = vertical Auto Layout label + value row.
