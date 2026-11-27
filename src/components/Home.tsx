import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Hero, { StackDiagram } from './Hero';
import GestureDemo from '../demos/GestureDemo';
import { DEMO_IDS } from '../sharedComponents/registry';
import { SECTIONS } from '../sharedComponents/sections';
import { trackNav } from '../sharedComponents/trackNav';

// Landing page, ordered to get visitors moving: Hero (with the phone
// home-screen nav) → one real demo to play with → section list → the
// architecture cards, each linking to its demo.
export default function Home() {
  const { t } = useTranslation();
  const more = DEMO_IDS.length - 1;

  return (
    <>
      <Hero />

      <section id="home-teaser">
        <div className="wrap">
          <div className="sec-head">
            <h2>
              <span className="live-dot" aria-hidden="true" /> {t('home.tryHeading')}
            </h2>
            <p className="sec-sub">{t('home.trySub', { count: DEMO_IDS.length })}</p>
          </div>
          <div className="tab-panel teaser-panel">
            <GestureDemo />
          </div>
          <Link className="teaser-more" to="/demos" onClick={() => trackNav('/demos', 'teaser')}>
            <span className="teaser-more-count">+{more}</span>
            <span>{t('home.moreDemos', { count: more })}</span>
            <span className="teaser-more-arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section id="home-links">
        <div className="wrap">
          <div className="quick-list">
            {SECTIONS.map((s, i) => (
              <Link className="quick-row" to={s.path} key={s.path} onClick={() => trackNav(s.path, 'quicklist')}>
                <span className="quick-row-index">{String(i + 1).padStart(2, '0')}</span>
                <span className="quick-row-text">
                  <span className="quick-row-title">
                    {t(`${s.key}.heading`)}
                    {s.count !== undefined && <span className="nav-count">{s.count}</span>}
                  </span>
                  <span className="quick-row-sub">{t(`${s.key}.subheading`)}</span>
                </span>
                <span className="quick-row-arrow" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <StackDiagram />
    </>
  );
}
