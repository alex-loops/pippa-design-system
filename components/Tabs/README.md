# Tabs

Switches between views of the same content without leaving the page.

**Source.** PDF: ink pill navigation (Discover · Plan · Create). Added: underline variant, counts, panels, overflow scrolling, sizes.

**Anatomy.** Tab list → tabs (icon · label · count) → panel. Underline variant adds a 2px ink indicator on a hairline baseline.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `variant` | Variant | underline (content sections) · pill (top-level, from PDF) |
| `size` | Variant | sm 36 · md 44 |
| `fullWidth` | Boolean | Tabs share the width equally |
| `items` | List | value, label, icon, count, disabled, content |
| `state` | Variant | per tab: default · hover · focus · current · disabled |

## States

Current = ink fill (`color-current-bg` / `color-current-fg`) plus medium weight, exposed as `aria-current` or `aria-selected`. Hover lifts text to primary (pill adds a sunken fill). Focus ring sits inside the tab.

## Responsive

Tabs never wrap. When they overflow, the list scrolls horizontally with a 24px edge fade and the current tab scrolls into view. Use fullWidth only for 2–4 short tabs on mobile.

## Accessibility

- `role=tablist/tab/tabpanel`, `aria-selected`, `aria-controls`.
- Roving tabindex: Tab enters the list once; arrows, Home and End move and activate.
- Counts carry an accessible label ('4 items').

## Tokens

- **current:** `color-current-bg`, `color-current-fg`
- **rest:** `color-text-secondary`, `color-text-primary`, `color-surface-sunken`, `color-border-default`
- **shape:** `radius-full`, `size-control-sm`, `size-control-md`, `stroke-focus`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§6). One or two nouns per tab; matching page titles.

## Figma

 Component `Tab`: Variant × Size × State, booleans Icon / Count. Auto Layout horizontal, Hug × Fixed 36/44, padding H 12/16, gap 8; underline indicator is an absolutely positioned 2px child. `Tabs` = horizontal Auto Layout of Tab instances, gap 0 (underline) or 4 (pill), clip content on.
