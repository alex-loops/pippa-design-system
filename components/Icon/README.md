# Icon

Stroke icons in two tiers: stable utility glyphs shared by every component, and a small set of swappable Pippa brand icons.

**Source.** Utility tier: Added (clean temporary set, Lucide-style strokes). Brand tier: concepts from the PDF (voice, discover, plan, create, connect, reflect, explore, overview, request, notes, pipon); only these are expected to change with final branding.

**Anatomy.** 24×24 SVG, 1.75 stroke, round caps and joins. Filled glyphs (pause, stop, play, more) for media and overflow only. Every rendered icon carries `data-icon` and `data-icon-tier` for auditing.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `name` | Instance swap | Utility: arrow-right, arrow-left, plus, minus, check, x, chevron-down, chevron-right, chevron-left, search, send, mic, mic-off, alert, info, calendar, compass, pen, users, sparkle, settings, file, image, trash, lock, bell, home, waveform, heart, leaf, pause, stop, play, more. Brand: voice, discover, plan, create, connect, reflect, explore, overview, request, notes, pipon |
| `size` | Variant | sm 16 · md 20 · lg 24 |
| `label` | Text | Only when the icon stands alone and carries meaning |

## States

None. Inherits `currentColor` from its host.

## Responsive

Fixed sizes; never scale with viewport.

## Accessibility

- Decorative by default (`aria-hidden`).
- Icon-only controls get their name from the host (`IconButton label`).
- Never use icon colour alone to signal state.

## Tokens

- **size:** `size-icon-sm`, `size-icon-md`, `size-icon-lg`
- **colour:** `inherits text token of parent`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§13). Icons never carry meaning alone; an accessible name or visible label always does. Brand icons name Pippa concepts (voice, plan, discover), so their labels use the same words.

## Figma

 Two component sets. `Icon/Utility` (property `Name`) is the stable set. `Icon/Brand` (property `Name`) holds one variant per brand concept; today each variant contains a nested `Icon/Utility` instance, so replacing a brand icon means editing one variant and every component updates. Components that show a brand concept (voice button, suggestion chips, bottom nav destinations) use `Icon/Brand` instances; everything else uses `Icon/Utility`.

## Two tiers

| Tier | Purpose | Will it change? |
|---|---|---|
| Utility | Navigation, close, search, check, settings, media, status | No. A stable temporary set; changes only if one later becomes brand-specific |
| Brand | Pippa concepts: voice, discover, plan, create, connect, reflect, explore, overview, request, notes, pipon | Yes. Replaced by the final brand set |

Brand names currently point at utility glyphs (voice → mic, discover → compass, plan → calendar…). Components ask for the **concept** (`icon="voice"`), never the glyph, wherever the meaning is product-specific.

## Swapping brand icons

```js
PippaDS.registerIcons({
  voice: { path: "M12 3a3 3 0 0 0-3 3v5…" },
  discover: { render: (h) => h("g", null, /* shapes */), viewBox: "0 0 24 24" }
});
```

Call it once before rendering. Only the named icons change; nothing else is rebuilt. `registerIcons({ voice: null })` restores one icon, `resetIcons()` restores all. Overriding a utility icon is possible but affects every component, so treat it as a deliberate system change.

The preview's **Preview a brand swap** switch registers three example four-dot glyphs (after the PDF's icon motif) to show the mechanism. They are not final artwork.

## v2 materials

Kit glyphs (cells-node, 64 grid, 4px strokes with 5px nodes) draw for the mapped names; the remaining v1 glyphs keep the 24 grid. Kit glyphs render with class `pp-icon--kit`. See the Iconography section for the full map and gaps.
