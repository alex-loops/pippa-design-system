# ChatThread

The parts of a conversation that aren't messages: the thread column and its rhythm, date separator, system event, unread divider, "jump to latest" button and the folded message.

**Source.** Added Dec 2026. App reskin main `rk-thread` rhythm, `gap-date`, `gap-system`, `rk-latest` (`app.js` Thread, `app.css`), Planning PR #17 `gap-trip__fold` (its plan-v3 row styling, the most recent). The unread divider is new: no prototype had one; it reuses the date separator's shape with a stronger line. Replaces `gap-date`, `gap-system`, `rk-latest` and `gap-trip__fold`.

**Anatomy.** `.pp-thread-wrap` (position) → `.pp-thread` (`role="log"`, scrolls) holding ChatMessages and these parts → `.pp-thread-latest` floating over the bottom. Rhythm: 16px when the sender changes, 4px inside a run (8px after a shown time or a pause, `.is-after-pause`), 24px around separators, system events and the unread divider, 8px between two system events.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `part` | Variant | date · system · unread · latest · fold |
| `label` | Text | "Today", "Yesterday", "Mon 7 Dec" · "Maya added Sam and Ines" · "2 unread messages" · "Previous plan · From Cluj-Napoca" |
| `count` (latest) | Text | new messages since scrolling up (hidden when 0) |
| `expanded` (fold) | Boolean | false (default) · true |

## States

| Part | States |
|---|---|
| latest | Hidden at the bottom; appears (rise 200ms, `ease-spring`) when the reader scrolls up; with a count when new messages arrive. Hover and focus as IconButton tonal. |
| fold | Closed: one row with a chevron. Hover: raised fill, primary text. Open: chevron turned 180°, the earlier message shows under it. Focus ring. |

**Scrolling (from the reskin):** a conversation opens at its latest message. After that the reader's position is kept: new messages only pull the view down when it was already at the bottom or the message is yours; hover, menus and reactions never move it. Jump to latest scrolls smoothly (instantly with reduced motion).

## Responsive

Thread padding 16px, 12px at 600px and below. The fold row is up to 560px wide, full width on phones. Jump to latest stays centred.

## Accessibility

- `.pp-thread` is `role="log"` with `aria-label="Messages"` (polite by default): new messages are announced, history isn't re-read.
- Date and unread lines are `role="separator"` with the label as `aria-label`.
- System events are plain text in the reading order.
- Jump to latest: icon button "Jump to latest messages" (", 3 new" with a count; the visual count is `aria-hidden`).
- Fold: a real `<button>` with `aria-expanded` and `aria-controls` pointing at the panel (`hidden` when closed).
- Reduced motion: no rise on Jump to latest, no chevron turn animation.

## Tokens

- **rhythm:** `space-1`, `space-2`, `space-4`, `space-6`
- **date / unread:** `color-text-tertiary`, `color-text-primary`, `color-border-subtle`, `color-border-strong`, `stroke-hairline`, `space-3`
- **system:** `color-border-subtle`, `radius-md`, `color-text-tertiary`
- **latest:** `shadow-sm`, `z-sticky`, `color-action-primary`, `color-action-on-primary` (count), `duration-base`, `ease-spring`
- **fold:** `color-surface-raised` (60% at rest), `color-border-subtle`, `radius-md`, `space-12` (48px row), `color-text-secondary`, `color-focus-ring`, `duration-slow`

## Copy

"Today", "Yesterday", then the date ("Mon 7 Dec"). System events in the past tense, names first: "Maya added Sam and Ines", "Chat history cleared". "2 unread messages" / "1 unread message". "Jump to latest messages". Fold: "Previous plan · {what was different}", as in PR #17 ("Previous plan · From Cluj-Napoca").

## Figma

Separate components `ChatThread/Date`, `/System`, `/Unread`, `/Latest` (count boolean), `/Fold` (expanded boolean).

## Files

- `css/components/chat-thread.css` (in `pippa.css`). Uses IconButton and ChatMessage.
