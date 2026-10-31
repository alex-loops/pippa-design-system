# OverviewCard

Overview widget: one key count from the person's Pippa activity (plans this week, requests waiting for approval, replies), shown in the PDF's dot-matrix numerals.

**Source.** PDF: dot-matrix readout module. The PDF's 'Your aura — balanced — 83' content is replaced with 'Your overview' and real counts, because Pippa doesn't score people. Examples use sample data. Renamed from `OverviewCard` in v1.0.

**Anatomy.** Surface → label · status (mono) → dot-matrix value → optional full-width action.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `value` | Number/Text | Max 4 characters |
| `label / status` | Text |  |
| `action` | Boolean + text |  |
| `size` | Variant | md · lg |
| `readout` | Variant | solid · outline (v2; ring dots, see DotMatrix) |
| `treatment` | Variant | solid · glass (over imagery) |

## States

Static; the action button carries interaction states.

## Responsive

Fills its grid cell; min 200px. Value never wraps.

## Accessibility

- Read as one phrase: 'Your overview: Plans this week, 3'.
- Dot-matrix glyphs are hidden from screen readers; the value is in the group label.
- Only show counts of real things (plans, requests, replies). Never a personal score or judgement.

## Tokens

- **surface:** `color-surface-default`, `color-surface-glass`, `radius-xl`
- **type:** `numeral-dot`, `numeral-dot-lg`, `mono-sm`, `title-sm`; outline ring `stroke-dot-outline`
- **on glass:** `color-text-secondary`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§2, §4). Label 'Your overview'; status names what is counted ('Plans this week', 'Waiting for your approval'); value is a real count. Never a personal score. Mark examples as sample data.

## Figma

 Component `OverviewCard`: Size × Treatment × Action. Auto Layout vertical, Fill × Hug, padding 20, gap 16; header row horizontal space-between.
