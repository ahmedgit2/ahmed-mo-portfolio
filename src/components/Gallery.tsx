import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useReveal } from '../hooks/useReveal';
import { SHOTS, shotSrc } from '../data/gallery';

export default function Gallery() {
  const { t, i18n } = useTranslation();
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const srcFor = (base: string) => shotSrc(base, i18n.language);

  const open = openIndex !== null ? SHOTS[openIndex] : null;

  return (
    <section id="gallery">
      <div className={'wrap reveal' + (visible ? ' visible' : '')} ref={ref}>
        <div className="sec-head">
          <h2>{t('gallery.heading')}</h2>
          <p className="sec-sub">{t('gallery.subheading')}</p>
        </div>
        <div className="gallery-grid">
          {SHOTS.map((shot, i) => (
            <button
              type="button"
              className="gallery-item"
              key={shot.base}
              onClick={() => setOpenIndex(i)}
            >
              <img src={srcFor(shot.base)} alt={t(`gallery.items.${shot.key}`)} loading="lazy" />
              <span className="gallery-caption">{t(`gallery.items.${shot.key}`)}</span>
            </button>
          ))}
        </div>
      </div>

      {open && (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" onClick={() => setOpenIndex(null)}>
          <button
            type="button"
            className="gallery-lightbox-close"
            aria-label="Close"
            onClick={() => setOpenIndex(null)}
          >
            ✕
          </button>
          <figure onClick={(e) => e.stopPropagation()}>
            <img src={srcFor(open.base)} alt={t(`gallery.items.${open.key}`)} />
            <figcaption>{t(`gallery.items.${open.key}`)}</figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}
