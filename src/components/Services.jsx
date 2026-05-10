import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Hammer, Sparkles, PackageOpen, CheckCircle2, ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { SERVICES } from '../data/siteConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const iconMap = { Hammer, Sparkles, PackageOpen };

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

export default function Services() {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      id="services"
      className="py-16 md:py-24 bg-cream dark:bg-dark relative overflow-hidden"
      aria-labelledby="services-heading"
    >
      <div className="absolute top-0 left-0 w-48 h-48 md:w-64 md:h-64 bg-accent/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 md:w-96 md:h-96 bg-primary/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center mb-4">
          <Reveal>
            <p className="text-accent font-body font-semibold uppercase tracking-widest text-xs sm:text-sm mb-3">
              What We Do
            </p>
          </Reveal>
          <SectionHeading>Our Services</SectionHeading>
          <Reveal delay={0.15}>
            <p className="mt-4 text-dark/60 dark:text-cream/60 text-base md:text-lg max-w-2xl mx-auto font-body leading-relaxed">
              Three pillars of excellence — whether you're starting fresh, reviving the old, or scaling up in bulk.
            </p>
          </Reveal>
        </div>

        {/* Mobile: single column stacked. md: 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 lg:gap-8 mt-12">
          {SERVICES.map((svc, i) => {
            const Icon = iconMap[svc.icon];
            return (
              <motion.article
                key={svc.id}
                initial={reduced ? {} : { opacity: 0, y: 30 }}
                whileInView={reduced ? {} : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="service-card wood-texture group relative bg-white dark:bg-dark-card rounded-2xl p-6 sm:p-8 shadow-card dark:shadow-dark-card hover:shadow-card-hover dark:hover:shadow-dark-card-hover transition-all duration-300 flex flex-col"
              >
                {/* Icon */}
                <div className="w-13 h-13 w-[52px] h-[52px] rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center mb-5 shadow-md">
                  {Icon && <Icon size={24} className="text-white" strokeWidth={1.5} />}
                </div>

                {/* Title */}
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-dark dark:text-cream mb-3">
                  {svc.title}
                </h3>

                {/* Description */}
                <p className="text-dark/60 dark:text-cream/60 font-body text-base leading-relaxed mb-5 flex-1">
                  {svc.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6">
                  {svc.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm font-body text-dark/70 dark:text-cream/70">
                      <CheckCircle2 size={15} className="text-accent mt-0.5 flex-shrink-0" strokeWidth={2} />
                      {f}
                    </li>
                  ))}
                </ul>

                {/* CTA — full-width on mobile for easy tapping */}
                <a
                  href={`https://wa.me/923007543381?text=${svc.whatsappMsg}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine flex items-center justify-center gap-2 text-sm font-semibold text-primary dark:text-accent border border-primary/30 dark:border-accent/30 hover:bg-primary hover:text-cream dark:hover:bg-accent dark:hover:text-dark px-5 py-3 rounded-full transition-all duration-300 ease-premium min-h-[48px] w-full md:w-auto"
                  aria-label={`Discuss ${svc.title} on WhatsApp`}
                >
                  Discuss on WhatsApp
                  <ArrowUpRight size={15} />
                </a>

                <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-br from-accent/10 to-transparent rounded-tr-2xl rounded-bl-full pointer-events-none" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
