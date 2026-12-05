# Table

A simple data table: caption, column labels, rows, numbers right-aligned, an optional extra line under a row and a source line under the table. On phones the rows become labelled cards.

**Source.** Added Dec 2026. From the app reskin's `gap-table` (Settings › Agora API keys, Privacy policy permissions; main) and the plan comparison table in Planning PR #17 (Airport transfers: Operator, To, Time, Fare, with "Then the People Mover to Piazzale Roma, €1.50" under the Barzi bus row and a "Times and fares" source line). Replaces `gap-table`, `gap-table--wrap` and the plan table's own rules.

**Anatomy.** [caption] → head row (labels, `color-text-tertiary`, hairline under) → body rows ([row header] · cells) → [extra line under a row] → [source line, outside the table].

## Properties

| Property | Figma type | Values |
|---|---|---|
| `caption` | Text | Optional visible title; otherwise a visually hidden caption |
| `lines` | Variant | rows (hairline between rows, default) · plain (only the line under the head; 2–3 row plan tables) |
| `wrap` | Variant | wrap (default, long text) · nowrap (`pp-table--nowrap`, short values on one line) |
| `numeric` | Boolean (per column) | `pp-table__num`: right-aligned, tabular figures (head cell too) |
| `extra` | Boolean (per row) | A `pp-table__extra` row under it: one cell across all columns, secondary text |
| `source` | Text | `pp-table-source` paragraph under the table: label, colon, links |
| `phone` | Variant | stack (`pp-table--stack`, cards under 600px) · cards (`pp-table--cards`, cards at any width) · scroll (neither: the wrapper scrolls sideways) |

## States

Static: no hover or selection. A row that needs an action uses a ListRow or a Button in a cell, not a clickable row.

## Responsive

- Wide: the table fills its container; cells wrap unless `--nowrap`.
- Under 600px with `pp-table--stack` (or always with `--cards`): the head is visually hidden, each row becomes a card (raised surface, hairline, `radius-md`) with its first cell as the title and the other cells as labelled values side by side, labels from each cell's `data-label`. Numbers align left there. An extra line joins its row's card.
- Without stacking, the wrapper scrolls sideways; give it `role="region"`, `tabindex="0"` and `aria-labelledby` the caption so keyboard users can scroll.

## Accessibility

- Real `<table>` with `<caption>`, `<th scope="col">` for labels and `<th scope="row">` for the first cell when it names the row (Operator).
- Every non-first body cell gets `data-label` (the column label) for the stacked layout; the visually hidden head keeps the table semantics for screen readers.
- The extra line is a row with one cell spanning all columns (`colspan`), right after its row.
- The source line is outside the table, as normal text with links.

## Tokens

- **cells:** `space-2`, `space-3`, `stroke-hairline`, `color-border-subtle`
- **text:** `color-text-primary`, `color-text-tertiary` (head, phone labels), `color-text-secondary` (extra, source), `font-mono` (keys, scopes)
- **phone cards:** `color-surface-raised`, `color-border-subtle`, `radius-md`, `space-2`, `space-3`, `space-4`
- **focus:** `color-focus-ring`, `stroke-focus` (scrolling wrapper)
- **type:** `font-text` 13/18 (`t-body-sm`) for cells, 13/16 medium for labels, `t-label-md` caption

## Copy

Source of truth: `pippa-voice-and-tone.md`. Column labels are short nouns in sentence case ("Operator", "To", "Time", "Fare"; "Key", "Created", "Last used", "Status"). Units with the value ("70 min", "€14"). An extra line starts with how it follows on: "Then the People Mover to Piazzale Roma, €1.50". Source line: the label of what it sources, a colon, the links ("Times and fares: atvo.it").

## Figma

Component `Table / Row` (Header · Body · Extra) and `Table / Cell` (Text · Numeric · Mono · Badge); `Table` stacks rows with Lines variant. `Table / Card` for the phone layout.

## Files

- `css/components/table.css` (in `pippa.css`). Uses Link (source line) and Badge (status cells).
