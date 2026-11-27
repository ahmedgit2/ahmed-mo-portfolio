import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SECTIONS } from '../sharedComponents/sections';
import { trackNav } from '../sharedComponents/trackNav';

/**
 * Big "Next →" link at the bottom of every section page, so finishing one
 * page leads straight into the next instead of a dead end. Contact is the
 * last stop — no link there.
 */
export default function NextSection() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const idx = SECTIONS.findIndex((s) => s.path === pathname);
  if (idx === -1 || idx === SECTIONS.length - 1) return null;
  const next = SECTIONS[idx + 1];

  return (
    <section className="next-section">
      <div className="wrap">
        <Link className="next-link" to={next.path} onClick={() => trackNav(next.path, 'next')}>
          <span className="next-kicker">{t('nav.next')}</span>
          <span className="next-title">
            {t(`${next.key}.heading`)}
            {next.count !== undefined && <span className="nav-count">{next.count}</span>}
          </span>
          <span className="next-sub">{t(`${next.key}.subheading`)}</span>
          <span className="next-arrow" aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
