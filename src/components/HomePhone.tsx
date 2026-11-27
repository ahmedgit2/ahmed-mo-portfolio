import { useEffect, useState, type MouseEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import SectionIcon from '../sharedComponents/SectionIcon';
import { SECTIONS, type SectionKey } from '../sharedComponents/sections';
import { trackNav } from '../sharedComponents/trackNav';

const RESUME_URL = 'https://drive.google.com/file/d/1K3tBjxUeA9meo1oZS4ON49f2QGjOXwTN/view?usp=drive_link';
const LINKEDIN_URL = 'https://linkedin.com/in/ahmedmoh93';

function useClock() {
  const fmt = () => new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  const [time, setTime] = useState(fmt);
  useEffect(() => {
    const id = setInterval(() => setTime(fmt()), 15_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * The site's sections as apps on a phone home screen — a mobile engineer's
 * portfolio navigated like a mobile app. Tapping an icon plays a short
 * "app opening" zoom before routing, like launching an app.
 */
export default function HomePhone() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const time = useClock();
  const [opening, setOpening] = useState<SectionKey | null>(null);

  function open(e: MouseEvent, path: string, key: SectionKey) {
    e.preventDefault();
    trackNav(path, 'phone');
    if (prefersReducedMotion()) return navigate(path);
    setOpening(key);
    setTimeout(() => navigate(path), 320);
  }

  const apps = SECTIONS.filter((s) => s.key !== 'contact');
  const contact = SECTIONS.find((s) => s.key === 'contact')!;

  return (
    <div className="phone" role="navigation" aria-label={t('home.phoneAria')}>
      <div className="phone-screen">
        <div className="phone-status" aria-hidden="true">
          <span>{time}</span>
          <span className="phone-island" />
          <span className="phone-signal">●●● ▮</span>
        </div>

        <div className="phone-grid">
          {apps.map((s) => (
            <a
              key={s.key}
              href={s.path}
              className={'app' + (opening === s.key ? ' opening' : '')}
              onClick={(e) => open(e, s.path, s.key)}
            >
              <span className={`app-icon app-${s.key}`}>
                <SectionIcon name={s.key} size={26} />
                {s.count !== undefined && <span className="app-badge">{s.count}</span>}
                {s.live && <span className="live-dot app-live" aria-hidden="true" />}
              </span>
              <span className="app-label">{t(`nav.${s.key}Short`, { defaultValue: t(`nav.${s.key}`) })}</span>
            </a>
          ))}
          <a className="app" href={RESUME_URL} target="_blank" rel="noopener" onClick={() => trackNav('resume', 'phone')}>
            <span className="app-icon app-resume"><SectionIcon name="resume" size={26} /></span>
            <span className="app-label">{t('contact.resumeLabel').replace(/\s*↗\s*$/, '')}</span>
          </a>
          <a className="app" href={LINKEDIN_URL} target="_blank" rel="noopener" onClick={() => trackNav('linkedin', 'phone')}>
            <span className="app-icon app-linkedin"><SectionIcon name="linkedin" size={26} /></span>
            <span className="app-label">LinkedIn</span>
          </a>
        </div>

        <div className="phone-dock">
          <a
            href={contact.path}
            className={'app' + (opening === 'contact' ? ' opening' : '')}
            onClick={(e) => open(e, contact.path, 'contact')}
            aria-label={t('nav.contact')}
          >
            <span className="app-icon app-contact"><SectionIcon name="contact" size={26} /></span>
          </a>
          <a className="app" href="mailto:ahmedmoh6000@gmail.com" aria-label="Email" onClick={() => trackNav('mailto', 'phone')}>
            <span className="app-icon app-mail"><SectionIcon name="mail" size={26} /></span>
          </a>
          <a className="app" href="tel:+201009014257" aria-label="Phone" onClick={() => trackNav('tel', 'phone')}>
            <span className="app-icon app-phone"><SectionIcon name="phone" size={26} /></span>
          </a>
        </div>
        <span className="phone-home-indicator" aria-hidden="true" />
      </div>
    </div>
  );
}
