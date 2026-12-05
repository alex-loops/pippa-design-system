# EmptyState

Explains why a space is empty and what to do next.

**Source.** Added; uses the calm voice from the PDF ('Less noise. Better choices.'). Dec 2026: art slot (`pp-empty__art--media`) instead of the icon circle, for illustrations, glow marks or photos (the audit: EmptyState always drew an icon circle).

**Anatomy.** Icon in a sage circle → title → description → actions.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `icon` | Instance swap | Instance swap (circle) or art (`pp-empty__art--media`: image or SVG, no circle) |
| `title / description` | Text |  |
| `actions` | Slot | 1–2 buttons |
| `size` | Variant | page · compact |

## States

Static.

**Dec 2026.** Art: no circle or fill, 160px wide (72px compact), images get soft corners (`radius-lg`, `radius-md` compact). Paired light / dark images (`pp-brandmark--on-light` / `--on-dark`) switch with the theme.

## Responsive

Centred, max 440px. Compact size inside cards and lists.

## Accessibility

- Title is a real heading (`headingLevel`).
- Primary action is the most useful next step, not a dead end.
- Art is decorative (`aria-hidden`, empty alt); the title carries the meaning.

## Tokens

- **art:** `color-surface-accent`, `color-text-primary`
- **text:** `title-md`, `body-md`, `color-text-secondary`
- **art:** `radius-lg`, `radius-md`, `space-1`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§9). What this space is for, then one next step. Search: echo the query and suggest a fix.

## Figma

 Component set `EmptyState`: Size, booleans Description / Actions. Auto Layout vertical, centre, Hug × Hug (max 440), padding 40/24 (compact 24/16), gap 12.
