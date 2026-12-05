# CodeInput

The 6-digit sign-in code: one field that looks like six boxes.

**Source.** Added Dec 2026. The app reskin's sign-in, screen `#/verify` (`alex-loops/pippa-app-reskin`, main: `Verify` in `app/app.js` ~650–700, `rk-code` in `app/app.css` 289–293). The prototype used six inputs with focus jumping and its own paste handling; this replaces it with one input (see below). Same look: six square cells up to 52px, 22px tabular digits, the field's border and halo.

**Anatomy.** Label ("Verification code") → box: one real `<input>` over six painted cells → message line (error or note) → resend line ("Didn’t receive the code? Resend code").

**Why one input.** One `<input type="text" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]*" maxlength="6">` sits over the cells with transparent text and caret; the cells are `aria-hidden` and mirror its value (a few lines of script). That way:
- screen readers meet one field, "Verification code, 6 digits", and hear the whole code, instead of six "Digit n of 6" fields;
- SMS / email code autofill (iOS, Android, password managers) fills all six at once, since `one-time-code` is on the only field;
- typing, Backspace, selection, undo and paste are the browser's own: no focus jumping, no split-paste logic to get wrong.
Six inputs with paste handling were considered (the prototype) and rejected for those reasons.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `value` | Text | 0–6 digits |
| `state` | Variant | default · error · verified |
| `disabled` | Boolean | While checking, or locked after too many tries |
| `message` | Text | Error or note, one or two lines |
| `resend` | Variant | ready · countdown (seconds) · hidden |

## States

| State | Look |
|---|---|
| Default | Cells `color-surface-raised`, hairline `color-text-primary` border, `radius-xs` |
| Focus | The cell the next digit goes into gets the `color-focus-halo` ring and a blinking caret (empty cell) |
| Filled | Digits in `font-text` 22/28, medium, tabular |
| Error | Borders `color-feedback-error-fg`, halo `color-feedback-error-bg`; message in error colour; `aria-invalid="true"` |
| Disabled | Cells `color-action-disabled`, digits `color-action-on-disabled` |
| Verified | Borders `color-validated-solid` with a `color-validated-bg` ring, for the moment before the app moves on (the button says "Verified" with a check) |
| Resend countdown | "Resend code in 24s", disabled, tertiary |

Typing clears an error. The submit button stays disabled until there are six digits.

## Responsive

The six cells share the width, up to 52px each (8px gaps; 6px on phones), so they fit a 320px screen and a narrow card. The input is 16px underneath, so iOS doesn't zoom on focus. Resend gets a larger touch area on coarse pointers.

## Accessibility

- One labelled input: the label is "Verification code" plus a visually hidden ", 6 digits"; `aria-describedby` points at the message line.
- The message line is `role="status"` (`aria-live="polite"`), so errors ("Incorrect code. Try again.") and notes ("We’ve sent a new code to …") are announced. Focus goes back to the field on an error and after Resend.
- Cells are `aria-hidden` and `pointer-events: none`; clicking anywhere on them focuses the input. The caret is kept at the end so the active cell is always the next one.
- Resend is a real button; during the countdown it is `disabled` and its text says how long.
- Reduced motion: no caret blink, no border transitions.

## Tokens

- **cells:** `color-surface-raised`, `color-text-primary`, `stroke-hairline`, `radius-xs`, `space-2`, `font-text`
- **focus:** `color-focus-halo`, `stroke-focus`
- **error:** `color-feedback-error-fg`, `color-feedback-error-bg`
- **verified:** `color-validated-solid`, `color-validated-bg`
- **disabled:** `color-action-disabled`, `color-action-on-disabled`
- **resend:** `t-body-sm`, `color-text-secondary`, `color-text-link`, `color-text-tertiary`, `color-focus-ring`
- **motion:** `duration-fast`, `ease-standard`

## Copy

As written in the reskin: title "Check your email"; lead "Enter the 6-digit code we sent to {email}" (email in bold); label "Verification code"; button "Verify and continue" → "Verified"; errors "Incorrect code. Try again." and "This code has expired." / "Request a new one below." (two lines); resend "Didn’t receive the code?" + "Resend code", then "Resend code in 30s" counting down; note after resending "We’ve sent a new code to {email}."

## Figma

Component `CodeInput`: State (default · focus · error · disabled · verified) × Filled (0–6). Horizontal Auto Layout of six 52px cells, gap 8; label above, message and resend below (gap 6).

## Files

- `css/components/code-input.css` (in `pippa.css`). The mirror script and a fake check (000000 fails) are on `components/CodeInput/index.html`.
