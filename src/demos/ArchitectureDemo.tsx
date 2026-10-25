import { useTranslation } from 'react-i18next';
import DemoPanel from '../sharedComponents/DemoPanel';
import BridgeLog from '../sharedComponents/BridgeLog';
import CodeTabs from '../sharedComponents/CodeTabs';
import { useStagedLog, type LogLine } from '../sharedComponents/useStagedLog';

export default function ArchitectureDemo() {
  const { t } = useTranslation();
  const { lines, run } = useStagedLog(450);

  const STEPS: LogLine[] = [
    { text: t('demoUI.architecture.step1'), kind: 'cur' },
    { text: t('demoUI.architecture.step2'), kind: 'cur' },
    { text: t('demoUI.architecture.step3'), kind: 'cur' },
    { text: t('demoUI.architecture.step4'), kind: 'cur' },
    { text: t('demoUI.architecture.step5'), kind: 'ok' },
  ];

  return (
    <DemoPanel desc={t('demoText.architecture.desc')} note={t('demoText.architecture.note')}>
      <div className="demo-box">
        <button className="btn btn-primary" style={{ padding: '9px 16px', marginBottom: 14 }} onClick={() => run(STEPS)}>{t('demoUI.architecture.runButton')}</button>
        <BridgeLog lines={lines} placeholder={t('demoUI.architecture.placeholder')} minHeight={STEPS.length * 23} />
      </div>
      <CodeTabs
        files={[
          {
            name: 'hostBridge.contract.ts',
            code: `// The only surface RN and the native host share. Versioned like an API:
// adding an action is a minor bump, changing a payload is a major one.
export const HOST_CONTRACT_VERSION = 3;

export interface HostActions {
  openTicket(payload: { id: string }): Promise<{ ok: boolean }>;
  applyFilters(payload: { status?: string; assignee?: string }): Promise<{ ok: boolean }>;
}

// RN side: one typed wrapper, no NativeModules.* scattered through features
export const hostActions: HostActions = {
  openTicket: (p) => NativeHost.dispatch('openTicket', p, HOST_CONTRACT_VERSION),
  applyFilters: (p) => NativeHost.dispatch('applyFilters', p, HOST_CONTRACT_VERSION),
};`,
          },
          {
            name: 'TicketRouter.kt',
            code: `// Host (Android) side of the contract — RN never touches this class's
// internals, it can only ask for registered actions by name.
class HostBridge(private val router: TicketRouter) {
  fun dispatch(action: String, payload: ReadableMap, version: Int, promise: Promise) {
    if (version > SUPPORTED_VERSION) return promise.reject("E_VERSION", "Host too old")
    when (action) {
      "openTicket" -> { router.open(payload.getString("id")!!); promise.resolve(ok()) }
      "applyFilters" -> { router.applyFilters(payload); promise.resolve(ok()) }
      else -> promise.reject("E_UNKNOWN_ACTION", action)
    }
  }
}`,
          },
          {
            name: 'domain-contexts.md',
            code: `## State boundaries — one RootContext split by domain

RootContext (before)        Domain contexts (after)
  tickets, documents,         TicketsContext   — list, filters, selection
  filters, user, theme,       DocumentsContext — tree, upload queue
  offline queue, ...          SessionContext   — user, permissions
  -> any change re-renders    SyncContext      — offline queue, socket
     every consumer           -> a screen subscribes only to its domain

Rule of thumb: a context owns one domain's state and exposes actions,
never another domain's internals — same boundary idea as the host contract.`,
          },
        ]}
      />
    </DemoPanel>
  );
}
