# ConfirmationCard

The finished result: what Pippa did, said once, with a way back. One card for a booking, a wrapped plan and a sent draft.

**Source.** Added Dec 2026. Merges PR #19 rooms on mobile `rk-booked` + `rk-viapippa` (`app/rooms.js` 779–785, 1018: check, "Booked · Mon 7 Dec", the time large, "Design walkthrough · 30 min", "Booked with your Pippa"), PR #17 planning `gap-bundle` (`app/app.js` 546–563: "Planned", "You’re all set", a tick · part · value receipt, Show details) and PR #18 rooms `rm-mvpw__sent` ("Sent to the room" with a check). Replaces all three. The 1.5px validated ring and the 28px check disc come from PR #19 (most recent); the receipt rows from PR #17. Undo and Add to calendar are new here (the audit asks for them).

**Anatomy.** Check disc (28px, validated, pops in) → overline ("Booked · Mon 7 Dec" / "Planned" / "Sent to the room") → big value (`t-display-sm`: "11:00", "You’re all set") → title ("Design walkthrough · 30 min") → provenance (Pipon + "Booked with your Pippa", assistant colour) → optional receipt (tick · part · value) → actions (Undo, Add to calendar, Show details).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `variant` | Variant | booking (default) · plan (receipt) · sent (draft) |
| `state` | Variant | done (default) · moved · cancelled (proposal) |
| `overline` | Text | "Booked · Mon 7 Dec", "Planned", "Sent to the room" |
| `value` | Text | "11:00", "You’re all set", the recipient for a sent draft |
| `title` | Text | "Design walkthrough · 30 min" |
| `via` | Text | "Booked with your Pippa" (optional) |
| `receipt` | Instance swap | Rows: part · value (plan variant) |
| `actions` | Instance swap | Undo · Add to calendar · Show details (text buttons); plan: primary first |

## States

| State | Look |
|---|---|
| Done | Validated ring (1.5px, 55% `color-validated-solid`), solid check disc. Card rises in (10px, `ease-spring`), the check pops (`ease-pop`) |
| Moved (proposal) | Overline "Moved · Tue 8 Dec" with an ink "Updated" tag, the new value, the old one struck through ("Mon 7 Dec, 11:00") |
| Cancelled (proposal) | Neutral ring, an × in a sunken disc, the value struck through. No green |

## Responsive

Max 440px; full width on phones (600px and below), where the text buttons get a taller hit area (44px). The receipt keeps three columns at every width; long part names wrap.

## Accessibility

- The card is a `section` with an `aria-label` that reads the result in one go: "Booked, Mon 7 Dec. 11:00. Design walkthrough, 30 min".
- The check disc, ticks and Pipon are decorative; the overline says the state in words ("Booked", "Cancelled", "Moved").
- When the card replaces a Book or Send button, move focus to the card (or its first action) and announce the overline through the surrounding chat's live region.
- Undo is a real button and stays available for as long as the action can be reversed; say so if it can't ("Can’t undo: everyone has been told").
- Reduced motion: no rise, no pop.

## Tokens

- **card:** `color-surface-raised`, `color-validated-solid` (ring), `radius-md`, `space-3`, `space-4`
- **check:** `color-validated-solid`, `color-text-inverse`, `radius-full`
- **text:** `t-overline`, `t-display-sm`, `t-body-sm`, `color-text-primary`, `color-text-secondary`, `color-text-tertiary`
- **provenance:** `color-assistant-fg`, `t-label-sm`
- **receipt:** `color-validated-bg`, `color-validated-fg`, `color-border-subtle`, `stroke-hairline`
- **states:** `color-border-default`, `color-surface-sunken` (cancelled), `color-text-primary` / `color-text-inverse` (ink Updated tag)
- **motion:** `duration-slow`, `ease-spring`, `ease-pop`

## Copy

Source of truth: `pippa-voice-and-tone.md`. Overline: "<What> · <day>" ("Booked · Mon 7 Dec", "Moved · Tue 8 Dec", "Cancelled · Mon 7 Dec"), or "Planned", "Sent to the room". Provenance names who did it: "Booked with your Pippa", "Sent with your Pippa". Plan: "You’re all set" + "Dinner in Lisbon is planned. Send it on, or let me remind you." Actions are verbs: Undo, Add to calendar, Show details.

## Figma

Component set `ConfirmationCard`: Variant × State. Receipt row as a sub-component.

## Files

- `css/components/confirmation-card.css` (in `pippa.css`). Uses Button (ghost, sm; primary on the plan receipt). The provenance Pipon is the PiponThinking symbol drawn static at 14px.
