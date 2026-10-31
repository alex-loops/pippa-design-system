# Toast

Brief confirmation after an action, with optional undo; floats above everything.

**Source.** PDF: 'Voice note saved' ink pill with a sage check and close. Added: tones, description, undo action, queue (`ToastProvider` + `useToast`).

**Anatomy.** Inverse pill → tone icon in a circle → title (+ description) → action → close.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `tone` | Variant | success · info · warning · error |
| `title / description` | Text |  |
| `action` | Boolean + text | e.g. Undo |
| `onClose` | Boolean | Close button |
| `duration` | Number | Queue default 5s, 8s with an action |

## States

Enters with a 240ms rise; max 3 visible, newest at the bottom. Timer pauses on hover and focus.

## Responsive

Bottom centre on every size, above the safe area and BottomNav. Max 440px wide; long text wraps into the rounded multi-line form.

## Accessibility

- Toaster is an `aria-live=polite` region; error toasts use `role=alert`.
- Never put the only path to an action in a toast; undo must also exist elsewhere.
- Close and action are real buttons, reachable by keyboard.

## Tokens

- **surface:** `color-surface-inverse`, `color-text-inverse`, `shadow-md`, `radius-full`, `radius-lg`, `z-toast`
- **hover:** `color-state-hover-inverse`
- **icon:** `color-action-accent`, `color-action-on-accent`, `color-feedback-*-bg`, `color-feedback-*-fg`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§7). Confirms, never asks. Understated success ('Voice note saved'), Undo when reversible.

## Figma

 Component set `Toast`: Tone × Lines (1/2) × Action × Close. Auto Layout horizontal, Hug × Hug (min 52), padding 8/8/8/10, gap 12, radius full (2 lines: lg).

## v2 materials

Toasts are now light: cream gloss pill, `color-text-primary`, hairline border, `shadow-soft`, success halo `color-feedback-success-bg` (kit "Voice note saved").
