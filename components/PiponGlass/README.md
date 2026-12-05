# PiponGlass

The brand's 3D glass Pipon, gently alive: it breathes round its base while light drifts inside the glass. Used on the welcome screen ("Where should we start?"), in the Whisper header and on the launcher.

**Source.** Added Dec 2026. From the app reskin's welcome (PR #11 "animated glass Pipon": `rk-glasspipon`, `rk-refract`, `rk-glasspipon__halo`) and Home (`pippa-new-home`, where the animation became opt-in with `rk-glasspipon--live`). The render is marketing image clean-glass-09, cut out (`pipon-glass-sage.png`, 480 × 480, copied here). Where the two differ, Home's (more recent) wins: static by default, live on request.

**Anatomy.** Glass (the PNG, its floor light faded out by a mask) → live only: depth layer (two olive cores) · refraction layer (ivory, champagne, mint cores, breathing .85 → 1) · halo (two soft arcs circling the ring). The light layers are clipped to the render's own shape (the PNG as a CSS mask) and soft-light blended.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `size` | Variant | 40 (Whisper header, launcher) · 60 (compact header) · 72 (Home on phones) · 120 (welcome, default) |
| `live` | Boolean | Off: the glass alone. On: breath and moving light |
| `fade` | Boolean | On (default): the floor light fades into the page. Off (`--no-fade`) where it sits on a plate or header line (40, 60) |

## States

| State | Motion |
|---|---|
| static | None. Same image, so switching to live never jumps |
| live | One 7s loop, seamless (every motion completes whole cycles in it). Breath: scale 1 → 1.026 → 1 round 46% / 92% (its base), sine easing. Light: two cores orbit at 7s in opposite directions, one at 3.5s, each revolution eased (`cubic-bezier(.45,.05,.55,.95)`) so the light drifts at rest and quickens mid-breath; the shade cores drift the other way; the halo sweeps round the ring. Only transform and opacity animate |

The glass itself never animates, so it is whole and at full opacity from the first frame.

## Responsive

Fixed sizes from space tokens. On Home, 120 on wide screens, 72 on phones. In a 36–40px plate (Whisper working state, launcher) use 40 without the fade.

## Accessibility

- Decorative: `aria-hidden="true"` on the wrapper, `alt=""` on the image. Pippa's name or the heading next to it carries the meaning.
- Reduced motion: every animation off; the glass and its light hold still.
- Never the only sign that Pippa is working; pair it with text (PiponThinking or a status line).

## Tokens

- **size:** `space-10` (40), `space-12` + `space-3` (60), `space-16` + `space-2` (72), `space-24` + `space-6` (120)
- **light (fixed brand values, not theme tokens):** `palette-neutral-0` (ivory), `palette-amber-100` (champagne), `palette-spectral-mint`, `palette-olive-500`, `palette-green-600`, exposed as `--pp-pipon-glass-*` custom properties
- **motion:** `--pp-pipon-glass-loop` 7s; easings as in the prototype (sine breath, eased orbit), not the UI motion tokens, because they are tuned to the render

## Dark mode

The light layers don't change with the theme. The render was cut out for light surfaces, so on a dark canvas its soft edges show. Until there is a dark cut-out, put it on a light plate in dark mode, or use the line Pipon (PiponThinking's symbol). **Status: proposal** for dark use.

## Copy

None of its own. On the welcome screen it sits above "Where should we start?" (`t-title-md`).

## Figma

Component `PiponGlass`: Size × Live. Live documented here (no Smart Animate equivalent); export the static frame for Figma, and use the CSS or a Lottie for motion.

## Files

- `css/components/pipon-glass.css` (in `pippa.css`); the mask path points at `components/PiponGlass/pipon-glass-sage.png`.
- `components/PiponGlass/pipon-glass-sage.png`: the cut-out render (brand imagery; don't recolour).
