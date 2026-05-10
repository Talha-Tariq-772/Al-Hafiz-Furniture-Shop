import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import Reveal from './Reveal';
import { PROCESS_STEPS } from '../data/siteConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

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

function StepCard({ step, index, total }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  const reduced = usePrefersReducedMotion();

  return (
    <div ref={ref} className="relative flex flex-col md:items-center md:text-center">

      {/* Vertical connector line — mobile only (between steps) */}
      {index < total - 1 && (
        <div className="md:hidden absolute left-8 top-16 bottom-0 w-0.5 bg-gradient-to-b from-accent to-primary/30" />
      )}

      {/* Horizontal connector line — desktop only */}
      {index < total - 1 && (
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: inView ? 1 : 0 }}
          transition={reduced ? { duration: 0 } : { delay: 0.4 + index * 0.18, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="hidden md:block absolute top-8 left-1/2 right-0 h-0.5 bg-gradient-to-r from-accent to-primary origin-left"
          style={{ width: '100%', zIndex: 0 }}
        />
      )}

      {/* Mobile layout: horizontal circle + text */}
      <div className="flex items-start gap-4 md:flex-col md:items-center md:gap-0">
        {/* Circle */}
        <motion.div
          initial={reduced ? {} : { scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={reduced ? {} : { delay: 0.15 + index * 0.12, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex-shrink-0 w-16 h-16 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg md:mb-5"
        >
          <span className="font-heading font-bold text-cream text-xl">{step.step}</span>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={reduced ? {} : { opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={reduced ? {} : { delay: 0.28 + index * 0.12, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="pb-10 md:pb-0"
        >
          <h3 className="font-heading text-xl font-bold text-dark dark:text-cream mb-1.5">{step.title}</h3>
          <p className="text-dark/60 dark:text-cream/60 font-body text-base leading-relaxed md:max-w-xs md:mx-auto">
            {step.description}
          </p>
        </motion.div>
      </div>
    </div>
  );
}

export default function Process() {
  return (
    <section
      id="process"
      className="py-16 md:py-24 bg-cream dark:bg-dark relative overflow-hidden"
      aria-labelledby="process-heading"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-primary/3 to-accent/3 dark:from-primary/5 dark:to-accent/5 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Reveal>
            <p className="text-accent font-body font-semibold uppercase tracking-widest text-xs sm:text-sm mb-3">
              Simple Process
            </p>
          </Reveal>
          <SectionHeading>How We Work</SectionHeading>
          <Reveal delay={0.15}>
            <p className="mt-4 text-dark/60 dark:text-cream/60 text-base md:text-lg max-w-2xl mx-auto font-body leading-relaxed">
              From the first message to final delivery — transparent and straightforward.
            </p>
          </Reveal>
        </div>

        {/* Mobile: vertical list. Desktop: horizontal grid */}
        <div className="flex flex-col md:grid md:grid-cols-4 gap-0 md:gap-6">
          {PROCESS_STEPS.map((step, i) => (
            <StepCard key={step.step} step={step} index={i} total={PROCESS_STEPS.length} />
          ))}
        </div>

        <Reveal delay={0.25} className="mt-12 md:mt-16 text-center">
          <a
            href="https://wa.me/923007543381?text=Hi%2C%20I%27d%20like%20to%20start%20my%20furniture%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-cream font-semibold text-base md:text-lg h-14 px-8 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 ease-premium w-full sm:w-auto max-w-xs sm:max-w-none mx-auto"
          >
            Start Your Project Today
          </a>
        </Reveal>
      </div>
    </section>
  );
}
