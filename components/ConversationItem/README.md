# ConversationItem

One row in a conversation list, for both Pippa chats and Messages: the same row with different content, not two visual systems.

**Source.** Added (Nov 2026), from the conversation lists in the Pippa app (Pippa chats, Messages).

**Anatomy.** [Avatar] → title line (title · [badge] · time) → secondary line (preview or count · [unread dot]). Rows sit in a `pp-convolist`.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `avatar` | Instance swap | Avatar lg 44, optional (Messages: yes; Pippa chats: none) |
| `title` | Text | Person, group or chat title |
| `badge` | Instance swap | Optional Badge (neutral, sm), e.g. Group |
| `time` | Text | 'Friday', '3 Oct' |
| `text` | Text | Message preview, or a count ('6 messages') |
| `current` | Boolean | The open conversation (`aria-current="page"`) |
| `unread` | Boolean | `is-unread` |

## States

| State | Look |
|---|---|
| Default | Title `color-text-primary` medium, text secondary, time tertiary |
| Hover | `color-state-hover` |
| Focus | 2px `color-focus-ring` inside the row |
| Current | `color-surface-sunken` (never the ink fill) |
| Unread | Semibold title, primary time and a dot, plus visually hidden "Unread" |
| Disabled | `aria-disabled`, disabled text |

Title and text truncate to one line each; badge and time never shrink.

## Responsive

The row fills its list. Desktop: a 320–380px list column next to the conversation. Phones: the list fills the screen and opens the conversation on tap. Same row, same sizes.

## Accessibility

- Each row is one link (or button) to the conversation; the avatar is decorative.
- The current row has `aria-current="page"`.
- Unread is never colour or the dot alone: the title weight changes and "Unread" is in the accessible name.

## Tokens

- **row:** `size-control-lg`, `space-2`, `space-3`, `radius-md`, `color-state-hover`, `color-surface-sunken`, `color-focus-ring`
- **text:** `color-text-primary`, `color-text-secondary`, `color-text-tertiary`, `color-text-disabled`
- **list:** `space-1`

## Markup

```html
<div class="pp-convolist">
  <a href="#" class="pp-convo is-unread">
    <span class="pp-avatar pp-avatar--lg" aria-hidden="true">MT</span>
    <span class="pp-convo__main">
      <span class="pp-convo__top"><span class="pp-convo__title">Maya Torres</span><span class="pp-convo__time">3 Oct</span></span>
      <span class="pp-convo__bottom"><span class="pp-convo__text">You: Thursday works for me</span><span class="pp-convo__dot" aria-hidden="true"></span><span class="pp-vh">Unread</span></span>
    </span>
  </a>
</div>
```

## Figma

 Component `ConversationItem`: Avatar boolean × Badge boolean × State (default/hover/focus/current/unread/disabled). Auto Layout horizontal, Fill × Hug (min 56), padding 8/12, gap 12, radius md.
