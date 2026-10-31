# Sidebar

Desktop navigation with grouped destinations, counts and a collapsible rail.

**Source.** Added. The PDF shows only mobile and floating navigation; the sidebar carries the same ink current pill to desktop.

**Anatomy.** Header (wordmark · collapse) → sections (title · items: icon · label · count) → footer (settings, account).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `sections` | List | title, items (value, label, icon, count, disabled) |
| `collapsed` | Boolean | 72px rail |
| `collapsible` | Boolean |  |
| `footer` | Slot |  |

## States

Current = ink fill (`color-current-bg` / `color-current-fg`) plus medium weight, exposed as `aria-current` or `aria-selected`. Collapsed: labels hidden, item names in tooltips and accessible labels.

## Responsive

≥ `bp-lg` expanded (264px); between `bp-md` and `bp-lg` collapsed rail; below `bp-md` replaced by BottomNav plus a menu. Always solid: it's a core content surface.

## Accessibility

- `<nav>` with group labels per section.
- Collapse button announces `aria-expanded`.
- Disabled items are `aria-disabled`, still discoverable.

## Tokens

- **surface:** `color-surface-default`, `color-border-subtle`
- **items:** `color-current-bg`, `color-current-fg`, `color-text-secondary`, `color-surface-sunken`, `size-control-md`, `radius-full`
- **titles:** `color-text-tertiary`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§4, §6). Section titles are calm groupings ('Your space'). Settings area is called 'Trust and privacy'.

## Figma

 Component `Sidebar`: Collapsed boolean. Auto Layout vertical, Fixed 264/72 × Fill, padding 20/12, gap 16. `SidebarItem`: Current × State × Collapsed, horizontal, Fill × Fixed 44, padding H 12, gap 12, radius full.
