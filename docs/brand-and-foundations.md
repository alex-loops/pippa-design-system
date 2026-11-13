**Less noise. Better choices. More agency.** The Pippa Design System is the interface system for the Pippa brand family: calm, tactile, human. Version 1.0 (approved 9 October 2026) with the Pippa tool kit folded in: the selected brand typeface (Hanken Grotesk), the production logo masters, the app-icon treatments and the concise brand guidelines of 14 October 2026.

**Version 2 (23 October 2026).** This system extends v1 with the Pippa Design System v2 kit of parts and the Illustrator-checked Pipon glow marks: a new icon library (cells-node glyphs), gloss and glass materials for buttons, cards and controls, and the green listening glow. v1 stays available unchanged as its own design system.

Status: **in development**. Values marked *proposal* or *candidate* below are not approved by the brand source; do not present them as final.

## Brand family

One shared identity, palette and material language; the audience changes the emphasis.

| Brand | Role | Speaks | Emphasis |
|---|---|---|---|
| **Pippa Labs** | The overarching maker | Measured, informed and clear | Company story, research, partnerships, the people building the ecosystem |
| **Pippa** | The consumer brand | Warm, direct and reassuring | Everyday usefulness, personal choice, a calmer digital life |
| **Pippa On** | The developer brand | Precise, open and useful | Building, integration, practical documentation |

How the brand is applied across Pippa Labs, Pippa PA, Pippa BA and Agora (logo, colours and design elements per audience) is set out in **Brand breakdown** (`docs/brand-breakdown.md`), from the founder's breakdown of 9 November 2026. The table above is unchanged until the two are reconciled.

Brand essence: **On your side. On your terms.** Pippa connects people's intent with trusted capability; the brand stands for greater control over our digital lives.

- **Agency** means control and consent.
- **Trust** grows through proof and transparency.
- **Fairness** values relevance over paid prominence.
- **Integrity** puts principles before growth.

Core lines, used as written: "Less noise. Better choices. More agency." and "On your side. On your terms."

## Content fundamentals

The **Voice and tone** section is the source of truth for every product string. In short: calm confidence, human warmth.

- Lead with the useful outcome. Short, natural sentences. Plain language.
- Explain what people control. Use "you" and "your" naturally.
- Keep claims specific and provable. Never claim perfect privacy, guaranteed trust or a capability the product does not have.
- Sentence case everywhere; `overline` is the only uppercase style.
- Use playful Pip language sparingly.
- By audience: **Labs** explains the thinking and evidence; **Pippa** makes everyday benefits easy to understand; **On** gives direct instructions and precise terms.

| Instead of | Write |
|---|---|
| "Unlock limitless AI." | "Less noise. Better choices." |
| "We take care of everything." | "You choose what happens next." |

Buttons name the outcome, verb first, 1–3 words ("Save to calendar", "Keep plan"). "Explore" and "Speak" may stand alone. Never "OK", "Submit" or "Learn more".

## Logos

Use the supplied masters only (group **Logos**). All lettering is outlined; no font is needed to display a logo.

| Mark | Files | Use | Aspect (viewBox) |
|---|---|---|---|
| Pippa wordmark | `pippa-wordmark-black.svg` · `-white.svg`; PNG `pippa-wordmark-black-1200.png` · `-2400.png` and `pippa-wordmark-white-1200.png` · `-2400.png` | Introduces the consumer brand; the wordmark in product screens (`TopBar`, `Sidebar`) | 965.96 × 342.71 |
| Pippa Labs wordmark | `pippa-labs-black.svg` · `-white.svg`; PNG `pippa-labs-black-1200.png` · `-2400.png` and `pippa-labs-white-1200.png` · `-2400.png` | The maker brand: company site, deck headers, email signatures. See **Logos** in the overview for every file | 1209.04 × 311.37 |
| Cells (brain lockup) | `pippa-brain-black.svg` · `-white.svg`; PNG `pippa-brain-black-1200.png` · `-2400.png` and `pippa-brain-white-1200.png` · `-2400.png` | The emblem: the wordmark wrapped in mirrored "cells"; round profile artwork | 639.83 × 729.91 |
| Pipon (standalone curved mark) | `on-pippa-symbol-black.svg` · `-white.svg` | The hooked "a" alone: toggle knob, radial-menu centre, minimal mark | 348.99 × 345.19 |
| Cells, solid-eyes alternate | `pippa-brain-solid-eyes-black.svg` · `-white.svg` | Separate source variant. Do not substitute for Cells without a brand decision | 640.41 × 730.99 |

