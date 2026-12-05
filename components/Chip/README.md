# Chip

Compact pill for filtering, quick suggestions or removable entries.

**Source.** PDF: suggestion chips (Reflect, Plan, Explore) and selectable pills (Students, Builders, Creators; filters such as Nearby, Open now). Added: removable input chip, sizes. Dec 2026: `guess` (PR #17 `is-guess`: a detail Pippa assumed), `flat` (PR #17 plan-v3 calm chip) and the quick-reply group (PR #17 `gap-msg__suggest`).

**Anatomy.** Pill → [check, filter selected only] → [icon] → label → [remove button].

## Properties

| Property | Figma type | Values |
|---|---|---|
| `kind` | Variant | filter · suggestion · guess · flat (modifier on any kind) |
| `selected` | Boolean | Filter only |
| `size` | Variant | sm 36 · md 44 |
| `icon` | Instance swap | Optional leading icon |
| `onRemove` | Boolean (removable) | Adds the × button |
| `state` | Variant | default · hover · focus · disabled |
| `group` | Pattern | Quick replies: `pp-chip-group`, `role="group"`, under Pippa's newest message only |

## States

Filter selected = lilac fill, check mark, medium weight, `aria-pressed=true`. Unselected: ink hairline; hover sunken; focus ring; disabled subtle border and disabled text. Selected: hover keeps the lilac and gains a `color-selection-fg` edge; disabled loses the lilac. Filters never use the ink fill of primary actions. Suggestion chips perform an action and are never selected.

**Dec 2026.** Guess (`pp-chip--guess`): dashed 24% ink edge, no fill or shadow; hover `color-list-hover`. Flat (`pp-chip--flat`): no shadow, 60% white fill, 10% ink hairline; hover full white and 18% edge. Quick replies: a wrapping row (8px gap); when a newer message arrives the old group is removed, not disabled.

## Responsive

Chip rows wrap; on narrow screens a single row may scroll horizontally with edge fade (pattern in stage 3b).

Quick replies wrap on phones; keep 2–4 chips of 1–3 words.

## Accessibility

- Selection never relies on lilac alone: the check mark and weight change.
- Remove control has its own label ('Remove Lunch') and is keyboard reachable.
- Guess chips add ', my guess' to the accessible name (`aria-label="2 people, my guess"`), so the dash is never the only signal.
- Quick replies: `role="group"` with `aria-label="Quick replies"`; a tap sends the chip's words as your reply.

## Tokens

- **filter:** `color-border-strong`, `color-selection-bg`, `color-selection-fg`
- **suggestion:** `color-action-secondary`, `color-action-secondary-hover`
- **remove:** `color-state-hover`
- **shape:** `radius-full`, `size-control-sm`, `size-control-md`
- **type:** `body-compact`, `body-md`
- **guess:** `color-text-primary` (color-mix 24 / 36%), `color-list-hover`
- **flat:** `color-surface-raised` (color-mix 60%), `color-text-primary` (color-mix 10 / 18%)
- **group:** `space-2`, `space-1`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§5, §6). Filter chips are short filters ('Nearby', 'Open now'). Suggestion chips are short prompts ('Reflect', 'Plan'). Remove buttons say what they remove: 'Remove Lunch'. Dec 2026: Guess chips show the assumed value only ('2 people'); 'my guess' lives in the accessible name. Quick replies are what you'd say: 'This weekend', 'Pick dates'.

## Figma

 Component set `Chip`: Kind × Selected × Size × State, booleans Icon / Removable. Auto Layout horizontal, Hug × Fixed 36/44, padding H 14 (10 when selected, to fit the check), gap 6, radius full.

## v2 materials

Suggestion chips are cream gloss with `shadow-soft`; a selected filter chip is `gradient-lilac` with a white edge.
