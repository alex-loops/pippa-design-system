# NavigationPatterns

Reference layouts showing how the navigation components combine on desktop and mobile; not a component itself.

**Source.** Composed from PDF patterns (pill navigation, floating bar, Type / Speak) and stage 3b additions.

**Anatomy.** Desktop: TopBar (desktop) + Sidebar + Breadcrumbs + Tabs. Mobile: TopBar (large) + SegmentedControl + floating BottomNav with voice action.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `—` | Pattern | Use as a Figma template page, not a component |

## States

Each region follows its own component rules. Only one Current indicator per navigation level.

## Responsive

≥ `bp-lg`: Sidebar + TopBar links. `bp-md`–`bp-lg`: Sidebar collapses to rail. < `bp-md`: BottomNav replaces Sidebar; TopBar becomes mobile; Breadcrumbs become a back link.

## Accessibility

- One `<nav>` per region, each with a distinct label.
- Skip link to main content on desktop (to add in the app shell).

## Tokens

- **see components:** `TopBar`, `Sidebar`, `BottomNav`, `Tabs`, `Breadcrumbs`, `SegmentedControl`

## Copy

Source of truth: `pippa-voice-and-tone.md` (§6). Each navigation level uses the same names across desktop and mobile.

## Figma

 Template frames `Desktop / 1440` and `Mobile / 390` built from component instances, using the layout grids from the foundations (12 / 4 columns).
