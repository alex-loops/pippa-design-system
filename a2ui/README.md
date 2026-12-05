# Pippa Design System for A2UI

How agents build Pippa UI. [A2UI](https://a2ui.org) (Agent-to-UI, protocol **v1.0**) lets an agent send UI as JSON messages; the app renders them with its own components. This folder makes that UI look and behave like Pippa.

It lives in the Design System repo for now, so it moves with the components it renders. It will become its own package (`Pippa-Labs/pippa-a2ui`) once engineering adopts it.

## What's here

| Path | What it is | Who uses it |
|---|---|---|
| `src/catalog/` | The **Pippa catalog**: A2UI's 18 basic components rebuilt as Pippa Design System components (same names and schemas) plus 8 Pippa components, as `@a2ui/react` implementations. | App (renderer) |
| `src/theme/pippa-a2ui-components.css` | Layout and content rules for those components (rows, columns, lists, Markdown text, media). | App (renderer) |
| `src/theme/pippa-a2ui.css` | Maps every `--a2ui-*` variable to a Pippa token, for apps that keep A2UI's own components (Lit, Angular, or React without the Pippa catalog). | App (renderer) |
| `catalogs/pippa/v1/catalog.json` | The same catalog as the JSON document agents receive: component schemas, descriptions and the Pippa writing rules (`instructions`). Generated, don't edit: `npm run catalog`. | Agent |
| `samples/*.json` | Pippa example agent messages in A2UI's standard sample format (`name`, `description`, `messages`). | Both, as fixtures |
| `samples/a2ui-pippa/` | **Pippa editions** of A2UI's 43 examples: the same data, bindings, functions and actions, composed the Pippa way (title, the key figure as a heading, captions for metadata, one primary action, sentence case, Pippa components where they fit). The reference for how agents should compose. | Agent (as examples), design review |
| `samples/a2ui-official/` | A2UI's 43 official examples (Apache 2.0, unchanged): proof that raw A2UI renders with the Pippa catalog. | Conformance |
| `src/gallery/` | A gallery that renders the samples, with light / dark and the actions sent back to the agent. | Design review |

Catalog id: `https://getpippa.ai/a2ui/catalogs/pippa/v1/catalog.json` (an identifier; it doesn't need to resolve).

## The Pippa catalog

Basic components, rebuilt as Pippa components (`src/catalog/components/basic.tsx`):

| A2UI | Pippa |
|---|---|
| Text (body, caption, Markdown) | Pippa type: body 15/22, caption 13/18 secondary (never italic), `#`–`###` → title styles, links → Link |
| Button default / primary / borderless | Button tonal / primary / text |
| Card | Surface (solid, 32px corners) |
| TextField short / long / number / obscured | TextField / TextArea; errors after the field is used, one at a time |
| DateTimeInput | TextField with the date / time picker |
| CheckBox | Checkbox |
| ChoicePicker checkbox / chips | OptionList (radio or multiple) / Chip (lilac selected); `filterable` adds a search field |
| Slider | Slider |
| Tabs | Tabs (underline, arrow keys) |
| Modal | Modal (Pippa dialog, focus trap, Escape, scrim) |
| Row, Column, List, Divider | Pippa spacing (8 / 12px gaps), hairline |
| Icon | Pippa icons, mapped from A2UI's 59 names |
| Image avatar / feature / header | Avatar and Pippa image radii |
| Video, AudioPlayer | Native players in Pippa frames |

Pippa components (rendered with Design System markup; spec in `components/<Name>/README.md`):

| Component | Use it for |
|---|---|
| `QuickReplies` | Short answers under Pippa's question |
| `InlineNote` | A one-line caveat or reason ("not confirmed yet") |
| `AssistantActivity` | What Pippa is doing right now (one line, or parallel steps) |
| `TimeSlotPicker` | A choice of meeting times (free, partial, conflict, busy) |
| `ConfirmationCard` | Something done: booked, planned, sent, with Undo |
| `DraftCard` | A message Pippa wrote that only goes out on the person's tap |
| `ApprovalCard` | An action that needs a yes before Pippa acts |
| `PlanPasses` | A multi-part plan the person checks part by part (proposal) |

The catalog's `instructions` carry the composition and voice rules (one primary action, say what you'll do before acting, name the actor after, mark guesses, money is explicit). They come from `docs/1-voice-and-tone.md`.

## Run it

```bash
cd a2ui
npm install
npm run dev        # gallery on http://localhost:8850
npm run catalog    # regenerate catalogs/pippa/v1/catalog.json after changing src/catalog
npm run typecheck
npm run validate   # every sample through the Pippa catalog, as the app would
```

## Use it in an app (React)

```tsx
import {MessageProcessor} from '@a2ui/web_core';
import {A2uiSurface, MarkdownContext} from '@a2ui/react';
import {injectBasicCatalogStyles, setMarkdownRenderer} from '@a2ui/web_core/v1_0';
import {renderMarkdown} from '@a2ui/markdown-it';
import 'pippa-design-system/css/pippa.css';          // tokens + component CSS
import 'pippa-design-system/a2ui/src/theme/pippa-a2ui.css';
import {pippaCatalog} from 'pippa-design-system/a2ui/src/catalog/catalog';

injectBasicCatalogStyles();
setMarkdownRenderer(renderMarkdown);
const processor = new MessageProcessor([pippaCatalog], action => sendToAgent(action));
// feed agent messages: processor.processMessages(messages)
// render: processor.model.surfacesMap → <A2uiSurface surface={s} />
```

Render surfaces inside an element with `class="pp-root pippa-a2ui"` (the Design System base: border-box sizing, Hanken Grotesk 15/22), and load `src/theme/pippa-a2ui-components.css` after `css/pippa.css`. Dark mode follows the Design System: set `data-theme="dark"` on a parent.

## Adding a Pippa component

1. Build it in the Design System first (`components/<Name>/`, CSS in `css/components/`).
2. Add an API (zod schema with a description on the object and on each property) and a React implementation that renders the Design System markup, in `src/catalog/components/index.tsx`. Add it to `pippaComponents`.
3. Add a sample in `samples/`, check it in the gallery (light and dark, and that all A2UI examples still render), then `npm run catalog`.

## Composition rules (what the Pippa editions show)

- `### Title` for the card, `## ${…}` for the one figure that matters, `#### Label` for sections, `caption` for metadata.
- Label / value rows: `Row` with `justify: spaceBetween`, label as caption.
- One `primary` Button, last in the closing row; the safe choice `borderless`.
- Sentence case, verb + object labels, no exclamation marks.
- `formatDate`: use `EEEE` (full weekday) and plain separators (`·`); A2UI's formatter doesn't support `EEE` or quoted words like `'at'`.

## Catalog gaps the editions ran into

Candidates for new Pippa components or properties: a progress bar (step goals), a step tracker (shipping), a stat tile with a trend, a media / track list row, a status badge, rating stars, a strikethrough old price, an image slot on ConfirmationCard, subject and discard on DraftCard, a way to show an option's label from its value (ChoicePicker), and icons for weather, cart, card, star and phone.

## Known gaps

- `@a2ui/react` 0.17.0 is pinned. A2UI is moving quickly; check the changelog before upgrading.
- **Icons to add to the Design System:** A2UI names with no Pippa glyph yet, shown with the nearest one: `call` / `phone` (chat), `star` / `starHalf` / `starOff` (sparkle), `shoppingCart` (saved), `payment` (key), `print` and `folder` (file), `fastForward` (chevron-right).
- A2UI's `Modal` has no title, so the dialog is named "Dialog" for screen readers.
- With A2UI's own components (the gallery's "A2UI components" switch, or Lit / Angular apps), selected chips use the ink primary and captions are italic: A2UI's defaults that the theme can't reach.
- `AssistantActivity` takes a literal list of steps; to update it, re-send the component (`updateComponents`).
- Not yet in the catalog: ChatMessage, ListRow, Table, Link, Badge and the other new Design System components. Agents compose those cases from basic components for now.
