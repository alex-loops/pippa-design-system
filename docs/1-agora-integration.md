# Integrating Pippa Design System v2 into Agora

This guide assumes nothing about Agora's internals beyond a web front end. Where Agora's stack differs, use the matching option below. Confirm the chosen path with the Agora team before implementation.

## 1. Tokens first

Pick one route; all three come from the same `tokens/tokens.json`.

| Agora uses | Use | Notes |
|---|---|---|
| Plain CSS or any framework | `tokens/tokens.css` | CSS custom properties, light on `:root`, dark on `[data-theme="dark"]`, type classes `.t-*` |
| A token pipeline (Style Dictionary, Tokens Studio, Theo) | `tokens/pippa-tokens.dtcg.json` | W3C DTCG: `primitive`, `semantic.light`, `semantic.dark`, `dimension`, `typography` |
| Custom tooling | `tokens/tokens.json` | Source format; aliases written `{token-name}` |

Rules:
- Use **semantic** tokens (`color-*`) in product code. `palette-*` primitives exist only to be aliased; this keeps the rebrand to a primitives swap.
- Never hard-code a colour, radius or shadow that has a token.
- Load fonts: Hanken Grotesk (brand typeface; self-host the variable WOFF2 files in `fonts/`, wght 100–900, upright and italic), DM Mono (400–500), Doto (600, 800). DM Mono and Doto are still unconfirmed by the brand guidelines.

## 2. Components

`components/bundle.js` is a dependency-free React 18 script that attaches every component to `window.PippaDS`. `components/index.d.ts` types it. Props map 1:1 to Figma properties.

| Agora uses | Recommended |
|---|---|
| React 18+ | Load React, then `bundle.js`; or wrap `window.PippaDS` in a small ES module (`export const { Button, … } = window.PippaDS`) |
| Another framework | Treat `components.json` + `bundle.css` as the spec and rebuild natively; reuse class names and token bindings |
| Server-rendered HTML | Use `bundle.css` classes with the markup shown in each preview |

Also:
- Every stateful component is controlled (`value` + `onValueChange`) or uncontrolled (`default*`).
- The `state` prop is for documentation only (forced hover/focus/pressed). Don't use it in product.
- Overlays (Modal, Sheet, VoiceSheet) portal to `document.body` and manage focus and scroll locking.
- Toasts need one `ToastProvider` near the app root; call `useToast().show(...)`.

## 3. Theming

- Product screens: light.
- Dark widgets: put `data-theme="dark"` on the widget container. Nothing else changes.
- Full dark theme later: set `data-theme="dark"` on `<html>`; all semantic tokens already have dark values.

## 4. Surfaces and glass

Follow `tokens/glass.json`:
- `Surface treatment="solid"` by default.
- `glass` only for widgets, floating navigation, overlays and cards over imagery.
- `glass-expressive` only in `VoiceSheet`.
- Fallbacks to solid are built in (no backdrop-filter support, or reduced transparency).
- Imagery behind glass text: soft, relative luminance ≥ 0.35, no dark vignettes.

## 5. Icons

Use concept names for product meaning (`icon="voice"`, `"plan"`, `"overview"`), utility names for generic actions. When final brand icons arrive, call once at start-up:

```js
PippaDS.registerIcons({ voice: { path: "M…" }, pipon: { render: h => h("g", null, …) } });
```

## 6. Copy

`guidelines/pippa-voice-and-tone.md` is the source of truth. Each component's documentation has a **Copy** section. Keep its terminology, especially: Pip, Skill, plan and stop, "Only you · People you invite · Anyone with the link", "Trust and privacy", "Waiting for your approval". Use real product data only; the previews use sample data.

## 7. Accessibility

Target WCAG 2.2 AA (`guidelines/accessibility.md`). Keep: visible focus rings, 44px targets, label/ARIA patterns per component, `prefers-reduced-motion` and `prefers-reduced-transparency` handling. Run a VoiceOver and TalkBack pass on real devices before release.

## 8. Integration checklist

1. Tokens wired; no hard-coded values in new code.
2. Fonts loaded with fallbacks.
3. `bundle.css` loaded after `tokens.css`.
4. React 18 available before `bundle.js` (or components rebuilt natively from `components.json`).
5. `ToastProvider` mounted once.
6. Dark widgets scoped with `data-theme`.
7. Glass used only where approved.
8. Copy reviewed against the writer's checklist.
9. Previews in `components/previews/` match Agora's rendering (compare with `visual-reference/screenshots/`).
10. Brand dependencies tracked for replacement once the final identity is validated.
