import { DEMO_IDS } from './registry';
import { SHIPPED_APP_COUNT } from '../components/Work';

export type SectionKey = 'work' | 'demos' | 'experience' | 'skills' | 'contact';

export type Section = {
  path: string;
  key: SectionKey; // nav.<key> label, <key>.heading / <key>.subheading copy
  count?: number; // shown as a badge — numbers carry meaning that "Demos" alone doesn't
  live?: boolean; // pulsing dot — signals "interactive", not static content
};

// One source of truth for site sections, in reading order. Used by the top
// nav, the mobile tab bar, the home-screen phone, the home quick list and
// the "Next →" link at the bottom of each page.
export const SECTIONS: Section[] = [
  { path: '/work', key: 'work', count: SHIPPED_APP_COUNT },
  { path: '/demos', key: 'demos', count: DEMO_IDS.length, live: true },
  { path: '/experience', key: 'experience' },
  { path: '/skills', key: 'skills' },
  { path: '/contact', key: 'contact' },
];
