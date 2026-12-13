import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { SECTIONS } from '../sharedComponents/sections';

const SITE = 'https://ahmed-portfolio-puce.vercel.app';
const NAME = 'Ahmed Mohamed';

function setMeta(selector: string, attr: 'content' | 'href', value: string) {
  const el = document.head.querySelector(selector);
  if (el) el.setAttribute(attr, value);
}

/**
 * Per-route <title>, description, canonical and og:url. The site is a SPA,
 * so without this every page shares the home page's title in tabs, history
 * and Google results (Google renders JS, so it picks these up).
 */
export function useSeo() {
  const { pathname } = useLocation();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const section = SECTIONS.find((s) => s.path === pathname);
    const caseSlug = pathname.match(/^\/work\/([\w-]+)$/)?.[1];

    let title = `${NAME} — Senior Software Engineer, React Native & Mobile Architecture`;
    let description = document.head.querySelector('meta[name="description"]')?.getAttribute('data-default') ?? '';
    if (section) {
      title = `${t(`${section.key}.heading`)} · ${NAME}`;
      description = t(`${section.key}.subheading`);
    } else if (caseSlug && i18n.exists(`caseStudy.${caseSlug}.title`)) {
      title = `${t(`caseStudy.${caseSlug}.title`)} · ${NAME}`;
      description = t(`caseStudy.${caseSlug}.summary`);
    }

    document.title = title;
    if (description) setMeta('meta[name="description"]', 'content', description);
    setMeta('link[rel="canonical"]', 'href', SITE + pathname);
    setMeta('meta[property="og:url"]', 'content', SITE + pathname);
  }, [pathname, t, i18n]);
}
