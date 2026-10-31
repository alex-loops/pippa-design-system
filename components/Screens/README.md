# Screens

Stage 4: the system in realistic product screens (mobile Today, mobile day plan, desktop plan, dark widget board).

**Source.** Composed from the PDF's UI concepts and all library components.

**Anatomy.** Mobile Today: large TopBar, OverviewCard, Banner, Composer, MediaCards, BottomNav with voice → VoiceSheet. Mobile plan: TopBar, SegmentedControl, PlanFlow, ApprovalCard. Desktop: TopBar, Sidebar, Breadcrumbs, PlanFlow, ApprovalCard, TrustDial, Toast. Dark board: widgets.

## Properties

| Property | Figma type | Values |
|---|---|---|
| `—` | Template | Use as Figma template frames |

## States

Live: tap the centre voice button, approve the plan to see a toast, reorder stops, change the trust level.

## Responsive

Mobile 390, desktop 1440 layouts from the foundations grid.

## Accessibility

- One h1 per screen (large title).
- Landmarks: header, nav, main.

## Tokens

- **see components:** `OverviewCard`, `Composer`, `PlanFlow`, `ApprovalCard`, `TrustDial`, `VoiceSheet`

## Copy

Source of truth: `pippa-voice-and-tone.md` (All). Realistic scenarios written to the full guideline.

## Figma

 Template frames `Mobile / Today`, `Mobile / Plan`, `Desktop / Plan`, `Widgets / Dark` built from instances.