Naming: the deck and working doc label the three masters **PIPPA · CELLS · PIPON**; the brand suite files the curved mark as `04-On-Pippa-Symbol` (a symbol, not an "On Pippa" text lockup).

Rules:

- Use the wordmark to introduce the brand; use a symbol where the context is already clear.
- Keep the exact proportions, spacing and curves. No stretching, rotating, redrawing or effects on a flat master.
- **Never retype the wordmark in Hanken Grotesk.** Place the SVG.
- Light background → the black master; dark background → the white master. Give the mark clear breathing room and no competing imagery behind it.
- Choose a size that preserves every counter and curve at the final viewing size.
- Flat masters are pure `#000000` / `#FFFFFF` (print: C0 M0 Y0 K100 / paper knockout). The deck also says "Use Ink on light backgrounds"; Ink (`palette-neutral-800` `#2F2E23`) masters are not supplied.
- 3D, glass, embossed and fabric renders are applications, not replacement masters.
- **Clear space and minimum size are not specified yet** ("need a measured master specification"). The 4% padding on the exported artboards is handling padding, not a clear-space rule.

## Colour

Two layers. Components use semantic `color-*` tokens only, never a `palette-*` token or a raw hex.

### Core palette

The eight brand colours. Screen values (HEX/RGB) are the specification.

| Colour | HEX | RGB | Brand role | Token | Pantone (candidate only) |
|---|---|---|---|---|---|
| Ink | `#2F2E23` | 47 / 46 / 35 | Primary text and UI | `palette-neutral-800` | 412 C |
| Graphite | `#514B3C` | 81 / 75 / 60 | Secondary text and surfaces | `palette-neutral-600` | 418 C |
| Moss | `#B3C2A7` | 179 / 194 / 167 | Brand accent and interactive | `palette-moss-300` | 5665 C |
| Sage | `#B3C29F` | 179 / 194 / 159 | Highlights and states | `palette-green-300` | 5793 C |
| Stone | `#D9CABA` | 217 / 202 / 186 | Backgrounds and cards | `palette-neutral-200` | 7527 C |
| Mist | `#BDC3C6` | 189 / 195 / 198 | Dividers and borders | `palette-mist-300` | 428 C |
| Lavender | `#E1D7DE` | 225 / 215 / 222 | Subtle accents and UI elements | `palette-lavender-200` | 5245 C |
| Clay | `#B39D84` | 179 / 157 / 132 | Human accent and editorial | `palette-clay-300` | 2312 C |

**Cream `#F4F2EC`** (`palette-neutral-50`) is the working page background; it reaches the UI as `color-bg-canvas`. Pantone references are "proposed visual approximations, not approved equivalents"; match physical swatches with the printer.

Usage ratio: **70% neutral · 20% organic · 10% spectral.**

- **Neutral** — `color-bg-canvas`, `color-surface-*`, `color-text-*`: the cream, paper and ink that carry every screen.
- **Organic** — `color-action-accent`, `color-control-on`, `color-surface-accent`: sage and olive for voice, positive intent and "on".
- **Spectral** — `palette-spectral-*`, `color-selection-*`: the iridescent mint–violet–peach haze in backgrounds and photography, and lilac for selection. Never more than a tenth of a screen. No neon.

### Rules

- Body copy is `color-text-primary` (Ink on Cream 12.2:1) or `color-text-secondary` (Graphite on Cream 7.8:1). `color-text-tertiary` is for meta only.
- Sage is a **fill**, never text or a border on Cream (1.7:1).
- Three state signals, never colour alone:
  - **Selected** = lilac (`color-selection-bg` / `color-selection-fg`) + check mark + `aria-checked` / `aria-pressed`.
  - **On / active** = olive (`color-control-on`) + knob position + "On/Off" label + `role="switch"`.
  - **Current** = ink pill (`color-current-bg` / `color-current-fg`) + `aria-current` / `aria-selected`.
- Never swap selection (lilac) and on (olive).
- Status colours (`color-feedback-warning-*`, `color-feedback-error-*`) are *proposals* (muted amber and terracotta); always pair them with an icon and text.
- Interpolated ramp steps, Olive, Mint, Lilac, Blush and the spectral stops were sampled or derived in v1.0, not taken from the brand palette; their usage notes say which.

## Typography

**Hanken Grotesk** is the selected brand typeface for interface copy, web, social and email. It is self-hosted from `fonts/` as two variable WOFF2 files (upright and italic, `wght` 100–900, SIL OFL 1.1). Every text style reads `--font-display` or `--font-text`; both resolve to Hanken Grotesk.

