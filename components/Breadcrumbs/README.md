# Breadcrumbs

Shows where a page sits in the hierarchy and links back up it.

**Source.** Added (desktop pattern; the PDF's 'A day in London' header implies hierarchy).

**Anatomy.** Ordered list → links (icon · label) → chevron separators → current page (plain text). Collapsed: first · … · last levels. Mobile: one back link.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `items` | List | label, href, icon |
| `maxItems` | Number | Default 4; middle collapses into … |

## States

Current page = primary text, medium weight, `aria-current=page` (no ink pill: breadcrumbs show location, not a selectable destination). Links: hover underline + sunken fill.

## Responsive

Container query: below 480px the trail becomes '← Parent'. Long labels truncate at 200px with ellipsis.

## Accessibility

- `<nav aria-label=Breadcrumb>` with an `<ol>`.
- Separators are decorative.
- The … button is labelled with the number of hidden levels.

## Tokens

- **links:** `color-text-secondary`, `color-text-primary`, `color-surface-sunken`, `radius-full`
- **separator:** `color-text-tertiary`, `size-icon-sm`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§6). Repeat page titles exactly.

## Figma

 Component `Breadcrumbs`: Levels (2–5) × Collapsed × Mobile. Auto Layout horizontal, wrap, gap 4; `Crumb` component (Link/Current/Ellipsis) with padding H 8, Fixed 32 height.
