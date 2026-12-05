# Badge

Small status or category label, plus count and pip indicators on icons.

**Source.** PDF: count dot on navigation and 'New' style labels. Added: full tone set, outline, sizes, pip. Dec 2026: solid (inverse) tone for changes (PR #17 `gap-tag`: 'Updated'), xs size for tags after a name (PR #18 `rm-tag`: 'Agent', 'Proposal'), `ai` tone (life-ring `.r-ai`), validated tone and validated count (life-ring `.rh-n`). Count fixed so one digit stays a circle.

**Anatomy.** Pill → [dot or icon] → label. Count: number in a terracotta pill anchored to an icon's top-right. Pip: 10px dot.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `tone` | Variant | neutral · brand · info · success · warning · error · solid · validated · ai |
| `variant` | Variant | soft (default) · outline · count · pip |
| `size` | Variant | xs 16 · sm 20 · md 24 |
| `dot / icon` | Boolean / instance swap |  |
| `max` | Number | Count shows 99+ above max |

## States

Static. Badges are never interactive; wrap them in a Button or Chip if they need to be.

**Dec 2026.** Green means validated (done, checked, booked: `pp-badge--validated`), so a change is shown in ink: `pp-badge--solid` ('Updated') uses `color-surface-inverse` and flips to cream in dark. `pp-badge--ai` is `color-assistant-solid`. On a count, validated is solid (`color-validated-fg` fill). Counts are 20 × 20 with 4px side padding, so 1–9 stay round and 10+ grow into a pill.

## Responsive

Never truncates; keep labels to 1–2 words.

xs (16px, 10px semibold, 4px corners) sits inline after 13–15px text; don't use it as a standalone status.

## Accessibility

- Tone is always paired with words (and optionally an icon), never colour alone.
- Counts and pips carry an accessible label ('3 new', 'Unread messages').
- Solid and ai badges carry words ('Updated', 'AI'), never colour alone.

## Tokens

- **tones:** `color-surface-sunken`, `color-surface-accent`, `color-feedback-info-bg`, `color-feedback-info-fg`, `color-feedback-success-bg`, `color-feedback-success-fg`, `color-feedback-warning-bg`, `color-feedback-warning-fg`, `color-feedback-error-bg`, `color-feedback-error-fg`
- **count:** `color-feedback-error-fg`, `color-action-on-primary`
- **shape:** `radius-full`
- **solid:** `color-surface-inverse`, `color-text-inverse`
- **validated:** `color-validated-bg`, `color-validated-fg`
- **ai:** `color-assistant-solid`, `color-assistant-on-solid`
- **xs:** `space-4`, `space-1`, `radius-xs` (half)

## Copy

Source of truth: `pippa-voice-and-tone.md` (§4, §7). One or two words stating a status: 'Saved', 'Not saved', 'Updating', 'Only you'. Never 'Failed' or 'Sync'. Dec 2026: Tags are one word in sentence case: 'Agent', 'Proposal', 'Updated', 'AI'.

## Figma

 Component set `Badge`: Tone × Variant × Size, booleans Dot / Icon. Auto Layout horizontal, Hug × Fixed 20/24, padding H 8/10, gap 4, radius full. `Badge/Count` and `Badge/Pip` as separate components for anchoring to icons (absolute position −4, −4).
