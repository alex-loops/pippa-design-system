# Sidebar

Desktop navigation with grouped destinations, counts and a collapsible rail.

**Source.** Added. The PDF shows only mobile and floating navigation. Floating glass (Nov 2026) follows the floating glass TopBar.

**Anatomy.** Header (official wordmark image · collapse toggle on the right) → sections (title · items: icon · label · count) → footer (account: Avatar · name). Pippa's own item shows the Pipon mark (`pp-sideitem__mark`), a person's item shows their Avatar (xs 24) in the icon's place.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `sections` | List | title, items (value, label, icon, count, disabled) |
| `collapsed` | Boolean | 72px rail |
| `collapsible` | Boolean |  |
| `footer` | Slot | Account item with Avatar |
| `brand` | Slot | Wordmark images (`.pp-brandmark`, black and white files) |
| `treatment` | Variant | solid (default) · glass (floating over brand imagery) |
| `floating` | Boolean | Inset panel: `space-3` margin, `radius-xl`, glass border and `shadow-glass` |

## States

Default: secondary text. Hover: sunken fill (glass: `color-state-hover`), primary text. Focus: 2px focus ring inside the pill. Disabled: `aria-disabled="true"` or `disabled`, disabled text, no hover. Current = a raised white pill (`color-surface-raised`, `shadow-sm`) with primary text in medium weight and its icon in Phosphor bold, exposed as `aria-current` or `aria-selected`. Not the ink fill: that reads as a primary button. Collapse toggle: the `sidebar` icon in both states (it shows or hides the sidebar, it doesn't go back); its label and `aria-expanded` say which way. On glass, hovering the current item keeps its pill. Collapsed: labels hidden, item names in tooltips and accessible labels.

## Responsive

≥ `bp-lg` expanded (264px); between `bp-md` and `bp-lg` collapsed rail; below `bp-md` replaced by BottomNav plus a menu. Solid by default. Floating glass sits over a brand wash on the left of the page that fades out before the next pane; desktop only, never on phones (they use BottomNav).

## Accessibility

- `<nav>` with group labels per section.
- Collapse button announces `aria-expanded`.
- Disabled items are `aria-disabled`, still discoverable.

## Tokens

- **surface:** `color-surface-default`, `color-border-subtle`
- **glass:** `color-surface-glass`, `color-border-glass`, `blur-sm`, `shadow-glass`, `radius-xl`, `space-3`
- **items:** `color-surface-raised`, `shadow-sm`, `color-text-primary`, `color-text-secondary`, `color-text-disabled`, `color-surface-sunken`, `color-state-hover`, `color-focus-ring`, `size-control-md`, `size-icon-lg`, `radius-full`
- **brand:** wordmark height `size-icon-lg`; files in `assets/logos` (never the wordmark in type)
- **titles:** `color-text-tertiary`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§4, §6). Section titles are calm groupings ('Your space'). Settings area is called 'Trust and privacy'.

## Figma

 Component `Sidebar`: Collapsed boolean. Auto Layout vertical, Fixed 264/72 × Fill, padding 20/12, gap 16. `SidebarItem`: Current × State × Collapsed, horizontal, Fill × Fixed 44, padding H 12, gap 12, radius full.
