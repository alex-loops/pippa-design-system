# SearchField

Pill search input with a leading search icon and a clear button.

**Source.** PDF: 'Search anything' field. Added: clear button, Esc to clear, small size.

**Anatomy.** Pill control → search icon → input → [clear button].

## Properties

| Property | Figma type | Values |
|---|---|---|
| `placeholder` | Text |  |
| `size` | Variant | sm · md |
| `state` | Variant | default · focus · filled |
| `helperText` | Text | Optional, off by default. Only when the scope isn't clear from the placeholder |

## States

Same as TextField, in a pill: white fill, 1px ink border, `color-focus-halo` ring on focus. Clear appears once there is text.

## Responsive

Full width on mobile; max 480px in desktop toolbars.

## Accessibility

- Wrapped in `role=search`; visually hidden label.
- Clear button is labelled and returns focus to the input; Esc also clears.

## Tokens

- **container:** `color-surface-sunken`, `color-surface-raised`, `radius-full`
- **focus:** `color-focus-ring`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§6). Placeholder invites: 'Search anything'. No-result copy belongs to EmptyState: echo the query, suggest a fix.

## Figma

 Component set `SearchField`: Size × State. Auto Layout horizontal, Fill × Fixed 36/44, padding H 16, gap 8, radius full, no stroke at rest.

## v2 materials

None: flat white pill with an ink hairline, no gradient and no shadow (changed 2 Nov 2026).
