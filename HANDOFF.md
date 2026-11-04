# Handoff: add behaviour to Pippa Design System v2 (for Claude Code)

The styles and markup are done and checked: every `components/<Name>/index.html` renders identically to the React original. What's missing is interaction. Write it in plain browser JavaScript, one file per component.

## Rules

- **Source of truth for behaviour:** `reference/react/bundle.js` (the React implementation; each component is a function named after it) and `reference/react/index.d.ts` (props = the options each script should support, via `data-*` attributes). `components/<Name>/README.md` describes states, keyboard and accessibility. Match them; don't invent new behaviour.
- **One file per component:** `js/<kebab-name>.js` (e.g. `js/menu.js`). Classic script, no imports, no build step, works when the page is opened from disk (no ES modules).
- **Register with core:** `PippaDS.register('Menu', '.pp-menuwrap', function (el) { … })`. It runs once per matching element on load; `PippaDS.initAll(container)` re-runs it after inserting markup. Use the helpers in `js/core.js` (`trapFocus`, `onOutside`, `nextIndex`, `emit`, `uid`, `reducedMotion`).
- **v2:** behaviour is unchanged from v1; only styles and icons changed. If you already started scripts for PIPPA UI CODE, they work here as is.
- **Drive state through the attributes the CSS already reads:** `aria-checked`, `aria-pressed`, `aria-selected`, `aria-current`, `aria-expanded`, `data-state`, `hidden`, `is-*` classes. Don't add new visual classes or inline styles, apart from the CSS custom properties React sets (Slider `--p`, Waveform `--h`). Never edit `css/` for behaviour.
- **Events:** emit `pp:change` (detail `{ value }`) on every value change, plus `pp:open` / `pp:close` for overlays, so pages can listen.
- **Demo pages:** add the script tags where the `<!-- SCRIPTS -->` marker is (after `core.js`). Where a React demo opened something on click (the Live sections in Modal, Sheet, Toast, VoiceSheet, Popover, Tooltip), add the hidden markup to the page so the button can open it.
- **Remove `demo state` forcing:** demo markup shows hover/focus/pressed with `is-hover`, `is-focus`, `is-pressed` classes. Leave those on the demo pages; scripts must not add them.
- **Check each page:** keyboard only (Tab, Shift+Tab, Arrow keys, Home/End, Enter, Space, Escape), screen-reader names and states, and `prefers-reduced-motion`.

## Per component

| Component | Script | Behaviour to add |
|---|---|---|
| DotMatrix | none | Static CSS classes (`.pp-dot`, `--lg`, `--label`, `--outline`, `--on-glass`) |
| Icon | `icons.js` (done) | `PippaDS.icon(name, { size, label })` and placeholder filling; built from `data/icons.json` by `tools/build-icons.py` |
| Surface, Badge, Skeleton, EmptyState, OverviewCard, MediaCard, ButtonGroup, Breadcrumbs (static) | none | Static. Breadcrumbs: optional expand of the collapsed "…" item |
| Button, IconButton | none | Native buttons. Loading = add `is-loading` + `aria-busy="true"` (app logic) |
| Chip | `chip.js` | Filter chips toggle `aria-pressed`; remove button removes the chip and moves focus to the next chip |
| TextField, TextArea | `field.js` | Live character count when the counter is present; TextArea auto-resize |
| SearchField | `field.js` | Clear button shows when there is a value, clears and refocuses |
| Select, Checkbox, RadioGroup, Slider | `slider.js` only | Native controls. Slider: on input, set `--p` (percent) on the element as React does, and update the value readout |
| Switch | `switch.js` | Click/Space toggles `aria-checked` and the On/Off text |
| OptionList | `option-list.js` | Single: radio group with roving tabindex and arrow keys; multiple: toggles `aria-checked` |
| Tabs | `tabs.js` | Tablist pattern: arrows, Home/End, `aria-selected`, show the matching tabpanel |
| SegmentedControl | `segmented-control.js` | Radio group (or tabs in view mode): arrows, `aria-checked`, moves the thumb |
| TopBar | `top-bar.js` | Nav current link (`aria-current="page"`), menu button opens the nav in narrow containers |
| BottomNav | `bottom-nav.js` | Current item (`aria-current="page"`); compact mode shows the label on the current pill only |
| Sidebar | `sidebar.js` | Current item; collapse toggle (`aria-expanded`, collapsed class) |
| Menu | `menu.js` | Menu button pattern: open/close, arrows, type-ahead, Escape, outside click, checkbox/radio items |
| Listbox | `listbox.js` | Select-only combobox: open, arrows, type-ahead, single/multiple selection, focus moves into the list on open |
| Tooltip | `tooltip.js` | Show on hover after delay and on focus; Escape hides |
| Popover | `popover.js` | Disclosure: toggle, Escape, outside click, focus first control |
| Modal, Sheet | `modal-sheet.js` | Open/close, focus trap, Escape, scrim click (not for `alertdialog`), return focus to the trigger, `inert` the page behind |
| Toast | `toast.js` | `PippaDS.toast({ title, description, tone, action })` creates a toast in the toaster, auto-dismisses (pauses on hover/focus), `role="status"` |
| Banner | `banner.js` | Dismiss button removes the banner |
| Progress | `progress.js` | `setValue(el, n)` updates bar/ring and `aria-valuenow` |
| StatCard | none | When it's a button, it's a native button |
| VoiceButton | `voice-button.js` | Cycles `data-state` ready → listening → paused; updates icon, `aria-pressed`, accessible name and label |
| VoiceSheet | `voice-sheet.js` | Timer, state from the voice button, discard/send, opens as a bottom sheet (focus trap, Escape) |
| Composer | `composer.js` (done) | Auto-grow to the CSS max-height; send enabled only with text; Enter sends, Shift+Enter newline; suggestion chips fill the prompt; `pp:change`, `pp:submit` |
| Avatar | `avatar.js` (done) | A photo that fails to load is hidden so the initials or fallback show |
| ConversationItem | none | Rows are links; the app sets `aria-current` and `is-unread` |
| RadialMenu | `radial-menu.js` | Open/close from the centre button, arrow keys around the ring, Escape |
| PlanFlow | `plan-flow.js` | Stop menus (edit, move up/down, remove), add stop |
| ApprovalCard | `approval-card.js` | Approve → approved state with Undo; Edit callback |
| TrustDial | `trust-dial.js` | Slider pattern over the stops: arrows, Home/End, pointer drag on the arc, updates title and description |
| PermissionRequest | `permission-request.js` | Scope option list; Allow/Deny emit `pp:change` with the chosen scope |
| NavigationPatterns, Screens | (uses the above) | Compositions; include the component scripts they use |

## Done when

- Every demo page works with the keyboard as the React version does.
- No console errors on any page.
- `index.html` still lists all 48 components and DotMatrix.
