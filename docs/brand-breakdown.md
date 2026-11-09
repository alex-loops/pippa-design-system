# Brand breakdown

How the Pippa brand is applied across its audiences: **Pippa Labs**, **Pippa PA**, **Pippa BA** and **Agora**.

**Source.** The founder's one-page "Pippa brand breakdown" (received 9 November 2026). The original PDF and the images taken from it are in `assets/brand-breakdown/`. This page describes what that breakdown says and points to the Design System tokens and assets that deliver it. Where the breakdown leaves something open, this page says so and doesn't fill the gap.

## One brand, four audiences

The breakdown is a grid: four audiences across the top, five brand elements down the side.

| | Pippa Labs | Pippa PA | Pippa BA | Agora |
|---|---|---|---|---|
| **Pipon** | Pipon | Pipon | Pipon | Pipon |
| **Typography** | Hanken Grotesk | Hanken Grotesk | Hanken Grotesk | Hanken Grotesk |
| **Colours** | Plain with design elements | Pairs | Pairs | Same as Pippa Labs |
| **Logo** | Pippa Labs wordmark | Pipon | Pipon | Agora (Cells lockup with "agora") |
| **Design elements** | Gradients | Gradients / glass (see below) | Glass elements | Not shown |

The breakdown names the audiences but doesn't say what "PA" and "BA" stand for. See the open questions below.

## What stays the same everywhere

Two things never change, whichever audience you're designing for:

- **Pipon.** The same hooked symbol in all four. Use the master `assets/logos/on-pippa-symbol-black.svg` (or `-white.svg` on dark). See Logos in Brand and foundations for the rules.
- **Hanken Grotesk.** The only typeface in all four. Use the Design System type styles (`t-*` classes). They all read `--font-display` or `--font-text`, which both resolve to Hanken Grotesk.

That shared base is what makes four audiences read as one brand.

## What changes per audience

### Logo

| Audience | Logo | Design System master |
|---|---|---|
| Pippa Labs | The Pippa Labs wordmark | `assets/logos/pippa-labs-black.svg` · `-white.svg` |
| Pippa PA | Pipon on its own | `assets/logos/on-pippa-symbol-black.svg` · `-white.svg` |
| Pippa BA | Pipon on its own | `assets/logos/on-pippa-symbol-black.svg` · `-white.svg` |
| Agora | The Cells lockup with "agora" in the middle | **No master yet.** `assets/brand-breakdown/agora-logo-reference.png` is a low-resolution copy taken from the PDF, for reference only. Don't use it in production. |

So Pippa PA and Pippa BA carry no wordmark: the symbol alone is their logo. Pippa Labs is the only audience with a lettered logo.

The Agora mark follows the same construction as the Cells master (`pippa-brain-black.svg`): mirrored cells wrapping a word. It's a different master, though, and needs its own vector file before it can be used.

### Colours

- **Pippa Labs: plain with design elements.** A plain, neutral base: cream, paper and ink (`color-bg-canvas`, `color-surface-*`, `color-text-*`), with the design elements below adding colour. This follows the existing ratio in Brand and foundations: 70% neutral, 20% organic, 10% spectral.
- **Agora: same as Pippa Labs.**
- **Pippa PA and Pippa BA: "Pairs".** The breakdown doesn't define the pairs. It most likely means set colour pairings, but which colours pair is not defined anywhere in the Design System yet. **Open:** until the pairs are defined, don't invent them. Use the Pippa Labs approach and flag the screen for review.

### Design elements

The breakdown shows two kinds of design element:

- **Gradients.** A soft spectral wash: mint, cream, peach and lilac (`assets/brand-breakdown/design-element-gradient.png`). In the Design System this is the prismatic family:
  - `gradient-prism`
  - `gradient-bloom-mint`, `gradient-bloom-cream`, `gradient-bloom-pink`
  - the `.pp-prismatic` backdrop
- **Glass elements.** Photographic glass with light and refraction, beside a short headline (`assets/brand-breakdown/design-element-glass.png`: "Your memory. Yours to take."). In UI, use the glass materials:
  - `pp-surface--glass` and `--glass-expressive`
  - `gradient-glass`

  Rendered glass imagery is an application, not a master (see Logos and Imagery in Brand and foundations).

On the page, the gradient sits under Pippa Labs and Pippa PA, and the glass example sits under Pippa BA, reaching towards Pippa PA. Agora shows no design element. **Open:** confirm which audiences use gradients, which use glass, and whether Pippa PA uses both.

## Using it

1. **Pick the audience first.** That sets the logo, the colour approach and the design element. Pipon and Hanken Grotesk stay as they are.
2. **Build with the Design System as it is.** The same tokens and components serve all four audiences. The breakdown changes emphasis, not components.
3. **One logo per view.** Pippa Labs leads with its wordmark. Pippa PA and Pippa BA lead with Pipon. Don't put two audiences' logos side by side unless the piece is about the family.
4. **Mark open items.** If a screen depends on something still open (PA/BA colour pairs, the Agora master), label it as a proposal.

## How this relates to the brand family

Brand and foundations describes the family as **Pippa Labs** (the maker), **Pippa** (the consumer brand) and **Pippa On** (the developer brand). The founder's breakdown names **Pippa Labs, Pippa PA, Pippa BA and Agora**. The two lists don't match yet. The brand-family table is left unchanged until the mapping is confirmed.

## Open questions for the founder

1. What do "PA" and "BA" stand for, and who is each one for?
2. What are the colour "Pairs" for Pippa PA and Pippa BA?
3. Which audiences use gradients, which use glass elements, and does Pippa PA use both?
4. Can we have the Agora logo as a vector master (black and white, like the other logos)?
5. How do Pippa PA, Pippa BA and Agora map to Pippa and Pippa On in the brand family?
