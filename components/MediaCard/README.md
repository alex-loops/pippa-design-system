# MediaCard

Card for a suggested place or stop, or a voice note, with artwork and one action.

**Source.** PDF: media card layout. The PDF's Focus / Chill Session content is replaced with suggestions and voice notes, which Pippa actually handles. Examples use sample data.

**Anatomy.** Artwork (image or soft spectral placeholder, optional badge) → title · mono subtitle → icon action.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `title / subtitle` | Text |  |
| `image / imageAlt` | Image |  |
| `badge` | Text |  |
| `action` | Instance | icon, label (required), variant |

## States

Action carries states; card itself is static.

## Responsive

16:10 artwork; 2-up on phones, 3–4-up on desktop.

## Accessibility

- Action label names the item ('Add Gallery visit to your plan', 'Play voice note').
- Decorative artwork has no alt; meaningful photos need one.

## Tokens

- **surface:** `color-surface-default`, `radius-xl`, `radius-lg`
- **art:** `palette spectral stops (placeholder only)`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§5). Action names the item: 'Add Gallery visit to your plan', 'Play voice note'.

## Figma

 Component `MediaCard`: Badge × Action. Vertical Auto Layout padding 16, gap 16; artwork frame Fill, ratio 16:10, radius lg.
