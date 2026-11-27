import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useReveal } from '../hooks/useReveal';
import { DEMO_IDS, type DemoId } from '../sharedComponents/registry';
import ListPerfDemo from '../demos/ListPerfDemo';
import StorageDemo from '../demos/StorageDemo';
import SyncDemo from '../demos/SyncDemo';
import AnimDemo from '../demos/AnimDemo';
import DeepLinkDemo from '../demos/DeepLinkDemo';
import ULinkDemo from '../demos/ULinkDemo';
import PushDemo from '../demos/PushDemo';
import CicdDemo from '../demos/CicdDemo';
import I18nDemo from '../demos/I18nDemo';
import NewArchDemo from '../demos/NewArchDemo';
import ReleaseDemo from '../demos/ReleaseDemo';
import TestingDemo from '../demos/TestingDemo';
import OtaDemo from '../demos/OtaDemo';
import TvDemo from '../demos/TvDemo';
import WearablesDemo from '../demos/WearablesDemo';
import AiAssistantDemo from '../demos/AiAssistantDemo';
import GestureDemo from '../demos/GestureDemo';
import FirebaseDemo from '../demos/FirebaseDemo';
import RestApiDemo from '../demos/RestApiDemo';
import NodeApiDemo from '../demos/NodeApiDemo';
import ReactWebDemo from '../demos/ReactWebDemo';
import SecurityDemo from '../demos/SecurityDemo';
import BffDemo from '../demos/BffDemo';
import ArchitectureDemo from '../demos/ArchitectureDemo';
import AuthDemo from '../demos/AuthDemo';
import RailsDemo from '../demos/RailsDemo';
import AccountingDemo from '../demos/AccountingDemo';
import WhiteLabelDemo from '../demos/WhiteLabelDemo';

const DEMO_COMPONENTS: Record<DemoId, React.ComponentType> = {
  list: ListPerfDemo,
  storage: StorageDemo,
  security: SecurityDemo,
  bff: BffDemo,
  architecture: ArchitectureDemo,
  auth: AuthDemo,
  rails: RailsDemo,
  accounting: AccountingDemo,
  whitelabel: WhiteLabelDemo,
  sync: SyncDemo,
  firebase: FirebaseDemo,
  restapi: RestApiDemo,
  anim: AnimDemo,
  deeplink: DeepLinkDemo,
  ulink: ULinkDemo,
  push: PushDemo,
  cicd: CicdDemo,
  i18n: I18nDemo,
  newarch: NewArchDemo,
  release: ReleaseDemo,
  testing: TestingDemo,
  ota: OtaDemo,
  nodeapi: NodeApiDemo,
  reactweb: ReactWebDemo,
  tv: TvDemo,
  wearables: WearablesDemo,
  aiassistant: AiAssistantDemo,
  gesture: GestureDemo,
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
  const panelRef = useRef<HTMLDivElement>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);
  const [panelHeight, setPanelHeight] = useState<number | undefined>(undefined);
  const ActiveDemo = DEMO_COMPONENTS[activeId];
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

        <div className="demos-layout">
          <div className="demo-sidebar" role="tablist" aria-orientation="vertical" ref={sidebarRef}>
            {DEMO_IDS.map((id) => (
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

          <div className="tab-panel active" ref={panelRef} style={panelHeight ? { height: panelHeight } : undefined}>
            <ActiveDemo />
          </div>
        </div>
      </div>
    </section>
  );
}
