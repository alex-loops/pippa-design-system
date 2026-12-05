# Avatar

A person or Pippa in a circle: an uploaded photo, initials, or a generic fallback. Pippa is always the Pipon mark.

**Source.** Added (Nov 2026). Promoted from the TopBar account button (`.pp-avatar`), which keeps its look: 36px, initials on `color-surface-accent`.

**Anatomy.** Circle → initials (or fallback icon, or Pipon mark) → [photo on top].

## Properties

| Property | Figma type | Values |
|---|---|---|
| `src` | Image | Uploaded photo (`.pp-avatar__img`), covers the initials |
| `initials` | Text | 1–2 letters; shown when there is no photo or it fails |
| `size` | Variant | xs 24 · sm 32 · md 36 (default) · lg 44 · xl 96 |
| `kind` | Variant | person (default) · fallback (no photo, no name) · brand (Pippa) |

## States

A photo that fails to load is hidden by `js/avatar.js`, so the initials show instead of a broken image. With neither photo nor name, `pp-avatar--fallback` shows the `user` icon on `color-surface-sunken`. Pippa uses `pp-avatar--brand` with the Pipon files from `assets/logos` (black and white, swapped by theme): never a letter or a generic icon.

## Sizes

- **xs 24** (`size-icon-lg`): in place of an icon, e.g. the Profile item in Sidebar and BottomNav.
- **sm 32**, **md 36** (`size-control-sm`): TopBar account, compact rows.
- **lg 44** (`size-control-md`): conversation and contact lists.
- **xl 96** (`space-24`): profile header.

## Accessibility

- Next to a visible name the avatar is decorative (`aria-hidden="true"`, photo `alt=""`).
- Alone, give the element `role="img"` and the person's name as `aria-label`.
- Never use the photo or tint alone to tell people apart in a list; the name is always there.

## Tokens

- **shape:** `size-icon-lg`, `size-icon-xl`, `size-control-sm`, `size-control-md`, `space-24`
- **fill:** `color-surface-accent` (initials), `color-surface-sunken` (fallback, brand)
- **text:** `color-text-primary`, `color-text-secondary` (fallback icon)

## Markup

```html
<span class="pp-avatar pp-avatar--lg" aria-hidden="true">MT<img class="pp-avatar__img" src="photo.jpg" alt=""></span>
<span class="pp-avatar pp-avatar--fallback" aria-hidden="true"><svg class="pp-icon pp-icon--md" data-icon="user"></svg></span>
<span class="pp-avatar pp-avatar--brand" aria-hidden="true">
  <img class="pp-brandmark pp-brandmark--on-light" src="assets/logos/on-pippa-symbol-black.svg" alt="">
  <img class="pp-brandmark pp-brandmark--on-dark" src="assets/logos/on-pippa-symbol-white.svg" alt="">
</span>
```

## Figma

 Component `Avatar`: Kind × Size × Photo boolean. Circle, Fill × Fill image, initials centred.
