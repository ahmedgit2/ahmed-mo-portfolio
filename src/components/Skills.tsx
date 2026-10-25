import { useTranslation } from 'react-i18next';
import { useReveal } from '../hooks/useReveal';

// Tool/library names are proper nouns — never translated. Only group titles
// and the two prose descriptions come from the translation files, matched by index.
const PILLS: string[][] = [
  ['Mobile App Architecture', 'Module Boundaries', 'Native Bridge Contracts', 'State & Data Architecture', 'Offline-First Design', 'Multi-Brand / White-Label Apps', 'OAuth2 / OIDC', 'Backend-for-Frontend (BFF)', 'Performance', 'Security & Observability (Sentry)', 'Release Pipelines'],
  ['React Native CLI', 'Expo', 'TypeScript', 'JavaScript ES6+', 'Bare Workflow'],
  ['React', 'Next.js', 'TypeScript', 'HTML', 'CSS', 'Responsive Layouts', 'Component-Based Architecture', 'Reusable Components', 'Hooks'],
  ['Fabric', 'TurboModules', 'JSI', 'Hermes', 'Codegen', 'Swift/Kotlin Bridging', 'Expo Modules API'],
  ['LLM Chat/Assistant Integration', 'WebSocket Streaming', 'Native Bridge'],
  ['XCFramework', 'Android AAR', 'Versioned Binary Distribution'],
  ['React Navigation', 'WIX React Native Navigation', 'Reanimated v2/v3', 'FlashList', 'Accessibility (a11y)', 'Community UI Libs'],
  ['Redux Toolkit', 'Redux Persist', 'Zustand', 'Context API'],
  ['REST APIs', 'JSON:API', 'GraphQL', 'Mobile BFF', 'React Query', 'Axios', 'WebSockets'],
  ['Ruby on Rails', 'Node.js', 'SQL', 'SQL Server', 'C#', 'RestSharp', 'Twilio API', 'REST API Integration'],
  ['MMKV', 'AsyncStorage', 'Offline-First', 'Keychain/Keystore', 'AES-GCM Encryption', 'react-native-quick-crypto', 'Certificate Pinning', 'Biometric Auth'],
  ['Jest', 'RN Testing Library', 'Maestro', 'Detox', 'React Native DevTools', 'Profiling', 'Memoization'],
  ['GitLab CI/CD', 'GitHub Actions', 'EAS Build', 'Fastlane', 'Yarn Workspaces', 'TestFlight', 'Play Console'],
  ['Firebase', 'Crashlytics', 'FCM', 'Sentry', 'SQL'],
  ['Claude Code', 'Cursor AI', 'GitHub Copilot', 'CodePush', 'ESLint/Prettier'],
  ['i18next', 'react-native-localize', 'I18nManager (RTL)'],
  ['Agile/Scrum', 'Jira', 'Git (GitHub, GitLab)', 'Code Reviews', 'Pull Request Reviews', 'Sprint Planning', 'Cross-Functional Collab'],
  ['Requirements Gathering', 'Business Process Mapping', 'Technical Specs', 'MIS'],
  ['Double-Entry Accounting', 'Financial ERP', 'Point of Sale', 'Inventory Control', 'Warehouse Management', 'Multi-Branch Systems', 'Database Design (SQL Server)'],
  ['C#', 'WinForms', 'DevExpress', 'RestSharp', 'Twilio API'],
  ['react-native-tvos', 'tvOS', 'Android TV', 'Focus Management', 'Spatial Navigation', 'watchOS', 'Wear OS', 'Native Bridge', 'Companion Apps'],
  ['React.js', 'Next.js (fundamentals)', 'SSR', 'Web'],
];

type SkillGroupText = { title: string; desc?: string };

export default function Skills() {
  const { t } = useTranslation();
  const { ref, visible } = useReveal<HTMLDivElement>();
  const groups = t('skills.groups', { returnObjects: true }) as SkillGroupText[];

  return (
    <section id="skills">
      <div className={'wrap reveal' + (visible ? ' visible' : '')} ref={ref}>
        <div className="sec-head">
          <h2>{t('skills.heading')}</h2>
          <p className="sec-sub">{t('skills.subheading')}</p>
        </div>
        <div className="skills-grid">
          {groups.map((g, i) => (
            <div className="skill-group" key={g.title}>
              <h3>{g.title}</h3>
              {g.desc && <p className="skill-desc">{g.desc}</p>}
              <div className="pill-row">
                {PILLS[i].map((p) => <span className="pill" key={p}>{p}</span>)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
