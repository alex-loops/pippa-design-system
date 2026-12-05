# ChatMessage

One message in a conversation: incoming or outgoing bubble, runs from one sender, time, attachments, voice note, the app it went through and its sources, the ⋯ actions, mentions, and Pippa's private answer.

**Source.** Added Dec 2026. App reskin main `gap-msg` (`app.js` Message, `app.css` "gap-msg"), Rooms on mobile PR #19 `rk-pvt`, `rk-at` (private answers and mentions, `rooms-mobile.css`), Planning PR #17 `gap-msg__via--footer` and `gap-msg__sources`. Replaces `gap-msg`, `.r-bubble` and `rk-pvt`.

Where the prototypes disagree: the reskin's incoming bubble is flat canvas; here it is raised with a hairline, the same bubble PiponThinking already uses, so Pippa's thinking state and her reply match. Outgoing keeps the reskin's muted sage (a 35% mix of `color-surface-accent` into the raised surface, so dark mode follows). Grouped corners on runs are new: the prototypes used one radius for every bubble. The private question's via line keeps PR #19's copy ("Only you can see this").

**Anatomy.** `[name]` (groups, first of a run; avatar beside the first bubble) → body: bubble (text, quote, attachments, card, via line, sources) + actions slot beside its top edge → meta row (time · Reactions), 4px apart on the bubble's edge. The private answer swaps the name for an assistant row: Pipon disc · "Pippa" · "Only you can see this" pill.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `direction` | Variant | incoming (default) · outgoing (`.pp-msg--out`) |
| `run` | Variant | single (default) · first · mid · last (`.pp-msg--run-*`) |
| `content` | Variant | text · files (`.pp-msg__bubble--files`) · voice (`.pp-msg__voice`) · card (`.pp-msg--card`) |
| `private` | Variant | none · answer (`.pp-msg--private`) · question (`.pp-msg--private-ask`) |
| `showName` | Boolean | groups, first of a run |
| `avatar` | Boolean | `.pp-msg--avatar` reserves the column; the Avatar (sm, 32px) only on the first of a run |
| `showTime` | Boolean | last of a run, or before a pause of 5+ minutes |
| `via` | Text | "Asked {app}" · "via {app} · picked by you/Pippa" · footer "via A, B and C" |
| `sources` | Instance swap | short links joined by " · " |
| `reactions` | Instance swap | Reactions (people's conversations only) |
| `reacts` | Boolean | adds React (smiley) beside ⋯; widens the side column to 80px |

## States

| State | What changes |
|---|---|
| rest | Actions slot hidden (opacity 0, still focusable). |
| hover / focus within | Actions slot shows. No layout shift. |
| open (`.is-open`, or an expanded menu) | Actions slot stays while its menu or the reaction bar is open; on touch a 500ms long press opens it. |
| playing (voice) | `.is-playing`: bars turn ink, the button becomes Pause (`aria-pressed="true"`). |
| hidden time | Not under the bubble, but in a `.pp-vh` span and in the actions button's name ("Message actions, 09:41"). |

## Responsive

The column is `min(560px, 100% − 48px)` so the ⋯ button always fits beside the widest bubble (80px with React). Private and card messages take up to 560px, and the full width at 600px and below. Touch (`hover: none`): no smiley (the long press opens reactions with the menu), and the bubble doesn't start text selection on long press.

## Accessibility

- The thread is `role="log"` (ChatThread). Where the sender's name isn't shown, start the bubble with a hidden "Maya Torres: " (`.pp-vh`).
- Actions: icon buttons named with the time ("React, 09:41", "Message actions, 09:41"), `aria-haspopup`, `aria-expanded`. They stay in the tab order while hidden, and show on focus.
- Voice note: the play button is named with the duration; the Waveform is `aria-hidden`.
- Private: the pill is visible text, never colour alone; the eye-off icon is decorative.
- Mentions are text with weight 600 (not colour alone); Pippa's colour is an extra cue.
- Focus rings use `color-focus-ring`. Reduced motion: no fade on the actions slot.

## Tokens

- **bubble:** `color-surface-raised`, `color-border-subtle`, `stroke-hairline`, `radius-md`, `radius-xs` (run corners), `space-2`, `space-3`
- **outgoing:** `color-surface-accent` mixed into `color-surface-raised`
- **meta:** `color-text-secondary` (name), `color-text-tertiary` (time), `space-1`, `space-2`
- **attachments:** `color-surface-sunken`, `radius-sm`, `size-control-md`
- **actions:** `size-control-sm`, `size-icon-sm`, `color-list-hover`, `duration-fast`, `ease-standard`
- **private:** `color-assistant-bg`, `color-assistant-border`, `color-assistant-solid`, `color-assistant-on-solid`, `color-assistant-fg`, `shadow-sm`, `radius-lg`, `stroke-control` (question's dashed edge)
- **mention:** `color-text-primary`, `color-assistant-fg`

## Copy

Source of truth: `pippa-voice-and-tone.md`. As written in the prototypes: "Only you can see this", "Asked Next Dry Spell", "via Next Dry Spell · picked by Pippa", "via Pippa Web Search, Flight Time and Next Dry Spell", "Voice message". Source labels are short names (a domain or app), joined by " · ". Times in 24-hour "09:41".

## Figma

Component set `ChatMessage`: Direction × Run × Content × Private. Slots for quote, card, attachments and Reactions; booleans for name, avatar, time, via, sources.

## Files

- `css/components/chat-message.css` (in `pippa.css`). Uses Avatar, IconButton, Waveform (`pp-wave--sm`), ReplyQuote and Reactions.
