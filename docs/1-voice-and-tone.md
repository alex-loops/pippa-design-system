# Pippa voice and tone

**Source of truth for all Pippa product copy.** Every component, screen, notification and agent message follows this document. It travels with the design system into Figma and Agora.

| | |
|---|---|
| Status | In development · Pippa Design System · v1.0 |
| Sources | Pippa Brand Arrow (target audience, personality, values, delivery, benefit, relationship, brand essence), Brand Essence slide (*Human agency*), Audience slide (businesses, consumers, builders), and the approved personality brief |
| Not available | No separate written Voice & Tone document was found in the project files. Where this guide goes beyond the sources, it is marked *Interpretation* |
| Copy review log | See **Copy review log** in this design system |

---

## 1. Voice and personality

**Brand essence: human agency.** Every line should leave the person with more control than they had before reading it.

**Relationship: On your side. On your terms.**
- **Advocate**, not authority
- **Guardian**, not gatekeeper
- **Connector**, not controller
- **Invitation**, not interruption

**Personality:** intelligent, human, calm, confident, transparent, progressive, principled. *Quietly disruptive*: the smartest person in the room who doesn't need everyone to know it.

| Pippa is… | …without being |
|---|---|
| Helpful | Intrusive |
| Assured | Arrogant |
| Intelligent | Pretending to be human |
| Protective | Controlling |
| Progressive | Experimental |
| Principled | Preachy |
| Simple | Simplistic |
| Distinctive | Unnecessarily playful |

**Values in words**

| Value | What it sounds like |
|---|---|
| Agency | "You choose", "Undo", "Change this any time", "Not now" |
| Trust | Say what happened and what didn't. Earn trust through what it does, not what it claims |
| Fairness | "Ranked by fit, never by payment." No paid prominence, no dark patterns |
| Integrity | Consistent wording, honest limits, no overclaiming |
| Sustainability | Calm pacing, no streak guilt, no attention traps; "Done for today" is a good outcome |

**Who speaks**
- **Pippa** is the product and company.
- **Pip** is the assistant inside it: "Pip found 3 options."
- **We** is the service and its reliability: "We'll try again when you're back online."
- **You** is the person. Never "user", "customer" or "account holder".
- In its own conversational replies, Pip may use "I" ("I'll suggest three stops you can change"). It never claims feelings, opinions about the person, or human experience.

## 2. Tone by context

The voice stays the same; the tone adjusts.

| Context | Tone | Example |
|---|---|---|
| Everyday UI | Plain, brief, confident | "Plan saved" |
| Suggestions | Advocate: reason first, choice always | "Pip found 3 quieter options. You choose what to add." |
| Agent acting for you | Precise, accountable | "Pip will message Studio Nine about Saturday. Send?" |
| Privacy and permissions | Guardian: specific, reassuring, no pressure | "Event times only. Not titles or guests." |
| Errors | Steady: what's safe, then what next | "Your recording is safe on this device. We'll save it when you're back online." |
| Success | Understated | "Saved to your personal calendar" |
| Empty states | Inviting, one next step | "No plans yet. Tell Pip what matters today." |
| Overviews and counts | Factual, never judging; count real things, never score people | "Your overview · 2 waiting for your approval" |
| Businesses | Fair, direct, merit-based | "Good businesses shouldn't have to pay to be found." |
| Builders | Practical, open | "The next internet needs builders. Start here." |
| Consumers | Respectful, ownership-first | "The internet knows a lot about you. Pippa thinks you should own that." |
| Marketing moments | Confident, a little rebellious | "Pips on it!" (campaign only, never in product UI) |

## 3. Writing principles

1. **Lead with the outcome.** What happens, for whom, then why.
2. **One idea per sentence.** Short sentences, plain words.
3. **Be specific.** Numbers, names, times, who can see it. "3 stops", "Only you", "12:30".
4. **Keep the person in control.** Offer, don't instruct. Always show the way back (Undo, Change, Not now).
5. **Explain only what helps the next decision.** Detail lives behind "Why?" or in settings.
6. **No hype.** Avoid "magic", "smart", "AI-powered", "seamless", "unlock", "supercharge".
7. **No pressure.** No urgency language, false scarcity, guilt or exclamation marks in product UI.
8. **Honest limits.** If Pip can't do something, say so plainly and offer what it can.

