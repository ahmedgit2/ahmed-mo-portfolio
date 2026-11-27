import type { SectionKey } from './sections';

type IconName = SectionKey | 'resume' | 'linkedin' | 'mail' | 'phone';

// Simple 24×24 stroke icons, drawn to match the site's thin-line style.
const PATHS: Record<IconName, string> = {
  work: 'M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2Zm3 15h2',
  demos: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm-2-12.5v7l6-3.5-6-3.5Z',
  experience: 'M4 8h16v11H4zM9 8V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M4 13h16',
  skills: 'M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14',
  contact: 'M4 5h16v11H9l-5 4V5Zm4 5h8',
  resume: 'M7 3h7l4 4v14H7V3Zm7 0v4h4M10 12h5M10 16h5',
  linkedin: 'M5 9v10M5 5v.01M10 19v-6a3 3 0 0 1 6 0v6M10 9v10',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  phone: 'M6 3h3l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v3a3 3 0 0 1-3 3A15 15 0 0 1 3 6a3 3 0 0 1 3-3Z',
};

export default function SectionIcon({ name, size = 22 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d={PATHS[name]} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
