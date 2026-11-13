# Copy review log

Record of every copy change made to align the design system with **`pippa-voice-and-tone.md`**, the source of truth for product copy. Guidelines live there; this page only logs changes.

## Round 1: Stage 3c (feedback and overlays)

| Where | Before | After | Principle |
|---|---|---|---|
| Badge | Failed | Not saved | Guardian: state, not failure |
| Badge | Needs review | Needs your review | On your terms |
| Badge | Private | Only you (with lock) | Transparent |
| Banner, info | Pip found 3 quieter options / Based on your calendar and the weather this afternoon. | Pip found 3 quieter options for this afternoon / Based on your calendar and today's weather. You choose what to add. | Transparent, on your terms |
| Banner, success | Plan saved to your calendar | Saved to your personal calendar / Only you can see it. | Specific, transparent |
| Banner, warning | Your calendar hasn't synced since yesterday · Reconnect · Not now | Your calendar last synced yesterday / Suggestions may miss recent changes. · Reconnect calendar · Later | Invitation; outcome verbs |
| Banner, error | We couldn't save your voice note / Check your connection. The recording is kept on this device. | Voice note not saved yet / Your recording is safe on this device. We'll save it when you're back online. | Guardian: safety first, no blame |
| Banner, page | New: Plan a whole day just by speaking. · Try it | New: plan a whole day by speaking. · Show me | Invitation, not push |
| Banner, dark | Session complete | Focus session complete / 25 minutes, at your pace. | Specific, calm |
| Toast | You're offline / Changes will sync when you reconnect. | …/ Your changes are saved here and will sync when you reconnect. | Guardian |
| Toast | Couldn't sync / We'll retry automatically. | Not synced yet / We'll try again automatically. | Calm, plain words |
| Progress | Uploading voice note / Keep the app open | Saving voice note / You can leave this screen | On your terms (don't hold people hostage) |
| Progress | Finding options / This usually takes a few seconds | Pip is finding options / Usually a few seconds | Who is speaking |
| EmptyState | Tell Pip what matters today and it will suggest a calm, doable plan. | Tell Pip what matters today. It will suggest a plan you can change or ignore. | Advocate, not authority |
| EmptyState | No notes in this plan | + Add one by typing or speaking. | One next step |
| Tooltip | Share with people you trust | Share | Tooltips name controls |
| Tooltip | Pip uses your calendar only when you ask. | (moved out of tooltip; covered by PermissionRequest) | Essential info never in tooltips |
| Popover | …the gallery is quiet between 14:00 and 16:00. | You asked for a calmer afternoon… Suggestions are ranked by fit, never by payment. | Merit beats money |
| Modal | Pip will add these to your personal calendar. | Pip will add 3 stops to your personal calendar. Only you can see them. | Specific, transparent |
| Modal, danger | You can't undo this. | It's removed for everyone you shared it with. You can't undo this. | Consequence before action |
| Modal, glass | Choose a time for the gallery. | Pick a time that suits you. | On your terms |

Component defaults also follow these rules: "Dismiss notification", "Close", "Not now", "Waiting for your approval", "Speak naturally. Pip will write it down.", "Discard recording".

## Round 2: full library (final audit)

All 537 user-facing strings across 46 component previews, component defaults and the foundations page were extracted and checked against the rules above.

| Where | Before | After | Principle |
|---|---|---|---|
| Button, ButtonGroup, foundations page | Create new | New plan | Outcome verbs, no generic labels |
| Button, ButtonGroup, foundations page | Learn more | How it works | Specific, not generic |
| IconButton | Add | Add a stop | Name the outcome |
| TextField | Your name / Shown on shared plans. | How Pip should address you / Shown on plans you share. | Human, specific |
| Checkbox | Required to continue. | Agree to the terms to continue. | Say what to do |
| RadioGroup | Option / Option | Morning / Evening (Reminder time, set by your workspace) | No placeholders |
| Switch, foundations page | Voice notes: Save what you say | Keep recordings so you can replay them | Transparent about data |
| Switch, foundations page | Daily plan: A calmer morning | A suggested plan each morning | Clear over clever |
| Menu | Share: Invite people you trust | You choose who can see it | On your terms |
| Badge | Syncing | Updating | Plain words |
| Banner | Your calendar last synced yesterday | Your calendar was last updated yesterday | Plain words |
| Toast | Not synced yet / Your changes are saved here and will sync… | Not saved online yet / Your changes are kept on this device until you reconnect. | Plain words, guardian |
| Progress | aria: Upload, Progress, Loading | Saving voice note, Weekly focus goal, Pip is finding options | Specific names |
| Modal (glass) | Add | Add to day | Outcome verbs |
| ApprovalCard, foundations page | Awaiting your approval | Waiting for your approval | Consistent wording |

Kept deliberately: "Explore" and "Speak" (PDF brand verbs), "Search anything" (PDF), "Got it" (acknowledgement after an explanation), "Undo", "Not now", "Later".

## Round 3: voice and tone guideline (terminology and agent rules)

Checked all 46 component previews, component defaults and guideline pages against the terminology table (§4), agent rules (§11) and permissions rules (§10).

| Where | Before | After | Rule |
|---|---|---|---|
| Select | Everyone with the link | Anyone with the link | §4 standard visibility terms |
| SegmentedControl | Only you / Invited / Public | Calm / Balanced / Full day (plan pace) | §4: no "Public" level exists; visibility belongs in Select/Listbox |
| PermissionRequest | Turn it off any time in Settings, Privacy. / You can change this in Settings, Privacy. | Change this any time in Trust and privacy. | §4 settings name, §10 |
| ApprovalCard | Table booked for 12:30 | Pip booked a table for 12:30 | §7, §11 name the actor |
| Progress | Plan ready (at 60%) | Preparing your plan | §9 say what's happening |
| Checkbox | Locked on · Focus ring | Essential account emails · Remind me before each stop | §6 realistic labels |
| Switch | Focus ring | Weekly summary | §6 realistic labels |
| Modal demo trigger | Open dialog | Save your day | §5 outcome |
| Sheet demo triggers | Open bottom sheet · Open side drawer | Plan options · Filters | §5, §6 |
| Toast demo trigger | Archive with undo | Archive plan | §5 |
| All 46 component guidelines | — | New **Copy** section citing the relevant guideline sections | Source of truth |

Left as is: documentation captions inside previews (e.g. "Focus", "Hover", "Disabled" state labels) are not product copy.

## Round 4: status wording and "Your overview"

**Status.** Visible "Provisional" labels now read **In development**; the version label is **Pippa UI · v1.0**. Technical docs (README, Brand readiness) still list exactly which assets await final branding: brand colours, typeface, brand icons, wordmark and Pipon, imagery. Token names and values are unchanged; only descriptive token text was updated.

**"Your aura" → "Your overview".** The PDF's wellbeing content isn't part of Pippa's positioning, so every example now shows real Pippa activity, labelled as sample data. No personal scores or new features were introduced.

| Where | Before | After |
|---|---|---|
| OverviewCard, Skeleton, Surface, Screens, foundations page | Your aura · Balanced · 83 | Your overview · Plans this week · 3 |
| OverviewCard (glass, dark) | Balanced 83 · Steady 91 · See what helped | Waiting for your approval 2 · Replies today 5 · Review replies |
| MediaCard, Screens, foundations page | Focus · A calmer you · Start Focus | Voice note · Today, 09:12 · Play voice note |
| MediaCard | Chill session · Next at 18:00 · 12 min | Lunch by the river · Saturday, 12:30 · Suggested |
| StatCard | Observe / Posture / Represent (Rate %, Period months) · Focus sessions · Rest | Matches · Requests · Connections · Plans · Voice notes |
| Progress | Clarity 72 · Control 84 · Confidence 91 · Aura 83 · Daily focus · Focus session | 3 of 4 stops set · 9 of 12 replies · Profile set up 80% · 2 of 3 booked · Saturday plan · Pip is checking availability |
| Banner | Focus session complete · 25 minutes, at your pace. | Saturday plan complete · All 3 stops are done. |
| EmptyState | No sessions today | No requests waiting · Pip will let you know when someone replies. |
| Tabs, BottomNav, foundations page | Today / Focus / Sleep | Today / Plans / Notes (BottomNav adds Requests) |
| TopBar | Focus · A calmer you | Requests · 2 waiting |
| Switch, foundations page | Chill session · Next at 18:00 | Plan reminders · 15 minutes before each stop |
| Slider · Listbox · Breadcrumbs | Focus length · Session length · Focus › Sessions › Morning | Travel time · Reminder · Plans › Saturday › Lunch |
| Chip, foundations page | Observe · Posture · Represent | Nearby · Open now · Free entry |
| PlanFlow | Chill session · Wind down | Dinner with Sam · Train home |
| Foundations dark board stats | Rate 14% · Period 18 month · Confidence 87/100 | Matches 12 this week · Accepted 4 · Replies 9 of 12 |
| Foundations dark board overview action | Explore | See plans |
| Brand icon concepts | focus, aura, wellbeing | overview, request (code names; Icon/Brand set) |
| Type scale samples (descriptions only) | 83 · Rate 14 % · Focus — A calmer you | 12 · Matches 12 · Today, 09:12 |

**Renamed (approved):** the component `AuraReadout` is now `OverviewCard` in code (`PippaUI.OverviewCard`), styles (`pp-overview`), types, token bindings and documentation. Visuals, behaviour and token dependencies are unchanged.
