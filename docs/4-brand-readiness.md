# Brand readiness

Where each v1.0 placeholder stands now that the Pippa tool kit is in. Everything brand-specific stays isolated: replacing it never touches component behaviour.

| Brand element | v1.0 | Now | Remaining |
|---|---|---|---|
| Typeface | Outfit standing in for F37 | **Hanken Grotesk**, the selected brand typeface. `type.families.display` and `.text`; variable WOFF2 in `fonts/` | Weights and tracking of `display-*`, `numeral-lg`, `title-lg`, `title-md` against the guidelines' 400 / 500 / 700 and natural tracking. Confirm DM Mono |
| Dot-matrix lettering | Doto from Google Fonts, square dots at 800 | 5×7 round-dot matrix defined from the references: Doto self-hosted with `ROND` 100, group "Dot matrix" (`numeral-dot-lg`, `numeral-dot`, `label-dot`), solid and outline, usage rules on DotMatrix | The brand's own font file and name. Doto's full stop, comma and word space differ from the references |
| Core palette | Eight colours from the concept PDF | Same eight HEX values, confirmed by the 14 Oct guidelines and the DVE colour handoff; roles and RGB in usage notes | Pantone references are candidates only. Status colours are still proposals |
| Page background | `#F4F1EA` (sampled) | `#F4F2EC`, the guidelines' "working page background" (`palette-neutral-50`) | — |
| Wordmark | Rendered as text in `TopBar` / `Sidebar` | Outlined SVG masters (black, white) in **Logos** | Code change: render the SVG in `TopBar` and `Sidebar`; never retype it |
| Cells and Pipon marks | `pipon` icon placeholder (utility "sparkle") | Masters `pippa-brain-*.svg` (Cells) and `on-pippa-symbol-*.svg` (Pipon) | Register `pipon` with the Pipon master (filled render). Pick the Cells eye variant (main or solid-eyes) |
| Clear space, minimum size | Not defined | Still not defined: needs a measured master specification | Brand decision |
| Brand icons | Utility glyphs mapped to concepts | Unchanged | The voice icon family (microphone, sound, listening, pause, stop, processing) is not supplied |
| App icon | — | Ten reconstructed treatments in **App icons** | Choose one; export raster sizes from its SVG |
| Glass | `color-surface-glass*`, `blur-*`, `shadow-glass*` | Matches the guidelines' spec (20–40% opacity, 20–60px blur, 24–32px radius, 1px white @ 10–20%, 0 8 32 rgba(0,0,0,0.08)) | Still optional; the guidelines say "use blur sparingly" |
| Icon library (v2) | Utility stroke set | 30 kit cells-node glyphs in `Icon` and group **Icon library** | 16 glyphs still v1 style (search, alert, info, pen, users, file, image, trash, lock, bell, home, heart, chevrons, arrow-left, minus) |
| Materials (v2) | Flat fills | Kit gradients as `gradient-*` tokens, `shadow-soft`, cream and glass cards | Kit colours are reconstructed from a screenshot; confirm against source files if they exist. Dark theme materials not defined |
| Glow (v2) | — | Listening green glow; Pipon glow marks (soft bloom, radiant fade, wide aura) | Pick which glow treatment is the default |
| Imagery | Spectral placeholder art | Art direction defined; image library in **Imagery**: 28 lifestyle scenes, 16 clean glass backgrounds (13 Nov 2026) | Swap the spectral placeholder art in MediaCard and preview stages |
| Sound | — | Principles only | A branded sonic system needs a production specification |
| Voice | `1-voice-and-tone.md` | Guidelines' tone of voice agrees; audience split Labs / Pippa / On added to the README | — |

## Checklist before release

1. Settle the type weights and tracking; update the type styles in `tokens.json` and `data/pippa-tokens.dtcg.json`.
2. Re-run the contrast checks (Accessibility) in Light and Dark if any primitive changes.
3. Swap the text wordmark for the SVG in `TopBar` and `Sidebar`; register `pipon`.
4. Register final brand icons; confirm the utility set sits well beside them.
5. Re-render all previews and Screens; compare against v1.0.
