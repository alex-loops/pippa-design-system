// Pippa domain components for A2UI v1.0. Each one: an API (name + zod schema = what an agent may send) and a React
// implementation that renders the Pippa Design System's own markup (pp-* classes from css/pippa.css), so the look and
// the accessibility come from the Design System, not from this package. Specs: components/<Name>/README.md.
import {useId, useRef, useState} from 'react';
import {z} from 'zod';
import {createComponentImplementation} from '@a2ui/react';
import {CommonSchemas} from '@a2ui/web_core/v1_0';
import {Icon, PiponSvg, ThinkingMark} from './parts';

const S = CommonSchemas.DynamicString;
const B = CommonSchemas.DynamicBoolean;
const Act = CommonSchemas.Action;
const iconName = z.string().describe('A Pippa Design System icon name (data/icons.json), e.g. calendar, send, pen, check.');

/* ---------- QuickReplies: short answers the person can tap (DS Chip group) ---------- */
export const QuickRepliesApi = {
  name: 'QuickReplies',
  schema: z
    .object({
      label: S.optional().describe('Accessible name of the group. Default "Quick replies".'),
      options: z
        .array(z.object({label: S, icon: iconName.optional(), action: Act}))
        .min(1)
        .max(4)
        .describe('1–4 replies. Plain words for answers ("Bucharest (OTP)"); an icon for actions ("Pick dates").'),
    })
    .describe('Quick replies under Pippa’s question. Only on the newest message waiting on the person.'),
};
const QuickReplies = createComponentImplementation(QuickRepliesApi, ({props}) => (
  <div className="pp-chip-group" role="group" aria-label={props.label || 'Quick replies'}>
    {props.options.map((o, i) => (
      <button key={i} type="button" className="pp-chip pp-chip--flat" onClick={() => o.action?.()}>
        {o.icon ? <Icon name={o.icon} /> : null}
        <span>{o.label}</span>
      </button>
    ))}
  </div>
));

/* ---------- InlineNote: one line inside content (DS InlineNote) ---------- */
export const InlineNoteApi = {
  name: 'InlineNote',
  schema: z
    .object({
      text: S.describe('One sentence. "Flight times for these dates aren’t confirmed yet."'),
      tone: z.enum(['warning', 'info', 'neutral']).default('info').describe('warning: a caveat. info: why something is missing. neutral: a quiet aside.'),
    })
    .describe('A one-line caveat or explanation inside other content. Not for errors that block the person.'),
};
const NOTE_ICON = {warning: 'alert', info: 'info', neutral: 'info'} as const;
const InlineNote = createComponentImplementation(InlineNoteApi, ({props}) => {
  const tone = props.tone ?? 'info';
  return (
    <p className={'pp-note pp-note--' + tone}>
      <Icon name={NOTE_ICON[tone]} className="pp-note__icon" />
      <span className="pp-note__text">{props.text}</span>
    </p>
  );
});

