import {Component, StrictMode, useEffect, useMemo, useState, type ReactNode} from 'react';
import {createRoot} from 'react-dom/client';
import {A2uiSurface, MarkdownContext} from '@a2ui/react';
import {MessageProcessor} from '@a2ui/web_core';
import {injectBasicCatalogStyles, setMarkdownRenderer} from '@a2ui/web_core/v1_0';
import {renderMarkdown} from '@a2ui/markdown-it';

// The Design System (tokens + every component's CSS), then the Pippa theme for A2UI's basic catalog.
import '../../../css/pippa.css';
import '../theme/pippa-a2ui.css';
import '../theme/pippa-a2ui-components.css';
import './gallery.css';

import {pippaCatalog, pippaThemedBasicCatalog} from '../catalog/catalog';
import {PIPPA_CATALOG_ID} from '../catalog/ids';

injectBasicCatalogStyles();
setMarkdownRenderer(renderMarkdown);

type Sample = {name: string; description: string; messages: any[]};
type Entry = Sample & {slug: string; group: 'pippa' | 'edition' | 'a2ui'};
const pippaFiles = import.meta.glob('../../samples/*.json', {eager: true, import: 'default'}) as Record<string, Sample>;
const officialFiles = import.meta.glob('../../samples/a2ui-official/*.json', {eager: true, import: 'default'}) as Record<string, Sample>;
const editionFiles = import.meta.glob('../../samples/a2ui-pippa/*.json', {eager: true, import: 'default'}) as Record<string, Sample>;
// A2UI's examples target the basic catalog; the Pippa catalog has the same components, so point them at it.
const toPippa = (m: any) => (m?.createSurface ? {...m, createSurface: {...m.createSurface, catalogId: PIPPA_CATALOG_ID}} : m);
const load = (files: Record<string, Sample>, group: Entry['group']): Entry[] =>
  Object.entries(files)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([path, s]) => ({...s, messages: group === 'pippa' ? s.messages : s.messages.map(toPippa), slug: ({pippa: '', edition: 'pippa-ed-', a2ui: 'a2ui-'} as const)[group] + path.split('/').pop()!.replace('.json', ''), group}));
const samples: Entry[] = [...load(pippaFiles, 'pippa'), ...load(editionFiles, 'edition'), ...load(officialFiles, 'a2ui')];

type Logged = {at: string; name: string; context: unknown};

/** Shows a sample's validation error (e.g. an agent sent a property the catalog doesn't allow) instead of a blank page. */
class SampleError extends Component<{children: ReactNode}, {error: Error | null}> {
  state = {error: null as Error | null};
  static getDerivedStateFromError(error: Error) {
    return {error};
  }
  render() {
    return this.state.error ? (
      <p className="pp-note pp-note--warning" role="alert">
        <span className="pp-note__text">This sample didn’t validate: {this.state.error.message}</span>
      </p>
    ) : (
      this.props.children
    );
  }
}

function SampleView({sample, onAction, look}: {sample: Sample; onAction: (a: Logged) => void; look: 'pippa' | 'a2ui'}) {
  const processor = useMemo(() => {
    const p = new MessageProcessor([look === 'pippa' ? pippaCatalog : pippaThemedBasicCatalog], (action: any) => {
      const a = action?.action ?? action;
      onAction({at: new Date().toLocaleTimeString(), name: a?.name ?? '(action)', context: a?.context});
    });
    p.processMessages(sample.messages);
    return p;
  }, [sample, look]);
  const [surfaces, setSurfaces] = useState(() => Array.from(processor.model.surfacesMap.values()));
  useEffect(() => {
    setSurfaces(Array.from(processor.model.surfacesMap.values()));
    const sync = () => setSurfaces(Array.from(processor.model.surfacesMap.values()));
    const c = processor.onSurfaceCreated(sync);
    const d = processor.onSurfaceDeleted(sync);
    return () => {
      c.unsubscribe();
      d.unsubscribe();
    };
  }, [processor]);
  return (
    <div className="g-surface pippa-a2ui pp-root">
      {surfaces.map(s => (
        <A2uiSurface key={s.id} surface={s} />
      ))}
    </div>
  );
}

function App() {
  const initial = location.hash.slice(1);
  const [slug, setSlug] = useState(samples.some(s => s.slug === initial) ? initial : samples[0]?.slug);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [showJson, setShowJson] = useState(false);
  const [log, setLog] = useState<Logged[]>([]);
  const sample = samples.find(s => s.slug === slug);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);
  useEffect(() => {
    if (slug) history.replaceState(null, '', '#' + slug);
    setLog([]);
  }, [slug]);

  return (
    <div className="g">
      <nav className="g-nav" aria-label="Samples">
        <p className="t-overline g-nav__title">Pippa · A2UI</p>
        {(['pippa', 'edition', 'a2ui'] as const).filter(g => samples.some(s => s.group === g)).map(group => (
          <div key={group} className="g-nav__group">
            <p className="t-label-sm g-nav__group-title">{({pippa: 'Pippa samples', edition: 'A2UI examples, Pippa edition', a2ui: 'A2UI originals'} as const)[group]} ({samples.filter(s => s.group === group).length})</p>
            <ul>
              {samples
                .filter(s => s.group === group)
                .map(s => (
                  <li key={s.slug}>
                    <button className={'g-nav__item' + (s.slug === slug ? ' is-current' : '')} aria-current={s.slug === slug ? 'page' : undefined} onClick={() => setSlug(s.slug)}>
                      {s.name}
                    </button>
                  </li>
                ))}
            </ul>
          </div>
        ))}
        <div className="g-nav__foot">
          <button className="pp-btn pp-btn--tonal pp-btn--sm" onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
            <span className="pp-btn__label">{theme === 'light' ? 'Dark theme' : 'Light theme'}</span>
          </button>
          <button className="pp-btn pp-btn--tonal pp-btn--sm" aria-pressed={showJson} onClick={() => setShowJson(!showJson)}>
            <span className="pp-btn__label">{showJson ? 'Hide messages' : 'Show messages'}</span>
          </button>
        </div>
      </nav>
      <main className="g-main">
        {sample && (
          <>
            <header className="g-head">
              <h1 className="t-title-md">{sample.name}</h1>
              <p className="t-body-md g-muted">{sample.description}</p>
            </header>
            <div className="g-stage">
              <SampleError key={sample.slug + theme}>
                <SampleView sample={sample} look="pippa" onAction={a => setLog(l => [a, ...l].slice(0, 8))} />
              </SampleError>
            </div>
            <section className="g-log" aria-live="polite">
              <p className="t-overline">Sent to the agent</p>
              {log.length === 0 ? (
                <p className="t-body-sm g-muted">Nothing yet. Actions (buttons, picks) show up here.</p>
              ) : (
                <ul>
                  {log.map((l, i) => (
                    <li key={i} className="t-body-sm">
                      <code>{l.at}</code> <strong>{l.name}</strong> {l.context ? <code>{JSON.stringify(l.context)}</code> : null}
                    </li>
                  ))}
                </ul>
              )}
            </section>
            {showJson && <pre className="g-json">{JSON.stringify(sample.messages, null, 2)}</pre>}
          </>
        )}
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MarkdownContext.Provider value={renderMarkdown}>
      <App />
    </MarkdownContext.Provider>
  </StrictMode>,
);
