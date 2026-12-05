# AssistantActivity

What Pippa (or the Room Agent) is doing while you wait: one component for every working state, from a single status line to a list of steps running at once. Built on PiponThinking.

**Source.** Added Dec 2026. Merges three prototype versions into one: PR #17 planning `gap-activity` (`app/app.js` 219–271, `app/app.css` ~1216: free-text status, step list, quiet variant, ", still working…"), PR #18 rooms `rm-steps` (`app/rooms.js` ~305: a Pipon per running row, a check per finished row) and PR #19 rooms on mobile `rk-act` (`app/rooms.js` ~757: 20px marks, the Room Agent's mark while it works). Replaces `gap-activity`, `rm-steps` / `rm-step__think` and `rk-act`. Where they disagreed: rows take their own mark (PR #18/#19, the most recent), finished rows keep their subject in tertiary text (PR #17), and the check on finished rows is optional (PR #17 has none, PR #18/#19 have one).

**Anatomy.**
- **Line:** the PiponThinking bubble (`.pp-thinking`) → Pipon (26px) → one line of free text → a visually hidden status.
- **Steps:** a bubble (or bare, inside a card) → list of rows. Each row: lead cell (20px: running Pipon, validated check, Room Agent mark, or empty) → text. The last row can be the composing line ("Putting your trip together…").
- **Quiet:** 20px Pipon → one 13/18 tertiary line. No bubble.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `layout` | Variant | line (default) · steps · quiet |
| `state` | Variant | reading · understanding · writing (the Pipon motion; per row in steps) |
| `text` | Text | Pippa's status in her words ("Checking flights from Bucharest…") |
| `slow` | Boolean | Adds ", still working…" in place of the ellipsis |
| `rows` | Instance swap | Step rows: running · done · done + check · agent |
| `actor` | Variant | pippa (Pipon, default) · room-agent (dashed agent mark with the Reflect glyph) |
| `bare` | Boolean | Steps without a bubble (inside a card, sheet or the room) |
| `compact` | Boolean | Steps at 13/18 (cards, sheets, the room) |

## States

| State | Look |
|---|---|
| Running row | Primary text with the Pipon (understanding motion) and an ellipsis: "Looking up airport transfers…" |
| Finished row | Tertiary text that keeps its subject: "Airport transfers · 2 bus options"; optional validated check (green disc) |
| Composing | Last row, writing motion: "Putting your trip together…" |
| Still working | A stage past ~4s: "Checking flights from Bucharest, still working…" |
| Room Agent working | Dashed agent mark that breathes (1.6s) instead of the Pipon |

**When it shows:** reading as soon as a message is sent; one line while one thing runs; the list only when several run together; the composing row once every step is done and the answer is still being written. Then Pippa's reply replaces it in the same place. Rows rise in (4px, `duration-base`); the check pops (`ease-spring`).

## Responsive

The line bubble hugs its text. The steps bubble hugs its longest row on wide screens and takes the column width on phones (600px and below), so long rows wrap.

## Accessibility

- One live region per instance: `.pp-vh` with `role="status"` and `aria-live="polite"`. Put only the latest change in it ("Airport transfers · 2 bus options"), not the whole list, so each change is announced once. The visible line is `aria-hidden` in the line layout (the hidden copy is what's read); in steps the list stays readable.
- Quiet has no live region: it sits under a question, and the question keeps the attention.
- Marks, checks and the agent mark are decorative (`aria-hidden`); a row's state is in its words.
- Reduced motion: rows appear without rising, the check without the pop, the agent mark stays still; the Pipon fades gently (as PiponThinking).

## Tokens

- **bubble:** `color-surface-raised`, `color-border-subtle`, `stroke-hairline`, `radius-lg`, `radius-xs`, `space-2`, `space-3`, `space-4`
- **rows:** `color-text-primary` (running), `color-text-tertiary` (done), `size-icon-md`, `font-text`
- **check:** `color-validated-bg`, `color-validated-fg`, `radius-full`
- **agent mark:** `color-border-strong` (dashed), `radius-xs`, `color-text-primary`
- **motion:** `duration-base`, `duration-slow`, `ease-standard`, `ease-spring`

## Copy

Source of truth: `pippa-voice-and-tone.md`. Running rows say what Pippa is doing, in the present, with the ellipsis character: "Checking flights from Bucharest…", "Looking up airport transfers…", "Asking each member’s Pippa for free times…". Finished rows say what was found, subject first: "Airport transfers · 2 bus options", "Your calendar checked", "Ines hasn’t shared any times". Composing: "Putting your trip together…" / "Putting your evening together…". Slow: ", still working…".

## Figma

Component set `AssistantActivity`: Layout × State × Actor, with a `Step` sub-component (running / done / done + check / agent). The Pipon motion is documented in PiponThinking.

## Files

- `css/components/assistant-activity.css` (in `pippa.css`), on top of `css/components/pipon-thinking.css`.
- The agent mark is drawn here until Avatar ships its agent (dashed) variant; then swap it for Avatar xs agent.
