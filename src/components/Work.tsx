import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useReveal } from '../hooks/useReveal';
import { PROJECTS } from '../data/projects';

export default function Work() {
  const { t } = useTranslation();
  const { ref, visible } = useReveal<HTMLDivElement>();
  return (
    <section id="work">
      <div className={'wrap reveal' + (visible ? ' visible' : '')} ref={ref}>
        <div className="sec-head">
          <h2>{t('work.heading')}</h2>
          <p className="sec-sub">{t('work.subheading')}</p>
        </div>
        <div className="projects">
          {PROJECTS.map((p) => (
            <div className="card" key={p.title}>
              <div className="card-head">
                {p.icon ? (
                  <img className="card-icon" src={p.icon} alt={p.alt} loading="lazy" />
                ) : (
                  <div className="card-icon card-icon-fallback" aria-hidden="true">{p.title[0]}</div>
                )}
                <div className="card-title" style={{ marginBottom: 0 }}>{p.title}</div>
              </div>
              <div className="card-desc">{t(`work.projects.${p.descKey}`)}</div>
              <div className="card-links">
                {p.caseStudy && (
                  <Link className="card-case" to={`/work/${p.caseStudy}`}>
                    {t('work.caseStudy')} →
                  </Link>
                )}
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
