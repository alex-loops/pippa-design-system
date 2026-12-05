# Pager

Shows which page, card or cluster is in front: dots in a row with the current one a short pill, or a vertical rail. Indicator only, or buttons that bring a page to the front.

**Source.** Added Dec 2026. From Life Ring (`ring-dots`, `ring-rail`, the grid view's dashes; `pippa-life-ring-app`) and Home (`rk-deck__dots`, `pippa-new-home`). Replaces those three.

**Decision.** The prototypes differ in size: Life Ring uses 6px dots, an 18px current pill and 6px gaps; the Home deck 8px dots, 22px and 4px. Life Ring's is used in more places (dots, rail, grid) and is the more recent, so the Pager uses **6 / 18 / 6**.

**Arc form (later).** The curved "smile" ArcSelector on Home (v1's slim curved selector) will become the Pager's arc form once it is settled; until then it stays a Home exploration.

**Anatomy.** [previous button] → dots (current elongated) → [next button]; a visually hidden "3 of 12" when the dots are not buttons.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `count` | Number | Pages shown as dots (up to ~7) |
| `current` | Number | The page in front |
| `variant` | Variant | dots (default) · line (dashes, grid view) · rail (vertical bars) |
| `mode` | Variant | indicator (spans) · buttons (`aria-current`) · tabs (`role="tablist"`) |
| `steps` | Boolean | Previous / next icon buttons either side |
| `surface` | Variant | default · on-glass |

## States

- Dot: `color-border-strong`; current: 18px pill (rail: 18px tall), `color-text-primary`. Width (rail: height) and colour ease over `duration-slow`.
- Interactive dots: hover `color-text-tertiary`; focus ring 2px `color-focus-ring`, offset 3px.
- Previous / next disabled at the ends (or wrap, if the content loops).

## Responsive

Dots stay the same size everywhere. Each interactive dot has a 44px-tall target (`::after`); horizontally the targets meet halfway between dots. On touch the primary way through is swiping (and previous / next); the dots are a secondary control. The rail sits at a screen's edge and hides while listening or when a panel is open.

## Accessibility

- **Indicator**: the dots are `aria-hidden`; a `pp-vh` span says "3 of 12".
- **Buttons** (Home deck): each dot is a `<button>` named "Card 2 of 4"; the current one has `aria-current="true"`. Wrap them with the step buttons in a `<nav aria-label="Cards">`.
- **Tabs**: only when each dot shows its own panel in place. `role="tablist"` (labelled), dots `role="tab"` with `aria-selected`, `aria-controls` and the panel's name as `aria-label`; roving tabindex (only the selected tab is in the tab order), Left / Right move and select, Home / End jump.
- On-glass keeps a visible focus ring in `color-text-on-glass`.
- Reduced motion: dots change without the width animation.

## Tokens

- **dots:** `color-border-strong` (rest), `color-text-primary` (current), `color-text-tertiary` (hover), `radius-full`, `space-1`, `space-2`
- **on-glass:** `color-text-on-glass` (current; 45% for rest via `color-mix`)
- **target:** `size-target-min`
- **focus:** `color-focus-ring`, `stroke-focus`
- **motion:** `duration-slow`, `ease-standard`

## Copy

Source of truth: `pippa-voice-and-tone.md`. Hidden position "3 of 12"; button names "Card 2 of 4" (or the page's own name in tabs: "Lisbon"); steps "Previous card", "Next card".

## Figma

Component `Pager`: Variant × Mode × Surface, Count and Current as properties; `Pager / Dot` (rest · current · hover · focus).

## Files

- `css/components/pager.css` (in `pippa.css`). Uses Button (icon, ghost, sm) and Icon (`chevron-left`, `chevron-right`).
- The tabs demo script on the page is demo only; it shows the expected keyboard behaviour.
