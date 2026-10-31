# Accessibility

Target: **WCAG 2.2 AA** in both themes.

- **Text contrast** ≥ 4.5:1 (3:1 at 24px+ or 19px bold). Every `color-text-*` (except disabled) and every `color-action-on-*` pair is verified in light and dark.
- **Non-text contrast** ≥ 3:1 for control borders (`color-border-strong`), checked indicators (`color-control-checked`, `color-control-on`) and the focus ring.
- **Focus** — 2px `color-focus-ring`, 2px offset, on every interactive element, visible on glass and imagery too (2.4.7, 2.4.11). Never remove outlines without this replacement.
- **Targets** ≥ 44×44px on touch (`size-target-min`); WCAG 2.2 2.5.8 requires 24px.
- **Not colour alone** — selected states pair lilac with a check icon; errors pair terracotta with an icon and text.
- **Glass** — text on glass must be tested against the real image; add a tint if it drops under 4.5:1. Offer `prefers-reduced-transparency` fallback to solid `color-surface-default`.
- **Motion** — honour `prefers-reduced-motion`.
- **Voice features** — every voice action has a typed equivalent (the PDF's Type / Speak switch), live transcripts are exposed to screen readers via `aria-live="polite"`, and recording state is announced, not only animated.
- **Dot-matrix numerals** (`numeral-dot`) must carry an accessible text value; never use them for long strings.

| Known source pair kept for brand | Ratio | Rule |
|---|---|---|
| White on mint / sage panels | ~1.9:1 | Logo use only, never text |
| `palette-lilac-400` on cream | 2.1:1 | Decorative only |
| `palette-green-300` (Sage) on cream | 1.7:1 | Fill only, never a boundary or text |

## Final audit additions

- **Dark tertiary text** now aliases `palette-neutral-300` (was `neutral-400`, 4.35:1 on raised surfaces). It now passes on every dark surface (6.7:1 minimum).
- **Text on glass** uses primary or secondary only. Components promote tertiary captions to secondary on any glass surface. On the approved soft imagery the darkest realistic point gives 5.3:1 for secondary text.
- **Photography behind glass** must keep a relative luminance of at least 0.35 behind text (roughly no darker than `#A59F97`), or the surface falls back to solid.
- **Listbox** now moves focus into the list on every open, so arrow keys and type-ahead work after a click or Enter.
- **Verified by script:** 15 keyboard and pointer interactions (tabs, segmented controls, menus, listboxes, dialogs, toasts, voice sheet, dial, radial menu, composer, permission request) and no horizontal overflow at 390px in any preview.
