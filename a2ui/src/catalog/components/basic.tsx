// Pippa versions of A2UI's 18 basic components. Same names and schemas as the basic catalog (taken from it, so every
// A2UI agent and example works unchanged), rendered as Pippa Design System components instead of A2UI's own.
// Mapping: Text → Pippa type, Button → Button, Card → Surface, TextField → TextField/TextArea, CheckBox → Checkbox,
// ChoicePicker → RadioGroup or Checkbox group (checkbox style) / Chip (chips), Slider → Slider, DateTimeInput → TextField (date/time),
// Tabs → Tabs, Modal → Modal, Divider / Row / Column / List → Pippa spacing, Icon → Pippa icons, Image → Avatar /
// Pippa image radii, Video / AudioPlayer → native media in Pippa frames.
import {Fragment, useEffect, useId, useRef, useState, type CSSProperties, type ReactNode} from 'react';
import {createComponentImplementation, useMarkdownRenderer} from '@a2ui/react';
import {basicCatalog} from '@a2ui/web_core/catalogs/basic/v1';
import {Icon} from './parts';

const api = (name: string) => {
  const impl = basicCatalog.components.get(name);
  if (!impl) throw new Error('Basic catalog has no ' + name);
  return {name, schema: impl.schema} as {name: string; schema: any};
};
type Child = string | {id: string; basePath: string};
const childArgs = (c: Child): [string, string?] => (typeof c === 'string' ? [c] : [c.id, c.basePath]);
const flex = (weight?: number): CSSProperties | undefined => (weight ? {flexGrow: weight, flexBasis: 0, minWidth: 0} : undefined);
/** Pippa fields show an error after the person has used the field (left it), one message at a time. */
function useFieldErrors(errors?: string[]) {
  const [touched, setTouched] = useState(false);
  const shown = touched && errors?.length ? [errors[0]] : undefined;
  return {shown, invalid: !!shown, onBlur: () => setTouched(true)};
}
const JUSTIFY: Record<string, string> = {start: 'flex-start', center: 'center', end: 'flex-end', spaceBetween: 'space-between', spaceAround: 'space-around', spaceEvenly: 'space-evenly', stretch: 'stretch'};
const ALIGN: Record<string, string> = {start: 'flex-start', center: 'center', end: 'flex-end', stretch: 'stretch'};

/* ---------- Content ---------- */

// Markdown headings map to the Pippa title styles; # is the largest an agent should use in a conversation.
// Heading levels: ### is a card's title (22/28), ## the one figure that matters (28/34), # a page-level headline
// (36/40), #### a section label (17/24), ##### and ###### 15/20 medium.
const TAG_CLASSES = {h1: ['t-headline'], h2: ['t-title-lg'], h3: ['t-title-md'], h4: ['t-title-sm'], h5: ['t-label-md'], h6: ['t-label-md'], a: ['pp-link'], code: ['t-mono-sm']};

const Text = createComponentImplementation(api('Text'), ({props}) => {
  const render = useMarkdownRenderer();
  const text = String(props.text ?? '');
  const [html, setHtml] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    if (render) render(text, {tagClassMap: TAG_CLASSES}).then(h => live && setHtml(h));
    return () => {
      live = false;
    };
  }, [text, render]);
  const cls = 'pp-a2-text ' + (props.variant === 'caption' ? 't-body-sm pp-a2-text--caption' : 't-body-md');
  return html !== null ? <div className={cls} style={flex(props.weight)} dangerouslySetInnerHTML={{__html: html}} /> : <div className={cls} style={flex(props.weight)}>{text}</div>;
});