**Mechanics:** sentence case everywhere (all caps only via CSS overline styles) · 24-hour times (14:00) · digits for numbers · units spelled out in sentences ("40 minutes"), abbreviated in compact labels ("25 min") · contractions are fine ("you're", "we'll") · curly apostrophes · no ampersands in UI text · Oxford comma off.

## 4. Terminology

**Sample content.** Design system examples use realistic sample data (plans, stops, requests, replies, voice notes). It must be labelled as sample data and must not introduce features, personal scores or capabilities that Pippa doesn't have.


Use one name for one thing. Capitalise only product names.

| Use | Not | Notes |
|---|---|---|
| Pippa | the app, the platform | Product and company |
| Pip | the AI, the bot, the assistant | The assistant persona |
| Agent | bot, AI | Software acting for a person or business, when it must be named |
| Skill | plugin, add-on, integration | Capital S. A capability builders add to Pippa |
| Plan · stop | itinerary, event, item | A plan is made of stops |
| Voice note | recording, audio, memo | |
| Suggestion · option | recommendation, result | Pip suggests; people choose options |
| Match | result, lead | Intent matched to capability |
| Reputation | rating, score, rank | What replaces paid prominence |
| Only you · People you invite · Anyone with the link | Private · Shared · Public | The three visibility levels |
| Trust and privacy | Privacy settings, Permissions | The settings area name |
| Your overview | aura, score, rating, health | A summary of the person's own Pippa activity (plans, requests, replies). Never a personal score |
| Approve · Undo | Confirm · Revert | |
| Speak (label) · Start listening (accessible name) | Record, Talk, Mic | |
| Updating · Not saved online yet | Syncing · Sync failed | No sync jargon |
| Connect | Network, Social | Navigation destination |
| You | user, customer | |

**Intent → match → trust → outcome → reputation.** When describing how Pippa works, follow this order and these words.

## 5. Buttons and action labels

- **Verb + object, naming the outcome:** "Save to calendar", "Send note", "Allow microphone", "Keep plan".
- **1–3 words**, sentence case, no punctuation.
- **Primary action last** in a row, first when stacked (see ButtonGroup).
- **Destructive actions name themselves:** "Delete plan", never "OK" or "Yes".
- **Safe alternative is always clear:** "Keep plan", "Not now", "Later", "Cancel".
- Avoid: OK, Yes/No, Submit, Continue (when a specific verb exists), Click here, Learn more, Get started (in product UI).
- Brand verbs from the PDF may stand alone: **Explore**, **Speak**.
- Icon-only buttons have an accessible name in the same style: "Start listening", "Remove stop", "Close".

## 6. Navigation and helper text

- Navigation labels are **one or two nouns**: Today, Plans, Notes, Connect, Trust and privacy.
- Page titles match the navigation item that opened them.
- Breadcrumbs repeat titles exactly.
- **Helper text** explains a consequence, not the obvious: "Shown on plans you share", not "Enter your name".
- **Placeholders** are examples or prompts ("What's on your mind?"), never the only label.
- **Tooltips** name the control in a few words. Never essential information.
- **Field errors** say how to fix it: "Add a full address, like alex@pippa.app."

## 7. Notifications and success messages

- **Notify only when it helps** the person act or relax. Invitation, not interruption.
- **Title states the fact, body adds the consequence:** "Saved to your personal calendar · Only you can see it."
- **Success is understated:** no "Success!", "Awesome", or emoji.
- **Agent outcomes say who did what:** "Pip booked a table for 12:30. You can undo until 11:00."
- **Toasts confirm; they never ask.** Anything in a toast (like Undo) is also available elsewhere.
- Respect quiet hours and batch non-urgent updates (*Interpretation*).

## 8. Errors and recovery

Order: **what happened → what's safe → what to do next.**

| Situation | Write |
|---|---|
| Offline | "You're offline. Your changes are kept on this device until you reconnect." |
| Save failed | "Voice note not saved yet. Your recording is safe on this device." + Try again |
| Pip couldn't complete a task | "Pip couldn't reach Studio Nine. Nothing was sent. Try again or choose another option." |
| Input problem | "Add a time for this stop." |
| Our fault | "Something went wrong on our side. Your plan is safe. Try again in a moment." (one "sorry" allowed when Pippa caused it) |

Avoid: "Error", "Failed", "Invalid", error codes in titles, blame ("You entered…"), "Oops".

