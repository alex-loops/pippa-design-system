# Phosphor Icons (Standard UI Icons)

The curated subset of [Phosphor Icons](https://phosphoricons.com/) the design system uses for everyday interface actions. The files are copied unchanged from the official `@phosphor-icons/core` 2.1.1 package (MIT, see `LICENSE`).

- `regular/`: one SVG per standard icon, regular weight (256 grid, `fill="currentColor"`). Which icon is used for what is decided in `data/icons.json`, not here.
- `bold/`: the same icons in bold (`<name>-bold.svg`, as the package names them), drawn at the compact sizes (16px and below; see the weights rule in `data/icons.json`).

## Adding a standard icon

1. Find it on phosphoricons.com and check its name (kebab-case, e.g. `magnifying-glass`).
2. Copy `assets/regular/<name>.svg` and `assets/bold/<name>-bold.svg` from the `@phosphor-icons/core` package of the same version into `regular/` and `bold/` without editing them.
3. Add an entry to `icons` in `data/icons.json` (`set: "phosphor"`, `glyph: "<name>"`, a group and what it's for).
4. Run `python3 tools/build-icons.py`, then `python3 tools/build-index.py`.

React apps use the same glyphs through `@phosphor-icons/react` 2.1.10; the component name is the glyph name in PascalCase (`magnifying-glass` → `MagnifyingGlass`).
