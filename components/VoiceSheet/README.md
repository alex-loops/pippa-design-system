# VoiceSheet

The voice capture sheet: live waveform, transcript, Pip's reply and send. The only expressive-glass surface.

**Source.** PDF: 'Listening… 00:12' glass panel with waveform, controls and 'Send note', plus Pip's reply bubble.

**Anatomy.** Expressive glass sheet → title + timer → waveform → live transcript → Pip reply → controls (discard · VoiceButton xl · Send note).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `state` | Variant | listening · paused · saved |
| `transcript / reply` | Text |  |
| `layout` | Variant | sheet (modal bottom sheet) · card (embedded) |
| `onSend / onDiscard / onClose` | Events |  |

## States

Listening animates the waveform in the live colour; paused shows a still, muted waveform; send moves to saved.

## Responsive

Bottom sheet max 560px; on desktop it can sit as a card in context. Controls are a three-column grid (discard · record centred · send); when the sheet is 360px wide or less, Send takes its own full-width row underneath. The waveform and timer always fit the sheet width.

## Accessibility

- Modal dialog with focus trap and Esc (sheet layout).
- Transcript is an `aria-live=polite` region.
- Discard is labelled; nothing is sent without pressing Send note.

## Tokens

- **surface:** `color-surface-glass-expressive`, `color-border-glass-expressive`, `blur-md`, `shadow-glass-expressive`, `radius-xl`
- **wave:** `color-voice-live`, `color-text-tertiary`
- **type:** `display-statement`, `mono-sm`, `body-lg`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§12). Status title ('Listening…'), prompt 'Speak naturally. Pip will write it down.' Pip's reply may use 'I', never claims feelings. Nothing sends without 'Send note'.

## Figma

 Component `VoiceSheet`: State × Reply. Vertical Auto Layout, Fill (max 560) × Hug, padding 16/24/24, gap 16. Uses `Surface/Glass expressive`; waveform as a component with Live variant.

## v2 materials

Sits well on the `.pp-prismatic` backdrop; listening control uses the green glow.
