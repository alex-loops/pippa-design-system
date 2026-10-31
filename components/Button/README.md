# Button

Pill-shaped action with one label and optional leading or trailing icon; the main way people act in Pippa.

**Source.** PDF: primary ('Explore →'), tonal, outline, accent ('Speak'), disabled ('Unavailable'). The PDF's generic 'Create new +' and 'Learn more' labels are shown as 'New plan +' and 'How it works', following Voice and tone (labels name the outcome). Added: ghost (low-emphasis dismiss), danger (destructive), loading state, sizes sm and lg.

**Anatomy.** Container (pill) → [icon start] → label → [icon end] → [spinner, loading only].

## Properties

| Property | Figma type | Values |
|---|---|---|
| `variant` | Variant | primary · tonal · outline · accent · ghost · danger |
| `size` | Variant | sm 36 · md 44 · lg 56 |
| `state` | Variant | default · hover · focus · pressed · disabled · loading (Figma only; code derives it) |
| `iconStart / iconEnd` | Boolean + instance swap | Icon names |
| `label` | Text | Sentence case, verb first |
| `fullWidth` | Boolean | Fill container |

## States

Hover darkens or tints one step. Pressed scales to 98% and steps darker. Focus adds the 2px ring at 2px offset. Disabled uses `color-action-disabled` and ignores input. Loading hides content, keeps width, shows a spinner and sets `aria-busy`.

## Responsive

One primary per view. Below `bp-md`, primary actions in forms and sheets go full width (`fullWidth` or `ButtonGroup stackOnMobile`). Labels never wrap; shorten instead.

## Accessibility

- Native `<button>`; links that navigate use `<a>` with the same classes.
- Minimum target 44×44 on touch; `sm` needs surrounding padding to meet it.
- Label states the outcome ('Save to calendar', not 'Submit').
- Accent is reserved for voice and positive intent; don't use it as a second primary.

## Tokens

- **primary:** `color-action-primary`, `color-action-primary-hover`, `color-action-primary-pressed`, `color-action-on-primary`
- **tonal:** `color-action-secondary`, `color-action-secondary-hover`, `color-action-on-secondary`, `shadow-sm`
- **outline:** `color-border-strong`, `color-action-on-secondary`, `color-surface-sunken`
- **accent:** `color-action-accent`, `color-action-accent-hover`, `color-action-on-accent`
- **ghost:** `color-text-primary`, `color-surface-sunken`
- **danger:** `color-feedback-error-bg`, `color-feedback-error-fg`
- **disabled:** `color-action-disabled`, `color-action-on-disabled`
- **shape:** `radius-full`, `size-control-sm`, `size-control-md`, `size-control-lg`, `space-2`, `stroke-focus`, `color-focus-ring`
- **type:** `label-md`, `label-sm`, `label-lg`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§5). Verb + object naming the outcome, 1–3 words: 'Save to calendar', 'Keep plan', 'Delete plan'. Brand verbs 'Explore' and 'Speak' may stand alone. Never OK, Submit or Learn more.

## Figma

 Component set `Button`: Variant × Size × State (6 × 3 × 6 = 108 variants), booleans Icon start / Icon end, instance swaps for both icons, text property Label. Auto Layout horizontal, Hug × Fixed height (36/44/56), padding H 16/22/28, gap 6/8/8, align center, radius full. Text style `label-md` (`label-sm` at sm). Bind fills and text to semantic variables; the focus ring is a 2px stroke outside with a 2px gap (use an outer frame, since Figma strokes have no offset).

## v2 materials

Primary `gradient-dark`, tonal and outline `gradient-cream`, accent `gradient-sage`, disabled `gradient-disabled`; 1px white edge, inner highlight (36% on dark, 65% on light) and `shadow-soft`. Hover and press shift brightness instead of swapping colours. Dark widgets keep the v1 flat fills.
