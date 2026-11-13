# Export validation

Pippa Design System v1.0 · 25/25 checks passed

| Check | Result | Detail |
|---|---|---|
| All 6 JSON files parse | Pass |  |
| tokens.json: every alias resolves | Pass |  |
| tokens.json: no alias cycles | Pass |  |
| tokens.json: all 60 semantic colours define light and dark | Pass |  |
| tokens.json: 47 primitives are literal values (no aliases) | Pass |  |
| tokens.json: all 19 type styles reference a defined family | Pass |  |
| DTCG: all 102 references resolve | Pass |  |
| DTCG: primitive count matches tokens.json | Pass | 47 vs 47 |
| DTCG: semantic light and dark counts match tokens.json | Pass | 60/60 vs 60 |
| DTCG: typography count matches tokens.json | Pass | 19 vs 19 |
| tokens.css defines every token as a CSS variable | Pass |  |
| themes.json resolved values match tokens.json | Pass |  |
| component-tokens.json: every token reference exists | Pass |  |
| bundle.css: every var() resolves to a token | Pass |  |
| bundle.css: palette primitives used only in documented placeholder artwork | Pass | palette-blush-200, palette-green-200, palette-lavender-200, palette-spectral-mint |
| 46 components each have definition, documentation, preview and screenshot | Pass |  |
| Bundle header lists only exported components | Pass |  |
| index.d.ts declares all 51 exports | Pass |  |
| Every component definition maps to an export | Pass |  |
| Component dependencies all exist | Pass |  |
| Every component has properties, Figma spec and copy rule | Pass |  |
| All 35 icon names used in previews exist (43 available) | Pass |  |
| 54 source files are byte-identical to the approved design system | Pass |  |
| All 46 interactive previews render without errors (headless Chromium) | Pass |  |
| No retired terms (AuraReadout, Your aura, Provisional) outside change logs and rename notes | Pass |  |

Notes (documented, not failures):
- Component bindings that are wildcard groups or descriptive notes: 22 (e.g. `color-feedback-*-bg`, `see components`).
- Placeholder artwork (`MediaCard`) uses spectral primitives directly; it is imagery, replaced by brand photography.
- Derived files (`tokens.css`, `themes.json`, `glass.json`, `components.json`) are generated 1:1 from the approved sources and checked above.

Issue found and fixed during export:
- `pippa-tokens.dtcg.json` nested 7 semantic tokens inside others (for example `color.action.primary` held `hover` as a child), so DTCG importers would drop them. Semantic tokens now nest as `color.<group>.<name>` (`color.action.primary-hover`). All 60 per mode are present; values are unchanged and verified against `tokens.json`. The fix is also published to the design system.
