# ButtonGroup

Lays out related buttons with consistent spacing, alignment and mobile stacking.

**Source.** PDF: the three-button hero trio (relabelled Explore / New plan / How it works) and the 'Save to calendar / Edit' pair. Added: alignment and stack-on-mobile behaviour.

**Anatomy.** Container → 2–3 buttons, primary last in horizontal layouts (first when stacked).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `orientation` | Variant | horizontal · vertical |
| `align` | Variant | start · center · end · between |
| `stackOnMobile` | Boolean | Default true: below 480px stacks full width, primary on top |
| `label` | Text | Group name for screen readers |

## States

None of its own.

## Responsive

Horizontal wraps when space runs out. With `stackOnMobile`, below 480px buttons stack in reverse order so the primary sits on top and fills the width.

## Accessibility

- Max one primary per group.
- Order in the DOM matches reading order; visual reversal on mobile keeps focus order logical (primary is last in DOM, first visually).

## Tokens

- **gap:** `space-3`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§5). One primary. The safe alternative is always present and named: 'Cancel', 'Not now', 'Keep plan'.

## Figma

 Component `ButtonGroup` with Orientation variant. Auto Layout horizontal (wrap on) or vertical, gap `space-3`, Hug (Fill when vertical). Children are Button instances.