// A2UI icon names → Pippa icons. The last seven have no Pippa glyph yet (nearest used; see README "Icons to add").
const ICONS: Record<string, string> = {
  accountCircle: 'user', add: 'plus', arrowBack: 'arrow-left', arrowForward: 'arrow-right', attachFile: 'attach', calendarToday: 'calendar',
  camera: 'camera', check: 'check', close: 'x', delete: 'trash', download: 'download', edit: 'pen', event: 'calendar', error: 'alert',
  favorite: 'heart', favoriteOff: 'heart', help: 'info', home: 'home', info: 'info', locationOn: 'compass', lock: 'lock', lockOpen: 'lock',
  mail: 'mail', menu: 'menu', moreVert: 'more', moreHoriz: 'more', notificationsOff: 'bell', notifications: 'bell', pause: 'pause',
  person: 'user', photo: 'image', play: 'play', refresh: 'replay', rewind: 'replay', search: 'search', send: 'send', settings: 'settings',
  share: 'share', skipNext: 'chevron-right', skipPrevious: 'chevron-left', stop: 'stop', upload: 'upload', visibility: 'eye',
  visibilityOff: 'eye-off', volumeDown: 'volume', volumeMute: 'muted', volumeOff: 'muted', volumeUp: 'volume', warning: 'alert',
  call: 'chat', phone: 'chat', star: 'sparkle', starHalf: 'sparkle', starOff: 'sparkle', shoppingCart: 'saved', payment: 'key',
  print: 'file', folder: 'file', fastForward: 'chevron-right',
};
const IconC = createComponentImplementation(api('Icon'), ({props}) => {
  const name = props.name as any;
  if (name && typeof name === 'object' && name.svgPath) {
    return (
      <svg className="pp-icon pp-icon--md" viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={flex(props.weight)}>
        <path d={name.svgPath} fill="currentColor" />
      </svg>
    );
  }
  return (
    <span className="pp-a2-icon" style={flex(props.weight)}>
      <Icon name={ICONS[String(name)] ?? String(name)} size="md" />
    </span>
  );
});

const Image = createComponentImplementation(api('Image'), ({props}) => {
  const variant = props.variant ?? 'mediumFeature';
  const alt = props.description ?? '';
  if (variant === 'avatar') {
    return (
      <span className="pp-avatar pp-avatar--lg" style={flex(props.weight)}>
        <img className="pp-avatar__img" src={props.url} alt={alt} />
      </span>
    );
  }
  return <img className={'pp-a2-img pp-a2-img--' + variant} src={props.url} alt={alt} style={{objectFit: (props.fit === 'scaleDown' ? 'scale-down' : props.fit) || 'cover', ...flex(props.weight)}} />;
});

const Video = createComponentImplementation(api('Video'), ({props}) => (
  <video className="pp-a2-media pp-a2-video" src={props.url} poster={props.posterUrl} controls playsInline style={flex(props.weight)} />
));

const AudioPlayer = createComponentImplementation(api('AudioPlayer'), ({props}) => (
  <div className="pp-a2-audio" style={flex(props.weight)}>
    {props.description ? <p className="pp-a2-audio__desc t-body-sm">{props.description}</p> : null}
    <audio src={props.url} controls />
  </div>
));

const Divider = createComponentImplementation(api('Divider'), ({props}) => (
  <hr className={'pp-a2-divider' + (props.axis === 'vertical' ? ' pp-a2-divider--v' : '')} aria-orientation={props.axis === 'vertical' ? 'vertical' : undefined} />
));

/* ---------- Layout ---------- */

function Stack({dir, props, buildChild}: {dir: 'row' | 'column'; props: any; buildChild: (id: string, base?: string) => ReactNode}) {
  const kids: Child[] = Array.isArray(props.children) ? props.children : [];
  return (
    <div
      className={'pp-a2-stack pp-a2-stack--' + dir}
      style={{justifyContent: JUSTIFY[props.justify ?? 'start'], alignItems: ALIGN[props.align ?? 'stretch'], ...flex(props.weight)}}
    >
      {kids.map((c, i) => (
        <Fragment key={typeof c === 'string' ? c : c.id + c.basePath + i}>{buildChild(...childArgs(c))}</Fragment>
      ))}
    </div>
  );
}
const Row = createComponentImplementation(api('Row'), ({props, buildChild}) => <Stack dir="row" props={props} buildChild={buildChild} />);
const Column = createComponentImplementation(api('Column'), ({props, buildChild}) => <Stack dir="column" props={props} buildChild={buildChild} />);

