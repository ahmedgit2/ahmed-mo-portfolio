import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';
import { PLATFORMS, PROJECTS, type Platform } from '../data/projects';

export default function Work() {
  const { t } = useTranslation();
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [filter, setFilter] = useState<Platform | 'all'>('all');
  const shown = filter === 'all' ? PROJECTS : PROJECTS.filter((p) => p.platforms.includes(filter));
  const count = (f: Platform | 'all') => (f === 'all' ? PROJECTS.length : PROJECTS.filter((p) => p.platforms.includes(f)).length);

  return (
    <section id="work">
      <div className={'wrap reveal' + (visible ? ' visible' : '')} ref={ref}>
        <div className="sec-head">
          <h2>{t('work.heading')}</h2>
          <p className="sec-sub">{t('work.subheading')}</p>
        </div>
        <div className="work-filters" role="radiogroup" aria-label={t('work.filterLabel')}>
          {(['all', ...PLATFORMS] as const).map((f) => (
            <button
              key={f}
              role="radio"
              aria-checked={filter === f}
              className={'demo-chip' + (filter === f ? ' on' : '')}
              onClick={() => setFilter(f)}
            >
              {t(`work.filters.${f}`)} <span className="work-filter-count">{count(f)}</span>
            </button>
          ))}
        </div>
        <div className="projects">
          {shown.map((p) => (
            <div className="card" key={p.title}>
              {p.thumb && <img className="card-thumb" src={p.thumb} alt={t('work.thumbAlt', { name: p.title })} loading="lazy" />}
              <div className="card-head">
                {p.icon ? (
                  <img className="card-icon" src={p.icon} alt={p.alt} loading="lazy" />
                ) : (
                  <div className="card-icon card-icon-fallback" aria-hidden="true">{p.title[0]}</div>
                )}
                <div>
                  <div className="card-title" style={{ marginBottom: 0 }}>{p.title}</div>
                  <div className="card-platforms">
                    {p.platforms.map((pl) => (
                      <span key={pl} className={'card-platform ' + pl}>{t(`work.platforms.${pl}`)}</span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="card-desc">{t(`work.projects.${p.descKey}`)}</div>
              {(p.roleKey || p.platforms.includes('web')) && (
                <div className="card-role">{t(p.roleKey ? `work.roles.${p.roleKey}` : 'work.roleWeb')}</div>
              )}
              <div className="card-links">
                {p.caseStudy && (
                  <Link className="card-case" to={`/work/${p.caseStudy}`}>
                    {t('work.caseStudy')} →
                  </Link>
                )}
                {p.site && <a href={p.site} target="_blank" rel="noopener">{new URL(p.site).hostname} ↗</a>}
                {p.playStore && <a href={p.playStore} target="_blank" rel="noopener">Google Play ↗</a>}
                {p.appStore && <a href={p.appStore} target="_blank" rel="noopener">App Store ↗</a>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
