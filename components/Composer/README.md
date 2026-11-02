# Composer

The message composer. **It is the only input with a filled background**: every other field (TextField, TextArea, Select, SearchField, Listbox) is flat white with an ink hairline, so the place where you talk to Pip stands apart.

Text input for talking to Pip, with a voice switch and suggestion chips.

**Source.** PDF: 'What's on your mind?' composer with mic and send, and Reflect / Plan / Explore chips.

**Anatomy.** Sunken rounded box → auto-growing textarea → hint · voice IconButton · send IconButton → suggestion chips.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `placeholder` | Text |  |
| `suggestions` | List | label, icon, prompt |
| `onSubmit / onVoice` | Events |  |
| `hint` | Text |  |

## States

Focus raises the box with the focus ring. Send is disabled until there's text. Enter sends, Shift + Enter adds a line.

## Responsive

Full width; grows to 200px then scrolls.

## Accessibility

- Visually hidden label; keyboard hint linked with `aria-describedby`.
- Chips fill the box rather than sending, so people stay in control.

## Tokens

- **box:** `color-surface-sunken`, `color-surface-raised`, `color-focus-ring`, `radius-xl`
- **text:** `body-lg`, `color-text-tertiary`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§12). Placeholder 'What's on your mind?'. Suggestions fill the box; they never send on their own.

## Figma

 Component `Composer`: State (empty/typing/focus) × Suggestions. Vertical Auto Layout, gap 12; box padding 12/12/12/16, radius xl.

## v2 materials

Input box `gradient-input` with `color-border-subtle`: the only use of `gradient-input` in the system.