/* ---------- AssistantActivity: what Pippa is doing right now (DS AssistantActivity) ---------- */
export const AssistantActivityApi = {
  name: 'AssistantActivity',
  schema: z
    .object({
      status: S.optional().describe('One line while a single thing runs: "Checking flights from Bucharest…".'),
      steps: z
        .array(
          z.object({
            text: S.describe('Running: "Looking up airport transfers…". Done: "Airport transfers · 2 bus options".'),
            done: B.optional(),
            actor: z.enum(['pippa', 'agent']).optional().describe('agent = a room agent, not the person’s Pippa.'),
          }),
        )
        .optional()
        .describe('Several things running together. As steps finish, re-send the component with the new list (updateComponents).'),
      quiet: z.boolean().optional().describe('Small, no bubble: under a question while something runs.'),
    })
    .describe('Pippa’s live work. Replace it with the answer when done.'),
};
const AssistantActivity = createComponentImplementation(AssistantActivityApi, ({props}) => {
  const steps = props.steps ?? [];
  const latest = steps.length ? steps[steps.length - 1].text : props.status;
  if (!steps.length) {
    return (
      <div className={'pp-thinking pp-activity' + (props.quiet ? ' pp-activity--quiet t-body-sm' : '')} data-state="understanding" role="status" aria-live="polite">
        <span className="pp-thinking__mark" aria-hidden="true">
          <PiponSvg />
        </span>
        <span className="pp-activity__line">{props.status}</span>
      </div>
    );
  }
  return (
    <div className="pp-activity pp-activity--steps">
      <ul className="pp-activity__steps">
        {steps.map((s, i) => (
          <li key={i} className={'pp-activity__step' + (s.done ? ' is-done' : '')}>
            {s.done ? (
              <span className="pp-activity__check" aria-hidden="true">
                <Icon name="check" />
              </span>
            ) : s.actor === 'agent' ? (
              <span className="pp-activity__agent" aria-hidden="true">
                <Icon name="reflect" />
              </span>
            ) : (
              <ThinkingMark />
            )}
            <span className="pp-activity__text">{s.text}</span>
          </li>
        ))}
      </ul>
      <span className="pp-vh" role="status" aria-live="polite">
        {latest}
      </span>
    </div>
  );
});

