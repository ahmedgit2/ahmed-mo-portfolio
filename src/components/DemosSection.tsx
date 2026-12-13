import { lazy, Suspense, useEffect, useRef, useState, type ComponentType } from 'react';
import { track } from '@vercel/analytics';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useReveal } from '../hooks/useReveal';
import { DEMO_IDS, DEMO_TRACK, TRACKS, type DemoId } from '../sharedComponents/registry';
import PageLoader from '../sharedComponents/PageLoader';

// One chunk per demo: only the demo being viewed is downloaded.
const DEMO_COMPONENTS: Record<DemoId, ComponentType> = {
  list: lazy(() => import('../demos/ListPerfDemo')),
  storage: lazy(() => import('../demos/StorageDemo')),
  security: lazy(() => import('../demos/SecurityDemo')),
  bff: lazy(() => import('../demos/BffDemo')),
  architecture: lazy(() => import('../demos/ArchitectureDemo')),
  auth: lazy(() => import('../demos/AuthDemo')),
  rails: lazy(() => import('../demos/RailsDemo')),
  accounting: lazy(() => import('../demos/AccountingDemo')),
  whitelabel: lazy(() => import('../demos/WhiteLabelDemo')),
  sync: lazy(() => import('../demos/SyncDemo')),
  firebase: lazy(() => import('../demos/FirebaseDemo')),
  restapi: lazy(() => import('../demos/RestApiDemo')),
  anim: lazy(() => import('../demos/AnimDemo')),
  deeplink: lazy(() => import('../demos/DeepLinkDemo')),
  ulink: lazy(() => import('../demos/ULinkDemo')),
  push: lazy(() => import('../demos/PushDemo')),
  cicd: lazy(() => import('../demos/CicdDemo')),
  i18n: lazy(() => import('../demos/I18nDemo')),
  newarch: lazy(() => import('../demos/NewArchDemo')),
  release: lazy(() => import('../demos/ReleaseDemo')),
  testing: lazy(() => import('../demos/TestingDemo')),
  ota: lazy(() => import('../demos/OtaDemo')),
  nodeapi: lazy(() => import('../demos/NodeApiDemo')),
  reactweb: lazy(() => import('../demos/ReactWebDemo')),
  webperf: lazy(() => import('../demos/WebPerfDemo')),
  tv: lazy(() => import('../demos/TvDemo')),
  wearables: lazy(() => import('../demos/WearablesDemo')),
  aiassistant: lazy(() => import('../demos/AiAssistantDemo')),
  gesture: lazy(() => import('../demos/GestureDemo')),
};

const DESKTOP_BREAKPOINT = 820; // matches .demos-layout single-column breakpoint in demos.css

export default function DemosSection() {
  const { t } = useTranslation();
  // ?demo=<id> deep-links straight to one demo (used by the home page's
  // architecture cards); clicking in the sidebar keeps the URL in sync.
  const [params, setParams] = useSearchParams();
  const fromUrl = params.get('demo');
  const activeId: DemoId = (DEMO_IDS as readonly string[]).includes(fromUrl ?? '') ? (fromUrl as DemoId) : DEMO_IDS[0];
  const setActiveId = (id: DemoId) => setParams({ demo: id }, { replace: true });

  // demo_open in Vercel Analytics — shows which demos people actually open,
  // so the list can be trimmed by data instead of by guess.
  useEffect(() => {
    try {
      track('demo_open', { id: activeId, track: DEMO_TRACK[activeId] });
    } catch {
      // analytics must never break the page
    }
  }, [activeId]);
  const panelRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const [panelHeight, setPanelHeight] = useState<number | undefined>(undefined);
  const ActiveDemo = DEMO_COMPONENTS[activeId];

  // Same order as the grouped sidebar/dropdown, so prev/next walk the list as shown.
  const ordered = TRACKS.flatMap((tr) => DEMO_IDS.filter((id) => DEMO_TRACK[id] === tr));
  const pos = ordered.indexOf(activeId);
  const step = (delta: number) => setActiveId(ordered[(pos + delta + ordered.length) % ordered.length]);
  const { ref: revealRef, visible } = useReveal<HTMLDivElement>();

  // Every demo panel matches the sidebar's height exactly — measured, not guessed,
  // so it stays correct regardless of how tall any individual demo's content is.
  useEffect(() => {
    const sidebar = sidebarRef.current;
    if (!sidebar) return;

    function syncHeight() {
      if (window.innerWidth < DESKTOP_BREAKPOINT) {
        setPanelHeight(undefined); // sidebar stacks above the panel on mobile — no forced height
        return;
      }
      setPanelHeight(sidebar!.offsetHeight);
    }

    syncHeight();
    const observer = new ResizeObserver(syncHeight);
    observer.observe(sidebar);
    window.addEventListener('resize', syncHeight);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', syncHeight);
    };
  }, []);

  // Arriving via a deep link on mobile: the sidebar stacks above the panel,
  // so scroll the chosen demo into view instead of leaving it below the fold.
  useEffect(() => {
    if (fromUrl && window.innerWidth < DESKTOP_BREAKPOINT) {
      setTimeout(() => panelRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 350);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <section id="demos">
      <div className={'wrap reveal' + (visible ? ' visible' : '')} ref={revealRef}>
        <div className="sec-head">
          <h2>{t('demos.heading')}</h2>
          <p className="sec-sub demos-sub">{t('demos.subheading')}</p>
        </div>

        {/* Phones/tablets: one grouped dropdown + prev/next instead of a 28-item
            list — no sideways scrolling, and the demo stays in the first screen. */}
        <div className="demo-picker">
          <button type="button" className="demo-picker-step" onClick={() => step(-1)} aria-label={t('demos.prev')}>
            <span aria-hidden="true">‹</span>
          </button>
          <label className="demo-picker-field">
            <span className="demo-picker-count">
              {t('demos.pickerLabel')} · {pos + 1}/{ordered.length}
            </span>
            <select value={activeId} onChange={(e) => setActiveId(e.target.value as DemoId)}>
              {TRACKS.map((trackId) => (
                <optgroup key={trackId} label={t(`demos.tracks.${trackId}`)}>
                  {DEMO_IDS.filter((id) => DEMO_TRACK[id] === trackId).map((id) => (
                    <option key={id} value={id}>
                      {t(`demos.labels.${id}`)}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <button type="button" className="demo-picker-step" onClick={() => step(1)} aria-label={t('demos.next')}>
            <span aria-hidden="true">›</span>
          </button>
        </div>

        <div className="demos-layout">
          <div className="demo-sidebar" role="tablist" aria-orientation="vertical" ref={sidebarRef}>
            {TRACKS.map((trackId) => (
              <div className="demo-sidebar-group" key={trackId} role="presentation">
                <div className="demo-sidebar-group-label">{t(`demos.tracks.${trackId}`)}</div>
                {DEMO_IDS.filter((id) => DEMO_TRACK[id] === trackId).map((id) => (
                  <button
                    key={id}
                    className={'demo-sidebar-btn' + (activeId === id ? ' active' : '')}
                    role="tab"
                    aria-selected={activeId === id}
                    onClick={() => setActiveId(id)}
                  >
                    {t(`demos.labels.${id}`)}
                  </button>
                ))}
              </div>
            ))}
          </div>

          <div className="tab-panel active" ref={panelRef} style={panelHeight ? { height: panelHeight } : undefined}>
            <Suspense fallback={<PageLoader minHeight="320px" />}>
              <ActiveDemo />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
