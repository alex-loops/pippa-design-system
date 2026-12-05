# Reactions

Emoji reactions on a message: chips under the bubble (emoji and count, yours pressed), an add-reaction button, and the quick bar of six emoji that opens over the bubble.

**Source.** Added Dec 2026. App reskin main: "reactions under the bubble" and `gap-react` (`app.css` ~140 and ~641, `app.js` ReactionBar and Message). People's conversations only, not Pippa chats. Replaces the restyled filter Chip (`gap-msg__reaction`) and the old reaction badges.

**Anatomy.** Chips: `.pp-reactions` group → `.pp-reaction` × n (emoji · count) → `.pp-reaction-add` (smiley). Quick bar: panel → 6 emoji buttons (36px) → "More reactions" (+, opens EmojiPicker).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `emoji` | Text | any emoji |
| `count` | Text | 1–99 |
| `yours` | Boolean | `aria-pressed="true"` |
| `interactive` | Boolean | button (default) · read-only `<span>` |
| `bar placement` | Variant | above (default) · below (no room above) |

Quick set, as in the prototype: 👍 ❤️ 😂 😮 😢 🙏.

## States

| Element | States |
|---|---|
| chip | rest (sunken fill, secondary text) · hover (selected fill) · yours (selected fill, strong hairline, primary text, 500) · focus ring |
| add | rest (hairline) · hover / open (`aria-expanded="true"`) |
| bar emoji | rest · hover (lifts 12%, `ease-pop`) · yours (selected fill) · focus ring |

**Behaviour (from the reskin):** one reaction per person: picking another replaces yours, picking yours again takes it off. Tapping a chip adds or removes yours. The smiley beside the message (or a long press on phones) opens the bar above the bubble, below it when the thread has no room above or a phone's menu opens upwards. Escape or a click outside closes it and returns focus to the smiley.

## Responsive

Chips 24px; 32px on phones and touch screens (`hover: none` or 600px and below), with a 44px tap area through `::after`. Bar emoji 36px, 44px on phones.

## Accessibility

- `.pp-reactions` is `role="group"` named "Reactions". Each chip is a toggle button named "thumbs up, 2" (", yours" when pressed); the visible emoji and count are `aria-hidden`.
- Read-only chips are `role="img"` with the same name.
- The bar is `role="toolbar"` named "React to this message": one tab stop, Left / Right arrows (and Home / End) move between emoji (roving tabindex). Each emoji is named ("red heart") and pressed when it's yours.
- Reduced motion: no rise on the bar, no lift on hover.

## Tokens

- **chip:** `color-surface-sunken`, `color-list-selected`, `color-border-strong`, `color-text-secondary`, `color-text-primary`, `radius-full`, `space-1`, `space-2`, `space-6`, `space-8` (phones), `size-target-min`
- **add:** `color-border-subtle`, `color-list-hover`, `size-icon-sm`
- **bar:** `color-surface-raised`, `color-border-subtle`, `shadow-md`, `radius-md`, `radius-xs`, `size-control-sm`, `z-dropdown`, `duration-base`, `ease-spring`, `ease-pop`
- **focus:** `color-focus-ring`, `stroke-focus`

## Copy

Emoji names as in the prototype ("thumbs up", "red heart", "tears of joy", "surprised", "crying", "folded hands"). Buttons: "Add reaction", "More reactions", bar "React to this message".

## Figma

Components `Reaction` (Yours boolean, Interactive boolean), `ReactionAdd`, `ReactionBar` (Placement). Phone size as a Size variant (24 / 32).

## Files

- `css/components/reactions.css` (in `pippa.css`). Used under ChatMessage; "More reactions" opens EmojiPicker.
