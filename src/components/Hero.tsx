import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trans, useTranslation } from 'react-i18next';
import { useReveal } from '../hooks/useReveal';
import { trackNav } from '../sharedComponents/trackNav';
import type { DemoId } from '../sharedComponents/registry';
import HomePhone from './HomePhone';
import { SHIPPED_APP_COUNT } from '../data/projects';

type Layer = { name: string; detail: string; tag: string };
type Stat = { value: string; label: string };

// hero.layers index → the live demo that proves it (same order in every
// locale). null = no dedicated demo, links to Skills instead.
const LAYER_DEMOS: (DemoId | null)[] = [
  'architecture', // Native host app
  'architecture', // Layered Component Architecture
  'architecture', // Feature-Based / Domain-Driven Structure
  'aiassistant', // In-App AI Chat
  'sync', // State & real-time data
  'newarch', // New Architecture bridge
  'release', // Native binaries
  'storage', // Persistence
  null, // AI Pair Programming
  'architecture', // Module boundary & bridge contracts
  'bff', // Backend-for-Frontend API layer
];

export default function Hero() {
  const { t } = useTranslation();
  const [expanded, setExpanded] = useState(false);

  return (
    <header className="hero">
      <div className="wrap hero-grid">
        <div className="hero-intro">
          <div className="eyebrow">{t('hero.eyebrow')}</div>
          <h1>
            {t('hero.h1Line1')}
            <br />
            {t('hero.h1Pre')}<span className="accent">{t('hero.h1Accent')}</span>.
          </h1>
          {/* Long bio collapsed to 3 lines — the CTAs and sections stay in the first screen */}
          <p className={'tagline' + (expanded ? ' expanded' : '')} id="hero-tagline">
            <Trans i18nKey="hero.tagline" components={[<b className="accent" key="accent" />]} />
          </p>
          <button
            className="tagline-toggle"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            aria-controls="hero-tagline"
          >
            {expanded ? t('hero.readLess') : t('hero.readMore')}
          </button>

          <div className="cta-row">
            <Link className="btn btn-primary" to="/demos" onClick={() => trackNav('/demos', 'hero')}>
              <span className="live-dot" aria-hidden="true" />
              {t('hero.ctaPrimary')}
            </Link>
            <Link className="btn btn-ghost" to="/contact" onClick={() => trackNav('/contact', 'hero')}>{t('hero.ctaSecondary')}</Link>
          </div>

          {/* The CV's headline numbers, readable in three seconds — the bio above stays collapsed */}
          <div className="stats hero-stats">
            {(t('hero.stats', { returnObjects: true, apps: SHIPPED_APP_COUNT }) as Stat[]).map((s) => (
              <div className="stat" key={s.label}>
                <span className="stat-value">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        <HomePhone />
      </div>
    </header>
  );
}

/** "Where I work" layer cards — each one opens the live demo behind it. */
export function StackDiagram() {
  const { t } = useTranslation();
  const { ref, visible } = useReveal<HTMLDivElement>();
  const layers = t('hero.layers', { returnObjects: true }) as Layer[];

  return (
    <section id="home-stack">
      <div className={'wrap stack reveal' + (visible ? ' visible' : '')} ref={ref}>
        <div className="stack-label">{t('hero.stackLabel')}</div>
        <div className="layer-grid">
          {layers.map((layer, i) => {
            const demo = LAYER_DEMOS[i] ?? null;
            const to = demo ? `/demos?demo=${demo}` : '/skills';
            return (
              <Link className="layer" key={layer.name} to={to} onClick={() => trackNav(to, 'stack')}>
                <span className="layer-name">{layer.name}</span>
                <div className="layer-detail">{layer.detail}</div>
                <span className="layer-tag">{layer.tag}</span>
                <span className="layer-go">
                  {demo ? <>▶ {t(`demos.labels.${demo}`)}</> : t('nav.skills')} <span className="layer-arrow">→</span>
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
