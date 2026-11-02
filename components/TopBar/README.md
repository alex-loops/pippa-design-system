# TopBar

The top of every screen: identity, navigation and a few actions; mobile and desktop forms.

**Source.** PDF: floating glass bar with wordmark and pill links, mobile header with back. Added: large-title variant, responsive collapse, search slot, avatar.

**Anatomy.** Mobile: lead (back) · title (+ subtitle) · actions (≤ 2). Large: one row, 28px title block (title + subtitle) on the left, actions (≤ 2) top-right; no back button. Desktop: wordmark · nav links · search · actions · avatar.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `variant` | Variant | mobile · large · desktop |
| `treatment` | Variant | solid (default) · glass (floating over imagery only) · transparent (on widget boards) |
| `floating` | Boolean | Inset pill bar |
| `sticky` | Boolean |  |
| `title / subtitle` | Text |  |
| `titleAlign` | Variant | center (default) · start: title next to the lead (back or avatar), for conversation headers and sub-pages. Class `pp-topbar--start` |
| `back` | Boolean |  |
| `nav` | List | Desktop links |
| `search / avatar` | Boolean |  |

## States

Nav link current = ink pill, `aria-current=page`. Hover = sunken fill. Icon actions use IconButton ghost.

## Responsive

Desktop bar container-queries itself: below 760px the links and search collapse into icon buttons (search, menu). Below `bp-md` use the mobile variant. Height 56 mobile, 64 desktop.

## Accessibility

- `<header>` landmark with a `<nav aria-label=Main>` for links.
- Large title is the page `<h1>`.
- Max two actions; overflow goes into a Menu.

## Tokens

- **solid:** `color-surface-default`, `color-border-subtle`
- **transparent:** no fill and no stroke; used for page headers on white pages (Nov 2026)
- **glass:** `color-surface-glass`, `color-border-glass`, `blur-sm`, `shadow-glass`
- **links:** `color-current-bg`, `color-current-fg`, `color-text-secondary`, `color-surface-sunken`
- **type:** `title-sm`, `title-lg`, `body-sm`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§6). Titles match the navigation item. Subtitles add time or scope: 'Saturday', '3 this week'.

## Figma

 Component `TopBar`: Variant × Treatment. Row Auto Layout horizontal, Fill × Fixed 56/64, padding H 12/24, gap 8/24, space-between. Desktop nav = horizontal Auto Layout of `NavLink` (Current × State). Large: horizontal Auto Layout, title block (padding 16/8/16/20, Fill) + actions (padding 12/12/0/0, Hug), align top.
