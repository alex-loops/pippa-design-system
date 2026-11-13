# App icons

Ten app-icon treatments of the Pipon symbol, 400 × 400 SVG with transparent surroundings and named layers (tile, rim, colour, symbol, recess, glow, highlights). Close vector reconstructions from two raster strips, not the original 3D assets: lighting, translucency and reflections are approximated with gradients and SVG filters, which browsers rasterise at display size. Test in the target browser; export app raster sizes from the chosen SVG. No treatment has been chosen yet.

| File | Treatment | Tile top → bottom | Symbol |
|---|---|---|---|
| `01-noir.svg` | solid | `#252525` → `#111212` | `#F8F8F8` |
| `02-porcelain.svg` | solid | `#FFFFFF` → `#EAEAEA` | `#101111` |
| `03-iridescent-ink.svg` | rainbow | `#BBC6A8` → `#BDC5AF` | `#030303` |
| `04-iridescent-recessed.svg` | recessed | `#B8C9B2` → `#B9C9B5` | `#9F9D94` |
| `05-iridescent-pearl.svg` | pearl | `#D1D7CA` → `#BFC8BD` | `#E4F8DF` |
| `06-glass-forest.svg` | glass | `#87ADA0` → `#365D50` | `#E8FFEE` |
| `07-glass-ink.svg` | glass | `#E8F8EF` → `#A3CBB9` | `#214F3D` |
| `08-glass-jade.svg` | glass | `#C3EED4` → `#69AF86` | `#268856` |
| `09-glass-etched.svg` | etched | `#E1F8EA` → `#9ECAB5` | `#B1D4C2` |
| `10-glass-glow.svg` | glow | `#C6EBD0` → `#85B79B` | `#B6FFD4` |

Iridescence stops: `#B6C6AD` `#C3C7AC` `#F1C5B5` `#E4ADD2` `#CDCCBA` `#B6C2A6`. Pearl stops: `#ABDBB8` `#F2EDD1` `#E6BCD8` `#C2B9E1` `#D6F6D5`. All are reconstructed sRGB approximations, not brand palette colours; never use them in UI.

- `Pippa-symbol-editable.svg` — the shared editable centreline every treatment uses: one stroked path, ink `#000000`, stroke 36 on a 400 viewBox, round caps and joins. Redrawn from the raster, so slightly different from the `on-pippa-symbol` master.
- `All-ten-icons.svg` (2160 × 840), `01-solid-and-iridescent-board.svg`, `02-glass-board.svg` (2160 × 400) and `02-glass-board-with-reflection.svg` (2160 × 560) — presentation boards.
- `preview.png` — raster preview of all ten.

`favicon/`: the Pipon favicons, line and filled (SVG, ICO, PNG 32/192/512, Apple touch icon), from the Pipon thinking handoff. See `favicon/README.md`.
