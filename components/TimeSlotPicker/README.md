# TimeSlotPicker

Times that work, as cards side by side: a number that turns into a check when you pick one, the day as an overline, the time large. Pippa and the Room Agent use it to offer meeting times.

**Source.** Added Dec 2026. Rooms on mobile + scheduling, PR #19 (`alex-loops/pippa-app-reskin`, branch of #18): `Slots` in `app/rooms.js` (768–778) and `rk-slots` / `rk-slot*` in `app/rooms-mobile.css` (207–266). It takes the "passes" look from the planning feature (PR #17: a quiet index that becomes a sage check). Round 10 (4 Dec) put the times side by side, 1 2 3, with no names; that is the version kept here (the earlier stacked list with "who" on the right is dropped). Busy, conflict and partial states, day grouping, More times and roving focus are new, from the Dec 2026 audit (row 12).

**Anatomy.** Radio group (or list) → cards in a 3-column grid → each card: number disc (tabular; a check when picked) · day overline ("Mon 7") · time (`t-display-sm`, "11:00") · optional note (Busy, a clash, "Works for 3 of 4") · optional avatars of who's missing. Optional day headers group the cards; an optional More times ghost Button sits under the group, outside it.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `slots` | List | id, day ("Mon 7"), time ("11:00"), state, note, missing (people) |
| `value` | Text | id of the picked slot, or none |
| `readOnly` | Boolean | true: `role=list`, cards not interactive (the Room Agent's answer in the room) |
| `slot.state` | Variant | default · busy · conflict · partial |
| `groupByDay` | Boolean | Day headers ("Monday 7 December"); cards drop the day overline |
| `more` | Boolean | Shows the More times button |
| `label` | Text | Accessible name of the group, default "Times that work" |

## States

| State | Look |
|---|---|
| Default | `color-surface-default`, hairline `color-border-subtle` ring + `shadow-sm`, number disc ringed in `color-border-default`, `color-text-tertiary` |
| Hover | `color-list-hover` over the card |
| Focus | 2px `color-focus-ring`, 2px offset |
| Selected | 1.5px `color-validated-solid` ring, `shadow-md`, lifted 2px; the disc fills `color-validated-solid` and shows a check (pops in with `ease-pop`) |
| Busy / unavailable | `aria-disabled`, `color-surface-sunken`, text `color-text-disabled`, the time struck through, note "Busy". Not pickable; the arrow keys skip it |
| Conflict | Pickable. Note with a warning glyph (`color-feedback-warning-fg`) in ink: "Clashes with Design sync" |
| Partial | Pickable. Note "Works for 3 of 4" and xs avatars (20px) of who's missing; their names in a visually hidden line |
| Read-only | `role=list` / `listitem`, no hover or focus |

Green means validated: only the picked card (and the booked result after it) uses the validated colours. Changes and warnings stay in ink.

## Responsive

Three across at every width (the cards are small enough for a 390px phone); below 340px, two across. On phones the padding tightens and the time drops to 20/26. The whole card is the touch target (always ≥ 44px).

## Accessibility

- Interactive: the grid is `role="radiogroup"` with `aria-label="Times that work"`; each card is a `<button role="radio" aria-checked>`.
- **Roving tabindex:** only one card is in the tab order (`tabindex="0"`): the picked one, or the first pickable one when none is picked. ← ↑ / → ↓ move to the previous / next pickable card and pick it (wrapping), Home / End go to the first / last, Space picks. Busy cards are skipped. The demo page has a short, copyable script ("Demo only") that does exactly this.
- The number disc is `aria-hidden` (it is a visual index); each card's name is its day and time, plus its note ("Busy", "Clashes with Design sync", "Works for 3 of 4. Ines Costa can't make it").
- With day headers, the headers are `aria-hidden` and each card carries the day in a visually hidden span, so the radio group only contains radios.
- Busy uses `aria-disabled="true"` (not `disabled`), so screen reader users still hear that the time exists and is busy.
- More times is a normal button after the group, not inside it.
- Reduced motion: no lift, no pop; the ring and check still change.

## Tokens

- **card:** `color-surface-default`, `color-border-subtle`, `shadow-sm`, `shadow-md`, `radius-md`, `space-3`, `space-2`, `size-target-min`, `color-list-hover`
- **number:** `color-border-default`, `color-text-tertiary`, `radius-full`
- **selected:** `color-validated-solid`, `color-text-inverse`, `duration-slow`, `ease-pop`, `duration-base`, `ease-standard`
- **busy:** `color-surface-sunken`, `color-text-disabled`, `color-border-subtle`
- **conflict:** `color-feedback-warning-fg`
- **text:** `t-overline` (uppercase), `t-display-sm`, `t-body-sm`, `t-label-md`, `color-text-primary`, `color-text-secondary`
- **focus:** `color-focus-ring`, `stroke-focus`

## Copy

Day as "Mon 7" (weekday and date, no month in the card; the month goes in the day header or the surrounding sentence). Time as the start only, 24-hour: "11:00". Notes are short and say what it costs: "Busy", "Clashes with Design sync", "Works for 3 of 4". No names on the cards: everyone who answered is in the room anyway (round 10); the missing people show as avatars in the partial state only. The group label is "Times that work".

## Find a time (pattern)

Booking a meeting with the people in a room. Two ways in, same pieces:

- **Via Pippa, privately:** you ask Pippa (in the Whisper or your own chat). Everything until you book is only visible to you.
- **Via the Room Agent, in the room:** someone @mentions the room's agent ("@Design team find 30 minutes next week"). The agent answers in the room with a read-only TimeSlotPicker; picking a time starts your next message ("@Design team book …").

The flow:

1. **Consent** (ApprovalCard, or Pippa's ask with two quick replies). Pippa says what she'll do and who she'll ask, before asking anyone.
2. **AssistantActivity:** a live list of each check, each line quiet with a check once done (the Room Agent's mark instead of the Pipon in the room).
3. **TimeSlotPicker:** the times that work, nothing picked.
4. **Book:** Button, primary, full width. Disabled with "Pick a time" until a card is picked, then "Book Mon 11:00" with a check icon.
5. **ConfirmationCard:** the booked time, shown once, in the room ("Booked · Mon 7 Dec", "11:00–11:30", "Design walkthrough · 30 min"). Pippa's private thread only says it's done.

Copy as written in PR #19 (`PippaSchedule`, `rooms.js` 794–836, and the Room Agent's answers):

| Step | Copy |
|---|---|
| Lead | "I’ll find 30 minutes next week that work for the Design team." |
| Ask (medium weight) | "I’ll ask Maya’s, Sam’s and Ines’s Pippa; only free times are shared. Nothing goes in the room until you book. Go ahead?" |
| Quick replies | "Yes, go ahead" · "Not now" |
| Declined | "OK, I won’t ask. Nothing went to the room." |
| Activity (running → done) | "Checking your calendar" → "Your calendar checked" · "Maya’s Pippa is checking" → "Maya’s Pippa shared free times" · "Sam’s Pippa is checking" → "Sam’s Pippa shared free times" · "Waiting for Ines" → "Ines hasn’t shared any times" |
| Result title | "30 minutes, next week" |
| Result body | "These work for you, Maya and Sam. Ines hasn’t shared any times yet. Pick one to book it." |
| Book button | "Pick a time" (disabled) → "Book Mon 11:00" |
| Booking (activity) | "Checking Mon 7 Dec is still free for everyone" |
| Done (Pippa, private) | "Booked Mon 11:00. It’s in the room and on everyone’s calendar." |
| Room Agent, working | "Asking each member’s Pippa for free times" |
| Room Agent, answer | "Times that work next week for 30 minutes, asked by Alex:" + read-only picker + note "No times from Ines: Ines’s calendar isn’t shared with this room." |
| Room Agent, booked | "Noted: the design walkthrough is set." (working line: "Checking it’s still free for everyone") |

## Figma

Component `TimeSlot`: State (default · selected · busy · conflict · partial) × Interactive (yes · read-only). Vertical Auto Layout, padding 12, gap 2, radius 16; the disc 22px with an 8px gap below. `TimeSlotPicker`: Auto Layout grid, 3 columns, gap 8, optional day header (Label md) per group and a More times ghost Button.

## Files

- `css/components/time-slot-picker.css` (in `pippa.css`). Demo with the roving-tabindex script: `components/TimeSlotPicker/index.html`.
