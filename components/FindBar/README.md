# FindBar

Search inside a chat: the DS SearchField, a counter ("2 of 7"), up / down and close. Inline in the chat header on desktop, compact on phones.

**Source.** Added Dec 2026. The app reskin's in-chat search (`alex-loops/pippa-app-reskin`, main, PR #12 "in-chat search"): `FindField`, `FindNav` and `useChatFind` in `app/app.js` (~788–915) and `gap-find*` / `gap-findbar` in `app/app.css` (414–470). One component for every open conversation (direct and group chats in Messages, chats with Pippa). Replaces the hand-built `gap-find` styles.

**Anatomy.** Group (`role=group`, "Search this chat") → SearchField (search icon · input · Clear) → counter → up / down ghost IconButtons → close ghost IconButton (inline) or Cancel ghost Button (compact). In the thread: every match is `mark.pp-hit`; the current one adds `.is-current`; the message holding it flashes once (`.pp-found`).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `layout` | Variant | inline (in the header) · compact (header row + results bar) |
| `query` | Text | What's typed |
| `count` | Number | Matches |
| `current` | Number | Which match is current (1 = newest) |

## States

| State | Counter | Arrows |
|---|---|---|
| Open, nothing typed | (empty, slot kept) | both disabled |
| Several matches | "2 of 7" (1 is the newest) | up disabled on the oldest, down disabled on the newest |
| One match | "1 match" | both disabled (compact: arrows left out) |
| No matches | "No matches" | both disabled |

A disabled arrow shows the glyph only, faded (`color-text-disabled`, no fill), since a disabled fill reads as pressed in a row of ghost buttons. Opening a search jumps to the newest match.

## Responsive

- **Inline** (desktop, while the chat panel is 40em or wider): the field takes the header's width (at least 200px) between the avatar and the controls; the chat's name steps aside (still read by screen readers). The counter has a fixed slot as wide as "No matches", so the field and arrows never move.
- **Compact** (phones and narrow panels): the header becomes one 60px row, field + Cancel. The results bar (counter, and up / down when there's more than one match) takes the composer's place; the composer is only hidden, so an unsent draft is kept. With the on-screen keyboard open the bar sits right above it (the app sets a keyboard inset from the visual viewport).
- The SearchField's Clear button gets a 44px touch area on coarse pointers; the arrows and close are 44px.

## Accessibility

- The bar is `role="group"` with `aria-label="Search this chat"` (the compact results bar: "Search results").
- The input: `type="search"`, `aria-label="Search this chat"`, `enterkeyhint="search"`, `aria-keyshortcuts="ArrowUp ArrowDown"`.
- The visible counter is `aria-hidden`; a visually hidden `role="status"` says it once: "2 of 7 matching messages", "1 match", "No matches".
- Keys, from the field or any control: ↑ older match, ↓ newer (stopping at each end); Enter older, Shift + Enter newer (on touch, the keyboard's Search key just puts the keyboard away); Escape closes, like close and Cancel. When an arrow reaches its end and is disabled, focus moves to the other arrow instead of being lost.
- Closing returns focus to the search icon that opened it, and the last match found stays in view.
- Arrow labels: "Previous match (older)", "Next match (newer)"; close: "Close search", with a Tooltip on desktop.
- Highlights are never colour alone in meaning: the counter and status say where you are. Reduced motion: no flash.

## Tokens

- **bar:** `space-1`, `space-2`, `space-3`, `space-4`, `size-control-md`, `size-target-min`
- **counter:** `t-label-md`, `color-text-secondary` (tabular figures)
- **arrows:** Button ghost md; disabled `color-text-disabled`
- **results bar:** `color-surface-default`, `color-border-subtle`, `stroke-hairline`
- **highlight:** `color-highlight` (every match), `color-highlight-current` (current, 2px spread), `color-surface-raised` (flash mix), `ease-standard`

## Copy

As written in the reskin: placeholder and label "Search this chat"; counter "2 of 7", "1 match", "No matches"; status "2 of 7 matching messages"; "Previous match (older)", "Next match (newer)", "Close search", "Clear search", "Cancel".

## Figma

Component `FindBar`: Layout (inline · compact) × Result (empty · several · one · none). Horizontal Auto Layout, gap 4; SearchField Fill; counter slot fixed width. `FindResultsBar` for compact. Text style `Highlight` / `Highlight current` for marks.

## Files

- `css/components/find-bar.css` (in `pippa.css`), using `field.css` (SearchField) and `button.css`. Demo with live search over a sample thread: `components/FindBar/index.html`.