const List = createComponentImplementation(api('List'), ({props, buildChild}) => {
  const kids: Child[] = Array.isArray(props.children) ? props.children : [];
  return (
    <ul className={'pp-a2-list pp-a2-list--' + (props.direction ?? 'vertical')} style={{alignItems: ALIGN[props.align ?? 'stretch'], ...flex(props.weight)}}>
      {kids.map((c, i) => (
        <li key={typeof c === 'string' ? c : c.id + c.basePath + i}>{buildChild(...childArgs(c))}</li>
      ))}
    </ul>
  );
});

const Card = createComponentImplementation(api('Card'), ({props, buildChild}) => (
  <div className="pp-a2-card" style={flex(props.weight)}>
    {props.child ? buildChild(...childArgs(props.child as Child)) : null}
  </div>
));

const Tabs = createComponentImplementation(api('Tabs'), ({props, buildChild}) => {
  const base = useId().replace(/:/g, '');
  const tabs: {title: string; child: Child}[] = props.tabs ?? [];
  const [on, setOn] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const go = (i: number) => {
    setOn(i);
    refs.current[i]?.focus();
  };
  return (
    <div className="pp-tabs pp-tabs--underline" style={flex(props.weight)}>
      <div role="tablist" className="pp-tablist">
        {tabs.map((t, i) => (
          <button
            key={i}
            ref={el => (refs.current[i] = el)}
            type="button"
            role="tab"
            id={`${base}-t${i}`}
            aria-controls={`${base}-p${i}`}
            aria-selected={on === i}
            tabIndex={on === i ? 0 : -1}
            className="pp-tab"
            onClick={() => setOn(i)}
            onKeyDown={e => {
              if (e.key === 'ArrowRight') go((on + 1) % tabs.length);
              else if (e.key === 'ArrowLeft') go((on - 1 + tabs.length) % tabs.length);
              else if (e.key === 'Home') go(0);
              else if (e.key === 'End') go(tabs.length - 1);
              else return;
              e.preventDefault();
            }}
          >
            <span>{t.title}</span>
          </button>
        ))}
      </div>
      {tabs[on] ? (
        <div role="tabpanel" id={`${base}-p${on}`} aria-labelledby={`${base}-t${on}`} className="pp-a2-tabpanel" tabIndex={0}>
          {buildChild(...childArgs(tabs[on].child))}
        </div>
      ) : null}
    </div>
  );
});

const Modal = createComponentImplementation(api('Modal'), ({props, buildChild}) => {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const id = useId().replace(/:/g, '');
  useEffect(() => {
    if (!open) return;
    opener.current = document.activeElement as HTMLElement;
    box.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'Tab' && box.current) {
        const f = box.current.querySelectorAll<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) (last.focus(), e.preventDefault());
        else if (!e.shiftKey && document.activeElement === last) (first.focus(), e.preventDefault());
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('keydown', onKey);
      opener.current?.focus();
    };
  }, [open]);
  return (
    <>
      <div className="pp-a2-trigger" onClickCapture={() => setOpen(true)}>
        {props.trigger ? buildChild(...childArgs(props.trigger as Child)) : null}
      </div>
      {open ? (
        <div className="pp-scrim pp-a2-scrim" onMouseDown={e => e.target === e.currentTarget && setOpen(false)}>
          <div ref={box} role="dialog" aria-modal="true" aria-labelledby={id} tabIndex={-1} className="pp-modal pp-modal--md">
            <div className="pp-modal__head">
              <div className="pp-modal__titles">
                <span id={id} className="pp-vh">
                  Dialog
                </span>
              </div>
              <button type="button" className="pp-btn pp-btn--icon pp-btn--ghost pp-btn--md pp-modal__close" aria-label="Close" onClick={() => setOpen(false)}>
                <Icon name="x" size="md" />
              </button>
            </div>
            <div className="pp-modal__body">{props.content ? buildChild(...childArgs(props.content as Child)) : null}</div>
          </div>
        </div>
      ) : null}
    </>
  );
});

