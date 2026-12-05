# SegmentedControl

Compact switch between 2–4 modes or ranges, with a sliding ink thumb.

**Source.** PDF: Type / Speak switch with dark thumb. Added: sizes, icon-only, full width, disabled option, view vs value modes. Dec 2026: fix for the highlight at z-index −1 disappearing inside white cards; quiet filter row and floating glass variants with counts.

**Anatomy.** Sunken track → sliding thumb → options (icon · label).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `options` | List | 2–4: value, label, icon, iconOnly, disabled |
| `size` | Variant | sm 28 · md 36 · lg 44 (inner option height; track adds 8) |
| `fullWidth` | Boolean |  |
| `mode` | Variant | value (radiogroup) · view (tablist) |
| `treatment` | Variant | default · quiet (`pp-seg--quiet`, filter row) · glass (`pp-seg--glass`, floating) |
| `count` | Number | Optional per option (`pp-seg__count`), tabular |

## States

Current = ink fill (`color-current-bg` / `color-current-fg`) plus medium weight, exposed as `aria-current` or `aria-selected`. The thumb slides between options in 200ms (none with reduced motion).

**Dec 2026.** Fix: the thumb is at z-index 0 and the options at 1, so the highlight no longer slips behind a white card. Quiet: no track or thumb, 36px options, hover `color-list-hover`, chosen `color-list-selected` with primary text. Glass: `color-surface-glass` with blur, glass edge and shadow. Counts are 12px tertiary, inherited at 72% on the chosen option.

## Responsive

Hug by default; fullWidth on mobile forms and sheets. More than 4 options or long labels → use Tabs.

Quiet rows can scroll sideways on phones; keep labels short.

## Accessibility

- Value mode: `role=radiogroup` + `aria-checked`. View mode: `role=tablist` + `aria-selected`.
- Arrow keys move and select; one tab stop.
- Icon-only options need a label.
- Counts are part of the option's name ('Unread 3'); keep them in the button so they are read.

## Tokens

- **track:** `color-surface-sunken`, `radius-full`
- **thumb:** `color-current-bg`, `color-current-fg`, `shadow-sm`
- **rest:** `color-text-secondary`
- **quiet:** `color-list-hover`, `color-list-selected`, `size-control-sm`
- **glass:** `color-surface-glass`, `blur-sm`, `shadow-glass`, `color-border-glass`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§6). Short parallel labels ('Type', 'Speak'; 'Day', 'Week', 'Month').

## Figma

 Component `SegmentedControl` with Options (2/3/4) × Selected index × Size. Track Auto Layout horizontal, padding 4, gap 0, radius full. Thumb = the selected option's fill (Figma can't slide it; use Smart Animate between Selected variants).

## v2 materials

Track `gradient-cream` with a hairline edge; thumb `gradient-dark`.
