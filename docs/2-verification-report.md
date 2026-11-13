# Verification report (final audit)

Method: the published design system was downloaded and checked file by file. All 537 user-facing strings were extracted from every preview, component default and the foundations page; component CSS was scanned for raw values and off-scale sizes; 36 colour pairs were measured in both themes; every preview was rendered at 1100px and 390px; and 15 interactions were exercised by script (keyboard and pointer). Status reflects the state **after** fixes.

**Verified** = confirmed in the implementation. **Fixed** = found inconsistent during the audit and corrected. **Open** = cannot be resolved inside this system; documented.

## 1. Brand voice and tone

| Check | Status | Where |
|---|---|---|
| Dedicated guideline `pippa-voice-and-tone.md` (13 sections, terminology, checklist) | Verified | pippa-voice-and-tone.md |
| Original written Voice & Tone instructions | **Open** | Still not accessible in project files. The guideline is built from the Brand Arrow, Brand Essence and Audience slides and the approved personality brief; additions beyond them are marked *Interpretation* |
| Guideline referenced in README and all 46 component guidelines | Verified | README, components/*/README.md (Copy sections) |
| Terminology consistency (visibility levels, settings name, agent outcomes) | Fixed | Select, SegmentedControl, PermissionRequest, ApprovalCard, Progress, Checkbox, Switch; see Copy review log round 3 |
| "Your aura" replaced with "Your overview"; wellbeing content and personal scores removed | Fixed | OverviewCard, StatCard, MediaCard, Progress, Skeleton, Surface, Banner, EmptyState, Tabs, BottomNav, TopBar, Listbox, Breadcrumbs, Switch, Slider, Chip, PlanFlow, Screens, foundations page; Copy review log round 4 |
| Component renamed `OverviewCard` → `OverviewCard` | Fixed | bundle.js, bundle.css (`pp-overview`), index.d.ts, component-tokens.json, OverviewCard, Screens |
| Visible status "Provisional" | Fixed | Now "In development" and "Pippa UI · v1.0"; awaiting-branding assets listed in README and Brand readiness |
| Stage 3c copy (notifications, errors, empty states, tooltips, modals) | Verified | Badge, Banner, Toast, Progress, EmptyState, Tooltip, Popover, Modal, Sheet |
| Stages 3a, 3b, 3d copy reviewed (previous components) | Fixed | Button, ButtonGroup, IconButton, TextField, Checkbox, RadioGroup, Switch, Menu, Badge, Banner, Toast, Progress, Modal (15 changes, logged in Voice and tone) |
| Generic labels ("Create new", "Learn more", "Option", "Add") removed | Fixed | Button, ButtonGroup, RadioGroup, IconButton, Modal, foundations page |
| Jargon ("sync") removed | Fixed | Badge, Banner, Toast |
| Permission requests: what, why, how long, easy no | Verified | PermissionRequest |
| AI interaction voice (Pip first person in replies, no claimed feelings) | Fixed (rule documented) | Voice and tone, VoiceSheet |
| Consistent wording across artifacts ("Waiting for your approval") | Fixed | Foundations page |
| No exclamation marks, "please", "oops", "user", "submit" in product copy | Verified | All previews and defaults |
| Principles reusable for Agora; listed in export package | Verified | pippa-voice-and-tone.md, Figma handoff |

## 2. Design system quality

| Check | Status | Where |
|---|---|---|
| All 46 components have preview, guidelines and Figma spec | Verified | components/* |
| Components use semantic tokens only; no palette refs in UI | Verified | bundle.css (exception: placeholder artwork in MediaCard, documented) |
| Hard-coded hover overlays | Fixed | New `color-state-hover`, `color-state-hover-inverse`; Chip, Toast |
| Hard-coded glass fill in OptionList and knob shadow in TrustDial | Fixed | OptionList, TrustDial |
| Expressive glass sheen gradient | Open (documented) | Surface, VoiceSheet: fixed recipe in Figma handoff, not tokenisable as one value |
| Type sizes off the scale (14, 16, 20, 10, 44px) | Fixed | Added `body-compact`, `label-lg`, `numeral-dot-lg`; PermissionRequest title → 22; badge dot → 11; OverviewCard → 40 |
| `numeral-dot` weight mismatch (token 600, UI 800) | Fixed | tokens.json |
| Variants, sizes and states shown | Verified | All previews |
| Responsive: no overflow at 390px | Fixed | Sidebar preview layout; all 46 now pass |
| Container-query behaviour (TopBar, Breadcrumbs, BottomNav, Banner) | Verified | Rendered at narrow widths |
| Contrast, light theme | Verified | 36 pairs ≥ AA |
| Contrast, dark tertiary text on raised surfaces (4.35:1) | Fixed | `color-text-tertiary` dark → neutral-300 (≥ 6.7:1) |
| Tertiary text on glass (≈ 3.4:1 on soft imagery) | Fixed | Promoted to secondary on glass (5.3:1); backdrop luminance floor documented |
| Listbox keyboard focus after opening | Fixed | Listbox |
| Interactive previews (15 scripted interactions) | Verified | Switch, Tabs, Menu, Listbox, Modal, Toast, VoiceSheet, TrustDial, PlanFlow, RadialMenu, SegmentedControl, Composer, PermissionRequest, Icon swap, Screens |
| Reusable architecture (Surface owns treatments, controlled/uncontrolled props, forwardRef, theme by scope) | Verified | bundle.js, index.d.ts |
| Solid default, subtle glass where permitted, expressive glass only in VoiceSheet | Verified | Surface, TopBar, BottomNav, Menu, Popover, Modal, Sheet, VoiceSheet |
| Foundations page described glass as "awaiting approval" and expressive for "featured overlay" | Fixed | Foundations page |
| Softer imagery, no dark vignettes | Verified | Previews, foundations page |
| Placeholder typography via family tokens | Verified | tokens.json `type.families` |
| Replaceable brand icons (utility stable) | Verified | Icon (`registerIcons`, scripted swap test) |
| Published Icon preview lagged one fix behind the build (Explore chip should keep its utility icon in the swap demo) | Fixed | Icon preview; published state re-downloaded and compared file by file |
| Foundations page icons use their own inline set, not the registry | Open (documented) | Foundations page is a showcase; the library is the source |
| Light and dark-widget consistency (one component, theme by scope) | Verified | All widget-relevant previews |
| DTCG export: 7 semantic tokens nested under others (e.g. `primary-hover` inside `primary`) and lost on import | Fixed | pippa-tokens.dtcg.json now nests semantic tokens as `color.<group>.<name>`; 60/60 per mode, values unchanged |
| Figma specs and DTCG export match tokens | Verified | Figma handoff, pippa-tokens.dtcg.json, component-tokens.json |

## Still manual

Building native Figma component sets and variables from the specs; glass effects, sheen and state layers in Figma; Smart Animate for thumbs, waveform and pulse; RadialMenu and TrustDial geometry; final brand assets (wordmark, Pipon, brand icons, photography, F37); and a real-device screen-reader pass (VoiceOver, TalkBack), which scripted tests can't replace.
