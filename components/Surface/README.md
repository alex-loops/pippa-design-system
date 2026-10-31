# Surface

The container every card, widget, sheet and floating bar is built on; it owns the solid or glass treatment so components never style their own backgrounds.

**Source.** PDF (glass modules and cards) with the approved treatment rules: solid by default, subtle glass optional, expressive glass for the voice sheet only.

**Anatomy.** Container → content slot. Treatment sets fill, border, blur and shadow together.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `treatment` | Variant | solid (default) · raised · sunken · glass · glass-expressive |
| `padding` | Variant | none · sm · md · lg |
| `radius` | Variant | md · lg (default) · xl · full |
| `elevation` | Variant | 0–3 (solid fills only) |
| `theme` | Variant | inherit · light · dark — sets `data-theme` for widget scopes |

## States

Static. Interactive surfaces (a tappable card) add hover = elevation +1 and the standard focus ring.

## Responsive

Padding steps down one size below `bp-md` (lg → md). Width is always set by the parent layout.

## Accessibility

- Text on glass uses `color-text-primary` or `color-text-secondary` only.
- Glass falls back to solid when blur is unsupported or `prefers-reduced-transparency` is set.
- Forms, inputs and long text never sit directly on expressive glass.

## Tokens

- **solid:** `color-surface-default`, `color-border-subtle`, `shadow-none`
- **raised:** `color-surface-raised`, `shadow-sm`, `shadow-md`, `shadow-lg`
- **sunken:** `color-surface-sunken`
- **glass:** `color-surface-glass`, `color-border-glass`, `blur-sm`, `shadow-glass`
- **glass-expressive:** `color-surface-glass-expressive`, `color-border-glass-expressive`, `blur-md`, `shadow-glass-expressive`
- **radius:** `radius-md`, `radius-lg`, `radius-xl`, `radius-full`
- **padding:** `space-3`, `space-4`, `space-5`, `space-6`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§1). No copy of its own. Text placed on glass uses primary or secondary styles only.

## Figma

 Component set `Surface` with properties Treatment, Padding, Radius, Elevation. Auto Layout vertical, Hug × Hug (Fill in layouts), padding from space variables, gap `space-3`. Glass: Figma has background blur but no `saturate()`; use Layer blur = Background blur 20 (subtle) / 40 (expressive) and fill bound to `color/surface/glass`. The expressive sheen is a second linear-gradient fill and needs manual setup.

## v2 materials

Solid cards are cream gloss (`gradient-cream`) with a white edge; glass cards use `gradient-glass`, a white edge and a 30% inner edge. Use `.pp-prismatic` for the kit's prismatic backdrop behind glass.
