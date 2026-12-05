# Toast

Brief confirmation after an action, with optional undo; floats above everything.

**Source.** PDF: 'Voice note saved' ink pill with a sage check and close. Added: tones, description, undo action, queue (`ToastProvider` + `useToast`). Dec 2026: anchored variant that sits on the composer (PR #19 `rm-catch`: the Room Agent's catch-up), with Ask and close.

**Anatomy.** Inverse pill → tone icon in a circle → title (+ description) → action → close. Dec 2026, anchored: agent mark (dashed rounded square) → text (2 lines, 3 on phones) → Ask (soft xs pill) → close.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `tone` | Variant | success · info · warning · error |
| `title / description` | Text |  |
| `action` | Boolean + text | e.g. Undo |
| `onClose` | Boolean | Close button |
| `duration` | Number | Queue default 5s, 8s with an action |
| `placement` | Variant | queue (default, `pp-toaster`) · anchored (`pp-toast--anchored`, on the composer, exactly its width) |

## States

Enters with a 240ms rise; max 3 visible, newest at the bottom. Timer pauses on hover and focus.

**Dec 2026.** Anchored: white card (`color-surface-raised`, `shadow-sm`, hairline), 24px corners, 8px above its anchor, rises in over 320ms (`ease-spring`; a fade with reduced motion). **Auto-dismiss pauses on hover and focus:** stop the timer on `mouseenter` / `focusin`, restart it on `mouseleave` / `focusout` (PR #19 used 10s, 12s with reduced motion). It steps aside while the mention menu or private pill is open.

## Responsive

Bottom centre on every size, above the safe area and BottomNav. Max 440px wide; long text wraps into the rounded multi-line form.

Below 600px the anchored toast becomes a grid: mark and text on the first row (3 lines), Ask and close on the second.

## Accessibility

- Toaster is an `aria-live=polite` region; error toasts use `role=alert`.
- Never put the only path to an action in a toast; undo must also exist elsewhere.
- Close and action are real buttons, reachable by keyboard.
- Anchored: `role="status"` `aria-live="polite"`; close is labelled ('Close catch-up'); never auto-dismiss while focus is inside.

## Tokens

- **surface:** `color-surface-inverse`, `color-text-inverse`, `shadow-md`, `radius-full`, `radius-lg`, `z-toast`
- **hover:** `color-state-hover-inverse`
- **icon:** `color-action-accent`, `color-action-on-accent`, `color-feedback-*-bg`, `color-feedback-*-fg`
- **anchored:** `color-surface-raised`, `shadow-sm`, `color-border-subtle`, `radius-lg`, `duration-slow`, `ease-spring`, `color-list-hover`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§7). Confirms, never asks. Understated success ('Voice note saved'), Undo when reversible. Dec 2026: Catch-up: 'Catch-up, just for you · ' then one or two sentences; action 'Ask'.

## Figma

 Component set `Toast`: Tone × Lines (1/2) × Action × Close. Auto Layout horizontal, Hug × Hug (min 52), padding 8/8/8/10, gap 12, radius full (2 lines: lg).

## v2 materials

Toasts are now light: cream gloss pill, `color-text-primary`, hairline border, `shadow-soft`, success halo `color-feedback-success-bg` (kit "Voice note saved").
