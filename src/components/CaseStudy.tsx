import { Link, Navigate, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useReveal } from '../hooks/useReveal';
import { PROJECTS } from '../data/projects';
import { SHOTS, shotSrc } from '../data/gallery';
import type { DemoId } from '../sharedComponents/registry';

type Meta = { label: string; value: string };
type Stat = { value: string; label: string };
type Flow = { title: string; steps: string[] };
type Part = { title: string; problem: string; decision: string; outcome: string };
type Lifecycle = { title: string; states: string[]; branch?: string };
type Role = { title: string; items: string[] };

// Per-slug wiring that must stay identical in every locale, so it lives in
// code; the words live in caseStudy.<slug> in the translation files.
type Wiring = {
  shots?: string[]; // gallery image bases (data/gallery.ts)
  sectionDemos?: (DemoId | null)[]; // sections[i] → the demo that shows it
  related?: DemoId[]; // demos for the closing "Related demos" row
  indexShared?: boolean; // show the "across the Index Group apps" block
};

const WIRING: Record<string, Wiring> = {
  planradar: { sectionDemos: ['architecture', 'newarch', 'storage', 'sync', 'aiassistant'] },
  'chef-ruler': {
    shots: ['chef-ruler-client', 'chef-ruler-provider', 'chef-ruler-menu'],
    related: ['push', 'deeplink', 'whitelabel', 'ota'],
    indexShared: true,
  },
  geet: { shots: ['geet-client', 'geet-provider'], related: ['ulink', 'deeplink', 'push'], indexShared: true },
  flow: {
    shots: ['flow-dashboard', 'flow-ledger'],
    related: ['accounting', 'storage', 'i18n'],
    indexShared: true,
  },
  dahab: { sectionDemos: [null, null, 'accounting', 'accounting'] },
  sanabel: {
    shots: ['sanabel-web-home', 'sanabel-web-projects', 'sanabel-web-project', 'sanabel-web-charity', 'sanabel-web-reminders'],
    related: ['reactweb', 'anim'],
    indexShared: true,
  },
  'home-service': { related: ['anim', 'push', 'deeplink'], indexShared: true },
  share: { related: ['anim', 'list'], indexShared: true },
};

/**
 * /work/<slug> — one shipped product: what it does (from its real screens),
 * the decisions behind it where they're documented (problem → decision →
 * outcome), and the demos that show the same ideas live. Only facts from the
 * CV and the apps themselves — nothing is invented to fill a section.
 */
