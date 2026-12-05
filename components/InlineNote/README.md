# InlineNote

An icon and one line inside content: a caveat, why something is missing, a quiet fact, or an agent that can't answer. It stays with what it's about.

**Source.** Added Dec 2026. Merges PR #17 planning `gap-deck__warn` (the "not confirmed yet" line in a plan), PR #19 rooms on mobile `rk-card__note` ("No times from Ines: Ines’s calendar isn’t shared with this room."), PR #18 rooms `rm-agentdown` (the Room Agent can't answer, dashed box) and the reskin's inline notes. Replaces all four. Not a Banner (no container, no dismiss, not page-level) and not a Toast (it doesn't go away).

**Anatomy.** Icon (16px, or 20px at md) → text (13/18 secondary, or 15/22 at md). The icon sits on the first line; long text wraps under itself.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `tone` | Variant | warning · info · neutral · agent-down |
| `size` | Variant | sm (default, 13/18) · md (15/22) |
| `icon` | Instance swap | alert (warning), info (info), any (neutral, e.g. lock), clock (agent-down) |
| `text` | Text | One sentence |

## States

Static. Only the icon carries colour: warning `color-feedback-warning-fg`, info `color-feedback-info-fg`, neutral `color-text-tertiary`. Agent-down adds a dashed box (dashed means an agent).

## Responsive

Fills its container's width; the text wraps. Agent-down is inline on wide screens and full width on phones.

## Accessibility

- Plain text in a `p`; the icon is decorative (`aria-hidden`), so the words carry the meaning. Never use colour or the icon alone.
- If the note appears after load (a check fails, an agent goes down), announce it through the surrounding live region rather than making every note a live region.
- Contrast: the text is `color-text-secondary` on any surface; icons meet 3:1.

## Tokens

- **text:** `font-text`, `color-text-secondary`
- **icon:** `size-icon-sm`, `size-icon-md`, `color-feedback-warning-fg`, `color-feedback-info-fg`, `color-text-tertiary`
- **agent-down:** `color-border-strong` (dashed), `stroke-hairline`, `radius-sm`, `space-2`, `space-3`

## Copy

Source of truth: `pippa-voice-and-tone.md`. One sentence, plain, saying what isn't certain or why something is missing, and never blaming: "Flight times and fares for these dates aren’t confirmed yet.", "Tables for 4 on Friday aren’t confirmed yet.", "No times from Ines: Ines’s calendar isn’t shared with this room.", "Only you can see this."

## Figma

Component set `InlineNote`: Tone × Size.

## Files

- `css/components/inline-note.css` (in `pippa.css`). Used inside PlanPasses (warnings) and next to TimeSlotPicker results.