| Weight | Use (brand guidelines) |
|---|---|
| Regular 400 | Body copy and longer reading |
| Medium 500 | Labels and short emphasis |
| Bold 700 | Headings and key messages |

- Hierarchy: headings Bold or Medium; body Regular; labels Medium.
- Sentence case. Left alignment. Comfortable line spacing. Natural tracking as the default.
- Use size and space before adding another weight.
- In email clients without web fonts, fall back to a sans-serif; keep contact details as live text.
- `mono-sm` (DM Mono) carries over from v1.0 for widget meta and loads from Google Fonts in `bundle.css`. The brand guidelines name only Hanken Grotesk, so it remains unconfirmed.

### Dot matrix

Pippa's dot-matrix lettering is a 5×7 grid of round dots, taken from the references: "83", "NEW PLAN", "AI ASSISTANT" and "HI, PIPPA.". It is for one number or a few capital words at a signature moment. Full rules are on the **DotMatrix** card.

- **Code face:** Doto 1.000, self-hosted (`fonts/Doto-Round-VariableFont_wght.woff2`, OFL), with `ROND` pinned to 100 so the dots are round. The kit has no font file, so this is a stand-in. It matches the reference letterforms, but the full stop, comma and word space differ.
- **Styles** (group "Dot matrix"), all 700 with +0.04em tracking, in capitals:
  - `numeral-dot-lg` 64/64
  - `numeral-dot` 40/40
  - `label-dot` 28/32 (new)
- **Renderings:**
  - Solid (default).
  - Outline: `.pp-dot--outline`, weight 800, with rings `stroke-dot-outline` (0.03em) wide.
- **Use:**
  - One per view.
  - Readouts max 4 characters; labels up to two words.
  - 28px minimum.
  - Never for body, controls or navigation.
  - Never for scores about a person.
  - Author in sentence case; CSS sets the capitals.
  - Readouts next to their label are `aria-hidden`, and the value goes in the group label.

Scale (Hanken Grotesk unchanged from v1.0): `display-xl` 64/64, `display-lg` 48/52, `display-statement` 28/36 +0.14em, `headline` 36/40, `title-lg` 28/34, `title-md` 22/28, `title-sm` 17/24, `body-lg` 17/26, `body-md` 15/22, `body-compact` 14/21, `body-sm` 13/18, `label-lg` 16/22, `label-md` 15/20, `label-sm` 13/16, `overline` 11/14 +0.16em, `numeral-lg` 48/48, `mono-sm` 12/16. Dot matrix: `numeral-dot-lg` 64/64, `numeral-dot` 40/40, `label-dot` 28/32 (all 700, +0.04em).

**Open against the brand guidelines:** v1.0 set `display-xl`, `display-lg`, `display-statement` and `numeral-lg` at weight 300 and applied −0.01em to −0.02em tracking (both from the earlier F37 spec), and `title-lg` / `title-md` at 400. The guidelines name only 400 / 500 / 700, headings Bold or Medium, and natural tracking. Resolve before shipping; the tokens keep the v1.0 values until then.

## Space, size and layout

4px base. Use `space-*` for every gap and padding. Controls are `size-control-md` (44px) by default; touch targets never go below `size-target-min` (44px).

Grid: 4 columns under `bp-md`, 8 from `bp-md`, 12 from `bp-lg`. Gutters `space-4` (mobile) / `space-6`; margins `space-5`, `space-8`, `space-12`, `space-16`. Content max-width 1280px.

Layout principles (brand guidelines): **one page, one clear idea.**

- A shared left edge for heading and body.
- Generous margins and open space.
- One dominant image or brand asset.
- A clear heading, short explanation and action. One primary action per view.
- Stable backgrounds beneath essential copy.
- The same hierarchy across every format. Keep visual effects secondary to comprehension.

The numeric spacing, size and grid values are v1.0 system decisions; the working brand doc notes that earlier numeric UI sizes were proposals, not source-approved specifications.

## Shape, elevation and glass

Everything interactive is a pill (`radius-full`). Containers use `radius-lg` (24px) or `radius-xl` (32px). Never mix square and rounded corners in one view. Elevation is soft and warm: `shadow-sm` resting, `shadow-md` floating, `shadow-lg` modal; most cards sit flat on canvas with `color-border-subtle`.

Glass supports clarity; **use blur sparingly** and transparency to guide focus, not decorate. Glass specification from the brand guidelines' UI studies:

