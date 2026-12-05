# Avatar

A person, a room or an agent: an uploaded photo, initials, a generic fallback or a glyph. One shape rule: **people are circles, rooms and places are rounded squares, dashed means an agent.** Pippa is always the Pipon mark. AvatarStack overlaps several with "+N".

**Source.** Added (Nov 2026). Promoted from the TopBar account button (`.pp-avatar`), which keeps its look: 36px, initials on `color-surface-accent`. **Extended Dec 2026** with room, agent, tints, corner badges and AvatarStack, from Rooms PR #18 (`rm-sp-tile`, `rm-echo`, `rm-agentmark`, its shape rule), the reskin (`gap-avatar--1..6` pastels, the brain badge `rk-avbadge`) and Life Ring (`.r-stack`, `.r-av--more`). Existing markup is unchanged.

**Anatomy.** Circle (person) or rounded square (room) → initials (or fallback icon, Pipon mark, agent glyph) → [photo on top]. Badged: wrapper → avatar → [corner badge top right] · [status dot bottom right]. Stack: avatars overlapping → ["+N"].

## Properties

| Property | Figma type | Values |
|---|---|---|
| `src` | Image | Uploaded photo (`.pp-avatar__img`), covers the initials |
| `initials` | Text | 1–2 letters; shown when there is no photo or it fails |
| `size` | Variant | xs 24 · sm 32 · md 36 (default) · lg 44 · xl 96 |
| `kind` | Variant | person (default) · fallback (no photo, no name) · brand (Pippa) · room (`pp-avatar--room`) · agent (`pp-avatar--agent`; with `--room`: a room's agent) |
| `tint` | Variant | default · tint-1 … tint-6 (`pp-avatar--tint-N`, ink `color-tint-ink`) |
| `badge` | Instance swap | none · brain (Memory & inference on) · camera (change photo) · other glyph (`pp-avatar__badge`) |
| `status` | Variant | none · available (`pp-avatar__status`) · busy (`--busy`) |
| AvatarStack `max` | Number | Avatars shown before "+N" (3) |

## States

A photo that fails to load is hidden by `js/avatar.js`, so the initials show instead of a broken image. With neither photo nor name, `pp-avatar--fallback` shows the `user` icon on `color-surface-sunken`. Pippa uses `pp-avatar--brand` with the Pipon files from `assets/logos` (black and white, swapped by theme): never a letter or a generic icon.

## Shape rule

- **Person**: circle. Photo, initials (on a tint when there is no photo) or the fallback icon.
- **Person's agent**: dashed circle, the person's initials, hollow (`pp-avatar--agent`). Never filled, so it is never mistaken for the person.
- **Room or place**: rounded square (radius 28% of the side: 10px at 36, 12px at 44), the room's initials on its tint (`pp-avatar--room`, tint-1 unless set).
- **Room's agent**: dashed rounded square with the agent glyph (the brand Reflect mark: a ring of nodes round one point), never the room's initials (`pp-avatar--room pp-avatar--agent` + `pp-avatar__glyph`).
- **Pippa**: the Pipon mark (`pp-avatar--brand`).

Tints: pick from a stable id (the person, room or space), never at random, so the same person or room keeps its tint everywhere.

## Badges

Badges sit on a wrapper, `pp-avatar-badged`, because the avatar clips its content. Each is ringed in the surface colour (`--pp-avatar-ring`, default `color-surface-raised`; set it to the background behind). The corner badge is an ink circle with a light glyph, sized to the avatar: 16px on 36, 20px on 44, 32px on 96. A camera badge that changes the photo is a `<button>` with an accessible name. The status dot is `color-validated-solid` (available) or `color-text-tertiary` (busy).

## AvatarStack

`pp-avatar-stack`: avatars overlapping by a fifth of their size, each ringed in the surface colour, then `pp-avatar--more` ("+4", a pill on `color-surface-sunken`). Show three, then "+N". People, agents and rooms can mix (the shapes keep them apart).

## Sizes

- **xs 24** (`size-icon-lg`): in place of an icon, e.g. the Profile item in Sidebar and BottomNav.
- **sm 32**, **md 36** (`size-control-sm`): TopBar account, compact rows.
- **lg 44** (`size-control-md`): conversation and contact lists.
- **xl 96** (`space-24`): profile header.

## Accessibility

- Next to a visible name the avatar is decorative (`aria-hidden="true"`, photo `alt=""`).
- Alone, give the element `role="img"` and the person's name as `aria-label`.
- Never use the photo or tint alone to tell people apart in a list; the name is always there.
- A badge or status is `aria-hidden`; say the state in text nearby or in hidden text ("Memory & inference on", "Available").
- A stack is one image: `role="img"` with everyone named ("Maya Torres, Sam, Ines and 4 others"); the avatars inside are `aria-hidden`.
- The agent glyph SVG is `aria-hidden` and `focusable="false"`.

## Tokens

- **shape:** `size-icon-lg`, `size-icon-xl`, `size-control-sm`, `size-control-md`, `space-24`
- **fill:** `color-surface-accent` (initials), `color-surface-sunken` (fallback, brand)
- **text:** `color-text-primary`, `color-text-secondary` (fallback icon, agent)
- **tints:** `color-tint-1` … `color-tint-6`, `color-tint-ink`
- **agent:** `stroke-control` (dashed; `stroke-hairline` at xs), `color-border-strong`
- **badges:** `color-text-primary` (badge fill), `color-surface-raised` (glyph, ring), `color-validated-solid`, `color-text-tertiary` (status), `space-1`, `space-3`, `space-4`, `space-8`, `size-icon-md`
- **stack:** `color-surface-sunken` (+N), `radius-full`

## Markup

```html
<span class="pp-avatar pp-avatar--tint-5" aria-hidden="true">S</span>
<span class="pp-avatar pp-avatar--agent" aria-hidden="true">MT</span>
<span class="pp-avatar pp-avatar--room pp-avatar--tint-1" aria-hidden="true">DT</span>
<span class="pp-avatar pp-avatar--room pp-avatar--agent" aria-hidden="true"><svg class="pp-avatar__glyph" viewBox="4 4 56 56" aria-hidden="true" focusable="false">…Reflect glyph…</svg></span>
<span class="pp-avatar-badged"><span class="pp-avatar" aria-hidden="true">MT</span><span class="pp-avatar__badge" aria-hidden="true"><svg class="pp-icon pp-icon--sm" data-icon="brain"></svg></span></span>
<span class="pp-avatar-stack" role="img" aria-label="Maya Torres, Sam, Ines and 4 others">
  <span class="pp-avatar pp-avatar--xs" aria-hidden="true">MT</span>…<span class="pp-avatar pp-avatar--xs pp-avatar--more" aria-hidden="true">+4</span>
</span>
<span class="pp-avatar pp-avatar--lg" aria-hidden="true">MT<img class="pp-avatar__img" src="photo.jpg" alt=""></span>
<span class="pp-avatar pp-avatar--fallback" aria-hidden="true"><svg class="pp-icon pp-icon--md" data-icon="user"></svg></span>
<span class="pp-avatar pp-avatar--brand" aria-hidden="true">
  <img class="pp-brandmark pp-brandmark--on-light" src="assets/logos/on-pippa-symbol-black.svg" alt="">
  <img class="pp-brandmark pp-brandmark--on-dark" src="assets/logos/on-pippa-symbol-white.svg" alt="">
</span>
```

## Figma

Component `Avatar`: Kind (person · fallback · brand · room · agent · room agent) × Size × Tint, Photo boolean. Circle or rounded square, Fill × Fill image, initials centred; agent variants with a dashed stroke. `Avatar / Badged` adds Badge and Status slots. `AvatarStack`: auto layout with negative spacing (−20% of the size) and a +N pill.
