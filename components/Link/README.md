# Link

Text that takes you somewhere: an inline link in a sentence, a standalone link on its own line, an external link with its indicator, and BackLink (arrow-left and where you go back to).

**Source.** Added Dec 2026. From the app reskin's `rk-link` (Details, Privacy policy, "Memory settings", "Use account default"; main) and the spaces / Whisper `wx-link` and `wx-back` (`pippa-new-home-spaces`). Replaces those and Life Ring's underlined text buttons.

**Anatomy.** Inline: text, underlined. Standalone: text (medium) [· icon]. External: text · external icon · hidden "(opens in a new tab)". BackLink: arrow-left icon · label.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `variant` | Variant | inline (default) · standalone · back |
| `external` | Boolean | Adds the external icon and the hidden "(opens in a new tab)"; only with `target="_blank"` |
| `surface` | Variant | default · on-dark (imagery, glass, plates that don't switch theme) |
| `state` | Variant | rest · hover · focus |
| `element` | — | `<a href>` to go somewhere; `<button>` to act in place (same look) |

## States

- **Inline**: `color-text-link`, always underlined (1px, offset 2px); hover thickens the underline to 2px.
- **Standalone**: medium weight, no underline at rest, underlined on hover.
- **BackLink**: `color-text-secondary`, its label underlined and `color-text-primary` on hover.
- **Focus**: 2px `color-focus-ring` (on-dark: `color-text-on-glass`), offset 2px, rounded.

## Responsive

Inline links wrap with their sentence. Standalone and BackLink are 32px tall with a stretched 44px target (`::after`), so they can sit in dense headers without growing them. BackLink's left padding hangs outside the content edge, so its arrow lines up with the text below.

## Accessibility

- Never colour alone: inline links are always underlined.
- External: the icon is decorative; `<span class="pp-vh"> (opens in a new tab)</span>` says it. Use `rel="noopener noreferrer"`.
- A link names its destination ("Memory settings", "Open Weekend crew"), never "click here".
- BackLink names where it goes ("Profile", "Back to Group details"), not just "Back", when there is room.
- `<button class="pp-link">` keeps button semantics for in-place actions ("Use account default (On)").
- Reduced motion: no colour transition.

## Tokens

- **text:** `color-text-link`, `color-text-secondary`, `color-text-primary` (back hover), `color-text-on-glass` (on-dark)
- **shape:** `radius-xs` (focus), `radius-sm` (back), `space-1`, `space-2`, `space-8` (32px), `size-target-min`
- **line:** `stroke-hairline`, `stroke-focus`
- **icon:** `size-icon-sm`
- **focus:** `color-focus-ring`, `stroke-focus`
- **motion:** `duration-fast`, `ease-standard`

## Copy

Source of truth: `pippa-voice-and-tone.md`. Link text is the destination or action in sentence case, no full stop, with a non-breaking space before its last word so it never orphans ("Memory settings", "Open chat details", "How your calendar data is used"). Hidden text exactly " (opens in a new tab)".

## Figma

Component `Link`: Variant × State × Surface, External boolean.

## Files

- `css/components/link.css` (in `pippa.css`). Icons `external`, `arrow-left`.