| Property | Brand value | Tokens |
|---|---|---|
| Glass opacity | 20–40% | `color-surface-glass` (light 32% white), `opacity-glass-min` / `-max` |
| Blur amount | 20–60px | `blur-sm` 20px · `blur-md` 40px · `blur-lg` 60px |
| Corner radius | 24–32px | `radius-lg` · `radius-xl` |
| Border | 1px white @ 10–20% | `color-border-glass` at `stroke-hairline` |
| Shadow | 0 8 32 rgba(0,0,0,0.08) | `shadow-glass` |

- **Solid** is the default (`color-surface-default`, `color-border-subtle`, `shadow-sm`).
- **Subtle glass** for floating widgets, floating navigation, overlays and cards over imagery.
- **Expressive glass** for one hero moment per view (the voice sheet).
- Forms, inputs, reading content, lists, tables and settings stay solid. Inputs, current pills and primary buttons inside glass stay solid. Keep essential copy on a stable surface.
- Text on glass is primary or secondary, never tertiary. Fall back to solid without `backdrop-filter` or with `prefers-reduced-transparency`.

## Materials and glow (v2)

The kit's surfaces are soft gloss, frosted glass and light blooms. They come from the kit's native SVG gradients (`gradients.svg` in group **UI kit**) and are tokens in the `gradient` family. Light theme only: dark widgets keep the v1 flat tokens.

| Material | Token | Used on |
|---|---|---|
| Dark gloss | `gradient-dark` | Primary button, current segment, send and next buttons |
| Cream | `gradient-cream` | Cards, tonal and outline buttons, suggestion chips, toasts, segmented track |
| Lilac | `gradient-lilac` | Selected pill, selected option, checked checkbox |
| Sage | `gradient-sage` | Accent / Speak button, voice ready |
| Disabled | `gradient-disabled` | Disabled buttons |
| Input | `gradient-input` | Composer only (text fields and search are flat white with an ink hairline) |
| Olive (toggle) | `gradient-toggle` | Switch on, radio dot, slider fill |
| Green glow | `gradient-green-glow` | Listening voice button and listening state |
| Glass | `gradient-glass` | Frosted cards over imagery |
| Prism + blooms | `gradient-prism`, `gradient-bloom-pink` / `-cream` / `-mint` | Prismatic backdrop behind voice cards (`.pp-prismatic`) |