export default function CaseStudy() {
  const { slug = '' } = useParams();
  const { t, i18n } = useTranslation();
  const { ref, visible } = useReveal<HTMLDivElement>();
  const apps = PROJECTS.filter((p) => p.caseStudy === slug);
  const base = `caseStudy.${slug}`;
  if (apps.length === 0 || !i18n.exists(`${base}.title`)) return <Navigate to="/work" replace />;

  const wiring = WIRING[slug] ?? {};
  const list = <T,>(key: string) =>
    i18n.exists(`${base}.${key}`) ? (t(`${base}.${key}`, { returnObjects: true }) as T[]) : [];
  const meta = list<Meta>('meta');
  const numbers = list<Stat>('numbers');
  const flows = list<Flow>('flows');
  const parts = list<Part>('sections');
  const lifecycle = i18n.exists(`${base}.lifecycle`)
    ? (t(`${base}.lifecycle`, { returnObjects: true }) as Lifecycle)
    : null;
  const role = i18n.exists(`${base}.role`) ? (t(`${base}.role`, { returnObjects: true }) as Role) : null;
  const shots = (wiring.shots ?? []).map((b) => SHOTS.find((s) => s.base === b)!).filter(Boolean);
  const shared = wiring.indexShared
    ? (t('caseStudy.indexShared', { returnObjects: true }) as { title: string; note: string; items: string[] })
    : null;

  return (
    <article className="case">
      <div className={'wrap reveal' + (visible ? ' visible' : '')} ref={ref}>
        <Link className="case-back" to="/work">
          <span aria-hidden="true">←</span> {t('caseStudy.back')}
        </Link>

        <header className="case-head">
          <div className="case-brand">
            {apps.map((a) => a.icon && <img key={a.title} className="card-icon" src={a.icon} alt="" />)}
            <div className="eyebrow">
              {t('caseStudy.eyebrow')} · {apps.length > 1 ? apps[0].title.split(' — ')[0] : apps[0].title}
            </div>
          </div>
          <h1 className="case-title">{t(`${base}.title`)}</h1>
          <p className="case-summary">{t(`${base}.summary`)}</p>
        </header>

        <dl className="case-meta">
          {meta.map((m) => (
            <div key={m.label}>
              <dt>{m.label}</dt>
              <dd>{m.value}</dd>
            </div>
          ))}
        </dl>

        {numbers.length > 0 && (
          <div className="stats case-numbers">
            {numbers.map((n) => (
              <div className="stat" key={n.label}>
                <span className="stat-value">{n.value}</span>
                <span className="stat-label">{n.label}</span>
              </div>
            ))}
          </div>
        )}

        {role && (
          <div className="case-block case-role">
            <h2>{role.title}</h2>
            <ul>
              {role.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {lifecycle && (
          <div className="case-block">
            <h2>{lifecycle.title}</h2>
            {/* States/layers as a flow diagram: a row of steps on desktop, a vertical rail on phones */}
            <ol className="lifecycle">
              {lifecycle.states.map((state, i) => (
                <li key={state} className="lifecycle-step">
                  <span className="lifecycle-no">{i + 1}</span>
                  <span className="lifecycle-label">{state}</span>
                </li>
              ))}
            </ol>
            {lifecycle.branch && <p className="case-note lifecycle-branch">↳ {lifecycle.branch}</p>}
          </div>
        )}

        {shots.length > 0 && (
          <div className="case-block">
            <h2>{t('caseStudy.screens')}</h2>
            <div className="case-shots">
              {shots.map((s) => (
                <figure key={s.base}>
                  <img src={shotSrc(s.base, i18n.language)} alt={t(`gallery.items.${s.key}`)} loading="lazy" />
                  <figcaption>{t(`gallery.items.${s.key}`)}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {flows.length > 0 && (
          <div className="case-block">
            <h2>{t('caseStudy.howItWorks')}</h2>
            <div className="case-flows">
              {flows.map((f) => (
                <div className="case-flow" key={f.title}>
                  <h3>{f.title}</h3>
                  <ol>
                    {f.steps.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
          </div>
        )}

        {parts.length > 0 && (
          <div className="case-block">
            <h2>{t('caseStudy.decisions')}</h2>
            <ol className="case-parts">
              {parts.map((part, i) => {
                const demo = wiring.sectionDemos?.[i];
                return (
                  <li className="case-part" key={part.title}>
                    <h3 className="case-part-title">
                      <span className="case-part-no">{String(i + 1).padStart(2, '0')}</span>
                      {part.title}
                    </h3>
                    <div className="case-pdo">
                      <div><h4>{t('caseStudy.problem')}</h4><p>{part.problem}</p></div>
                      <div><h4>{t('caseStudy.decision')}</h4><p>{part.decision}</p></div>
                      <div><h4>{t('caseStudy.outcome')}</h4><p>{part.outcome}</p></div>
                    </div>
                    {demo && (
                      <Link className="case-demo" to={`/demos?demo=${demo}`}>
                        ▶ {t('caseStudy.seeDemo')}: {t(`demos.labels.${demo}`)} <span aria-hidden="true">→</span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </div>
        )}

        {shared && (
          <div className="case-block case-shared">
            <h2>{shared.title}</h2>
            <p className="case-note">{shared.note}</p>
            <ul>
              {shared.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        )}

        {wiring.related && (
          <div className="case-block">
            <h2>{t('caseStudy.related')}</h2>
            <div className="case-related">
              {wiring.related.map((id) => (
                <Link key={id} className="case-demo" to={`/demos?demo=${id}`}>
                  ▶ {t(`demos.labels.${id}`)}
                </Link>
              ))}
            </div>
          </div>
        )}

        {apps.some((a) => a.playStore || a.appStore || a.site) && (
          <div className="case-block case-stores">
            <h2>{t('caseStudy.getIt')}</h2>
            {apps.map((a) => (
              <div className="case-store-row" key={a.title}>
                {apps.length > 1 && <span className="case-store-name">{a.title}</span>}
                <div className="card-links">
                  {a.site && <a href={a.site} target="_blank" rel="noopener">{new URL(a.site).hostname} ↗</a>}
                  {a.playStore && <a href={a.playStore} target="_blank" rel="noopener">Google Play ↗</a>}
                  {a.appStore && <a href={a.appStore} target="_blank" rel="noopener">App Store ↗</a>}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
