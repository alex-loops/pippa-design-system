# BottomNav

Primary navigation on phones: 3–5 destinations, optional voice action in the centre.

**Source.** PDF: floating pill bar with ink current and the Speak action. Added: docked variant with labels, badges, safe-area handling.

**Anatomy.** Bar → items (indicator · icon · label · badge) → optional centre voice IconButton.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `items` | List | 3–5: value, label, icon, badge |
| `labels` | Variant | always (docked) · current (floating compact) |
| `floating` | Boolean | Default true |
| `treatment` | Variant | solid · glass (permitted: floating navigation) |
| `centerAction` | Boolean + instance | Voice action (accent IconButton, `md` 44 by default so it matches the items and keeps the 56px bar; `size: 'lg'` 56 only for a docked bar); use with 2 or 4 items so it sits centred |

## States

Docked: current = ink pill behind the icon, label in primary weight. The current icon draws Phosphor bold in both variants. Compact: current expands to an ink pill with icon + label; others are icon-only with hidden labels. With a centre action, below 340px the current label also hides.

## Responsive

Phones and small tablets only (< `bp-lg`); replaced by Sidebar or TopBar links on desktop. Respects `env(safe-area-inset-bottom)`. Floating bar max 480px wide, centred. With labels on current, the current pill keeps the bar’s 6px inset on every side and the other items share the remaining width equally.

## Accessibility

- `<nav>` with label; items `aria-current=page`.
- Icon-only items keep their text label for screen readers.
- Badges have a text label ('2 new'); targets ≥ 44px.

## Tokens

- **bar:** `color-surface-default`, `color-border-subtle`, `shadow-md`, `color-surface-glass`, `color-border-glass`, `blur-sm`, `shadow-glass`, `radius-full`
- **current:** `color-current-bg`, `color-current-fg`
- **badge:** `color-feedback-error-fg`, `color-action-on-primary`
- **voice:** `color-action-accent`, `size-control-lg`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§4, §6). Destinations use the standard names: Today, Plan, Create, Connect. Voice action accessible name: 'Speak to Pip'.

## Figma

 Component `BottomNav`: Labels × Treatment × Floating × Items (3/4/5). Bar Auto Layout horizontal, padding 6, gap 4, space-around, radius full (floating). `BottomNavItem`: Current × Labels, vertical Auto Layout (docked: indicator 56×30 + label) or horizontal pill (compact).
