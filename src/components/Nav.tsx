import { NavLink } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '../sharedComponents/LanguageSwitcher';
import SectionIcon from '../sharedComponents/SectionIcon';
import { SECTIONS } from '../sharedComponents/sections';
import { trackNav } from '../sharedComponents/trackNav';

// Desktop: top bar with count badges and Contact as a button-style CTA.
// Mobile (≤720px): the top bar keeps only brand + language, and sections move
// to a native-app-style bottom tab bar — always visible, thumb-reachable, and
// nothing gets cut off the edge of the screen. "Home" is the brand link.
export default function Nav() {
  const { t } = useTranslation();

  return (
    <>
      <nav className="topnav">
        <div className="wrap">
          <NavLink to="/" className="brand" style={{ textDecoration: 'none' }} onClick={() => trackNav('/', 'topnav')}>
            AHMED<span>.</span>MOHAMED
          </NavLink>
          <div className="nav-right">
            <div className="links">
              {SECTIONS.map((s) => (
                <NavLink
                  key={s.path}
                  to={s.path}
                  className={({ isActive }) =>
                    (s.key === 'contact' ? 'nav-cta' : '') + (isActive ? ' active' : '')
                  }
                  onClick={() => trackNav(s.path, 'topnav')}
                >
                  {s.live && <span className="live-dot" aria-hidden="true" />}
                  {t(`nav.${s.key}`)}
                  {s.count !== undefined && <span className="nav-count">{s.count}</span>}
                </NavLink>
              ))}
            </div>
            <LanguageSwitcher />
          </div>
        </div>
      </nav>

      <nav className="tabbar" aria-label={t('nav.home')}>
        {SECTIONS.map((s) => (
          <NavLink
            key={s.path}
            to={s.path}
            className={({ isActive }) => 'tab' + (isActive ? ' active' : '')}
            onClick={() => trackNav(s.path, 'tabbar')}
          >
            <span className="tab-icon">
              <SectionIcon name={s.key} />
              {s.count !== undefined && <span className="tab-badge">{s.count}</span>}
            </span>
            {/* nav.<key>Short — optional shorter label where a language's full one won't fit a tab */}
            <span className="tab-label">{t(`nav.${s.key}Short`, { defaultValue: t(`nav.${s.key}`) })}</span>
          </NavLink>
        ))}
      </nav>
    </>
  );
}
