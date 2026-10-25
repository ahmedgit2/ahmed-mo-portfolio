import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import DemoPanel from '../sharedComponents/DemoPanel';
import BridgeLog from '../sharedComponents/BridgeLog';
import CodeTabs from '../sharedComponents/CodeTabs';
import { useStagedLog, type LogLine } from '../sharedComponents/useStagedLog';

const BRANDS = [
  { id: 'acme', name: 'Acme', color: '#C6773D' },
  { id: 'bolt', name: 'Bolt', color: '#4C7FD6' },
  { id: 'nova', name: 'Nova', color: '#3FA37A' },
];

export default function WhiteLabelDemo() {
  const { t } = useTranslation();
  const { lines, run } = useStagedLog(420);
  const [brand, setBrand] = useState<(typeof BRANDS)[number] | null>(null);

  function pick(b: (typeof BRANDS)[number]) {
    setBrand(b);
    const steps: LogLine[] = [
      { text: t('demoUI.whitelabel.step1', { brand: b.name }), kind: 'cur' },
      { text: t('demoUI.whitelabel.step2'), kind: 'cur' },
      { text: t('demoUI.whitelabel.step3'), kind: 'cur' },
      { text: t('demoUI.whitelabel.step4'), kind: 'cur' },
      { text: t('demoUI.whitelabel.step5'), kind: 'ok' },
    ];
    run(steps);
  }

  return (
    <DemoPanel desc={t('demoText.whitelabel.desc')} note={t('demoText.whitelabel.note')}>
      <div className="demo-box">
        <div style={{ display: 'flex', gap: 8, marginBottom: 14, flexWrap: 'wrap' }}>
          {BRANDS.map((b) => (
            <button
              key={b.id}
              className={'btn' + (brand?.id === b.id ? ' btn-primary' : ' btn-ghost')}
              style={{ padding: '9px 16px', borderColor: b.color }}
              onClick={() => pick(b)}
            >
              {b.name}
            </button>
          ))}
        </div>
        <BridgeLog lines={lines} placeholder={t('demoUI.whitelabel.placeholder')} minHeight={5 * 23} />
        {brand && (
          <div style={{ marginTop: 14, padding: '12px 14px', borderRadius: 8, background: brand.color, color: '#fff', fontFamily: 'var(--mono)', fontSize: 13 }}>
            {brand.name} · api.{brand.id}.example.com
          </div>
        )}
      </div>
      <CodeTabs
        files={[
          {
            name: 'brands/acme.ts',
            code: `// One file per brand — this is the entire difference between two store listings
export const brand = {
  id: 'acme',
  displayName: 'Acme',
  apiBaseUrl: 'https://api.acme.example.com',
  theme: { primary: '#C6773D', radius: 12, logo: require('./assets/logo.png') },
  features: { chat: true, loyalty: false },
};`,
          },
          {
            name: 'app.config.ts',
            code: `// Build flavor picks the brand config; bundle id and app name follow it
const BRAND = process.env.BRAND ?? 'acme';
const brand = require(\`./brands/\${BRAND}\`).brand;

export default {
  name: brand.displayName,
  ios: { bundleIdentifier: \`com.company.\${brand.id}\` },
  android: { package: \`com.company.\${brand.id}\` },
  extra: { brand: brand.id },
};
// CI: BRAND=acme eas build / BRAND=bolt eas build — same code, N store listings`,
          },
          {
            name: 'ThemeProvider.tsx',
            code: `import { brand } from '@brand'; // alias resolved per flavor at build time

export function App() {
  return (
    <ThemeProvider theme={brand.theme}>
      <FeatureFlags value={brand.features}>
        <Navigation />   {/* identical screens for every brand */}
      </FeatureFlags>
    </ThemeProvider>
  );
}`,
          },
        ]}
      />
    </DemoPanel>
  );
}
