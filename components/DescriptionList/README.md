# DescriptionList

Label / value / action rows for reading facts about one thing, with an inline edit in place of a value. Stacks on phones.

**Source.** Added Dec 2026. From the app reskin's Settings page (`gap-kv`, `gap-kvcard`, main): Agent details (Name with rename, Status, Agent type, Visibility, Verification level, Created) and Technical details (Agent ID, ASP URI, Signing public key with copy). Replaces the hand-built `gap-kv` grid.

**Anatomy.** `<dl>` → rows: label (`<dt>`) · value (`<dd>`) · action (`<dd>`, may be empty). Wide: three columns (label 180px · value · action 88px), hairlines between rows, 56px rows. Optionally in the flat outlined card (`pp-dl--card`).

## Properties

| Property | Figma type | Values |
|---|---|---|
| `label` | Text | Short noun: "Agent ID", "Created" |
| `value` | Instance swap | text · mono (identifiers, keys) · Badge · empty ("Not set up", tertiary) |
| `action` | Instance swap | none · IconButton (pen: rename) · CopyButton · Button |
| `state` | Variant | read · editing |
| `card` | Boolean | Flat outlined card (Settings) or bare |
| `layout` | Variant | columns (default) · stacked (`pp-dl--stacked`, any width) |
| `actions` | Boolean | Off: `pp-dl--no-actions` drops the action column |

## States

- **Read**: value as text, mono or a Badge; the action (if any) on the right, quiet (`color-text-secondary`, `color-list-hover` on hover).
- **Editing** (`.is-editing` on the row): a small TextField takes the value's place, focused with its text selected, with Cancel (ghost) and Save (primary) beside it; the action cell empties. Enter saves, Escape cancels. An empty value shows the field's error ("Enter a name for your agent.") and keeps editing. After Save or Cancel, focus returns to the action button that opened it; a change confirms with a toast ("Agent renamed").
- **Copied**: the copy action confirms in place ("Copied", check icon) for a moment (CopyButton).

## Responsive

Under 600px (and at any width with `pp-dl--stacked`, for sheets and side panels) the label takes its own line and the value and action share the next; empty action cells disappear; in edit the field takes the full width and the buttons go under it on the right. The card's side padding drops from 20 to 16px.

## Accessibility

- Real `<dl>`, `<dt>`, `<dd>` so label and value are read together. Wrap each pair in a `<div>` row (valid HTML).
- Icon-only actions name their row: "Rename agent". Copy buttons carry the row in hidden text ("Copy Agent ID").
- In edit, the `<dt>` holds a `<label for>` pointing at the field, so the field is named by the visible label.
- Long identifiers break anywhere (`pp-dl__mono`) instead of pushing the action off.

## Tokens

- **row:** `size-control-lg`, `space-2`, `space-3`, `space-6` (column gap), `stroke-hairline`, `color-border-subtle`
- **card:** `color-surface-raised`, `color-border-subtle`, `radius-md`, `space-1`, `space-4`, `space-5`
- **text:** `color-text-secondary` (label, action), `color-text-primary` (value), `color-text-tertiary` (empty), `font-mono` (mono values)
- **action:** `color-list-hover`
- **type:** `t-body-sm` (label), `t-body-md` (value)

## Copy

Source of truth: `pippa-voice-and-tone.md`. Labels are short nouns in sentence case, no colon. Values as data: dates as "Wednesday 19/08/2026 at 14:32"; combined facts with a middle dot ("Private · Not searchable"). Buttons: "Cancel", "Save". Error: "Enter a name for your agent." Toast: "Agent renamed".

## Figma

Component `DescriptionList / Row`: State (read · editing) × Layout (columns · stacked), Value and Action as instance swaps. `DescriptionList` frame stacks rows with hairlines; Card boolean.

## Files

- `css/components/description-list.css` (in `pippa.css`). Uses TextField (`pp-field`, `pp-control--sm`), ButtonGroup, Button, Badge, CopyButton.
