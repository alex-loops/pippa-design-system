# PlanFlow

A day plan as a timeline of stops that people can reorder, edit and extend.

**Source.** PDF: node-flow planner 'A day in London' (Gallery, Lunch, Walk, add a stop).

**Anatomy.** Title · rename → ordered list of stops (node · time · title · note · options menu) → 'Add a stop'.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `stops` | List | time, title, note, icon, status (done/next) |
| `editable` | Boolean |  |
| `title` | Text |  |

## States

Done: sage node with check. Next: ink node (Current). Per-stop menu: edit, move earlier/later, remove.

## Responsive

Single column at all sizes; long titles wrap.

## Accessibility

- Ordered list; status announced ('(next)', '(done)').
- Reordering via menu so it works without drag.

## Tokens

- **nodes:** `color-surface-default`, `color-surface-accent`, `color-current-bg`, `color-current-fg`
- **line:** `color-border-default`
- **add:** `color-border-strong`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§4, §11). Stops have a time, a name and an optional short note ('Quiet until noon'). Status is spoken: '(next)', '(done)'.

## Figma

 Component `Stop`: Status (upcoming/next/done) × Note. Horizontal Auto Layout: node 44 + card (Fill, min 56, radius full). `PlanFlow` vertical, gap 0, connector line as an absolute 2px layer.
