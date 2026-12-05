# DraftCard

Something Pippa wrote for you to send: who it's for, the text, Edit or Send. Nothing goes until you send it.

**Source.** Added Dec 2026, from PR #18 rooms: `rm-pass` (the draft in the room's Whisper, `app/rooms.js` ~389) and `rm-mvpw__draft` / `rm-mvpw__sent` (the draft in Pippa's private chat, ~655). Replaces both. The prototype's 16px radius becomes `radius-md`; the frosted glass and aura of the first version are left out (the prototype's later "one quiet surface" pass).

**Anatomy.** Card → overline ("Draft for Design team", `t-label-sm`, secondary) → draft text (`t-body-md`) → actions, right-aligned (Edit, ghost · Send, primary). Sent: the text steps back and a validated line ("Sent to the room" with a check) replaces the actions.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `recipient` | Text | "Design team" (a room, a person or a group) |
| `text` | Text | The draft |
| `sendLabel` | Variant | Send (inside the room) · Send to the room (from a private chat) |
| `state` | Variant | draft (default) · sent |

## States

| State | Look |
|---|---|
| Draft | `color-surface-default`, hairline border, `radius-md`. Arrives with a short rise (10px, `ease-spring`) |
| Pressed | Buttons scale to 97% |
| Sent | Text in secondary; "Sent to the room" in `color-validated-fg` with a check that stamps in (`ease-pop`); a small settle |

## Responsive

Max 440px; full width on phones (600px and below), where the buttons get a 44px hit area. Long drafts wrap; line breaks in the draft are kept.

## Accessibility

- The card is `role="group"` labelled "Draft for Design team".
- Edit opens the text in the composer (or an inline TextArea) with focus in it; Send sends and moves focus to the "Sent to the room" line (make it focusable with `tabindex="-1"`), so the result is read.
- The check is decorative; the words say it was sent.
- Reduced motion: no rise, settle or stamp.

## Tokens

- **card:** `color-surface-default`, `color-border-subtle`, `stroke-hairline`, `radius-md`, `space-2`, `space-3`, `space-4`
- **text:** `color-text-primary`, `color-text-secondary`
- **sent:** `color-validated-fg`, `size-icon-sm`
- **motion:** `ease-spring`, `ease-pop`

## Copy

Source of truth: `pippa-voice-and-tone.md`. Overline: "Draft for <recipient>". Actions: "Edit", "Send" / "Send to the room". Sent: "Sent to the room". The draft is in your voice, not Pippa's.

## Figma

Component set `DraftCard`: SendLabel × State.

## Files

- `css/components/draft-card.css` (in `pippa.css`). Uses Button (ghost and primary, sm). After sending, the chat can show a ConfirmationCard (sent) instead.
