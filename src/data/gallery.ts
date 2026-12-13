export type Shot = { base: string; key: string };

// Each image has an Arabic original (the real marketing render, on-image
// text included) and a same-layout twin per other locale with only that
// on-image text redrawn in that language — screenshots, photos, and layout
// are identical, only the overlay headline/caption text changes.
const LOCALIZED_LANGS = ['en', 'de', 'fr', 'es', 'it', 'pt', 'ro', 'tr', 'ru', 'sv'];

export const SHOTS: Shot[] = [
  { base: 'chef-ruler-client', key: 'chefRulerClient' },
  { base: 'chef-ruler-provider', key: 'chefRulerProvider' },
  { base: 'chef-ruler-menu', key: 'chefRulerMenu' },
  { base: 'geet-client', key: 'geetClient' },
  { base: 'geet-provider', key: 'geetProvider' },
  { base: 'flow-dashboard', key: 'flowDashboard' },
  { base: 'flow-ledger', key: 'flowLedger' },
  { base: 'responsive', key: 'responsive' },
];

/** The screenshot for the active language (Arabic original, else the localized twin, else English). */
export function shotSrc(base: string, language: string) {
  if (language === 'ar') return `/images/gallery/${base}.webp`;
  const lang = LOCALIZED_LANGS.includes(language) ? language : 'en';
  return `/images/gallery/${base}-${lang}.webp`;
}
