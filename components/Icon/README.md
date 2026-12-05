# Icon

**Pippa Brand Icons** represent distinctive product experiences, while **Standard UI Icons** use Phosphor for familiar interface actions. Both are available through the same reusable Icon component.

**Source.** Brand: the v2 UI kit's cells-node glyphs (`assets/icon-library/`). Standard: [Phosphor Icons](https://phosphoricons.com/) 2.1.1, MIT (`assets/phosphor/regular/`). `data/icons.json` lists every icon and what it is for; `python3 tools/build-icons.py` builds `js/icons.js` and the Icon page from it.

**Anatomy.** Brand icons: 64 grid, 4px round strokes ending in 5px nodes, class `pp-icon--kit`. Standard icons: 256 grid, filled outlines, class `pp-icon--ph`. Both draw in `currentColor`. Every rendered icon carries `data-icon` (the name asked for) and `data-icon-set` (`pippa` or `phosphor`).

## Two sets

| Set | Use it for | Icons |
|---|---|---|
| Pippa Brand Icons | Voice and Playback: speaking, listening and playback | `mic`, `mic-off`, `waveform`, `play`, `pause`, `stop` |
| Standard UI Icons | Every other action: navigation, settings, messaging, search, saved, send, replay, volume, calendar, edit, delete… | The rest of the Icon page, one icon per action |

- Never draw an interface action with a Pippa Brand Icon.
- One icon per action. Use the one on the Icon page rather than a near match from phosphoricons.com; a new action gets an entry in `data/icons.json` first.
- `mic-off` is the mic with a slash: microphone muted or off. It is not a permission state.
- The other kit glyphs in `assets/icon-library/` are brand artwork, not icons.
- Pipon is a brand identity asset, not an icon. It is not in this library.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `name` | Instance swap | An icon (`search`, `mic`…), a concept (`voice`, `plan`, `discover`, `explore`, `reflect`, `create`, `connect`, `overview`, `request`, `notes`) or an alias (`close` → `x`, `add` → `plus`, `arrow` → `arrow-right`, `speaker` → `volume`) |
| `size` | Variant | sm 16 · md 20 (default) · lg 24 · xl 32 |
| `label` | Text | Only when the icon stands alone and carries meaning |

## Concepts

Where the meaning is Pippa-specific, components ask for the concept (`icon="voice"`), never the glyph. `voice` → `mic`; `discover` and `explore` → `compass`; `reflect` → `brain`; `plan` → `calendar`; `create` → `pen`; `connect` → `users`; `overview` → `home`; `request` → `bell`; `notes` → `file`. Changing what a concept points at changes every component that uses it.

## Sizes

| Size | Token | Use |
|---|---|---|
| sm | `size-icon-sm` 16px | Compact UI: small buttons and chips, inline with small text, field adornments, badges |
| md | `size-icon-md` 20px | Default controls: buttons, inputs, menu and list items, tabs |
| lg | `size-icon-lg` 24px | Navigation and prominent actions: top bar, bottom nav, sidebar, large icon buttons |
| xl | `size-icon-xl` 32px | Feature-level iconography: empty states, permission and approval headers, feature cards |

- Icon size is not the control size. A 20px icon sits in a 44px button (`size-control-md`); touch targets never go below `size-target-min` (44px).
- Larger sizes are documented exceptions: set them in the component's CSS from a size or space token and say why in its README. Today's in-control sizes (12–28px) are listed in `docs/icon-migration.md`.

## Weight

Phosphor regular. At the compact sizes (sm 16px, and the 14px badge and option indicators) Phosphor bold, so strokes stay about 1.5px instead of 1px. The weight follows the size: every Phosphor icon carries both glyphs and `icon.css` shows the right one, so never pick a weight per icon. Any other weight is used only for a component state that its README documents: today, the current Sidebar and BottomNav item draws bold. Thin, light and fill are not used. Pippa Brand Icons keep their artwork at every size.

## States

None. Inherits `currentColor` from its host.

## Accessibility

- Decorative by default (`aria-hidden="true"`, `focusable="false"`).
- Icon-only controls get their name from the host (`aria-label` on the button, `IconButton label`).
- An icon that stands alone and carries meaning gets `role="img"` and an `aria-label` (`label`).
- Never use icon colour alone to signal state.

## Tokens

- **size:** `size-icon-sm`, `size-icon-md`, `size-icon-lg`, `size-icon-xl`
- **colour:** `inherits text token of parent`

## Markup

```html
<!-- Static: copy from the Icon page -->
<svg class="pp-icon pp-icon--md pp-icon--ph" viewBox="0 0 256 256" data-icon="search" data-icon-set="phosphor" aria-hidden="true" focusable="false"><path d="…"/></svg>

<!-- Placeholder, filled by js/icons.js (load it after core.js) -->
<svg class="pp-icon pp-icon--lg" data-icon="voice"></svg>
```

```js
button.append(PippaDS.icon('send', { size: 'md' }));      // <svg> element
el.innerHTML = PippaDS.iconMarkup('mic', { size: 'lg' });  // same, as a string
PippaDS.registerIcons({ voice: { body: '<path d="…"/>', viewBox: '0 0 64 64', set: 'pippa' } }); // swap a glyph; null restores
PippaDS.resetIcons();
```

Unknown names render nothing and warn in the console.

**React.** Apps on a bundler use `@phosphor-icons/react` 2.1.10 (not the legacy `phosphor-react`) for standard icons: the component is the Phosphor glyph in PascalCase, listed on the Icon page (`search` → `<MagnifyingGlass />`), with `weight="regular"`, `size` from `size-icon-*` and the default `color="currentColor"`. The reference bundle's `Icon` doesn't use it yet; see `docs/icon-migration.md`.

## Copy

Source of truth: `pippa-voice-and-tone.md` (§13). Icons never carry meaning alone; an accessible name or visible label always does.

## Figma

Today: `Icon/Utility` and `Icon/Brand`. Proposed for the migration pass: `Icon/Pippa` (the six Pippa Brand Icons) and `Icon/Standard` (Phosphor regular, from the Phosphor Figma library), with `Icon/Concept` variants that each nest one instance from either set.

## Migration

Component pages and the apps still draw the previous glyphs. `docs/icon-migration.md` lists every use and what it becomes; names are kept, so migrating means swapping the glyph, not renaming.