/* ---------- Input and actions ---------- */

const BUTTON_VARIANT: Record<string, string> = {default: 'pp-btn--tonal', primary: 'pp-btn--primary', borderless: 'pp-btn--text'};
const Button = createComponentImplementation(api('Button'), ({props, buildChild}) => (
  <button
    type="button"
    className={'pp-btn pp-btn--md pp-a2-btn ' + (BUTTON_VARIANT[props.variant ?? 'default'] ?? 'pp-btn--tonal')}
    disabled={props.isValid === false}
    style={flex(props.weight)}
    onClick={() => props.action?.()}
  >
    <span className="pp-btn__label">{props.child ? buildChild(...childArgs(props.child as Child)) : null}</span>
  </button>
));

function FieldShell({id, label, errors, errRef, children, weight}: {id: string; label?: string; errors?: string[]; errRef?: (el: Element | null) => void; children: ReactNode; weight?: number}) {
  return (
    <div className="pp-field" style={flex(weight)}>
      {label ? (
        <label className="pp-field__label" htmlFor={id}>
          {label}
        </label>
      ) : null}
      {children}
      {errors?.length ? (
        <div className="pp-field__meta">
          <span className="pp-field__help pp-field__help--error" ref={errRef}>
            <Icon name="alert" />
            {errors.join(' ')}
          </span>
        </div>
      ) : null}
    </div>
  );
}

const TextField = createComponentImplementation(api('TextField'), ({props, accessibilityRef, validationErrorsRef}) => {
  const id = useId();
  const variant = props.variant ?? 'shortText';
  const err = useFieldErrors(props.validationErrors);
  const common = {id, value: props.value ?? '', placeholder: props.placeholder, ref: accessibilityRef as any, onBlur: err.onBlur, onChange: (e: any) => props.setValue?.(e.target.value)};
  return (
    <FieldShell id={id} label={props.label} errors={err.shown} errRef={validationErrorsRef} weight={props.weight}>
      {variant === 'longText' ? (
        <div className={'pp-control pp-control--area' + (err.invalid ? ' is-invalid' : '')}>
          <textarea rows={3} {...common} />
        </div>
      ) : (
        <div className={'pp-control' + (err.invalid ? ' is-invalid' : '')}>
          <input type={variant === 'number' ? 'number' : variant === 'obscured' ? 'password' : 'text'} inputMode={variant === 'number' ? 'decimal' : undefined} {...common} />
        </div>
      )}
    </FieldShell>
  );
});

const DateTimeInput = createComponentImplementation(api('DateTimeInput'), ({props, accessibilityRef, validationErrorsRef}) => {
  const id = useId();
  const date = props.enableDate !== false, time = !!props.enableTime;
  const type = date && time ? 'datetime-local' : time ? 'time' : 'date';
  const v = String(props.value ?? '');
  const shown = type === 'date' ? v.slice(0, 10) : type === 'time' ? (v.includes('T') ? v.split('T')[1] : v).slice(0, 5) : v.slice(0, 16);
  const err = useFieldErrors(props.validationErrors);
  return (
    <FieldShell id={id} label={props.label ?? (time && !date ? 'Time' : 'Date')} errors={err.shown} errRef={validationErrorsRef} weight={props.weight}>
      <div className={'pp-control' + (err.invalid ? ' is-invalid' : '')}>
        <input id={id} ref={accessibilityRef as any} onBlur={err.onBlur} type={type} value={shown} min={props.min} max={props.max} onChange={e => props.setValue?.(e.target.value)} />
      </div>
    </FieldShell>
  );
});

const CheckBox = createComponentImplementation(api('CheckBox'), ({props, accessibilityRef}) => {
  const id = useId();
  return (
    <label className="pp-check" htmlFor={id} style={flex(props.weight)}>
      <input id={id} ref={accessibilityRef as any} type="checkbox" className="pp-check__box" checked={!!props.value} onChange={e => props.setValue?.(e.target.checked)} />
      <span className="pp-check__text">
        <span>{props.label}</span>
      </span>
    </label>
  );
});