/* ---------- TimeSlotPicker: pick one time (DS TimeSlotPicker) ---------- */
export const TimeSlotPickerApi = {
  name: 'TimeSlotPicker',
  schema: z
    .object({
      label: S.optional().describe('Accessible name. Default "Times that work".'),
      slots: z
        .array(
          z.object({
            id: z.string(),
            day: S.describe('Short day: "Mon 7".'),
            time: S.describe('"11:00".'),
            state: z.enum(['free', 'partial', 'conflict', 'busy']).optional(),
            note: S.optional().describe('partial: "Works for 3 of 4". conflict: "Clashes with Design sync".'),
          }),
        )
        .min(1)
        .max(9)
        .describe('Up to 9 times, best first. Usually 3.'),
      value: S.optional().describe('Bind to the data model (e.g. {"@path": "/slot"}): the picked slot id.'),
      readOnly: z.boolean().optional().describe('An informational list (a room agent’s answer), not a choice.'),
    })
    .describe('A choice of meeting times. Follow it with one primary Button that books the picked time.'),
};
const TimeSlotPicker = createComponentImplementation(TimeSlotPickerApi, ({props}) => {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const slots = props.slots;
  const pickable = slots.map((s, i) => (s.state === 'busy' ? -1 : i)).filter(i => i >= 0);
  const current = slots.findIndex(s => s.id === props.value);
  const tabStop = current >= 0 ? current : pickable[0];
  const pick = (i: number) => {
    if (slots[i].state === 'busy') return;
    props.setValue?.(slots[i].id);
    refs.current[i]?.focus();
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    const at = pickable.indexOf(i);
    let next: number | undefined;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = pickable[(at + 1) % pickable.length];
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = pickable[(at - 1 + pickable.length) % pickable.length];
    else if (e.key === 'Home') next = pickable[0];
    else if (e.key === 'End') next = pickable[pickable.length - 1];
    if (next !== undefined) {
      e.preventDefault();
      pick(next);
    }
  };
  if (props.readOnly) {
    return (
      <div className="pp-slots">
        <div className="pp-slots__grid" role="list" aria-label={props.label || 'Times that work'}>
          {slots.map(s => (
            <div key={s.id} role="listitem" className="pp-slot is-static">
              <span className="pp-slot__day t-overline">{s.day}</span>
              <span className="pp-slot__time t-display-sm">{s.time}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="pp-slots">
      <div className="pp-slots__grid" role="radiogroup" aria-label={props.label || 'Times that work'}>
        {slots.map((s, i) => {
          const busy = s.state === 'busy';
          const cls = 'pp-slot' + (s.state === 'conflict' ? ' pp-slot--conflict' : '') + (s.state === 'partial' ? ' pp-slot--partial' : '');
          return (
            <button
              key={s.id}
              ref={el => (refs.current[i] = el)}
              type="button"
              role="radio"
              className={cls}
              aria-checked={props.value === s.id}
              aria-disabled={busy || undefined}
              tabIndex={i === tabStop ? 0 : -1}
              onClick={() => pick(i)}
              onKeyDown={e => onKey(e, i)}
            >
              <span className="pp-slot__num" aria-hidden="true">
                <span className="pp-slot__idx">{i + 1}</span>
                <Icon name="check" className="pp-slot__check" />
              </span>
              <span className="pp-slot__day t-overline">{s.day}</span>
              <span className="pp-slot__time t-display-sm">{s.time}</span>
              {busy ? <span className="pp-slot__note t-body-sm">Busy</span> : s.note ? <span className="pp-slot__note t-body-sm">{s.note}</span> : null}
            </button>
          );
        })}
      </div>
    </div>
  );
});

/* ---------- ConfirmationCard: the finished result (DS ConfirmationCard) ---------- */
export const ConfirmationCardApi = {
  name: 'ConfirmationCard',
  schema: z
    .object({
      overline: S.describe('What happened and when: "Booked · Mon 7 Dec", "Planned", "Sent to the room".'),
      value: S.optional().describe('The one thing to know, large: "11:00", "You’re all set".'),
      title: S.optional().describe('"Design walkthrough · 30 min".'),
      provenance: S.optional().describe('Who did it: "Booked with your Pippa".'),
      receipt: z.array(z.object({part: S, value: S})).optional().describe('A finished plan: one row per part.'),
      actions: z
        .array(z.object({label: S, icon: iconName.optional(), primary: z.boolean().optional(), action: Act}))
        .max(3)
        .optional()
        .describe('Booking: Undo, Add to calendar, Show details (all quiet). Plan: the next step first as primary ("Send to a chat"), then quiet ones ("Remind me", "Show details").'),
      cancelled: B.optional(),
    })
    .describe('Shown after something is done: booked, planned, sent. Past tense, actor named, Undo if possible.'),
};
const ConfirmationCard = createComponentImplementation(ConfirmationCardApi, ({props}) => (
  <section className={'pp-confirm' + (props.receipt?.length ? ' pp-confirm--plan' : '') + (props.cancelled ? ' is-cancelled' : '')} aria-label={[props.overline, props.value, props.title].filter(Boolean).join('. ')}>
    <span className="pp-confirm__check" aria-hidden="true">
      <Icon name="check" />
    </span>
    <div className="pp-confirm__main">
      <p className="pp-confirm__over t-overline">{props.overline}</p>
      {props.value ? <p className="pp-confirm__value t-display-sm">{props.value}</p> : null}
      {props.title ? <p className="pp-confirm__title t-body-sm">{props.title}</p> : null}
      {props.receipt?.length ? (
        <ol className="pp-confirm__receipt">
          {props.receipt.map((r, i) => (
            <li key={i}>
              <span className="pp-confirm__tick" aria-hidden="true">
                <Icon name="check" />
              </span>
              <span className="pp-confirm__part t-overline">{r.part}</span>
              <span className="pp-confirm__amount t-body-md">{r.value}</span>
            </li>
          ))}
        </ol>
      ) : null}
      {props.provenance ? (
        <p className="pp-confirm__via t-label-sm">
          <span className="pp-confirm__pipon" aria-hidden="true">
            <PiponSvg />
          </span>
          <span>{props.provenance}</span>
        </p>
      ) : null}
      {props.actions?.length ? (
        <div className="pp-confirm__actions">
          {props.actions.map((a, i) => (
            <button
              key={i}
              type="button"
              className={'pp-btn pp-btn--sm ' + ((a.primary ?? (!!props.receipt?.length && i === 0)) ? 'pp-btn--primary' : 'pp-btn--ghost')}
              onClick={() => a.action?.()}
            >
              {a.icon ? <Icon name={a.icon} /> : null}
              {a.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  </section>
));

/* ---------- DraftCard: something Pippa wrote for the person to send (DS DraftCard) ---------- */
export const DraftCardApi = {
  name: 'DraftCard',
  schema: z
    .object({
      to: S.describe('Where it goes: "Design team", "Maya Torres".'),
      text: S.describe('The draft, in the person’s voice.'),
      sendLabel: S.optional().describe('Default "Send". In a room: "Send to the room".'),
      send: Act,
      edit: Act.optional(),
    })
    .describe('Nothing is sent without the person’s tap. After sending, replace it with a ConfirmationCard ("Sent to the room").'),
};
const DraftCard = createComponentImplementation(DraftCardApi, ({props}) => (
  <div className="pp-draft" role="group" aria-label={'Draft for ' + props.to}>
    <p className="pp-draft__over t-label-sm">Draft for {props.to}</p>
    <p className="pp-draft__text t-body-md">{props.text}</p>
    <div className="pp-draft__actions">
      {props.edit ? (
        <button type="button" className="pp-btn pp-btn--ghost pp-btn--sm" onClick={() => props.edit?.()}>
          Edit
        </button>
      ) : null}
      <button type="button" className="pp-btn pp-btn--primary pp-btn--sm" onClick={() => props.send?.()}>
        {props.sendLabel || 'Send'}
      </button>
    </div>
  </div>
));

/* ---------- ApprovalCard: an action that needs a yes (DS ApprovalCard) ---------- */
export const ApprovalCardApi = {
  name: 'ApprovalCard',
  schema: z
    .object({
      title: S.describe('The action, as a question or label: "Save your day", "Send to Sam?".'),
      icon: iconName.optional(),
      details: z.array(z.object({icon: iconName, label: S})).max(4).optional().describe('Where it goes and who can see it: calendar, "Only you".'),
      approveLabel: S.describe('Verb + object: "Save to calendar", "Go ahead".'),
      approve: Act,
      editLabel: S.optional().describe('Default "Edit". Use "Not now" for a soft no.'),
      edit: Act.optional(),
      status: S.optional().describe('Default "Waiting for your approval".'),
    })
    .describe('Before Pippa acts on the person’s behalf. One approval per card.'),
};
const ApprovalCard = createComponentImplementation(ApprovalCardApi, ({props}) => (
  <div className="pp-surface pp-surface--solid pp-surface--pad-md pp-surface--radius-xl pp-surface--elev-0 pp-widget pp-approve">
    <span className="pp-approve__icon" aria-hidden="true">
      <Icon name={props.icon || 'plan'} size="md" />
    </span>
    <h3 className="pp-approve__title">{props.title}</h3>
    {props.details?.length ? (
      <ul className="pp-approve__list">
        {props.details.map((d, i) => (
          <li key={i}>
            <Icon name={d.icon} />
            {d.label}
          </li>
        ))}
      </ul>
    ) : null}
    <div className="pp-approve__actions">
      <button type="button" className="pp-btn pp-btn--primary pp-btn--md pp-btn--block" onClick={() => props.approve?.()}>
        <span className="pp-btn__label">{props.approveLabel}</span>
      </button>
      {props.edit ? (
        <button type="button" className="pp-btn pp-btn--outline pp-btn--md pp-btn--block" onClick={() => props.edit?.()}>
          <span className="pp-btn__label">{props.editLabel || 'Edit'}</span>
        </button>
      ) : null}
    </div>
    <div className="pp-approve__status" role="status">
      <i aria-hidden="true"></i>
      {props.status || 'Waiting for your approval'}
    </div>
  </div>
));

/* ---------- PlanPasses: a multi-part plan, checked part by part (DS PlanPasses, proposal) ---------- */
const artSchema = z.object({
  kind: z.enum(['pick', 'stat', 'route', 'timeline']).describe('pick: a place. stat: "17°C", "€120". route: from → to. timeline: "19:30–22:30".'),
  big: S.optional().describe('The one thing to know (pick, stat, timeline).'),
  from: S.optional().describe('route: "OTP".'),
  to: S.optional().describe('route: "TSF".'),
  sub: S.optional().describe('A quiet second line: "Alfama", "Dry evening".'),
});
export const PlanPassesApi = {
  name: 'PlanPasses',
  schema: z
    .object({
      title: S.describe('"Dinner in Lisbon", "3 days in Venice".'),
      takeaway: S.optional().describe('One sentence: the answer in short.'),
      details: z
        .array(z.object({label: S, guess: z.boolean().optional(), action: Act.optional()}))
        .optional()
        .describe('The plan’s inputs as chips the person can change. guess: true when Pippa assumed it (dashed edge).'),
      passes: z
        .array(
          z.object({
            title: S.describe('Section: "Flights", "Where to eat".'),
            art: artSchema,
            facts: S.optional().describe('"Portuguese · €30 each".'),
            items: z.array(z.object({text: S, source: S.optional(), href: z.string().optional()})).optional(),
            steps: z.array(z.object({label: S, text: S})).optional().describe('Numbered: Day 1–3, or times.'),
            note: S.optional().describe('A caveat, shown as a warning InlineNote.'),
            check: Act.optional().describe('Sent when the person taps "Looks good" on this part.'),
          }),
        )
        .min(1)
        .max(6),
    })
    .describe('A research answer in parts the person checks one by one. Not for a single choice (TimeSlotPicker) or a single yes (ApprovalCard).'),
};
const PlanPasses = createComponentImplementation(PlanPassesApi, ({props}) => {
  const base = useId().replace(/:/g, '');
  const [open, setOpen] = useState(0);
  const [checked, setChecked] = useState<boolean[]>(() => props.passes.map(() => false));
  const total = props.passes.length;
  const done = checked.filter(Boolean).length;
  const toggle = (i: number) => {
    const next = checked.slice();
    next[i] = !next[i];
    setChecked(next);
    if (next[i]) {
      props.passes[i].check?.();
      const after = next.findIndex((c, k) => !c && k > i);
      setOpen(after >= 0 ? after : -1);
    }
  };
  return (
    <div className="pp-plan">
      <header className="pp-plan-head">
        <h3 className="pp-plan-head__title t-display-md">{props.title}</h3>
        {props.takeaway ? <p className="pp-plan-head__take t-body-md">{props.takeaway}</p> : null}
        {props.details?.length ? (
          <>
            <div className="pp-plan-head__facts" role="group" aria-label="Plan details">
              {props.details.map((d, i) => (
                <button key={i} type="button" className={'pp-chip' + (d.guess ? ' is-guess' : '')} aria-label={'Change, now ' + d.label + (d.guess ? ', my guess' : '')} onClick={() => d.action?.()}>
                  <Icon name="pen" />
                  {d.label}
                </button>
              ))}
            </div>
            {props.details.some(d => d.guess) ? <p className="pp-plan-head__hint t-body-sm">Dashed ones are my guesses. Tap to change.</p> : null}
          </>
        ) : null}
      </header>
      <div className="pp-plan-stack">
        {props.passes.map((p, i) => {
          const id = `${base}-p${i}`;
          const isOpen = open === i;
          return (
            <section key={i} className={'pp-pass' + (isOpen ? ' is-open' : '') + (checked[i] ? ' is-ok' : '')} style={{['--i' as any]: i}} aria-label={`${p.title}, ${i + 1} of ${total}${checked[i] ? ', checked' : ''}`}>
              <button type="button" className="pp-pass__head" aria-expanded={isOpen} aria-controls={id} onClick={() => setOpen(isOpen ? -1 : i)}>
                <span className="pp-pass__eyebrow">
                  <span className={'pp-pass__num' + (checked[i] ? ' is-ok' : '')} aria-hidden="true">
                    {checked[i] ? <Icon name="check" /> : String(i + 1).padStart(2, '0')}
                  </span>
                  <span className="pp-pass__over t-overline">{p.title}</span>
                  <Icon name="chevron-down" className="pp-pass__chev" />
                </span>
                <span className={'pp-pass__art pp-pass__art--' + p.art.kind}>
                  {p.art.kind === 'route' ? (
                    <span className="pp-pass__big pp-pass__route">
                      {p.art.from}
                      <span className="pp-vh"> to </span>
                      <span className="pp-pass__path" aria-hidden="true">
                        →
                      </span>
                      {p.art.to}
                    </span>
                  ) : (
                    <span className="pp-pass__big">{p.art.big}</span>
                  )}
                  {p.art.sub ? <span className="pp-pass__sub t-body-sm">{p.art.sub}</span> : null}
                </span>
              </button>
              <div id={id} className="pp-pass__body" role="region" aria-label={p.title} {...((isOpen ? {} : {inert: ''}) as Record<string, string>)}>
                <div className="pp-pass__clip">
                  <div className="pp-pass__content">
                    {p.facts ? <p className="pp-pass__facts t-body-md">{p.facts}</p> : null}
                    {p.steps?.length ? (
                      <ol className="pp-pass__steps t-body-sm">
                        {p.steps.map((s, k) => (
                          <li key={k}>
                            <span className="pp-pass__when t-label-sm">{s.label}</span>
                            <span>{s.text}</span>
                          </li>
                        ))}
                      </ol>
                    ) : null}
                    {p.items?.length ? (
                      <ul className="pp-pass__list t-body-sm">
                        {p.items.map((it, k) => (
                          <li key={k}>
                            {it.text}
                            {it.source ? (
                              <span className="pp-pass__src t-label-sm">
                                {' · '}
                                {it.href ? (
                                  <a href={it.href} target="_blank" rel="noopener noreferrer">
                                    {it.source}
                                  </a>
                                ) : (
                                  it.source
                                )}
                              </span>
                            ) : null}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    {p.note ? (
                      <p className="pp-note pp-note--warning">
                        <Icon name="alert" className="pp-note__icon" />
                        <span className="pp-note__text">{p.note}</span>
                      </p>
                    ) : null}
                    <div className="pp-pass__actions">
                      <button type="button" className={'pp-btn pp-pass__go ' + (checked[i] ? 'pp-btn--ghost' : 'pp-btn--primary')} onClick={() => toggle(i)}>
                        <Icon name="check" />
                        {checked[i] ? 'Checked' : 'Looks good'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
        <section className={'pp-pass pp-pass--end' + (done === total ? ' is-all' : '')} aria-label="Plan status">
          <div className="pp-pass__head" style={{cursor: 'default'}}>
            <span className="pp-pass__eyebrow">
              <span className="pp-pass__over t-overline">{done === total ? 'Planned' : 'Next'}</span>
            </span>
            <span className="pp-pass__art pp-pass__art--stat">
              <span className="pp-pass__big">{done === total ? 'You’re all set' : 'Ready when you are'}</span>
              <span className="pp-pass__sub t-body-sm">
                {done} of {total} checked
              </span>
            </span>
          </div>
        </section>
      </div>
      <span className="pp-vh" role="status" aria-live="polite">
        {done ? `${done} of ${total} checked.` : ''}
      </span>
    </div>
  );
});

export const pippaComponents = [QuickReplies, InlineNote, AssistantActivity, TimeSlotPicker, ConfirmationCard, DraftCard, ApprovalCard, PlanPasses];

/** What each Pippa component is for, as agents read it in the catalog JSON (zod drops object-level descriptions on export). */
export const pippaDescriptions: Record<string, string> = Object.fromEntries(
  [QuickRepliesApi, InlineNoteApi, AssistantActivityApi, TimeSlotPickerApi, ConfirmationCardApi, DraftCardApi, ApprovalCardApi, PlanPassesApi].map(api => [api.name, api.schema.description ?? '']),
);
