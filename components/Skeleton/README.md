# Skeleton

Placeholder shapes that mirror the real layout while content loads.

**Source.** Added.

**Anatomy.** Text lines, title, circle, rect, pill; group wrapper announces loading.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `shape` | Variant | text · title · circle · rect · pill |
| `lines` | Number | Multi-line text |
| `width / height` | Size |  |

## States

Soft shimmer (1.6s); static under reduced motion.

## Responsive

Use the same layout as the loaded content so nothing jumps.

## Accessibility

- Wrap in `SkeletonGroup` (`role=status`, `aria-busy`, hidden 'Loading' text); skeleton shapes themselves are hidden.
- Show skeletons only after ~300ms to avoid flashes.

## Tokens

- **fill:** `color-surface-sunken`, `color-surface-default`
- **shape:** `radius-sm`, `radius-full`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§9). The hidden status label names what's loading: 'Loading your plan'.

## Figma

 Component set `Skeleton`: Shape, Fill × Fixed. No shimmer in Figma (static sunken fill).
