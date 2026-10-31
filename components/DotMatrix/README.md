# DotMatrix

Pippa's dot-matrix lettering: a 5×7 grid of round dots, used for one number or a few capital words at a signature moment. It is a type treatment, not a component: four CSS classes on a `span`.

**Source.** Your references: the "83" readout, "NEW PLAN" on glass over imagery, "AI ASSISTANT" on the iridescent card, and "HI, PIPPA." on cream. The deck's UX studies (pp. 22–23) use the same lettering. The kit supplies no font file and no font name.

**Code face.** Doto 1.000 (SIL OFL 1.1, `fonts/Doto-OFL.txt`), self-hosted as `fonts/Doto-Round-VariableFont_wght.woff2`. It is the Google Fonts file with its `ROND` axis pinned to 100, so dots are round everywhere. Without that, Doto draws square dots that merge at weight 800, which is what v1.0 shipped. The file keeps `wght` 100–900.

**How close Doto is.** I compared it with "HI, PIPPA." at the same size. It matches on H, I, P and A: 7 rows, 5 columns, middle crossbar, pointed A apex. At weight 700 the dot fills about 0.65 of the pitch, which matches the reference. It differs in three ways:

- The full stop is a five-dot cross in Doto but a single dot in the reference.
- The comma is four dots in Doto and two in the reference.
- Doto's word space is wider.

Swap in the brand file when it arrives. Change `type.fonts` and `type.families.dotmatrix`; nothing else changes.

## Classes

| Class | Type style | Size | Weight | Use |
|---|---|---|---|---|
| `.pp-dot` | `numeral-dot` | 40/40 | 700 | Default readout (OverviewCard md) |
| `.pp-dot--lg` | `numeral-dot-lg` | 64/64 | 700 | Hero readout (OverviewCard lg, widget boards) |
| `.pp-dot--label` | `label-dot` | 28/32 | 700 | Short title or greeting: "NEW PLAN", "AI ASSISTANT", "HI, PIPPA." |
| `.pp-dot--outline` | — | inherits | 800 | Hollow rings ("83", "AI ASSISTANT"). Ring width `stroke-dot-outline` (0.03em) |
| `.pp-dot--on-glass` | — | — | — | Text colour `color-text-on-glass` (white) over imagery |

All sizes: tracking +0.04em, `text-transform: uppercase`, tabular numerals, no wrapping.

```html
<span class="pp-dot pp-dot--label">New plan</span>
<span class="pp-dot pp-dot--lg pp-dot--outline" aria-hidden="true">83</span>
```

## Solid or outline

- **Solid** (filled dots) is the default. Use it for labels and for readouts on busy or photographic backgrounds.
- **Outline** (ring dots, weight 800) is used in the references for a hero number and for a title on the iridescent card. Use it at 28px or larger, on plain or prismatic surfaces, and on dark boards. It falls back to solid in forced-colours mode.

## Rules

- Use it for signature moments only: one readout or one title per view. Never use it for body text, buttons, form labels, navigation or anything people read at length.
- Write capitals. Author the text in sentence case ("New plan"); the class sets the capitals, so screen readers don't spell out "NEW".
- Keep it short:
  - Readouts: max 4 characters, the same limit as `OverviewCard`.
  - Labels: up to two words. The longest reference is 12 characters ("AI ASSISTANT").
- Stick to the glyphs Doto shares with the references: A–Z, 0–9 and `. , : ! ? - + % /`. The full stop and comma differ from the brand lettering (see above).
- Sizes: 28px is the smallest. Below that the dots blur into texture.
- Colour:
  - `color-text-primary` on canvas and on solid surfaces.
  - `color-text-on-glass` over imagery, with the darkening layer from the glass spec. White dots on light glass fail contrast.
  - Dark boards re-theme `color-text-primary` automatically.
- Never use it for scores or judgements about a person (see OverviewCard).

## Accessibility

- A readout that sits next to its own label is `aria-hidden="true"`, and the value goes in the group label ("Your overview: Plans this week, 3").
- A dot-matrix title stays real text, so it is read as written. Add `aria-label` only if the visible text is abbreviated.
- Contrast: outline rings are thin. Check them against the actual background; on photography use solid.

## Tokens

- **type:** `numeral-dot-lg`, `numeral-dot`, `label-dot` (group "Dot matrix"), family `--font-dotmatrix`
- **stroke:** `stroke-dot-outline`
- **colour:** `color-text-primary`, `color-text-on-glass`

## Figma

Text styles `Dot matrix/numeral-dot-lg`, `/numeral-dot`, `/label-dot`. Install Doto from Google Fonts and set Rounded = 100 in the variable-font controls. Figma has no text-stroke-only fill, so build the outline as a text layer with no fill and a 0.03em (round to 1–2px) centre stroke.
