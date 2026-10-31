# VoiceButton

The voice control with four states: ready, listening, paused, saved.

**Source.** PDF: voice states Ready / Listening / Paused / Saved.

**Anatomy.** Circle (36, 44, 56 or 80) → state icon → optional label below. Listening adds a pulse ring.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `state` | Variant | ready · listening · paused · saved |
| `size` | Variant | sm 36 · md 44 · lg 56 (default) · xl 80 |
| `showLabel` | Boolean |  |

## States

Ready: sage (`color-voice-ready`). Listening: olive in light, mint in dark (`color-voice-live`), pause icon, pulse ring, `aria-pressed=true`. Paused: tonal with live-coloured ring. Saved: success fill and check.

## Responsive

Fixed sizes on the control scale (`size-control-sm` / `-md` / `-lg`). Use **xl** only in the voice sheet; **lg** as a standalone voice action; **md** in bars and toolbars beside 44px controls (BottomNav centre action, TopBar); **sm** inline in dense rows (Composer, list items, the compact recording row with `Waveform size="sm"`). Icons follow: sm `size-icon-sm`, md `size-icon-md`, lg and xl `size-icon-lg`. The listening ring sits 4px out at sm and md, 6px at lg and xl.

## Accessibility

- Label changes with state ('Start listening', 'Pause listening', 'Resume listening').
- sm is 36px: give it padding so the touch target reaches `size-target-min` (44px), as with Button sm.
- Recording never starts without a deliberate tap; microphone permission uses PermissionRequest first.
- Pulse animation stops under reduced motion; state is still shown by icon and label.

## Tokens

- **ready:** `color-voice-ready`, `color-voice-on-ready`
- **live:** `color-voice-live`, `color-voice-on-live`
- **paused:** `color-action-secondary`
- **saved:** `color-feedback-success-bg`, `color-feedback-success-fg`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§12). Visible state words: Speak, Listening, Paused, Saved. Accessible names change with state.

## Figma

 Component set `VoiceButton`: State × Size × Label. Fixed circle, icon instance swap (brand `voice`), pulse ring as a hidden layer shown in Listening.

## v2 materials

Ready `gradient-sage`; listening `gradient-green-glow` with a soft green halo; paused cream gloss.
