# Building Pippa Design System v2 in Figma

A visual export never becomes a native component library on its own. Build each component set from these files. `figma-handoff.md` (in this folder) has the full conventions; this is the step-by-step.

## Step 1 · Variables

Import `tokens/pippa-tokens.dtcg.json` with Tokens Studio or a DTCG variables importer.

| Collection | From | Modes |
|---|---|---|
| Primitives | `primitive.color` | one |
| Semantic | `semantic.light`, `semantic.dark` (aliases to Primitives) | Light, Dark |
| Dimension | `dimension.*` (space, radius, stroke, size, breakpoint, blur, opacity, z) | one |

Check the import against `tokens/themes.json` (resolved values per mode).

## Step 2 · Styles

- **Text styles:** create the 19 styles in `pippa-tokens.dtcg.json → typography` (or `tokens.css` `.t-*`), in groups Display, Titles, Text, Data & meta.
- **Effect styles:** `shadow-none/sm/md/lg/glass/glass-expressive`, light and dark values from `themes.json`.
- **Glass:** for each treatment in `tokens/glass.json`: fill bound to the glass variable, background blur 20 (subtle) or 40 (expressive), 1px stroke bound to the border variable, the shadow effect style, and for expressive glass a second gradient fill using the documented sheen.
- **State layers:** `color-state-hover` and `color-state-hover-inverse` as a second fill on hover variants.

## Step 3 · Pages

Cover · Foundations · Icons · Actions · Forms · Navigation · Feedback · Overlays · Widgets · Pippa · Templates · Archive.

## Step 4 · Components, in this order

1. `Icon/Utility`, then `Icon/Brand` (each brand variant wraps a utility instance).
2. `Surface` (Treatment × Padding × Radius × Elevation).
3. Actions → Forms → Navigation → Feedback → Overlays → Widgets → Pippa → Templates.

For each, follow `components/components.json`:
- `properties` → component properties, with the same names (Variant, Size, State, Treatment, booleans, text).
- `tokens` → bind every fill, stroke and text colour to a **Semantic** variable; padding, gap and radius to **Dimension** variables.
- `figma` → Auto Layout direction, sizing, padding and gap.
- `dependsOn` → nest those component instances rather than redrawing them.
- `copy` → paste the rule into the component description.

Compare each finished set with `visual-reference/screenshots/<Component>.png` and the live preview in `components/previews/`.

## Step 5 · Dark widgets

Set the Semantic collection mode to Dark on widget frames. There are no separate dark components.

## Needs manual work in Figma

- Focus rings with a 2px offset (outer frame).
- Glass `saturate()`, the expressive sheen and specular inner shadows (approximations).
- Smart Animate: segmented thumb, switch knob, waveform, voice pulse, sheet entry.
- RadialMenu petals (absolute positions at 60°) and TrustDial arcs (vectors).
- Container-query behaviour (TopBar collapse, Breadcrumbs back link, BottomNav labels) as explicit variants.
- Keyboard behaviour, focus trapping and live regions: code only; document in descriptions.
- Final brand assets once the identity is validated.
