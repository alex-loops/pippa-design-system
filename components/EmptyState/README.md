# EmptyState

Explains why a space is empty and what to do next.

**Source.** Added; uses the calm voice from the PDF ('Less noise. Better choices.').

**Anatomy.** Icon in a sage circle → title → description → actions.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `icon` | Instance swap | Brand icons preferred |
| `title / description` | Text |  |
| `actions` | Slot | 1–2 buttons |
| `size` | Variant | page · compact |

## States

Static.

## Responsive

Centred, max 440px. Compact size inside cards and lists.

## Accessibility

- Title is a real heading (`headingLevel`).
- Primary action is the most useful next step, not a dead end.

## Tokens

- **art:** `color-surface-accent`, `color-text-primary`
- **text:** `title-md`, `body-md`, `color-text-secondary`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§9). What this space is for, then one next step. Search: echo the query and suggest a fix.

## Figma

 Component set `EmptyState`: Size, booleans Description / Actions. Auto Layout vertical, centre, Hug × Hug (max 440), padding 40/24 (compact 24/16), gap 12.
