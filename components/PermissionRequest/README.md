# PermissionRequest

Asks for access to data or devices by saying what, why and for how long, with an easy no.

**Source.** Added, from the Brand Arrow: transparency, privacy and control ('Guardian, not gatekeeper').

**Anatomy.** Icon · question · reason → what Pip reads / where it stays / how to change it → scope choice → Not now · Allow → footnote.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `title / subtitle` | Text | A question, and the benefit |
| `points` | List | icon, title, text |
| `scopes` | List | e.g. this plan only / until I turn it off |
| `allowLabel / denyLabel` | Text |  |

## States

Scope uses OptionList (lilac selection). Afterwards, confirm the outcome inline with a Banner, including how to change it.

## Responsive

Inline card or inside a Modal/Sheet; buttons stack below 480px.

## Accessibility

- Region labelled by its question.
- 'Not now' is as easy to reach as 'Allow' and never hidden.
- Ask in context, right before the feature needs it, never at launch.

## Tokens

- **surface:** `color-surface-default`, `radius-xl`
- **icon:** `color-surface-accent`
- **text:** `color-text-secondary`, `color-text-tertiary`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§10). Question title, one-line benefit, what · where · how to change, scope choice, equal 'Allow' and 'Not now'. Settings area: 'Trust and privacy'.

## Figma

 Component `PermissionRequest`: Scopes × Points (1–3). Vertical Auto Layout, padding 24, gap 16.
