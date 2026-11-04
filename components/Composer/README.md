# Composer

The message composer. **It is the only input with a filled background**: every other field (TextField, TextArea, Select, SearchField, Listbox) is flat white with an ink hairline, so the place where you talk to Pip stands apart.

Text input for talking to Pip, with a voice switch and suggestion chips. One component for Pippa conversations and Messages: the same markup with different actions and placeholder.

**Source.** PDF: 'What's on your mind?' composer with mic and send, and Reflect / Plan / Explore chips.

**Anatomy.** Sunken rounded box, one compact row: [lead: attach · emoji ghost IconButtons] → auto-growing textarea → [bar: voice tonal IconButton] · send primary IconButton → suggestion chips below. The keyboard hint stays linked to the textarea but is only shown in the stacked layout.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `placeholder` | Text |  |
| `suggestions` | List | label, icon, prompt |
| `onSubmit / onVoice` | Events |  |
| `hint` | Text | Linked with `aria-describedby`; visible in stacked only |
| `lead` | Slot | Attach, emoji (ghost IconButton sm) |
| `voice` | Boolean | Voice IconButton; off in Messages |
| `layout` | Variant | compact (default) · stacked (`pp-composer--stacked`) |
| `sending` | Boolean | Send shows `is-loading` + `aria-busy` |

## States

Focus raises the box with the focus ring. Send is disabled until there's text. Enter sends, Shift + Enter adds a line. Send: enabled (primary), hover, focus ring, disabled (no text), loading (`is-loading`, `aria-busy="true"`, spinner; Enter does nothing while sending). Behaviour: `js/composer.js` (events `pp:change`, `pp:submit`).

## Responsive

One row, about 58px (8px padding around a 40px line; buttons are 36px). Grows with the text to 8 lines (`space-8` × 6 = 192px of text), then scrolls inside; the buttons stay on the bottom line. Up to 720px wide on desktop, centred in its column; full width on phones.

## Accessibility

- Visually hidden label; keyboard hint linked with `aria-describedby`.
- Chips fill the box rather than sending, so people stay in control.

## Tokens

- **box:** `color-surface-sunken`, `color-surface-raised`, `color-focus-ring`, `radius-lg` (stacked: `radius-xl`), `space-1`, `space-2`, `space-10`
- **text:** `body-lg`, `color-text-tertiary`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§12). Placeholder 'What's on your mind?'. Suggestions fill the box; they never send on their own.

## Figma

 Component `Composer`: Layout (compact/stacked) × State (empty/typing/focus/sending) × Lead × Voice × Suggestions. Compact box: horizontal Auto Layout, align bottom, padding 8, gap 4, radius lg, min height 58. Stacked: vertical, padding 12/12/12/16, radius xl.

## v2 materials

Input box `gradient-input` with `color-border-subtle`: the only use of `gradient-input` in the system.
