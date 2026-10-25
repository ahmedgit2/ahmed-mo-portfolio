import { useTranslation } from 'react-i18next';
import DemoPanel from '../sharedComponents/DemoPanel';
import BridgeLog from '../sharedComponents/BridgeLog';
import CodeTabs from '../sharedComponents/CodeTabs';
import { useStagedLog, type LogLine } from '../sharedComponents/useStagedLog';

export default function AuthDemo() {
  const { t } = useTranslation();
  const { lines, run } = useStagedLog(450);

  const STEPS: LogLine[] = [
    { text: t('demoUI.auth.step1'), kind: 'cur' },
    { text: t('demoUI.auth.step2'), kind: 'cur' },
    { text: t('demoUI.auth.step3'), kind: 'cur' },
    { text: t('demoUI.auth.step4'), kind: 'cur' },
    { text: t('demoUI.auth.step5'), kind: 'ok' },
  ];

  return (
    <DemoPanel desc={t('demoText.auth.desc')} note={t('demoText.auth.note')}>
      <div className="demo-box">
        <button className="btn btn-primary" style={{ padding: '9px 16px', marginBottom: 14 }} onClick={() => run(STEPS)}>{t('demoUI.auth.runButton')}</button>
        <BridgeLog lines={lines} placeholder={t('demoUI.auth.placeholder')} minHeight={STEPS.length * 23} />
      </div>
      <CodeTabs
        files={[
          {
            name: 'authConfig.ts',
            code: `import { authorize, refresh } from 'react-native-app-auth';

// Authorization Code + PKCE — react-native-app-auth generates the verifier,
// derives the S256 challenge, and uses the system browser, not a WebView
export const authConfig = {
  issuer: 'https://id.company.com',        // OIDC discovery gives the endpoints
  clientId: 'mobile-app',                  // public client: no client secret here
  redirectUrl: 'com.company.app:/oauth/callback',
  scopes: ['openid', 'profile', 'offline_access'],
  usePKCE: true,
};

export async function signIn() {
  const result = await authorize(authConfig);
  await tokenStore.save(result.accessToken, result.refreshToken); // see below
  return result.idToken;
}`,
          },
          {
            name: 'tokenStore.ts',
            code: `import * as Keychain from 'react-native-keychain';

let accessToken: string | null = null; // memory only — never persisted

export const tokenStore = {
  getAccessToken: () => accessToken,

  async save(access: string, refresh: string) {
    accessToken = access;
    // refresh token is the long-lived secret — hardware-backed storage only
    await Keychain.setGenericPassword('refresh', refresh, {
      service: 'com.company.auth',
      accessible: Keychain.ACCESSIBLE.WHEN_UNLOCKED_THIS_DEVICE_ONLY,
    });
  },
};`,
          },
          {
            name: 'authorizedFetch.ts',
            code: `// Every API call goes through one client: attach the bearer token, and on
// a 401 refresh once (shared across concurrent requests) then retry.
// Authorization is still the server's job — the client only carries the token.
api.interceptors.request.use((config) => {
  const token = tokenStore.getAccessToken();
  if (token) config.headers.Authorization = \`Bearer \${token}\`;
  return config;
});`,
          },
        ]}
      />
    </DemoPanel>
  );
}