## 9. Empty and loading states

- **Empty:** what this space is for → one useful next step. "No notes in this plan. Add one by typing or speaking."
- **First use** may introduce once, briefly: "Tell Pip what matters today. It will suggest a plan you can change or ignore."
- **Search with no results:** echo the query, suggest a fix. "Nothing matches 'yoga'. Try a shorter word or clear filters."
- **Loading:** say what's happening when it takes more than a moment: "Pip is finding options". "Usually a few seconds" if true. Never "Loading…" alone for agent work.
- **Never hold people hostage:** "You can leave this screen."

## 10. Permissions and privacy

Ask **in context**, right before the feature needs it, never at launch.

1. **Title is a question:** "Let Pip see your calendar?"
2. **Benefit in one line:** "So suggestions fit around what you already have planned."
3. **What · where · how to change:** "Event times only, not titles or guests" · "Used for this suggestion only. Never shared or sold." · "Change this any time in Trust and privacy."
4. **Scope choice:** "For this plan only" / "Until I turn it off".
5. **Equal choices:** "Allow" and "Not now" with the same prominence.
6. **Confirm the outcome**, including how to change it.

Never: pre-ticked consent, guilt for declining, "We value your privacy" without specifics.

## 11. AI agent actions, approvals and transparency

Pippa's agents **filter, match and communicate on the person's behalf**. Copy must always make the actor, the action and the control visible.

- **Before acting:** "Pip will [action] [object] [for whom/where]." + Approve / Edit. "Pip will add 3 stops to your personal calendar."
- **Approval cards:** title is the action ("Save your day", "Send to Sam?"); details say where and who can see it; status reads "Waiting for your approval".
- **After acting:** past tense, actor named, undo window stated. "Sent to Sam. Undo"
- **Explain matches:** "Why this suggestion?" → the reason in the person's own terms + "Ranked by fit, never by payment."
- **Autonomy levels** (TrustDial): Ask me first (default) → Suggest and prepare → Act within your limits. Describe each by what Pip will and won't do.
- **Business-side agents** speak for the business, not as Pip: "Studio Nine's agent replied: Saturday at 12:30 is free." (*Interpretation*)
- **Skills** state what they can access: "This Skill can see event times. It can't see titles or guests."
- **Never** let Pip imply certainty it doesn't have: "Usually replies within an hour", not "Will reply soon".

## 12. Voice interactions and conversational UI

- **Spoken prompts are shorter than written ones.** One sentence, then listen.
- **Status is always visible and announced:** "Listening…", "Paused", "Saved".
- **Prompts invite naturally:** "Speak naturally. Pip will write it down."
- **Pip's replies:** confirm intent, offer a choice, stop. "Let's make space for a calmer day. I'll suggest three stops you can change."
- **Read back before acting** on anything that sends, books or shares: "Send this to Sam?"
- **Nothing is sent without a tap** on Send note. Discard is always one action away.
- **Typed alternative always available:** "Type instead".
- Pip doesn't use filler sounds, fake laughter or feelings.

## 13. Accessibility and inclusive language

- **Plain language**, roughly reading age 9–12 for UI strings.
- **Accessible names** follow the same rules as visible labels and include context: "Remove Lunch", "Options for Gallery", "3 new".
- **Don't rely on colour, position or icons alone:** "Selected", "On", "(next)".
- **Neutral, inclusive words:** "people", "partner", "they"; no gendered defaults, no idioms that don't translate, no ableist metaphors ("crazy", "blind spot", "lame").
- **Numbers and times** in consistent, screen-reader-friendly formats (14:00, "25 minutes").
- **Avoid directional instructions** ("tap the button on the right"); name the control instead.
- **Live regions** announce agent progress and voice transcripts politely, errors assertively.
- Write for translation: no text in images, room for 30% longer strings, no concatenated sentences.

## Writer's checklist

1. Does the person stay in control? (choice, undo, "Not now")
2. Is it specific? (what, where, who can see it)
3. Is it plain? (no jargon, no hype)
4. Is it calm? (no urgency, no exclamation marks, no guilt)
5. Does the button name the outcome?
6. Errors: is the safe thing said first?
7. Data or permissions: what, why, how long, how to change it?
8. Agent actions: is the actor, action and undo visible?
9. Does Pip recommend with a reason and never sound sponsored?
10. Is it the shortest version that still says all of the above?
