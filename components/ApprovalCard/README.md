# ApprovalCard

Pip prepares an action; this card asks for a clear yes before anything happens.

**Source.** PDF: 'Save your day — Personal calendar — Only you — Save to calendar / Edit — Awaiting your approval'.

**Anatomy.** Icon → title → what and who (icon rows) → approve · edit → status line.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `title` | Text | Question or action |
| `details` | List | icon, label |
| `approveLabel / editLabel` | Text | Outcome verbs |
| `status` | Variant | pending · approved |

## States

Pending shows a warm status dot. Approved swaps to a check, keeps Undo.

## Responsive

Full width on phones, side column on desktop.

## Accessibility

- Status line is `role=status`.
- Approve label names the outcome ('Save to calendar', 'Send').

## Tokens

- **surface:** `color-surface-default`, `color-surface-glass`, `radius-xl`
- **icon:** `color-surface-accent`
- **status:** `color-feedback-warning-fg`, `color-text-tertiary`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§11). Title is the action; details say where and who can see it; 'Waiting for your approval'; after approval name the actor and keep Undo: 'Pip booked a table for 12:30'.

## Figma

 Component `ApprovalCard`: Status × Treatment. Vertical Auto Layout centred, padding 20, gap 16; actions vertical Fill.
