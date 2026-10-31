# Component library

Built in review stages. Each component has a live preview, guidelines (source, properties, states, responsive rules, accessibility, tokens, Figma spec) and a React implementation in `components/bundle.js` under `window.PippaDS`.

| Stage | Group | Components | Status |
|---|---|---|---|
| 3a | Foundations | Icon, Surface | Approved, audited |
| 3a | Actions | Button, IconButton, ButtonGroup, Chip | Approved, audited |
| 3a | Forms | TextField, SearchField, TextArea, Select, Checkbox, RadioGroup, Switch, OptionList, Slider | Approved, audited |
| 3b | Navigation | Tabs, SegmentedControl, TopBar, BottomNav, Sidebar, Menu, Listbox, Breadcrumbs, NavigationPatterns | Approved, audited |
| 3c | Feedback | Badge, Banner, Toast (+ ToastProvider, useToast), Progress (+ ProgressRing), Skeleton (+ SkeletonGroup), EmptyState | Approved, copy revised, audited |
| 3c | Overlays | Tooltip, Popover, Modal, Sheet | Approved, copy revised, audited |
| 3d | Widgets | OverviewCard, StatCard, MediaCard | Complete, audited |
| 3d | Pippa | VoiceButton, VoiceSheet (+ Waveform), Composer, RadialMenu, PlanFlow, ApprovalCard, TrustDial, PermissionRequest | Complete, audited |
| 4 | Screens | Mobile Today, mobile plan, desktop plan, dark widget board | Complete, audited |

## Rules every component follows

- **Sample data.** Previews use realistic sample content grounded in Pippa functionality (plans, stops, suggestions, matches, requests, replies, voice notes) and say so. No personal scores or unapproved features.
- **Copy.** All user-facing text follows `pippa-voice-and-tone.md`. Each component README has a Copy section citing the relevant rules.

- **Icons in two tiers.** Shared utility icons (navigation, close, search, check, settings…) are a stable temporary set. Product-specific spots ask for a brand concept (`voice`, `discover`, `plan`, `create`, `connect`, `reflect`, `explore`, `overview`, `request`, `notes`, `pipon`) that can be swapped with `registerIcons()` without touching components.
- **Tokens only.** Styles reference semantic `color-*`, `space-*`, `radius-*`, `size-*`, `shadow-*`, `blur-*` tokens. No component references a `palette-*` token or raw hex, so rebranding never touches components.
- **One state model.** Selected = lilac + check (`aria-checked`/`aria-pressed`). On = olive + position + On/Off (`role=switch`). Current = ink fill (`aria-current`/`aria-selected`).
- **Surfaces own treatment.** Components never set their own glass; they sit on `Surface` with `treatment="solid" | "glass" | "glass-expressive"`. Inputs and primary actions stay solid inside glass.
- **Dark widgets by scope.** Any container with `data-theme="dark"` re-themes everything inside it; no dark-specific component variants exist.
- **Controlled or uncontrolled.** Every stateful component accepts `value`/`checked` with a change handler, or a `default*` prop.
- **Preview-only `state` prop** forces hover, focus or pressed for documentation and Figma parity. Don't use it in product.

## Figma conventions

- Component sets named exactly as in code (`Button`, `TextField`), properties in Title Case matching props: `Variant`, `Size`, `State`, booleans `Icon start`, text `Label`.
- Every fill, stroke and text colour bound to a **Semantic** variable (`color/action/primary`), never a primitive.
- Spacing, radius and sizes bound to number variables from the **Dimension** collection.
- Auto Layout on every component; sizes are Hug by default, Fill when the guideline says full width.
- **Manual conversion needed:** focus rings with offset (use an outer frame), glass `saturate()` and the expressive sheen gradient, shadows (create effect styles from `shadow-*`), indeterminate checkbox animation, and React behaviour (keyboard handling) which Figma prototypes only approximate.

`assets/Tokens/component-tokens.json` lists which tokens each component binds to.

## Navigation rules (stage 3b)

- **Current is always ink.** Tabs (pill fill or underline indicator), SegmentedControl thumb, TopBar links, BottomNav, Sidebar. One current item per navigation level.
- **Selection stays lilac inside navigation.** Checkable menu items and Listbox options are choices, not locations, so they use lilac + check.
- **Breadcrumbs** mark the current page with primary text and `aria-current`, not an ink pill.
- **Glass in navigation** only for floating bars (TopBar `floating`, BottomNav) and popovers over imagery. Sidebar, docked bars and tab lists stay solid.
- **Platform split.** ≥ `bp-lg`: Sidebar + TopBar links. `bp-md`–`bp-lg`: collapsed rail. < `bp-md`: BottomNav + mobile TopBar + back links. See `NavigationPatterns`.
- **Keyboard.** Tab lists, segmented controls, menus and listboxes are single tab stops with arrow-key movement; Esc closes popovers and returns focus.

## Imagery behind glass

Glass previews sit on a soft atmospheric background: spectral mint, violet and peach washes over mist, with a warm stone and clay haze for depth instead of a dark shape. The only dark element is a 16% graphite glow blurred 18px. Real photography behind glass should be similarly soft (low contrast, no dark focal mass behind text), or the glass falls back to solid.

## Feedback and overlay rules (stage 3c)

- **Status colours carry words.** Badges, banners and toasts always pair the tone with text and an icon.
- **Pick the lightest feedback that works.** Inline field error → Banner in context → Toast for completed actions → Modal only when a decision is required.
- **Toasts confirm, they don't ask.** Max 3, bottom centre, 5s (8s with Undo), paused on hover/focus. Anything in a toast is also reachable elsewhere.
- **Progress uses olive** (the on/active colour) because it shows something actively happening.
- **Overlay surfaces:** Tooltip and Toast are inverse solid. Popover, Modal and Sheet are solid by default; subtle glass is allowed when they open over imagery. Inputs and actions inside stay solid. Expressive glass is reserved for the voice sheet (stage 3d).
- **Layering:** `z-dropdown` (menus, popovers) < `z-overlay` (scrim) < `z-modal` (dialog, sheet) < `z-toast` (toasts, tooltips).
- **Dialog behaviour** is shared by Modal and Sheet: focus moves in, Tab is trapped, Esc closes, focus returns to the trigger, page scroll locks. Destructive dialogs focus the safe action and ignore scrim clicks.
- **Mobile:** modals dock to the bottom below 600px; long menus and listboxes should open in a Sheet.

## Widgets and Pippa rules (stage 3d)

- **Expressive glass appears only in VoiceSheet.** Widgets and Pippa components are solid by default, subtle glass over imagery.
- **Voice colours** come from `color-voice-*`: ready sage, live olive (light) or mint (dark), plus icon, label and pulse.
- **Pip prepares, people approve.** Anything Pip does on someone's behalf goes through ApprovalCard (or a confirm) and can be undone. TrustDial defaults to "Ask me first".
- **Permissions in context.** Ask with PermissionRequest right before a feature needs data or a device, with scope choice and an equal "Not now".
- **Copy** follows `pippa-voice-and-tone.md`; each component's guidelines have a Copy section.
- **Placeholder art** (MediaCard, preview backdrops) uses spectral primitives directly; it's imagery, not UI, and is replaced by brand photography.

See `5-figma-handoff.md` and `6-brand-readiness.md` for Stages 5 and 6.
