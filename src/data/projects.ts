// Shipped-app data, kept out of the Work component so the nav/tab-bar count
// (sections.ts) doesn't pull the Work page into the main bundle.

export type Platform = 'web' | 'mobile' | 'desktop';
export const PLATFORMS: Platform[] = ['web', 'mobile', 'desktop'];

export type Project = {
  /** Route slug of a /work/<slug> case study, when one exists. */
  caseStudy?: string;
  icon?: string;
  alt?: string;
  title: string;
  descKey: string;
  platforms: Platform[];
  /** work.roles.<roleKey>: what I did on this project, when the card should say it. */
  roleKey?: string;
  /** Screenshot shown at the top of the card (path under /public). */
  thumb?: string;
  /** Live website of the product. */
  site?: string;
  playStore?: string;
  appStore?: string;
};

export const PROJECTS: Project[] = [
  {
    icon: '/images/icons/planradar.jpg',
    alt: 'PlanRadar app icon',
    title: 'PlanRadar',
    descKey: 'planradar',
    platforms: ['mobile'],
    caseStudy: 'planradar',
    playStore: 'https://play.google.com/store/apps/details?id=com.defectradar',
    appStore: 'https://apps.apple.com/us/app/planradar-construction-manager/id720159081',
  },
  {
    icon: '/images/icons/chefruler.jpg',
    alt: 'Chef Ruler — Client app icon',
    title: 'Chef Ruler — Client',
    descKey: 'chefRulerClient',
    platforms: ['web', 'mobile'],
    caseStudy: 'chef-ruler',
    playStore: 'https://play.google.com/store/apps/details?id=com.index.chefruler.client',
    appStore: 'https://apps.apple.com/us/app/%D8%B4%D9%8A%D9%81-%D8%B1%D9%88%D9%84%D8%B1/id1464885006',
  },
  {
    icon: '/images/icons/chefruler-provider.jpg',
    alt: 'Chef Ruler — Provider app icon',
    title: 'Chef Ruler — Provider',
    descKey: 'chefRulerProvider',
    platforms: ['mobile'],
    caseStudy: 'chef-ruler',
    playStore: 'https://play.google.com/store/apps/details?id=com.index.chefruler.partner',
  },
  {
    icon: '/images/icons/geet-client.jpg',
    alt: 'Geet — Client app icon',
    title: 'Geet — Client',
    descKey: 'geetClient',
    roleKey: 'geetClient',
    platforms: ['web', 'mobile'],
    caseStudy: 'geet',
    playStore: 'https://play.google.com/store/apps/details?id=com.courierclient',
    appStore: 'https://apps.apple.com/us/app/geet-order-delivery/id1526982727',
  },
  {
    icon: '/images/icons/geet-driver.jpg',
    alt: 'Geet — Provider app icon',
    title: 'Geet — Provider',
    descKey: 'geetProvider',
    roleKey: 'geetProvider',
    platforms: ['mobile'],
    caseStudy: 'geet',
    playStore: 'https://play.google.com/store/apps/details?id=com.courierprovider',
    appStore: 'https://apps.apple.com/us/app/geeet-provider/id1526993844',
  },
  {
    icon: '/images/icons/flow.jpg',
    alt: 'Flow app icon',
    title: 'Flow',
    descKey: 'flow',
    platforms: ['web', 'mobile'],
    site: 'https://flow-pos.com/en',
    caseStudy: 'flow',
    playStore: 'https://play.google.com/store/apps/details?id=com.index.flow.owner',
    appStore: 'https://apps.apple.com/us/app/flow-pos/id6544797811',
  },
  {
    icon: '/images/icons/sanabel.jpg',
    alt: 'Sanabel app icon',
    title: 'Sanabel',
    descKey: 'sanabel',
    roleKey: 'sanabel',
    thumb: '/images/gallery/sanabel-web-home.webp',
    platforms: ['web', 'mobile'],
  },
  {
    title: 'Home Service',
    descKey: 'homeService',
    roleKey: 'scratch',
    platforms: ['mobile'],
  },
  {
    title: 'Share',
    descKey: 'share',
    roleKey: 'scratch',
    platforms: ['mobile'],
  },
  {
    title: 'Dahab',
    descKey: 'dahab',
    platforms: ['desktop'],
    caseStudy: 'dahab',
  },
];

// Apps that are live on a store right now — drives the count badge in the nav,
// the bottom tab bar and the home-screen phone, so it never drifts from the cards.
export const SHIPPED_APP_COUNT = PROJECTS.filter((p) => p.playStore || p.appStore).length;
