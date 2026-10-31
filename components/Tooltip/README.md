# Tooltip

Short label that appears on hover or focus, mainly for icon-only controls.

**Source.** Added.

**Anatomy.** Small inverse box above (or below) the trigger, optional shortcut.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `content` | Text | One short phrase |
| `placement` | Variant | top · bottom |
| `shortcut` | Text |  |
| `delay` | Number | Default 400ms on hover; instant on focus |

## States

Shows on hover after a delay, immediately on keyboard focus; Esc hides.

## Responsive

Touch devices don't show tooltips; anything essential must also be visible or in the accessible name.

## Accessibility

- `role=tooltip`, linked by `aria-describedby`.
- Never put interactive content or essential information in a tooltip.
- Icon buttons keep their own `aria-label`; the tooltip adds a visible label.

## Tokens

- **surface:** `color-surface-inverse`, `color-text-inverse`, `radius-xs`, `shadow-sm`
- **type:** `body-sm`, `mono-sm`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§6). A few words naming the control. Never essential information.

## Figma

 Component `Tooltip`: Placement × Shortcut. Auto Layout horizontal, Hug, padding 6×10, radius xs. Use Figma's 'While hovering' overlay in prototypes.
