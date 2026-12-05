# EmojiPicker

A popover with a grid of emoji: the composer's smiley inserts one at the cursor; from a reaction ("More reactions") it picks your reaction. Keyboard navigable, with optional search.

**Source.** Added Dec 2026. App reskin main `rk-emoji` (`app.css` ~634, `app.js` composer emoji panel and ReactionBar's full set): 24 "Frequently used" emoji. Replaces `rk-emoji`.

Change from the prototype: 6 columns instead of 8, so every cell is at least 44px at the 320px panel width (the prototype's cells were about 33px). The prototype had no keyboard grid; roving focus and search are added here.

**Anatomy.** Panel → [search field] → title ("Frequently used") → grid (`role="grid"`, rows of 6, each cell a button) → [empty line].

## Properties

| Property | Figma type | Values |
|---|---|---|
| `search` | Boolean | false (default) · true |
| `placement` | Variant | above (default, `.pp-emoji--above`) · below · inline |
| `selected` | Text | the emoji that's yours (opened from a reaction) |
| `title` | Text | "Frequently used" |

## States

| Element | States |
|---|---|
| cell | rest · hover (`color-list-hover`) · focus (ring + hover fill) · yours (`aria-pressed`, `color-list-selected`) |
| panel | open (fade and rise 200ms) · no results ("No emoji match “…”", a status line) |

## Responsive

320px wide; at 600px and below it takes the composer's width (cells grow, still 6 per row).

## Accessibility

- The panel is `role="dialog"` named "Emoji" ("React to this message" from a reaction). Focus moves to the first emoji on open (or the search field, when shown); Escape closes and returns focus to the trigger.
- The grid is `role="grid"` labelled by the title, with `role="row"` and `role="gridcell"`. One tab stop (roving tabindex): arrow keys move (Right / Left wrap to the next / previous row), Home / End go to the row's ends, Ctrl + Home / End to the first and last emoji. Enter or Space picks.
- Each emoji button has its name (`aria-label` and `title`): "thumbs up".
- Search filters by name, rebuilds the rows of 6 and keeps one tab stop; no results are announced through the `role="status"` line.
- Reduced motion: no rise on open.

## Tokens

- **panel:** `color-surface-raised`, `color-border-subtle`, `stroke-hairline`, `shadow-md`, `radius-md`, `space-3`, `z-dropdown`
- **title:** `color-text-tertiary`
- **cell:** `radius-xs`, `size-target-min`, `color-list-hover`, `color-list-selected`, `color-focus-ring`, `stroke-focus`
- **motion:** `duration-base`, `duration-fast`, `ease-standard`

## Copy

"Frequently used". Search placeholder "Search emoji". Empty: "No emoji match “{query}”". Emoji names as in the prototype ("grinning face", "tears of joy", "party popper", "coffee").

## Figma

Component `EmojiPicker`: Search boolean, Placement variant; cell as a sub-component with Rest / Hover / Focus / Yours.

## Files

- `css/components/emoji-picker.css` (in `pippa.css`). The search uses SearchField (`pp-control--search`). The demo page's inline script shows the keyboard and search behaviour.
