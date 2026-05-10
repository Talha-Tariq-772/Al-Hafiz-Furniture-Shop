import { useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Keyboard, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { useIsMobile } from '../hooks/useIsMobile';

export default function Lightbox({ images, index, onClose, onPrev, onNext }) {
  const isMobile = useIsMobile();

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    },
    [onClose, onPrev, onNext]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="lightbox-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Image lightbox"
      >
        {/* Close button — large for mobile */}
        <button
          onClick={onClose}
          aria-label="Close lightbox"
          className="absolute top-4 right-4 z-20 w-12 h-12 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center transition-all"
        >
          <X size={22} />
        </button>

        {/* Counter */}
        <div className="absolute top-5 left-5 text-white/60 text-sm font-body z-20 select-none">
          {index + 1} / {images.length}
        </div>

        {/* Mobile: Swiper with swipe. Desktop: simple prev/next */}
        {isMobile ? (
          <div className="w-full h-full flex items-center justify-center">
            <Swiper
              modules={[Keyboard, A11y]}
              initialSlide={index}
              keyboard={{ enabled: true }}
              a11y={{ prevSlideMessage: 'Previous image', nextSlideMessage: 'Next image' }}
              onSlideChange={(sw) => {
                const diff = sw.activeIndex - index;
                if (diff > 0) for (let i = 0; i < diff; i++) onNext();
                else if (diff < 0) for (let i = 0; i < Math.abs(diff); i++) onPrev();
              }}
              className="w-full h-full"
              style={{ touchAction: 'pan-y pinch-zoom' }}
            >
              {images.map((img, i) => (
                <SwiperSlide key={img.file} className="flex items-center justify-center">
                  <div className="w-full px-4 flex flex-col items-center gap-3">
                    <img
                      src={`/furniture-pics/${img.fullFile || img.file}`}
                      alt={img.alt}
                      loading={i === index ? 'eager' : 'lazy'}
                      decoding="async"
                      className="max-w-full max-h-[70vh] object-contain rounded-xl"
                    />
                    <p className="text-white/60 text-sm font-body capitalize text-center">{img.alt}</p>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
            {/* Swipe hint */}
            <p className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/30 text-xs font-body select-none">
              Swipe to navigate
            </p>
          </div>
        ) : (
          <>
            {/* Desktop: prev/next buttons + single image */}
            <button
              onClick={onPrev}
              aria-label="Previous image"
              className="absolute left-4 sm:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all z-10"
            >
              <ChevronLeft size={26} />
            </button>

            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-4xl max-h-[85vh] mx-20 flex flex-col items-center gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={`/furniture-pics/${images[index].fullFile || images[index].file}`}
                alt={images[index].alt}
                className="max-w-full max-h-[80vh] object-contain rounded-xl shadow-2xl"
                loading="eager"
                decoding="async"
              />
              <p className="text-white/60 text-sm font-body capitalize">{images[index].alt}</p>
            </motion.div>

            <button
              onClick={onNext}
              aria-label="Next image"
              className="absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all z-10"
            >
              <ChevronRight size={26} />
            </button>

            {/* Close by clicking backdrop */}
            <div className="absolute inset-0 -z-10" onClick={onClose} />
          </>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
