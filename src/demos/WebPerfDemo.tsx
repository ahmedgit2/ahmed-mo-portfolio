import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import DemoPanel from '../sharedComponents/DemoPanel';
import CodeTabs from '../sharedComponents/CodeTabs';

// Real numbers from this site's own production builds (vite build, gzip sizes).
type Chunk = { name: string; kb: number; gz: number; lazy?: boolean };

const BEFORE: Chunk[] = [{ name: 'index.js', kb: 772, gz: 264 }];
const AFTER: Chunk[] = [
  { name: 'index.js', kb: 315, gz: 105 },
  { name: 'WorkPage.js', kb: 3.5, gz: 1.3, lazy: true },
];
const AR: Chunk = { name: 'ar.js', kb: 44, gz: 21.5, lazy: true };
const MAX_GZ = 264;

type Line = { text: string; kind: 'cur' | 'ok' | 'err' | 'dim' };

export default function WebPerfDemo() {
  const { t } = useTranslation();
  const [mode, setMode] = useState<'before' | 'after'>('after');
  const [arabic, setArabic] = useState(false);
  const [log, setLog] = useState<Line[]>([]);

  const chunks = mode === 'before' ? BEFORE : arabic ? [...AFTER, AR] : AFTER;
  const total = chunks.reduce((s, c) => s + c.gz, 0);

  function simulateDeploy() {
    setLog([
      { text: `1 ${t('demoUI.webperf.deploy1')}`, kind: 'dim' },
      { text: '2 GET /assets/DemosSection-OLD.js', kind: 'cur' },
      { text: `  ✗ 404 text/plain — ${t('demoUI.webperf.deploy2')}`, kind: 'err' },
      { text: `3 vite:preloadError → ${t('demoUI.webperf.deploy3')}`, kind: 'cur' },
      { text: `4 GET / → ${t('demoUI.webperf.deploy4')}`, kind: 'cur' },
      { text: `✓ ${t('demoUI.webperf.deploy5')}`, kind: 'ok' },
    ]);
  }

  return (
    <DemoPanel desc={t('demoText.webperf.desc')} note={t('demoText.webperf.note')}>
      <div className="demo-box">
        <div className="demo-chips" role="radiogroup" aria-label={t('demoUI.webperf.build')}>
          {(['before', 'after'] as const).map((m) => (
            <button key={m} role="radio" aria-checked={mode === m} className={'demo-chip' + (mode === m ? ' on' : '')} onClick={() => setMode(m)}>
              {t(`demoUI.webperf.${m}`)}
            </button>
          ))}
          <button className={'demo-chip' + (arabic ? ' on' : '')} aria-pressed={arabic} onClick={() => setArabic((v) => !v)}>
            {t('demoUI.webperf.switchArabic')}
          </button>
        </div>

        <div className="demo-label">{t('demoUI.webperf.firstVisit')}</div>
        <div className="wp-bars">
          {chunks.map((c) => (
            <div className="wp-row" key={c.name}>
              <span className="wp-name">{c.name}{c.lazy && <em> · {t('demoUI.webperf.onDemand')}</em>}</span>
              <span className="wp-track"><span className={'wp-bar' + (c.lazy ? ' lazy' : '')} style={{ width: `${Math.max(1.5, (c.gz / MAX_GZ) * 100)}%` }} /></span>
              <span className="wp-size">{c.gz} KB</span>
            </div>
          ))}
        </div>
        <div className="of-meta">
          <span>{t('demoUI.webperf.total')}: <b>{total.toFixed(1)} KB gzip</b></span>
          {mode === 'before' && arabic && <span>{t('demoUI.webperf.alreadyIn')}</span>}
        </div>

        <div className="demo-actions">
          <button className="btn btn-primary" onClick={simulateDeploy}>{t('demoUI.webperf.deployButton')}</button>
        </div>
        <div className="bridge-log of-log" aria-live="polite">
          {log.length === 0 && t('demoUI.webperf.placeholder')}
          {log.map((l, i) => (
            <div key={i} className={l.kind}>{l.text}</div>
          ))}
        </div>
      </div>
      <CodeTabs
        files={[
          {
            name: 'src/App.tsx',
            code: `// Every page except Home is its own chunk: a visitor who lands on / doesn't
// download the demos, the case studies or the contact form up front.
const WorkPage = lazy(() => import('./components/WorkPage'));
const CaseStudy = lazy(() => import('./components/CaseStudy'));
const DemosSection = lazy(() => import('./components/DemosSection'));

<Suspense fallback={<PageLoader />}>
  <Routes>
    <Route path="/work" element={<WorkPage />} />
    <Route path="/work/:slug" element={<CaseStudy />} />
    <Route path="/demos" element={<DemosSection />} />
  </Routes>
</Suspense>`,
          },
          {
            name: 'src/i18n/index.ts',
            code: `// English ships in the main bundle (it's also the fallback). The other ten
// languages are separate chunks, fetched only when chosen or detected.
const LOCALE_LOADERS = import.meta.glob(['./locales/*.json', '!./locales/en.json']);

const lazyLocales: BackendModule = {
  type: 'backend',
  init() {},
  read(language, _ns, callback) {
    if (language === 'en') return callback(null, en);
    const load = LOCALE_LOADERS[\`./locales/\${language}.json\`];
    if (!load) return callback(null, {});
    load().then((mod) => callback(null, mod.default), (err) => callback(err, null));
  },
};

// main.tsx: render only after the visitor's language is in —
// the first paint is already Arabic + RTL, no English flash
i18nReady.finally(() => createRoot(root).render(<App />));`,
          },
          {
            name: 'src/main.tsx + vercel.json',
            code: `// A tab opened before a deploy asks for chunks that no longer exist.
// Reload once to pick up the new build; the timestamp stops a reload loop,
// and an ErrorBoundary shows a manual "Reload" if it still fails.
window.addEventListener('vite:preloadError', (event) => {
  const last = Number(sessionStorage.getItem('chunk-reload-at') ?? 0);
  if (Date.now() - last < 10_000) return;
  sessionStorage.setItem('chunk-reload-at', String(Date.now()));
  event.preventDefault();
  window.location.reload();
});

// vercel.json — SPA fallback for pages, but NOT for /assets:
// a missing chunk must be a real 404, not index.html served as JavaScript
"rewrites": [{ "source": "/((?!assets/).*)", "destination": "/index.html" }]`,
          },
        ]}
      />
    </DemoPanel>
  );
}
