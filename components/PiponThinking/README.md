# PiponThinking

What Pippa shows in the chat between the user's message and her reply: the Pipon traced in a small incoming bubble, with a label for each stage. Replaces a spinner and an italic status line.

**Source.** Added. The Pipon thinking study (`alex-loops/pippa-thinking`, Pipon trace chosen) and its developer handoff, 13 November 2026.

**Anatomy.** Incoming chat bubble → Pipon symbol (26px in a 28px cell, two stroked paths) → label. All three labels share one grid cell, so the bubble keeps the width of the longest and doesn't jump between states. A visually hidden copy of the current label is what screen readers hear.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `state` | Variant | reading · understanding · writing |
| `variant` | Variant | line (default) · filled (the solid Pipon, as in the logo; same motion) |

## States

| State | Label | Motion |
|---|---|---|
| `reading` | Reading your message… | A short stroke (22% of the path) runs along both curves. 1.4s linear, looping; the second curve half a cycle ahead. |
| `understanding` | Understanding… | The symbol draws itself, holds, then lets go. 2.4s `cubic-bezier(.6,0,.3,1)`, looping; the second curve 0.25s later. Drawn 0–45%, held to 55%, erased to 100%. |
| `writing` | Writing… | The whole symbol holds and nods: rotate −8°, scale 92% and back. 0.8s ease-in-out, pivot 50% / 60%. |

Between states the label cross-fades (0.3s `cubic-bezier(.2,0,0,1)`, the incoming one rising 4px); the symbol switches straight away.

**When each shows:** reading as soon as the message is sent; understanding when the backend starts work on the reply (planning, tool calls, look-ups); writing when the first reply token arrives (or just before a non-streamed reply). Then Pippa's reply replaces the bubble in the same place. Each state shows for **at least ~600ms**, so labels can be read and don't flicker.

**Filled variant:** each solid shape is masked by its own outline, stroked thick (120 units) and running the line animation, so the fill appears where the line would be. Mask ids must be unique per instance (the React component uses `useId`).

## Responsive

Fixed size. Sits where Pippa's next message will appear, aligned with incoming bubbles.

## Accessibility

- The bubble is `role="status"` with `aria-live="polite"`; the visible labels are `aria-hidden` and `.pp-thinking__sr` holds the current label, so each change is announced once.
- Reduced motion: nothing travels along the lines. The full symbol shows and fades between 100% and 50% over 2s; the label still changes, without the rise.

## Tokens

- **bubble:** `color-surface-raised`, `color-border-subtle`, `stroke-hairline`, `radius-lg` (top-left `radius-xs`), `space-2`, `space-3`, `space-4`
- **symbol:** `color-text-tertiary` (stroke 20 of a 389 × 385 viewBox, round caps and joins)
- **label:** `font-text` at 15/22 (`t-body-md`), `color-text-secondary`

Dark mode works through the usual `[data-theme="dark"]` tokens.

## Copy

Source of truth: `pippa-voice-and-tone.md`. Labels as written: "Reading your message…", "Understanding…", "Writing…" (with the ellipsis character).

## Figma

Component set `PiponThinking`: State × Variant. Pipon as two stroked paths; motion documented here (no Smart Animate equivalent for the trace).

## Files

- `css/components/pipon-thinking.css` (in `pippa.css`) · React `PiponThinking` in `reference/react/`.
- `components/PiponThinking/pipon.svg`: the symbol alone (stroke `currentColor`), for native. The motions map to Core Animation `strokeStart`/`strokeEnd`, SwiftUI `.trim()` or Lottie.
- Favicons (line and filled) and the optional thinking tab icon (`js/pipon-favicon.js`): see `assets/app-icons/favicon/README.md`.