- Pills and cards sit on `shadow-soft` (an approximation of the kit's 18 stacked shadow layers) with a 1px white edge; dark gloss buttons add a 36% white inner highlight, light ones 65%.
- **Cards:** the default card is cream gloss with a white edge (`.pp-surface--solid`); cards over imagery are frosted glass (`gradient-glass`, white edge, 30% inner edge, `shadow-glass`). Containers keep `radius-lg` (24px).
- **Controls:** the checkbox mark is the spark glyph on lilac; the radio is an olive ring with an olive gloss dot; the switch knob is cream with the spark glyph.
- **Glow:** listening uses `gradient-green-glow` with a soft green halo. The Pipon mark has three glow treatments (group **Glow marks**): soft bloom, radiant fade, wide aura, each in black and white. They are brand artwork, not UI states: use them for hero moments, splash and social, never behind body text.
- The olive is the kit's `palette-olive-500` `#71894E` (3.4:1 on Cream: controls and icons only, never text). All kit colours are reconstructed from the reference screenshot, not source tokens; the eight core palette colours stay the brand truth.

## Iconography

**v2 icon library: cells-node glyphs** (group **Icon library**, from the UI kit). 30 icons on a 64 grid: 4px rounded strokes that end in 5px nodes, echoing the Cells emblem. In components they draw through `Icon` at `size-icon-sm` / `-md` / `-lg` in `currentColor`.

| Kit glyph | `Icon` name(s) |
|---|---|
| arrow, plus, check, close, send, mic, mic-off, calendar, settings, waveform, leaf, pause, more, stop, play | `arrow-right`, `plus`, `check`, `x`, `send`, `mic`, `mic-off`, `calendar`, `settings`, `waveform`, `leaf`, `pause`, `more`, `stop`, `play` |
| explore | `compass` (and brand `discover`, `explore`) |
| spark (diamond of four nodes) | `sparkle`, `spark`; also the checkbox mark and the switch knob |
| speaker, muted, record, replay, chat, captions, attach, headphones, add, reflect, brand, saved, volume | the same names (new in v2) |

- Brand concepts now point at kit glyphs where one exists: `voice` → mic, `discover` / `explore` → explore, `plan` → calendar, `reflect` → reflect, `pipon` → brand. `create` (pen), `connect` (users), `overview` (home), `request` (bell) and `notes` (file) still use v1 glyphs.
- **No kit glyph yet** (v1 stroke glyphs stay, 24 grid, 1.75 stroke): `arrow-left`, `minus`, `chevron-down`, `chevron-right`, `search`, `alert`, `info`, `pen`, `users`, `file`, `image`, `trash`, `lock`, `bell`, `home`, `heart`. They read lighter beside the kit set; draw these in the kit style before release. The kit's own search field uses the explore glyph; the system keeps the magnifier for search.
- The kit icons were redrawn consistently from a flattened screenshot, so original nodes cannot be recovered; the SVGs are the masters now. Their ink in the files is `#252820`; in code it is `currentColor`.
- Swap any glyph with `PippaDS.registerIcons()`; components ask for concepts, so nothing else changes.
- Icons inherit their label's colour token; never colour an icon alone to carry meaning. Every icon-only button has an accessible name.
- **App icons** (group **App icons**): ten treatments of a redrawn Pipon symbol (`Pippa-symbol-editable.svg`), 400 × 400 SVG masters, close vector reconstructions; the treatment has not been chosen.

## Imagery and art direction

- **Human:** people with agency in believable settings; natural expressions, considered gestures, everyday usefulness; warm skin tones and soft daylight.
- **Material:** pale sage glass, warm stone, cream and restrained olive; tactile surfaces, soft shadows, subtle refraction. Preserve the supplied brand shapes in every render.
- **Composition:** one clear focal point with room for copy; quiet backgrounds and controlled contrast. Avoid neon colour, busy collages and decorative interfaces that overwhelm the message.
- Behind glass and text, imagery keeps a relative luminance of at least 0.35, with soft atmospheric shapes and no dark vignettes.
- v1.0 placeholder art (spectral gradients in MediaCard and preview stages) is replaced by brand imagery.
- **Image library:** 28 lifestyle scenes and 16 clean glass backgrounds in `assets/imagery/` (13 November 2026). How to use them: `docs/imagery.md`.

## Motion and sound

- Use movement to explain a change: soft entrances, deliberate pauses, stable framing. Maintain the logo silhouette and proportions. Respect `prefers-reduced-motion` (remove movement, keep fades).
- v1.0 timings (guidance, not tokenised): 120ms hovers, 200ms toggles and pills, 320ms sheets, easing `cubic-bezier(0.2, 0, 0, 1)`.
- Sound: quiet, purposeful cues; separate listening, confirmation and error signals; give speech room; no constant sonic feedback. A branded sonic system still needs a production specification.
- Show when the agent is listening, processing or waiting. Provide visible pause, stop and cancel where relevant. Every voice action has a typed equivalent.

## Applications

- **Web:** a clear path per audience — Pippa Labs (the maker and company story), Pippa (consumer benefits and everyday use), Pippa On (developer entry and building).
- **Social:** one useful point per post; lead with agency, clarity or a practical outcome; alternate human photography, brand assets and simple copy layouts; keep headlines short, logos clear and text away from platform overlays. Group **Applications** holds the five 1600 × 400 LinkedIn banners.
- **Email signature:** name, role and brand first; verified contact details below as live text; one small supplied logo; no promotional banner.

## Building in code

- Load order: `tokens.css` → `components/bundle.css` → React 18.3.1 (`components/lib/`) → `components/bundle.js`; components are on `window.PippaDS` (TypeScript types: `components/index.d.ts`).
- Light theme is the product default; scope dark to widget boards with `data-theme="dark"`. Every semantic colour has both values.
- Machine-readable references in `data/`: `components.json` (properties, variants, states, accessibility, Figma spec per component), `component-tokens.json` (bindings), `glass.json` (surface treatments), `themes.json` (every semantic alias resolved per theme), `pippa-tokens.dtcg.json` (W3C DTCG export for Style Dictionary / Tokens Studio / Figma).
- **Required change:** `TopBar` and `Sidebar` render the `brand` prop as live text, which would retype the wordmark in Hanken Grotesk. Render `pippa-wordmark-black.svg` (white on dark) there instead.
- Components never reference `palette-*` or raw hex; rebranding changes tokens only. The one exception is the v2 materials block at the end of `bundle.css`: white edge and highlight alphas, the halo of the listening glow and the spark mask.
- v2 materials read `--pp-m-*` custom properties (set per theme at the top of that block), so a dark scope falls back to the v1 flat tokens automatically.
- `data/` (component specs, theme and DTCG exports) still describes v1 materials and icons; regenerate before importing v2 into Figma.
