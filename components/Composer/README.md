# Composer

The message composer. **It is the only input with a filled background**: every other field (TextField, TextArea, Select, SearchField, Listbox) is flat white with an ink hairline, so the place where you talk to Pip stands apart.

Text input for talking to Pip, with a voice switch and suggestion chips. One component for Pippa conversations and Messages: the same markup with different actions and placeholder.

**Source.** PDF: 'What's on your mind?' composer with mic and send, and Reflect / Plan / Explore chips. Dec 2026, building on Iulia's compact Composer (PR #2): lead slot with a plus / attach menu, attachment tiles, recording state with Waveform (reskin `rk-recorder`), one voice ↔ send button and the trailing Pippa button (PR #19 `rm-mc`, round 5), private tone (PR #19 `rk-mc__pvt`, `is-private`), context label above the box (spaces `wx-glabel`). Where PR #19 swaps voice → send on focus, the DS swaps on text so voice stays reachable; add `is-typing` for the focus behaviour.

**Anatomy.** Sunken rounded box, one compact row: [lead: attach · emoji ghost IconButtons] → auto-growing textarea → [bar: voice tonal IconButton] · send primary IconButton → suggestion chips below. The keyboard hint stays linked to the textarea but is only shown in the stacked layout. Dec 2026: [context label] → [private pill] → row: box ([attachments row] · [lead: plus + menu] · textarea · [bar: voice ↔ send, or Pippa]) · [Pippa button].

## Properties

| Property | Figma type | Values |
|---|---|---|
| `placeholder` | Text |  |
| `suggestions` | List | label, icon, prompt |
| `onSubmit / onVoice` | Events |  |
| `hint` | Text | Linked with `aria-describedby`; visible in stacked only |
| `lead` | Slot | Slot: plus (opens an attach menu above, `pp-popover--top`), or attach + emoji (ghost IconButton sm) |
| `voice` | Boolean | Voice IconButton; off in Messages |
| `layout` | Variant | compact (default) · stacked (`pp-composer--stacked`) |
| `sending` | Boolean | Send shows `is-loading` + `aria-busy` |
| `attachments` | Slot | Tiles across the top of the box (`pp-composer__attachments`, image 64px or file), each with a remove button |
| `recording` | Boolean | `pp-composer--recording`: dot, `role="timer"` time, Waveform sm live, Cancel, Finish |
| `action` | Variant | separate (default) · swap (`pp-composer--swap`: one place, Speak when empty, Send with text) |
| `pippa` | Variant | none · split (`pp-composer__row`, beside the box) · inside (in the bar, 36px) |
| `tone` | Variant | default · private (`pp-composer--private` + `pp-composer__private` pill) |
| `context` | Text | Label above the box, e.g. "Draft for Design team"; assistant green or `--quiet` |

## States

Focus raises the box with the focus ring. Send is disabled until there's text. Enter sends, Shift + Enter adds a line. Send: enabled (primary), hover, focus ring, disabled (no text), loading (`is-loading`, `aria-busy="true"`, spinner; Enter does nothing while sending). Behaviour: `js/composer.js` (events `pp:change`, `pp:submit`).

**Dec 2026.** Swap: `[data-composer-voice]` shows while the textarea is empty (`:placeholder-shown`, so it needs a placeholder), `[data-composer-send]` once there is text; each pops in (120ms, off with reduced motion). Pippa button: assistant-solid pill with the Pipon and 'Pippa'; while there is text (or `is-typing`) the name collapses to the mark (200ms). Private: assistant-bg fill, assistant ring and assistant send; the pill reads 'Only you will see Pippa's answer. The room won't see your question'. Recording: assistant-bg box, pulsing dot (off with reduced motion). Attachments: the box wraps and the tiles scroll sideways.

## Responsive

One row, about 58px (8px padding around a 40px line; buttons are 36px). Grows with the text to 8 lines (`space-8` × 6 = 192px of text), then scrolls inside; the buttons stay on the bottom line. Up to 720px wide on desktop, centred in its column; full width on phones.

Text is 16px on phones too (iOS zooms below 16px). On phones use the split Pippa button (PR #19): the box keeps plus and one voice/send button. 36px buttons in the box keep a 44px hit area on touch.

## Accessibility

- Visually hidden label; keyboard hint linked with `aria-describedby`.
- Chips fill the box rather than sending, so people stay in control.
- Pippa button: `aria-label="Ask Pippa privately"`; the visible name may collapse, the label stays.
- Private pill is `role="status"`, announced once when the tone switches on.
- Remove buttons name the file ('Remove Venice itinerary.pdf'); the attachment row has `aria-label="Attachments"`.
- Recording is a `role="group"` ('Voice recording'): Esc cancels, focus moves to Finish, the time is `role="timer"`.

## Tokens

- **box:** `color-surface-sunken`, `color-surface-raised`, `color-focus-ring`, `radius-lg` (stacked: `radius-xl`), `space-1`, `space-2`, `space-10`
- **text:** `body-lg`, `color-text-tertiary`
- **pippa / private:** `color-assistant-solid`, `color-assistant-on-solid`, `color-assistant-bg`, `color-assistant-fg`, `color-assistant-border`, `color-focus-halo`
- **attachments:** `radius-sm`, `space-16`, `color-surface-raised`, `color-surface-inverse`
- **motion:** `duration-fast`, `duration-base`, `ease-standard`
- **lead:** `color-list-hover`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§12). Placeholder 'What's on your mind?'. Suggestions fill the box; they never send on their own. Dec 2026: Private pill: 'Only you will see Pippa's answer. The room won't see your question'. Context label: 'Draft for Design team'. Pippa button: 'Pippa' (label 'Ask Pippa privately'). Recording buttons: 'Cancel recording', 'Finish recording'.

## Figma

 Component `Composer`: Layout (compact/stacked) × State (empty/typing/focus/sending) × Lead × Voice × Suggestions. Compact box: horizontal Auto Layout, align bottom, padding 8, gap 4, radius lg, min height 58. Stacked: vertical, padding 12/12/12/16, radius xl.

## v2 materials

Input box `gradient-input` with `color-border-subtle`: the only use of `gradient-input` in the system.
