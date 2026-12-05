# ListRow

One row for settings, contacts, members and starting actions: a lead (icon, Avatar or icon disc), a label with an optional sub line, and a trailing value, Switch, Badge, chevron or menu. **ListGroup** puts rows in a rounded flat card with hairline dividers, under an optional heading and description.

**Source.** Added Dec 2026. From the app reskin: the Profile, Details / Group details, Contacts and Settings rows (`gap-row` inside `rk-profile__nav` / `gap-appcard`, main), the Mute notifications durations, member rows, and the Home "Where should we start?" list (`gap-do`, branch `alex/feat/home-list`, PR #16). Replaces those hand-built rows and their hex hover / selected colours (`--rk-hover` `#F3F0EC`, `--rk-selected` `#EAE6DF`), now `color-list-hover` / `color-list-selected`. Chat lists stay **ConversationItem**.

**Anatomy.** ListGroup: [heading · description] → card (4px inside) → rows. ListRow: [lead: icon in a 32px slot · Avatar · icon disc] → main (label · [badges] · [sub line]) → [trail: value · Badge · Switch · button · menu IconButton · chevron]. Expandable rows carry a panel of option rows right under them, in the same card.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `lead` | Instance swap | none · icon (20px in a 32px slot) · Avatar · icon disc (36px; 44px in action rows) |
| `label` | Text | One line, truncates |
| `sub` | Text | Optional second line: state ("Notifications are on"), outcome, helper; wraps |
| `trail` | Instance swap | none · value text · Badge / count · Switch · Button · menu IconButton · chevron |
| `tone` | Variant | default · danger |
| `kind` | Variant | link (drill-in, chevron-right) · button (acts in place) · expandable (chevron-down, `aria-expanded`) · option (inside an expanded panel) · static (holds its own controls) · action (icon disc + action + outcome) |
| `state` | Variant | rest · hover · pressed · focus · selected · disabled |
| ListGroup `heading` / `description` | Text | Optional, above the card |
| ListGroup `variant` | Variant | card (default) · plain (no card or dividers, rows 4px apart) |

## States

- **Hover** `color-list-hover`; **pressed** and **selected** (`aria-current`, `aria-selected`, `.is-selected`: the open contact or page) `color-list-selected`. The dividers beside a hovered or selected row hide, so the rounded fill never runs into a line.
- **Focus**: 2px `color-focus-ring` drawn inside the row (offset −4px), so it never runs over the next row or past the card.
- **Disabled**: `aria-disabled="true"`, `color-text-disabled`, no hover. Say why in the sub line.
- **Danger**: label, icon and chevron in `color-feedback-error-fg`, hover `color-feedback-error-bg`. Destructive rows go last, in their own group, and open a confirmation.
- **Expandable**: the row is a button with `aria-expanded` and `aria-controls`; its chevron turns. The options (`pp-listrow--option`, text aligned with the label above) sit in `pp-listrow__panel` (`role="group"`, labelled). Picking an option acts at once and closes the panel; the row then shows the new state (Mute notifications → "Unmute notifications · Muted until 9:30 AM tomorrow"), so no toast. Escape closes the panel without changing anything and returns focus to the row.
- **Static** rows (members, a row with a Switch) have no hover of their own; only their controls react.

## Responsive

Rows are 56px (`size-control-lg`) tall, more with a sub line; the action row is content-height with 12px padding. Under 600px the side padding drops to 12px (dividers follow) and long trailing values truncate at 40% of the width. Every row is at least 44px, so it is its own touch target; trailing buttons keep their own 44px targets.

## Accessibility

- Drill-in rows are links (`<a href>`); rows that act in place are `<button>`. Never a clickable `<div>`.
- A row holding other controls (contacts: open, plus a ⋯ menu) is a `<div>` with a stretched `pp-listrow__hit` button or link carrying the accessible name ("Maya Torres, contact info"); the trailing controls sit above it. Never nest a button in a button.
- A Switch in a row uses `aria-labelledby` (the row label) and `aria-describedby` (the sub line).
- Menu buttons name their row: "More actions for Maya Torres".
- Counts say what they count: Badge `aria-label="3 waiting"`.
- Group a card with `role="group"` and a label ("Notifications", "Manage chat") when it has no visible heading; with one, use `<section aria-labelledby>`.
- The action list is a `<ul aria-label="Where to start">` of buttons; the icon discs are `aria-hidden`.
- Reduced motion: no background or chevron transitions.

## Tokens

- **row:** `size-control-lg`, `size-control-md` (option, action disc), `space-2`, `space-3`, `space-4`, `radius-sm` (row), `radius-md` (action row, card)
- **fill:** `color-list-hover`, `color-list-selected` (hover, pressed, selected, icon disc), `color-feedback-error-bg` (danger hover)
- **card:** `color-surface-raised`, `color-border-subtle`, `stroke-hairline`, `space-1`
- **text:** `color-text-primary`, `color-text-secondary` (sub, value, lead icon), `color-text-tertiary` (chevron), `color-text-disabled`, `color-feedback-error-fg`
- **lead:** `size-icon-xl` (32px slot), `size-icon-md` (icon), `size-control-sm` (disc)
- **focus:** `color-focus-ring`, `stroke-focus`
- **motion:** `duration-fast` (fill), `duration-base` (chevron), `ease-standard`
- **type:** `t-label-md` (label), `t-label-lg` (action label), `t-body-sm` (sub), `t-body-md` (value), `t-title-sm` (group heading)

## Copy

Source of truth: `pippa-voice-and-tone.md`. Labels say the thing or the action in sentence case, no full stop: "Mute notifications", "Clear chat history", "View all 4 members". The sub line states the current state, not an instruction: "Notifications are on", "Muted until you unmute", "Archived. Find it under Archived in Messages." Durations as written: "For 8 hours", "For 1 week", "Until I unmute". Action rows pair the action with what it leads to: "Get to know each other · A few easy questions", "Set a reminder · Reminds you on time", "Plan something · Step by step", "Explore these apps · Web search, your diary and more".

## Figma

Component `ListRow`: Kind × Tone × State, with Lead and Trail as instance swaps and a Sub boolean. Component `ListGroup`: a card frame (auto layout, 4px padding, hairline dividers inset 16px) with Heading and Description booleans and a Plain variant.

## Files

- `css/components/list-row.css` (in `pippa.css`). Uses Avatar, Badge, Switch, Button (icon, ghost) and Icon.
- Missing icons: `archive` (demo uses `saved`), `broom` for Clear chat history (demo uses `x`), `apps` (demo uses `compass`).
