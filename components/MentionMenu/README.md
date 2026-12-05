# MentionMenu

The @ list above the composer. Each option says what the mention does, because @ means something different for a person, the Room Agent and Pippa.

**Source.** Added Dec 2026. Rooms on mobile, PR #19: `MENTIONS` and `MobComposer` in `app/rooms.js` (838–911), `rk-atmenu*` in `app/rooms-mobile.css` (157–168). Rooms PR #18: `rm-mention` (`app/rooms.js` 852, `app/rooms.css` 927–934). Both are the same idea built twice; this takes PR #19's (the most recent: full composer width on phones, 52px options, the Pipon disc and the assistant tint for @Pippa) and puts it on the DS Listbox / Popover look (`.pp-popover` + `.pp-mitem`). Adds what the audit asked for (row 9): arrow keys with `aria-activedescendant`, a visible active option, Escape.

**Anatomy.** Popover (`pp-popover pp-mention`, above the composer) → listbox → options: lead (32px) · name ("@Maya", with an Agent Badge for agents) · description of what happens. Leads: a person's Avatar (sm), the Room Agent's mark (a dashed rounded square: dashed means an agent), or the Pipon disc for Pippa.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `options` | List | key ("Maya"), kind (person · agent · pippa), person (full name for the Avatar), description |
| `query` | Text | Text typed after @; options filter by the start of the name |
| `activeIndex` | Number | The option the keys are on (the first one when the menu opens) |
| `width` | Variant | composer (spans the composer, default and phones) · fixed (320px, desktop) |

## States

| State | Look |
|---|---|
| Open | Rises 4px into place (`duration-base`, `ease-spring`) |
| Option, rest | Name `t-label-md` primary, description `t-body-sm` tertiary |
| Option, active (keys or pointer) | `color-list-selected` fill and a 2px inset `color-focus-ring` |
| @Pippa | `color-assistant-bg` fill, description in `color-assistant-fg` with the eye-off icon ("Only you can see the answer"); active adds a little `color-assistant-solid` |
| Filtered | Only names starting with the query; none left: the menu closes and @ stays plain text |
| Closed by Escape | Stays closed until the text changes |

## Responsive

Spans the composer (left and right edges) on phones and in the room's composer; `pp-mention--fixed` is a 320px menu for wide desktop composers. Options are 52px tall (≥ 44px targets). At most 320px tall (or half the viewport), then it scrolls; the active option scrolls into view.

## Accessibility

- Focus stays in the textarea. The textarea has `aria-autocomplete="list"`, `aria-controls` (the listbox id) and, while the menu is open, `aria-activedescendant` pointing at the active option; remove it when the menu closes.
- The menu is `role="listbox"` (`aria-label="Mention"`); options are `role="option"` with `aria-selected="true"` on the active one only.
- Keys: ↓ / ↑ move (wrapping), Enter or Tab picks, Escape closes. Shift + Enter still makes a new line.
- A polite status says how many suggestions there are when the menu opens ("5 suggestions. Up and down to choose, Enter to mention.") and what was added ("@Maya added.").
- `aria-expanded` is not used: it isn't allowed on a plain textarea (the PR #19 prototype set it); the listbox's presence and the status line do the job.
- Pointer: `mousedown` is prevented on the menu so the textarea keeps focus; hover moves the active option.
- Leads are decorative (`aria-hidden`); the name and description are the option's name.
- Reduced motion: no rise.

## Tokens

- **popover:** `color-surface-raised`, `color-border-subtle`, `shadow-md`, `radius-lg`, `space-1`, `space-2` (gap above the composer)
- **option:** `radius-md`, `space-2`, `space-3`, `color-list-selected`, `color-focus-ring`, `stroke-focus`
- **text:** `t-label-md`, `t-body-sm`, `color-text-primary`, `color-text-tertiary`
- **leads:** Avatar sm (`size-icon-xl`, 32px); agent mark `color-border-strong` (dashed), `color-text-secondary`; Pipon disc `color-assistant-solid` with the symbol in `color-assistant-on-solid`
- **@Pippa:** `color-assistant-bg`, `color-assistant-fg`, `color-assistant-solid`
- **motion:** `duration-base`, `ease-spring`

## Copy

Each option says what the mention does, as written in PR #19:

| Option | Description |
|---|---|
| @Pippa | "Only you can see the answer" (with the eye-off icon) |
| @Design team (the room's agent) | "Room Agent · answers in the room" + Agent badge |
| @Maya, @Sam, @Ines | "Notifies Maya", "Notifies Sam", "Notifies Ines" |

Order: Pippa, the room's agent, then people. Names in the menu are first names (the room's own short names); the Avatar uses the full name for its initials. Once @Pippa is in the draft, the Composer shows its private tone: "Only you will see Pippa’s answer. The room won’t see your question" (Composer, not this menu).

## Figma

Component `MentionMenu` (Popover) with `MentionOption`: Kind (person · agent · pippa) × State (rest · active). Option: horizontal Auto Layout, padding 8/12, gap 12, min height 52; lead 32; text stack gap 0.

## Files

- `css/components/mention-menu.css` (in `pippa.css`), on top of `menu-listbox.css` and `avatar.css`. The Pipon disc masks `assets/logos/on-pippa-symbol-black.svg`. Demo with the keyboard wiring: `components/MentionMenu/index.html`.
