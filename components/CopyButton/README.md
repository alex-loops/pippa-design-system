# CopyButton

A ghost IconButton or Button that copies a value, says "Copied" with a check for 2 seconds, and announces it. Also the copyable TextField and the content actions group (Copy · Save as PDF · Share).

**Source.** Added Dec 2026. The app reskin (`alex-loops/pippa-app-reskin`, main): `CopyField` (Contacts › Share my contact and Contact info, Profile › Account ID) and `CopyButton` (Settings › Technical details) in `app/app.js` (~1677–1700), `gap-copyfield` and `gap-kv__copy` in `app/app.css`. Planning PR #17: the plan's tools (`gap-pass__tools`, `app/app.js` 542–545): Copy plan, Save as PDF, Share as ghost IconButtons with Tooltips. Four hand-built copies of one idea become one component.

**Where prototypes disagreed.** The copy field said "Copied!" in a Tooltip; Settings swapped the label to "Copied"; the plan and message Copy used a Toast ("Plan copied", "Message copied"). Kept: "Copied" (no exclamation mark) at the button itself, plus a polite announcement "{what} copied". A Toast is only for Copy inside a menu, where the button disappears (e.g. a message's ⋯ menu: "Message copied"). The copied colour was `color-feedback-success-fg`; it is now `color-validated-fg` (green means done).

**Anatomy.** Button (ghost; sm 36px) → copy icon (idle) / check icon (copied) → optional label "Copy" / "Copied" → visually hidden live region. Icon only: a "Copied" Tooltip above while copied (visual only).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `value` | Text | What goes to the clipboard (always the full value) |
| `label` | Text | What it is, for the name and the announcement: "Agent ID", "API key", "Plan" |
| `variant` | Variant | icon (IconButton) · labelled (Button: Copy → Copied) |
| `size` | Variant | sm (default) · md |
| `state` | Variant | idle · copied |
| `inField` | Boolean | Inside a read-only TextField (copyable TextField) |

## States

| State | Look |
|---|---|
| Idle | Ghost, `color-text-secondary` (content actions: `color-text-tertiary`), primary on hover or focus |
| Copied | Check icon pops in (`ease-pop`), label "Copied", `color-validated-fg`; icon only: "Copied" Tooltip above. Reverts after 2s; another click restarts the 2s |
| Focus | The Button's 2px `color-focus-ring` |

Clipboard unavailable (insecure context, denied): the state still confirms, as in the prototypes, so the user isn't left guessing; log the failure.

## Copyable TextField

A read-only TextField (`pp-control is-readonly pp-copyfield`) with the icon CopyButton inside its right edge, so the value never runs under it; long values end in an ellipsis and copy in full. `pp-copyfield--mono` for ids and keys (`font-mono` 13px). The border is `color-border-default` (strong on hover), quieter than an editable field.

## Content actions

The quiet tool row on a finished piece of content (a plan, a draft, a summary): `pp-content-actions`, `role="group"` named for what it acts on ("Copy, save or share the plan"), ghost sm IconButtons 2px apart, each with a Tooltip:

| Action | Icon | Label / tooltip | Notes |
|---|---|---|---|
| Copy | copy | "Copy plan" | A CopyButton: check + "Copied" for 2s |
| Save as PDF | download | "Save as PDF" | Opens the print dialog with a print-only document (wordmark, title, every part, sources as links, the date) |
| Share | share | "Share" | Only where `navigator.share` exists; never a dead button |

The whole content goes out (not only checked parts); guesses stay labelled as guesses; nothing leaves the app unless you choose it. Placement: top right of the card, `color-text-tertiary` until hover or focus.

## Responsive

Same on every size. Small (36px) buttons get a 44px touch area on coarse pointers (`::after`).

## Accessibility

- The name says what is copied: `aria-label="Copy Agent ID"`. It doesn't change when copied (the visible label may say "Copied").
- A visually hidden `aria-live="polite"` region next to the button says "Agent ID copied" once (cleared and refilled, so a second copy is announced again).
- The "Copied" Tooltip is `aria-hidden`, so it isn't read twice.
- Content action icons have their labels as names; their Tooltips repeat the name visually.
- Reduced motion: no pop.

## Tokens

- **button:** Button ghost sm, `color-text-secondary`, `color-text-tertiary`, `color-text-primary`, `size-control-sm`, `size-target-min`
- **copied:** `color-validated-fg`, `duration-slow`, `ease-pop`, Tooltip (`color-surface-inverse`, `color-text-inverse`)
- **field:** `color-surface-sunken`, `color-border-default`, `color-border-strong`, `radius-xs`, `space-1`, `font-mono`

## Copy

"Copy" / "Copied". Names: "Copy {what}" ("Copy Agent ID", "Copy API key", "Copy plan"). Announcement: "{What} copied" ("Agent ID copied", "Plan copied"). Content actions: "Copy plan", "Save as PDF", "Share"; group "Copy, save or share the plan".

## Figma

Component `CopyButton`: Variant (icon · labelled) × State (idle · copied) × Size. `CopyField`: TextField read-only with a trailing CopyButton slot. `ContentActions`: horizontal Auto Layout, gap 2, three IconButton ghost sm instances.

## Files

- `css/components/copy-button.css` (in `pippa.css`), on top of `button.css`, `field.css` and `tooltip.css`. The copy-and-revert script is on `components/CopyButton/index.html`.
