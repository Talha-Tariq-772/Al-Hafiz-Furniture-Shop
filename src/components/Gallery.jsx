import { useState, useCallback } from 'react';
import { useInView } from 'react-intersection-observer';
import { ZoomIn } from 'lucide-react';
import Reveal from './Reveal';
import Lightbox from './Lightbox';
import { GALLERY_IMAGES } from '../data/siteConfig';

// TODO: Update category tags in siteConfig.js GALLERY_IMAGES array
// Categories: 'all' | 'new' | 'restored' | 'wholesale'
const FILTER_PILLS = [
  { label: 'All',       value: 'all' },
  { label: 'New',       value: 'new' },
  { label: 'Restored',  value: 'restored' },
  { label: 'Wholesale', value: 'wholesale' },
];

function SectionHeading({ children }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.25 });
  return (
    <h2
      ref={ref}
      className={`font-heading text-3xl md:text-5xl font-bold text-dark dark:text-cream text-center gold-underline ${inView ? 'animated' : ''}`}
    >
      {children}
    </h2>
  );
}

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered =
    activeFilter === 'all'
      ? GALLERY_IMAGES
      : GALLERY_IMAGES.filter((img) => img.category === activeFilter);

  const openLightbox = useCallback((i) => setLightboxIndex(i), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const goPrev = useCallback(
    () => setLightboxIndex((i) => (i - 1 + filtered.length) % filtered.length),
    [filtered.length]
  );
  const goNext = useCallback(
    () => setLightboxIndex((i) => (i + 1) % filtered.length),
    [filtered.length]
  );

  return (
    <section
      id="gallery"
      className="py-16 md:py-24 bg-white dark:bg-dark-surface relative"
      aria-labelledby="gallery-heading"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">

        <div className="text-center mb-8">
          <Reveal>
            <p className="text-accent font-body font-semibold uppercase tracking-widest text-xs sm:text-sm mb-3">
              Our Portfolio
            </p>
          </Reveal>
          <SectionHeading>Gallery</SectionHeading>
          <Reveal delay={0.15}>
            <p className="mt-4 text-dark/60 dark:text-cream/60 text-base md:text-lg max-w-2xl mx-auto font-body leading-relaxed">
              A glimpse of what we craft and restore — every piece tells a story of skill and dedication.
            </p>
          </Reveal>
        </div>

        {/* Filter pills — horizontally scrollable on mobile, no scrollbar */}
        <Reveal delay={0.1}>
          <div
            className="flex gap-2.5 overflow-x-auto scrollbar-hide pb-1 mb-8 -mx-5 px-5 md:mx-0 md:px-0 md:flex-wrap md:justify-center"
            role="group"
            aria-label="Gallery filter"
          >
            {FILTER_PILLS.map((pill) => (
              <button
                key={pill.value}
                onClick={() => setActiveFilter(pill.value)}
                aria-pressed={activeFilter === pill.value}
                className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-semibold font-body transition-all duration-300 ease-premium min-h-[42px] whitespace-nowrap
                  ${activeFilter === pill.value
                    ? 'bg-primary text-cream shadow-md'
                    : 'bg-cream dark:bg-dark-card text-dark/70 dark:text-cream/70 hover:bg-primary/10 dark:hover:bg-cream/10 border border-primary/20 dark:border-cream/20'
                  }`}
              >
                {pill.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Grid: 2 cols on mobile, 3 on sm, 4 on lg */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5 sm:gap-3">
          {filtered.map((img, i) => {
            // Use webp thumbnail if exists, otherwise original
            const thumbSrc = `/furniture-pics/${img.thumbFile || img.file}`;
            const fullSrc = `/furniture-pics/${img.fullFile || img.file}`;

            return (
              <button
                key={img.file}
                className="gallery-item rounded-xl overflow-hidden cursor-pointer aspect-square focus-visible:ring-2 focus-visible:ring-primary"
                onClick={() => openLightbox(i)}
                aria-label={`View ${img.alt}`}
              >
                <img
                  src={thumbSrc}
                  alt={img.alt}
                  loading={i < 4 ? 'eager' : 'lazy'}
                  decoding="async"
                  width="400"
                  height="400"
                  className="w-full h-full object-cover"
                />
                <div className="overlay rounded-xl">
                  <div className="flex items-center gap-1.5 text-cream">
                    <ZoomIn size={15} className="flex-shrink-0" />
                    <span className="text-xs font-body font-medium capitalize truncate">{img.alt}</span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <p className="text-center text-dark/50 dark:text-cream/50 font-body py-12 text-base">
            No images tagged in this category yet. Update tags in siteConfig.js.
          </p>
        )}
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={filtered}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={goPrev}
          onNext={goNext}
        />
      )}
    </section>
  );
}
