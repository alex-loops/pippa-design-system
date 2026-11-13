# PDF audit (Stage 1)

> **Later revision.** This page records what the PDF showed. Wellbeing content from the mockups ("Your aura 83", focus and chill sessions, Clarity / Control / Confidence scores) is not part of Pippa's product positioning and has been replaced in the library with real Pippa activity: see Copy review log, round 4.

What the concept PDF shows, and where this system departs from it. **Observed** = visible in the PDF. **Proposed** = my recommendation.

## Brand marks (observed)
- **Wordmark "pippa"** — geometric, monoline, with a hooked final "a".
- **Cells** — the wordmark wrapped in mirrored tube "cells" forming a brain. Primary emblem, app icon.
- **Pipon** — the hooked "a" alone; used as the toggle knob, centre of the radial menu and a minimal mark.
- Rendered in many materials: glass, gel, embossed leather, fur, moss. Material is expression, not UI.

## Colour (observed)
- Core palette with hex values and roles: Ink, Graphite, Moss, Sage, Stone, Mist, Lavender, Clay.
- Usage ratio 70 neutral / 20 organic / 10 spectral.
- A second, unlabelled UI-kit palette: Ink, Olive, Sage, Cream, Lilac, Blush.
- Bright mint panels behind the Cells mark; iridescent mint–violet–peach backgrounds.

## Typography (observed)
- F37 Light / Regular / Medium / Bold, tracking −10.
- UI mocks use a geometric sans; posters use a wide-tracked light sans; widgets use a monospace; readouts use a dot-matrix face. Four voices, no defined hierarchy.

## Components (observed)
- **Buttons:** primary dark pill + arrow ("Explore →"), tonal ("Create new +"), outline ("Learn more"), accent sage ("Speak"), icon+label, disabled ("Unavailable"), circular icon and arrow buttons.
- **Selection:** "Selected" lilac pill with check, option pills with radios, checkbox, radio, toggle (Pipon knob), segmented Type / Speak, volume slider.
- **Inputs:** search, labelled text field with focus border, multiline "What's on your mind?" with mic and send.
- **Cards:** glass modules (New Plan checklist, Image Notes, Your files), "Your aura 83" readout card, stat cards (Rate / Period), Focus / Chill Session media cards.
- **Voice:** listening sheet with waveform and timer, voice states Ready / Listening / Paused / Saved, toast "Voice note saved".
- **Pippa-specific:** radial petal menu (Discover, Connect, Create, Plan, Choose, Explore) around the Pipon; node-flow planner ("A day in London"); approval card ("Save your day — Awaiting your approval"); trust dial with tick scale; suggestion chips (Reflect, Plan, Explore).
- **Data viz (slides):** bars, donut, line, heatmap, funnel, gauges — all in sage ramps.

## Layout & shape (observed)
- Glass spec: opacity 20–40%, blur 20–60px, radius 24–32px, border 1px white @10–20%, shadow 0 8 32 rgba(0,0,0,0.08).
- Everything interactive is a pill. Generous padding, centred compositions, lots of air.

## Inconsistencies and gaps
1. **Moss vs Sage** are near-identical (`#B3C2A7` / `#B3C29F`). → *Proposed:* merge into one Sage.
2. **Two palettes** with different names (Moss/Sage/Stone vs Olive/Sage/Cream). → *Proposed:* one ramp per hue, documented here.
3. **Lilac and Blush** appear in the UI kit but not in the core palette. → Added as primitives.
4. **Lilac checkbox** `#B49AE6` reaches only 2.1:1 on cream — fails 1.4.11. → *Proposed:* `palette-lilac-600` for indicators.
5. **White marks on mint/sage** (~1.9:1) and white text on glass over bright photos fail contrast. → Brand moments only; text needs a darkening layer.
6. **Light grey secondary text** in several mocks looks below 4.5:1. → `color-text-tertiary` set at ≥4.5:1.
7. **No status colours** (error, warning) anywhere. → Proposed muted terracotta and amber.
8. **States missing:** no hover, focus, pressed, error or loading shown for any control. → Defined per component in Stage 3.
9. **Dark theme** exists only as dark widget boards. → Full dark mode defined.
10. **No spacing scale, grid or breakpoints.** → 4px scale, 4/8/12 grid.
11. **Placeholder names** in mocks — "pipper", "ecwora" — and typos ("COUR ECOSYSTEM", "Work mark"). Not carried over.
12. **Four type voices** without hierarchy. → One sans for UI, mono and dot-matrix restricted to data roles.
