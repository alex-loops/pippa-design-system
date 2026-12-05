# Chip

Compact pill for filtering, quick suggestions or removable entries.

**Source.** PDF: suggestion chips (Reflect, Plan, Explore) and selectable pills (Students, Builders, Creators; filters such as Nearby, Open now). Added: removable input chip, sizes.

**Anatomy.** Pill → [check, filter selected only] → [icon] → label → [remove button].

## Properties

| Property | Figma type | Values |
|---|---|---|
| `kind` | Variant | filter · suggestion |
| `selected` | Boolean | Filter only |
| `size` | Variant | sm 36 · md 44 |
| `icon` | Instance swap | Optional leading icon |
| `onRemove` | Boolean (removable) | Adds the × button |
| `state` | Variant | default · hover · focus · disabled |

## States

Filter selected = lilac fill, check mark, medium weight, `aria-pressed=true`. Unselected: ink hairline; hover sunken; focus ring; disabled subtle border and disabled text. Selected: hover keeps the lilac and gains a `color-selection-fg` edge; disabled loses the lilac. Filters never use the ink fill of primary actions. Suggestion chips perform an action and are never selected.

## Responsive

Chip rows wrap; on narrow screens a single row may scroll horizontally with edge fade (pattern in stage 3b).

## Accessibility

- Selection never relies on lilac alone: the check mark and weight change.
- Remove control has its own label ('Remove Lunch') and is keyboard reachable.

## Tokens

- **filter:** `color-border-strong`, `color-selection-bg`, `color-selection-fg`
- **suggestion:** `color-action-secondary`, `color-action-secondary-hover`
- **remove:** `color-state-hover`
- **shape:** `radius-full`, `size-control-sm`, `size-control-md`
- **type:** `body-compact`, `body-md`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§5, §6). Filter chips are short filters ('Nearby', 'Open now'). Suggestion chips are short prompts ('Reflect', 'Plan'). Remove buttons say what they remove: 'Remove Lunch'.

## Figma

 Component set `Chip`: Kind × Selected × Size × State, booleans Icon / Removable. Auto Layout horizontal, Hug × Fixed 36/44, padding H 14 (10 when selected, to fit the check), gap 6, radius full.

## v2 materials

Suggestion chips are cream gloss with `shadow-soft`; a selected filter chip is `gradient-lilac` with a white edge.
