# TopBar

The top of every screen: identity, navigation and a few actions; mobile and desktop forms.

**Source.** PDF: floating glass bar with wordmark and pill links, mobile header with back. Added: large-title variant, responsive collapse, search slot, avatar. Dec 2026 (reskin README 'DS issues', PR #18): bar height fixed to the 56px spec (it rendered 60), large title + back arrow placement fixed, rich subtitle slot (PR #18 `rm-presence`, `rm-level`, encryption line), actions that carry tooltips and menus.

**Anatomy.** Mobile: lead (back) · title (+ subtitle) · actions (≤ 2). Large: one row, 28px title block (title + subtitle) on the left, actions (≤ 2) top-right; no back button. Desktop: wordmark · nav links · search · actions · avatar. Dec 2026: the subtitle line can be `pp-topbar__sub` holding a presence button (faces + text) or a quiet `pp-topbar__meta` line with an icon.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `variant` | Variant | mobile · large · desktop |
| `treatment` | Variant | solid (default) · glass (floating over imagery only) · transparent (on widget boards) |
| `floating` | Boolean | Inset pill bar |
| `sticky` | Boolean |  |
| `title / subtitle` | Text | Text; subtitle may be a slot (`pp-topbar__sub`): presence button, sharing level, encryption line |
| `titleAlign` | Variant | center (default) · start: title next to the lead (back or avatar), for conversation headers and sub-pages. Class `pp-topbar--start` |
| `back` | Boolean |  |
| `nav` | List | Desktop links |
| `search / avatar` | Boolean |  |
| `actions` | Slot | IconButtons; each may sit in a Tooltip (`pp-tipwrap`) or Menu (`pp-menuwrap`) |

## States

Nav link current = ink pill, `aria-current=page`. Hover = sunken fill. Icon actions use IconButton ghost.

**Dec 2026.** Mobile row: 6px padding around the 44px controls = 56px (was 8px = 60px); 57 with the solid bar's hairline. Large: a back button stays top-left in its own cell and pushes the large title to a second row; without one, title and actions share the first row as before (an empty lead spacer is dropped). Presence button: hover sunken fill, focus ring; 20px faces overlap by 5px with a 1.5px surface ring, the agent mark is a dashed rounded square. Tooltips in the bar open below; the last action's tooltip and menu align to the right edge.

## Responsive

Desktop bar container-queries itself: below 760px the links and search collapse into icon buttons (search, menu). Below `bp-md` use the mobile variant. Height 56 mobile, 64 desktop.

The rich subtitle is 20px tall so the bar stays 56px; its text truncates with an ellipsis. Presence keeps a 44px hit area on touch.

## Accessibility

- `<header>` landmark with a `<nav aria-label=Main>` for links.
- Large title is the page `<h1>`.
- Max two actions; overflow goes into a Menu.
- Presence is a button (`aria-haspopup="dialog"`) whose text names who is there ('4 people and the Room Agent'); the faces are `aria-hidden`.
- Sharing level and encryption are plain text with a decorative icon.

## Tokens

- **solid:** `color-surface-default`, `color-border-subtle`
- **transparent:** no fill and no stroke; used for page headers on white pages (Nov 2026)
- **glass:** `color-surface-glass`, `color-border-glass`, `blur-sm`, `shadow-glass`
- **links:** `color-current-bg`, `color-current-fg`, `color-text-secondary`, `color-surface-sunken`
- **type:** `title-sm`, `title-lg`, `body-sm`
- **subtitle:** `color-text-tertiary`, `color-text-secondary`, `color-surface-sunken`, `color-surface-default`, `color-border-strong`, `space-5`
- **height:** `size-control-md` (56 − 44) / 2 padding

## Copy

Source of truth: `pippa-voice-and-tone.md` (§6). Titles match the navigation item. Subtitles add time or scope: 'Saturday', '3 this week'. Dec 2026: Presence: 'N people and the Room Agent'. Sharing level: 'Other agents can't ask'. Encryption: 'End-to-end encrypted'.

## Figma

 Component `TopBar`: Variant × Treatment. Row Auto Layout horizontal, Fill × Fixed 56/64, padding H 12/24, gap 8/24, space-between. Desktop nav = horizontal Auto Layout of `NavLink` (Current × State). Large: horizontal Auto Layout, title block (padding 16/8/16/20, Fill) + actions (padding 12/12/0/0, Hug), align top.