const ChoicePicker = createComponentImplementation(api('ChoicePicker'), ({props}) => {
  const labelId = useId();
  const multi = props.variant !== 'mutuallyExclusive';
  const selected: string[] = Array.isArray(props.value) ? props.value : [];
  const options: {label: string; value: string}[] = props.options ?? [];
  const [q, setQ] = useState('');
  const shown = props.filterable && q ? options.filter(o => o.label.toLowerCase().includes(q.toLowerCase())) : options;
  const toggle = (v: string) => props.setValue?.(multi ? (selected.includes(v) ? selected.filter(x => x !== v) : [...selected, v]) : [v]);
  const filter = props.filterable ? (
    <div className="pp-control pp-control--search pp-a2-filter">
      <Icon name="search" />
      <input type="search" value={q} placeholder="Filter" aria-label={'Filter ' + (props.label ?? 'options')} onChange={e => setQ(e.target.value)} />
    </div>
  ) : null;
  if (props.displayStyle === 'chips') {
    return (
      <div className="pp-a2-choices" style={flex(props.weight)}>
        {props.label ? (
          <p id={labelId} className="pp-field__label">
            {props.label}
          </p>
        ) : null}
        {filter}
        <div className="pp-chip-group" role="group" aria-labelledby={props.label ? labelId : undefined}>
          {shown.map(o => (
            <button key={o.value} type="button" className="pp-chip" aria-pressed={selected.includes(o.value)} onClick={() => toggle(o.value)}>
              <Icon name="check" className="pp-chip__check" />
              <span>{o.label}</span>
            </button>
          ))}
        </div>
      </div>
    );
  }
  // Checkbox style: single choice is the Design System RadioGroup (olive ring and dot, native radios, so arrow keys and
  // one Tab stop come from the browser); multiple choice is a group of Checkboxes in the same layout.
  return (
    <fieldset className="pp-radiogroup pp-a2-choices" style={flex(props.weight)}>
      {props.label ? <legend>{props.label}</legend> : null}
      {filter}
      <div className="pp-radiogroup__items">
        {shown.map(o => {
          const oid = `${labelId}-${o.value}`;
          return (
            <label key={o.value} className="pp-check" htmlFor={oid}>
              <input
                id={oid}
                type={multi ? 'checkbox' : 'radio'}
                name={multi ? undefined : labelId}
                className={'pp-check__box' + (multi ? '' : ' pp-check__box--radio')}
                value={o.value}
                checked={selected.includes(o.value)}
                onChange={() => toggle(o.value)}
              />
              <span className="pp-check__text">
                <span>{o.label}</span>
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
});

const Slider = createComponentImplementation(api('Slider'), ({props, accessibilityRef}) => {
  const id = useId();
  const min = props.min ?? 0, max = props.max ?? 100;
  const value = Number(props.value ?? min);
  const step = props.steps ? (max - min) / props.steps : 1;
  const pct = ((value - min) / (max - min || 1)) * 100;
  return (
    <div className="pp-slider" style={flex(props.weight)}>
      <div className="pp-slider__head">
        {props.label ? (
          <label htmlFor={id} className="pp-field__label">
            {props.label}
          </label>
        ) : (
          <span />
        )}
        <span className="pp-slider__value" aria-hidden="true">
          {Math.round(value)}
        </span>
      </div>
      <div className="pp-slider__row">
        <input id={id} ref={accessibilityRef as any} type="range" min={min} max={max} step={step} value={value} style={{['--p' as any]: pct + '%'}} onChange={e => props.setValue?.(Number(e.target.value))} />
      </div>
    </div>
  );
});

export const pippaBasicComponents = [Text, IconC, Image, Video, AudioPlayer, Divider, Row, Column, List, Card, Tabs, Modal, Button, TextField, DateTimeInput, CheckBox, ChoicePicker, Slider];
