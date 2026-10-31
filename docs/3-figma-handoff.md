# Figma handoff (Stage 5)

What transfers directly, what needs rebuilding, and in what order. A visual export (SVG, image or HTML capture) never becomes a native component library on its own: every component below has to be built as a Figma component set from these specs.

## Files to import

| File | Where | Becomes |
|---|---|---|
| `assets/Tokens/pippa-tokens.dtcg.json` | Tokens Studio or a DTCG variables plugin | **Primitives** collection (1 mode), **Semantic** collection (Light, Dark modes, aliasing primitives), **Dimension** collection (space, radius, stroke, size, blur, opacity, z) |
| same file, `typography` | Create manually or with Tokens Studio | Text styles: display-xl … mono-sm, numeral-dot |
| same file, `shadow-*` | Manual | Effect styles (Figma can't hold CSS shadow strings in variables) |
| `assets/Tokens/component-tokens.json` | Reference while building | Which semantic variable each component layer binds to |
| `pippa-voice-and-tone.md` | Figma page `Voice and tone` and every component description | Copy rules; component descriptions quote their **Copy** section |

## Page structure

`Cover` · `Foundations` (colour, type, space, grid, radius, elevation, glass) · `Icons` (Icon/Utility, Icon/Brand) · `Actions` · `Forms` · `Navigation` · `Feedback` · `Overlays` · `Widgets` · `Pippa` · `Templates` (NavigationPatterns, Screens) · `Archive`.

## Build order

1. Variables and styles (above).
2. `Icon/Utility`, then `Icon/Brand` (each brand variant wraps a utility instance until final artwork).
3. `Surface` (Treatment × Padding × Radius × Elevation) — everything sits on it.
4. Actions and form controls, then navigation, feedback, overlays, widgets, Pippa components, templates.

## Conventions

- Component set names match code (`Button`, `TextField`, `VoiceSheet`). Properties in Title Case match props: `Variant`, `Size`, `State`, `Treatment`, booleans `Icon start`, text `Label`.
- Every fill, stroke and text colour binds to a **Semantic** variable; never a primitive or a hex.
- Auto Layout on every component, using Dimension variables for padding, gap and radius. Each component README has its exact Auto Layout spec.
- Dark widgets: switch the **Semantic** collection mode to Dark on the widget frame. No duplicate dark components.

## Needs manual conversion

- Focus rings with offset (outer frame with 2px gap).
- Glass `saturate()`, the expressive sheen gradient and specular inner shadows (approximate with background blur + gradient fill + inner shadow effect).
- Sliding thumbs, waveform and pulse animations (Smart Animate between variants).
- RadialMenu and TrustDial geometry (absolute positioning, vector arcs).
- Keyboard behaviour, focus trapping and live regions (code only; document in component descriptions).
- Container queries (TopBar collapse, Breadcrumbs back link): build as separate variants.

## Type and state layers

- Text styles: 19 styles including `body-compact` (14/21), `label-lg` (16/22) and `numeral-dot-lg` (64), added in the final audit because approved components already used those sizes.
- Component CSS sets font sizes as literal values from the type scale (CSS can't reference a text style). In Figma, apply the named text style instead; the README of each component lists which style each element uses.
- State layers: `color-state-hover` and `color-state-hover-inverse` are semi-transparent overlays; in Figma add them as a second fill on hover variants.
- The expressive-glass sheen is a fixed gradient recipe (white 30% → 4% → 10% light, 10% → 0% → 3% dark), not a token; rebuild it as a gradient fill.

## Export package contents (when requested)

Tokens (`tokens.json`, DTCG), `component-tokens.json`, component code (`bundle.js`, `bundle.css`, `index.d.ts`), every component guideline, `pippa-voice-and-tone.md`, Copy review log, Accessibility, Figma handoff, Brand readiness and Verification report. The voice and tone guideline is a required part of the package for Figma and Agora.

## Code

`components/bundle.js` (React, `window.PippaDS`), `components/bundle.css`, `components/index.d.ts`. Props map 1:1 to Figma properties, so Code Connect mappings are direct.
