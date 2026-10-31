# Badge

Small status or category label, plus count and pip indicators on icons.

**Source.** PDF: count dot on navigation and 'New' style labels. Added: full tone set, outline, sizes, pip.

**Anatomy.** Pill → [dot or icon] → label. Count: number in a terracotta pill anchored to an icon's top-right. Pip: 10px dot.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `tone` | Variant | neutral · brand · info · success · warning · error |
| `variant` | Variant | soft (default) · outline · count · pip |
| `size` | Variant | sm 20 · md 24 |
| `dot / icon` | Boolean / instance swap |  |
| `max` | Number | Count shows 99+ above max |

## States

Static. Badges are never interactive; wrap them in a Button or Chip if they need to be.

## Responsive

Never truncates; keep labels to 1–2 words.

## Accessibility

- Tone is always paired with words (and optionally an icon), never colour alone.
- Counts and pips carry an accessible label ('3 new', 'Unread messages').

## Tokens

- **tones:** `color-surface-sunken`, `color-surface-accent`, `color-feedback-info-bg`, `color-feedback-info-fg`, `color-feedback-success-bg`, `color-feedback-success-fg`, `color-feedback-warning-bg`, `color-feedback-warning-fg`, `color-feedback-error-bg`, `color-feedback-error-fg`
- **count:** `color-feedback-error-fg`, `color-action-on-primary`
- **shape:** `radius-full`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§4, §7). One or two words stating a status: 'Saved', 'Not saved', 'Updating', 'Only you'. Never 'Failed' or 'Sync'.

## Figma

 Component set `Badge`: Tone × Variant × Size, booleans Dot / Icon. Auto Layout horizontal, Hug × Fixed 20/24, padding H 8/10, gap 4, radius full. `Badge/Count` and `Badge/Pip` as separate components for anchoring to icons (absolute position −4, −4).
