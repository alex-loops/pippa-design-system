# ReplyQuote

What a reply answers: a quote at the top of the reply's bubble (who, and their message in one line), and the "Replying to Maya Torres" bar above the composer while you write it.

**Source.** Added Dec 2026. Rooms PR #18 `rm-replyq`, `rm-replybar` (`rooms.css` round 13, `app.js` Message, `rooms.js` composer). WhatsApp's reply pattern. Replaces `rm-replyq` and `rm-replybar`.

Changes from the prototype: the quote's name is ink, not green, because green now means Pippa (the assistant colour is kept for quoting Pippa's answer, `--assistant`). In an incoming bubble (now raised white) the quote sits on a sunken tile; in an outgoing one, on a lighter tile of the sage, as in the prototype.

**Anatomy.** Quote: tile → who (12/16, 600) → text (13/18, one line with an ellipsis, or two with `--2`). Bar: quote tile ("Replying to {name}" + text) → close IconButton (ghost, sm, "Cancel reply").

## Properties

| Property | Figma type | Values |
|---|---|---|
| `placement` | Variant | in bubble (default) · bar (`.pp-replybar` + `.pp-replyq--bar`) |
| `lines` | Variant | 1 (default) · 2 (`.pp-replyq--2`) |
| `who` | Text | sender name, or "You" |
| `tone` | Variant | default · assistant (quoting Pippa) |
| `interactive` | Boolean | `<a>` or `<button>`: goes to the original message |

## States

Static by default. Interactive quote: hover (`color-list-selected`), focus ring. Bar: close button hover and focus as IconButton.

## Responsive

The quote never widens its bubble (min-width 0, the text truncates). The bar spans the composer; the close button keeps a 44px tap area (`::after`).

## Accessibility

- In a bubble: `<blockquote>` with the name in `<cite>`, read before the reply.
- Interactive quote: one accessible name, "Go to the message from Maya Torres: …"; the inner spans are `aria-hidden`.
- Bar: the close button is named "Cancel reply" (with a tooltip). Cancelling returns focus to the composer; Escape in the composer also cancels.

## Tokens

- **quote:** `color-surface-sunken` (70%), `color-surface-raised` (55%, on sage), `radius-xs`, `space-1`, `space-2`, `color-text-primary`, `color-text-secondary`, `color-assistant-fg`
- **bar:** `color-bg-canvas`, `space-2`, `space-3`, `size-control-sm`, `size-target-min`
- **interactive:** `color-list-selected`, `color-focus-ring`, `duration-fast`

## Copy

"Replying to {name}" in the bar; just the name in the bubble ("You" for your own message). The quoted text is the original message, cut, never rewritten. Close: "Cancel reply".

## Figma

Component `ReplyQuote`: Placement × Lines × Tone.

## Files

- `css/components/reply-quote.css` (in `pippa.css`). Used inside ChatMessage and above Composer.
