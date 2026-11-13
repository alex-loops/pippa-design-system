# Favicons

The Pipon as the browser-tab icon, from the Pipon thinking handoff (13 November 2026). Two sets: **line** (this folder, the default) and **filled** (`filled/`).

| File | What it is |
|---|---|
| `favicon.svg` | Ink `#2F2E23`; switches to cream `#F4F2EC` when the system is in dark mode. |
| `favicon.ico` | 32 × 32, ink on transparent. |
| `favicon-32.png` · `favicon-192.png` · `favicon-512.png` | Ink on transparent. 192 and 512 are for a web manifest. |
| `apple-touch-icon.png` | Ink on cream (iOS needs an opaque background), with a slightly thinner line (22 units). |

The line is a little thicker than in the chat (24 units instead of 20) so it reads at 16px. From about 36px the gap closes and it reads as the filled symbol.

```html
<link rel="icon" href="/favicon.ico" sizes="32x32">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
```

**Thinking in the tab (optional):** load `js/pipon-favicon.js`, call `PiponFavicon.start()` when the user's message is sent and `PiponFavicon.stop()` when the reply lands. `PiponFavicon.variant = 'filled'` for the solid symbol. It plays the Understanding motion from PiponThinking as 40 PNG frames at about 16 a second, takes the static icon links out while it runs and puts them back on `stop()`. Background tabs update about once a second; Safari may not show it; with reduced motion it does nothing.
