// TODO: Replace placeholder testimonials with real customer reviews in src/data/siteConfig.js
import { useInView } from 'react-intersection-observer';
import { Star } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, A11y } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import Reveal from './Reveal';
import { TESTIMONIALS } from '../data/siteConfig';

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

function Stars({ count = 5 }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={18} className="text-accent fill-accent" />
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="py-16 md:py-24 bg-cream dark:bg-dark relative overflow-hidden"
      aria-labelledby="testimonials-heading"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-primary/3 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Reveal>
            <p className="text-accent font-body font-semibold uppercase tracking-widest text-xs sm:text-sm mb-3">
              Client Love
            </p>
          </Reveal>
          <SectionHeading>What Our Clients Say</SectionHeading>
          <Reveal delay={0.15}>
            <p className="mt-4 text-dark/60 dark:text-cream/60 text-base md:text-lg max-w-2xl mx-auto font-body leading-relaxed">
              Real stories from real clients — across Pakistan.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <Swiper
            modules={[Autoplay, Pagination, A11y]}
            spaceBetween={16}
            slidesPerView={1}
            // Slower auto-advance so users can read on mobile
            autoplay={{ delay: 5500, disableOnInteraction: false, pauseOnMouseEnter: true }}
            pagination={{
              clickable: true,
              // Larger tap area for dots on mobile
              bulletClass: 'swiper-pagination-bullet',
              bulletActiveClass: 'swiper-pagination-bullet-active',
            }}
            a11y={{ prevSlideMessage: 'Previous testimonial', nextSlideMessage: 'Next testimonial' }}
            breakpoints={{
              // Mobile: 1 slide
              0:   { slidesPerView: 1, spaceBetween: 16 },
              // Tablet: 2 slides
              768: { slidesPerView: 2, spaceBetween: 20 },
              // Desktop: 3 slides
              1024: { slidesPerView: 3, spaceBetween: 24 },
            }}
            className="pb-14"
          >
            {TESTIMONIALS.map((t, i) => (
              <SwiperSlide key={i}>
                <article className="bg-white dark:bg-dark-card rounded-2xl p-6 sm:p-7 shadow-card dark:shadow-dark-card h-full flex flex-col border border-primary/5 dark:border-cream/5">
                  <Stars count={t.rating} />

                  <blockquote className="mt-4 flex-1 text-dark/70 dark:text-cream/70 font-body text-base leading-relaxed italic">
                    "{t.quote}"
                  </blockquote>

                  <div className="mt-6 flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center flex-shrink-0">
                      <span className="text-cream font-heading font-bold text-sm">{t.initials}</span>
                    </div>
                    <div>
                      <p className="font-body font-semibold text-dark dark:text-cream text-sm">{t.name}</p>
                      <p className="text-dark/50 dark:text-cream/50 text-xs font-body">{t.city}, Pakistan</p>
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </Reveal>
      </div>
    </section>
  );
}
