import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import Reveal from './Reveal';
import { COUNTERS } from '../data/siteConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

function SectionHeading({ children }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.25 });
  return (
    <h2
      ref={ref}
      className={`font-heading text-3xl md:text-5xl font-bold text-dark dark:text-cream gold-underline ${inView ? 'animated' : ''}`}
    >
      {children}
    </h2>
  );
}

function AnimatedCounter({ value, label }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.4 });
  const reduced = usePrefersReducedMotion();

  return (
    <motion.div
      ref={ref}
      initial={reduced ? {} : { opacity: 0, scale: 0.85 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={reduced ? {} : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="text-center py-4"
    >
      <span className="font-heading text-4xl sm:text-5xl font-bold text-primary dark:text-accent block">
        {value}
      </span>
      <span className="font-body text-dark/60 dark:text-cream/60 text-sm mt-1.5 block leading-relaxed">
        {label}
      </span>
    </motion.div>
  );
}

export default function About() {
  const aboutImage = '/furniture-pics/Cozy-Living-Room-with-Bold-Plant-Showpiece.jpeg';

  return (
    <section
      id="about"
      className="py-16 md:py-24 bg-white dark:bg-dark-surface relative overflow-hidden"
      aria-labelledby="about-heading"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 rounded-full translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-center">

          {/* Image */}
          <Reveal direction="right">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                <img
                  src={aboutImage}
                  alt="Al Hafiz Furniture workshop showcase"
                  loading="lazy"
                  decoding="async"
                  width="800"
                  height="600"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/25 to-transparent" />
              </div>
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.35, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute -bottom-4 -right-4 sm:-bottom-5 sm:-right-5 bg-primary text-cream rounded-2xl p-4 sm:p-5 shadow-xl"
              >
                <span className="font-heading font-bold text-3xl sm:text-4xl block">15+</span>
                <span className="font-body text-cream/80 text-xs block mt-0.5">Years of Excellence</span>
              </motion.div>
              <div className="absolute -top-3 -left-3 w-20 h-20 border-2 border-accent/40 rounded-2xl pointer-events-none" />
            </div>
          </Reveal>

          {/* Content */}
          <Reveal direction="left" delay={0.1}>
            <div>
              <p className="text-accent font-body font-semibold uppercase tracking-widest text-xs sm:text-sm mb-3">
                Our Story
              </p>
              <SectionHeading>About Al Hafiz Furniture</SectionHeading>

              <div className="mt-5 space-y-4 text-dark/70 dark:text-cream/70 font-body text-base leading-relaxed">
                <p>
                  For over 15 years, we've been one of Pakistan's most trusted names in furniture — crafting new pieces from scratch and breathing new life into old ones with unmatched dedication.
                </p>
                <p>
                  From a single dining chair that needs re-upholstery to a complete hotel fit-out with hundreds of custom pieces, every project receives the same care: traditional craftsmanship paired with modern finishing.
                </p>
                <p>
                  We believe great furniture is more than wood and fabric — it's where families gather, businesses grow, and memories are made.
                </p>
              </div>

              {/* Value tags */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {['Quality First', 'Honest Pricing', 'On-Time Delivery', 'Lifetime Support'].map((v) => (
                  <span
                    key={v}
                    className="px-4 py-1.5 rounded-full bg-primary/10 dark:bg-accent/10 text-primary dark:text-accent text-sm font-body font-medium border border-primary/20 dark:border-accent/20"
                  >
                    {v}
                  </span>
                ))}
              </div>

              {/* Counters — 1 col on mobile, 3 on sm+ */}
              {/* TODO: Update numbers in siteConfig.js COUNTERS array */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-0 sm:gap-4 pt-6 border-t border-primary/10 dark:border-cream/10 divide-y sm:divide-y-0 divide-primary/10 dark:divide-cream/10">
                {COUNTERS.map((c) => (
                  <AnimatedCounter key={c.label} value={c.value} label={c.label} />
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
