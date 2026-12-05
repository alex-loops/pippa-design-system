# PlanPasses

**Status: proposal.** A multi-part plan Pippa made for you, shown as a headline and a stack of passes, one per part. You check each pass with "Looks good"; the stack is the progress.

**Source.** Added Dec 2026, from the planning prototype PR #17 v4 (`app/app.js` 387–567 PlanStack / ArtLine, 478–488 the headline; `app/app.css` ~1463–1840 `gap-head`, `gap-stack`, `gap-pass*`). Replaces `gap-head`, `gap-stack`, `gap-pass`, `gap-deck__*`. Cleaned onto tokens: the frosted glass, sage aura and pointer tilt are left out (the prototype itself moved to "one material" in v3: white, hairline, 16px radius); green is only for checks (validated); "Updated" is ink. The wrap into one card at the end is ConfirmationCard (plan receipt).

**How it differs.**
- **PlanFlow** is a timeline you *edit*: reorder stops, add one, change times. PlanPasses is a plan you *review*: Pippa did the work, you check each part or change it through her ("Change food").
- **ApprovalCard** asks for *one* yes before one action. PlanPasses asks for a yes per part, in any order, and nothing is booked by checking.

**Anatomy.**
- **PlanHeadline:** title (`t-display-md`) → optional "Updated" tag + change line → takeaway (`t-body-md`, secondary) → "Plan details" chip group (each chip changes one detail; a guessed value has a dashed border) → hint ("Dashed ones are my guesses. Tap to change.").
- **PlanPass:** head button (index "01" that becomes a validated check · overline section title · optional "Updated" tag · chevron) → **art** (the one thing to know) → body region (facts line · hours `dl` · numbered steps `ol` · findings with source links and "+N more" · warning InlineNote · actions).
- **Ending pass:** "Next / Ready when you are · 2 of 4 checked…" → "Planned / You’re all set", with the forward actions.
- A visually hidden status ("Flights checked. 2 of 4.").

## Properties

| Property | Figma type | Values |
|---|---|---|
| `title` | Text | "Dinner in Lisbon" |
| `changed` | Text | Optional change line with the Updated tag ("Guests changed to 4 people.") |
| `facts` | Instance swap | Chips; `guess` Boolean per chip |
| `pass.art` | Variant | pick (a place: "Casa do Largo") · stat ("17°C", "€120") · route ("OTP → TSF") · timeline ("19:30–22:30") |
| `pass.state` | Variant | closed · open · checked · checked + open |
| `pass.updated` | Boolean | Ink "Updated" tag and a short highlight |
| `pass.body` | Slot | facts · hours · steps · findings + sources + more · warning · actions |
| `end` | Variant | waiting ("2 of 4 checked…") · all checked ("You’re all set") |

## States

| State | Look |
|---|---|
| Closed | Head only: index, overline, art at 18/24. Each pass tucks 10px under the next, like cards in a wallet |
| Open | One at a time. Lifted (`shadow-md`); art grows to 26/32 (stat 36/40); the sub line and body grow in |
| Checked | Index becomes a validated check (pops in); the pass settles back: quieter surface, no shadow, art in secondary text. Primary "Looks good" becomes soft "Checked" (tap to undo) |
| Updated | Ink "Updated" tag next to the title; a warm highlight fades once (2.4s) |
| All checked | Ending pass: validated wash, solid check with two soft ripples, "You’re all set" |

**Flow:** the plan opens at the first part still waiting. Looks good stamps the check, closes the pass and opens the next unchecked one. Checks carry over when Pippa updates the plan after an edit.

**Motion (modest):** passes deal in from 12px below, staggered 60ms (`ease-spring`, .65s); heights open with `grid-template-rows` (`duration-slow`, `ease-spring`); a 2px lift on hover with a fine pointer; the check pops (`ease-pop`). All off under reduced motion.

## Responsive

Max 560px wide. On wide screens "Looks good" takes its own width (min 168px) and the ending's two actions sit side by side. On phones (600px and below) the head and body padding drop to 16px, "Looks good" fills the row (44px target) and the detail chips scroll sideways in one row.

## Accessibility

- Each pass is a `section` labelled "Where to eat, 1 of 4" (+ ", checked", ", updated"). The head is a real `button` with `aria-expanded` and `aria-controls` pointing at the body `role="region"`; the closed body is `inert` (and hidden).
- The checked index carries a visually hidden "Checked: ".
- Route art reads as words: the dashed path is `aria-hidden` and a hidden " to " sits between the codes ("OTP to TSF").
- Detail chips: the group is `role="group"` "Plan details"; each chip's name says what it does and flags guesses: "Change day, now Friday, my guess". Dashes are never the only cue.
- The pen IconButton is labelled with its change ("Change food").
- One hidden `role="status"`: "Weather checked. 2 of 4." / "… 4 of 4. You’re all set."
- Focus: `color-focus-ring` inside the head; after Looks good, move focus to the next pass's head.
- Reduced motion: no deal-in, stamp, ripple, highlight or lift; open and close are instant.

## Tokens

- **headline:** `t-display-md`, `t-body-md`, `color-text-primary`, `color-text-secondary`, `color-text-tertiary`, `color-border-default`, `color-border-strong` (guess, dashed)
- **pass:** `color-surface-raised`, `color-surface-default` (checked), `color-border-subtle`, `stroke-hairline`, `radius-md`, `shadow-sm`, `shadow-md`, `space-4`, `space-5`
- **art:** `font-display`, `color-text-primary`, `color-text-secondary`
- **check:** `color-validated-bg`, `color-validated-fg`, `color-validated-solid`, `color-text-inverse`
- **updated:** `color-text-primary` / `color-text-inverse` (ink tag), `color-highlight`
- **focus:** `color-focus-ring`, `stroke-focus`
- **motion:** `duration-base`, `duration-slow`, `ease-standard`, `ease-spring`, `ease-pop`

## Copy

Source of truth: `pippa-voice-and-tone.md`. As written in the prototype: hint "Dashed ones are my guesses. Tap to change."; change line "Guests changed to 4 people." (one pattern: "<What> changed to <value>."); actions "Looks good" / "Checked"; ending "Ready when you are" + "2 of 4 checked. Check each pass, or send the plan as it is.", then "You’re all set" + "Dinner in Lisbon is planned. Send it on, or let me remind you."; caveats as InlineNote warnings ("Tables for 4 on Friday aren’t confirmed yet."). Section titles are short nouns: Where to eat, Weather, Cost, The evening, Flights, Airport transfers, Things to do.

## Figma

Component set `PlanPass`: Art × State × Updated, plus `PlanHeadline` and `PlanPass / End`. Motion documented here.

## Files

- `css/components/plan-passes.css` (in `pippa.css`). Uses Chip, Button, IconButton and InlineNote.
- The soft button style (`.pp-pass__soft`) stands in until Button ships its `soft` variant; the dashed chip (`.is-guess`) until Chip ships `guess`.
