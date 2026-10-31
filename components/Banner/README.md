# Banner

Inline message about the state of a page or section, with optional actions.

**Source.** Added (the PDF has no alert patterns; tones follow the proposed status colours).

**Anatomy.** Icon → title → description → actions → dismiss.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `tone` | Variant | info · success · warning · error · neutral |
| `layout` | Variant | inline (card) · page (full-width bar) |
| `title / description` | Text |  |
| `actions` | Slot | 1–2 small buttons |
| `dismissible` | Boolean |  |

## States

Static; dismiss removes it. Error and warning announce immediately (`role=alert`); others are polite (`role=status`).

## Responsive

Inline banners fill their container. Page banners put title, text and action on one line and stack below 560px (container query).

## Accessibility

- Icon plus title make tone clear without colour.
- Messages say what happened and what to do next.
- Dismiss is a labelled button; don't auto-dismiss banners.

## Tokens

- **tones:** `color-feedback-*-bg`, `color-feedback-*-fg`
- **neutral:** `color-surface-default`, `color-border-subtle`
- **text:** `color-text-primary`, `color-text-secondary`
- **shape:** `radius-lg`, `space-4`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§7, §8). Title states the fact; body adds the consequence or the safe state; actions name the fix ('Reconnect calendar', 'Try again').

## Figma

 Component set `Banner`: Tone × Layout, booleans Title / Description / Actions / Dismiss. Auto Layout horizontal, Fill × Hug, padding 16 (page: 12×24), gap 12, radius lg (page: 0).
