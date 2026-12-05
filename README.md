# Pippa Design System v2 · HTML/CSS

The Pippa Design System v2 as plain HTML and CSS, one file per component, no build step. Open `index.html` in a browser to see every component.

## What's in the folder

```
index.html                 catalogue of all 48 components and the DotMatrix type treatment
css/
  pippa.css                links everything below, in the right order (use this one file to start)
  tokens.css               colours (light + dark), spacing, radius, size, shadow, blur, type classes, Hanken Grotesk @font-face
  base.css                 root text, box-sizing, focus ring, visually-hidden
  components/<name>.css    one stylesheet per component (button.css, top-bar.css, voice-sheet.css …)
  materials.css            v2: the UI kit gloss, glass and glow over every component (loaded last)
js/
  core.js                  small shared helpers (init, focus trap, outside click, arrow keys)
  icons.js                 the Icon: PippaDS.icon() for Pippa Brand Icons and Phosphor icons (generated from data/icons.json)
components/<Name>/
  index.html               demo page: every variant and state, real markup to copy
  README.md                guidelines: anatomy, properties, states, accessibility, tokens, copy
fonts/                     Hanken Grotesk variable WOFF2 (upright + italic) + licence; Doto (dot matrix, round dots) + licence
assets/logos/              logo masters (SVG): wordmark, Pippa Labs, Cells, Pipon; wordmark, Pippa Labs and Cells also as PNG
assets/app-icons/          ten app-icon treatments (SVG); favicon/: the Pipon favicons, line and filled
assets/glow-marks/         v2: Pipon glow marks (soft bloom, radiant fade, wide aura; black and white)
assets/icon-library/       v2: the cells-node SVG masters (6 are the Pippa Brand Icons, the rest brand artwork)
assets/phosphor/           Standard UI Icons: the curated Phosphor regular SVGs + licence
assets/ui-kit/             v2: the UI kit reference boards and gradients
assets/imagery/            lifestyle scenes and clean glass backgrounds (PNG masters, 960px web previews)
assets/slack-emoji/        the thinking study as animated Slack emoji (team use)
assets/applications/       marketing applications: LinkedIn page banners (not masters)
assets/brand-breakdown/    the founder's brand breakdown (PDF) and the images taken from it
data/                      tokens.json (source of truth), icons.json (icon registry), DTCG export, component specs and token bindings
docs/                      brand and foundations, brand breakdown, logos, marketing design, imagery, voice and tone,
                           accessibility, Figma and Agora guides, and records (copy review, verification, PDF audit, export validation)
a2ui/                      A2UI (agent-built UI): Pippa theme, Pippa catalog, samples and gallery (see a2ui/README.md)
reference/react/           the React implementation, for porting behaviour (same bundle as the claude.ai Design System page)
HANDOFF.md                 what's left to build, written for Claude Code
```

## Use it on a page

```html
<html lang="en" data-theme="light">
<head>
  <link rel="stylesheet" href="pippa-ui/css/pippa.css">
</head>
<body class="pp-root">
  <button type="button" class="pp-btn pp-btn--primary pp-btn--md"><span class="pp-btn__label">Explore</span></button>
  <script src="pippa-ui/js/core.js"></script>
</body>
</html>
```

- Copy markup from a component's `index.html` (open it, inspect, or read the source). Class names are the API: `pp-<component>` for the block, `pp-<component>__<part>` for parts, `pp-<component>--<variant>` for variants.
- Put `class="pp-root"` on `body` (or a wrapper) so text, box-sizing and fonts apply.
- Dark: add `data-theme="dark"` to any container; everything inside re-themes. Product screens use light; dark is for widget boards.
- Icons are inline SVG in `currentColor`, from two sets: Pippa Brand Icons (cells-node, 64 grid, `pp-icon--kit`) for voice and playback, and Standard UI Icons (Phosphor regular, 256 grid, `pp-icon--ph`) for everyday actions. Copy markup from the Icon page, or load `js/icons.js` after `core.js` and use `PippaDS.icon(name, { size })`. Component pages still show the previous glyphs until the migration in `docs/icon-migration.md`.

## What changed in v2

- **Icon library:** the UI kit's cells-node glyphs replace the v1 stroke icons wherever the kit has one (see `docs/brand-and-foundations.md`, Iconography).
- **Materials:** buttons, chips, cards, fields, toggles, sliders, segmented controls and toasts use the kit's gradients (`--gradient-*` in `tokens.css`) and `--shadow-soft`, all in `css/materials.css`. Dark widgets keep the v1 flat look.
- **Glow:** the listening voice button uses the green glow; `.pp-prismatic` gives the kit's prismatic backdrop; Pipon glow marks are in `assets/glow-marks/`.
- **Controls:** checkbox mark and switch knob show the kit spark glyph; radios are olive ring plus gloss dot; toasts are light cream.
- The v1 folder (PIPPA UI CODE) is unchanged.

## Editing

- Change a design value in `css/tokens.css` (and the same token in `data/tokens.json`, which stays the source of truth). Components only use `var(--…)` tokens, never raw colours.
- Change a component in its own `css/components/<name>.css`, and its v2 material in `css/materials.css` (search for its class). If you only use some components, link `tokens.css`, `base.css` and just those files, keeping the order in `pippa.css`.
- Brand rules (logo use, colour ratios, typography, glass, voice) are in `docs/brand-and-foundations.md`. How the brand changes per audience (Pippa Labs, Pippa PA, Pippa BA, Agora) is in `docs/brand-breakdown.md`. Logo files (Pippa, Pippa Labs, Pippa Cells) are in `docs/logos.md`; marketing assets and rules in `docs/marketing-design.md`; the image library in `docs/imagery.md`. Copy rules are in `docs/1-voice-and-tone.md`.

## Status

- **Styles and markup:** complete for all 48 components and DotMatrix. Each demo page matches the React version pixel for pixel.
- **Behaviour:** static. The demo pages show every state, but clicking does not change anything yet: menus don't open, tabs don't switch, dialogs don't close. Native controls (text inputs, selects, checkboxes, radios, sliders) work as normal browser controls. `HANDOFF.md` lists the JavaScript still to write, per component.
- **Open brand decisions** carried from the design system: display type weights (300 in tokens vs 400/500/700 in the brand guidelines), logo clear space and minimum size, the app-icon treatment, the voice icon family.
