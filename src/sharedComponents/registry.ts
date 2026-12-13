// Order of the demo sidebar. Labels live in the i18n translation files
// (demos.labels.<id>) so the sidebar stays localized.
//
// Ordered deliberately, not alphabetically: lead with the two most visually
// striking demos to hook attention, then group by theme (core RN skills →
// data layer → architecture → navigation → engagement → i18n → release
// tooling), ending with the experimental no-shipped-app demos.
export const DEMO_IDS = [
  'gesture',
  'aiassistant',
  'architecture',
  'list',
  'anim',
  'sync',
  'storage',
  'security',
  'auth',
  'bff',
  'firebase',
  'restapi',
  'newarch',
  'deeplink',
  'ulink',
  'push',
  'i18n',
  'cicd',
  'release',
  'testing',
  'ota',
  'nodeapi',
  'rails',
  'accounting',
  'whitelabel',
  'webperf',
  'reactweb',
  'tv',
  'wearables',
] as const;

export type DemoId = (typeof DEMO_IDS)[number];

// Sidebar grouping. 28 demos in one flat list is hard to scan — grouping by
// what a hiring manager is checking for (mobile craft, data layer,
// web, backend & databases, architecture & security, delivery) lets them jump to theirs.
export const TRACKS = ['mobile', 'web', 'backend', 'data', 'architecture', 'delivery'] as const;
export type Track = (typeof TRACKS)[number];

export const DEMO_TRACK: Record<DemoId, Track> = {
  gesture: 'mobile',
  aiassistant: 'mobile',
  list: 'mobile',
  anim: 'mobile',
  newarch: 'mobile',
  deeplink: 'mobile',
  ulink: 'mobile',
  push: 'mobile',
  i18n: 'mobile',
  tv: 'mobile',
  wearables: 'mobile',
  sync: 'data',
  storage: 'data',
  firebase: 'data',
  restapi: 'data',
  architecture: 'architecture',
  security: 'architecture',
  auth: 'architecture',
  bff: 'architecture',
  whitelabel: 'architecture',
  nodeapi: 'backend',
  rails: 'backend',
  accounting: 'backend',
  webperf: 'web',
  reactweb: 'web',
  cicd: 'delivery',
  release: 'delivery',
  testing: 'delivery',
  ota: 'delivery',
};
