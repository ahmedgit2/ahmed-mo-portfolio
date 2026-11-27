import { track } from '@vercel/analytics';

export type NavSource = 'topnav' | 'tabbar' | 'phone' | 'quicklist' | 'next' | 'stack' | 'hero' | 'teaser';

/**
 * Custom Vercel Analytics event for every in-site navigation click, tagged
 * with where the click came from — shows in the Vercel dashboard under
 * Events → nav_click, so it's measurable which entry points actually work.
 */
export function trackNav(to: string, source: NavSource) {
  try {
    track('nav_click', { to, source });
  } catch {
    // analytics must never break navigation
  }
}
