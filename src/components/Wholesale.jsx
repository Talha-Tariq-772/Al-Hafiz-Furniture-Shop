import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Building2, Hotel, Store, Utensils, CheckCircle2, ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const buyers = [
  { icon: Hotel,     label: 'Hotels & Resorts' },
  { icon: Building2, label: 'Offices & Corporates' },
  { icon: Utensils,  label: 'Restaurants & Cafés' },
  { icon: Store,     label: 'Furniture Retailers' },
];

const perks = [
  'Factory-direct bulk pricing — no middleman markup',
  'Both freshly manufactured and quality-restored stock',
  'Flexible MOQ — from 10 pieces to full hotel fit-outs',
  'Custom branding & dimensions available',
  'Nationwide delivery across Pakistan',
  'Dedicated account manager for large orders',
];

function SectionHeading({ children }) {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });
  return (
    <h2
      ref={ref}
      className={`font-heading text-3xl md:text-5xl font-bold text-cream text-center gold-underline ${inView ? 'animated' : ''}`}
    >
      {children}
    </h2>
  );
}

export default function Wholesale() {
  const reduced = usePrefersReducedMotion();

  return (
    <section
      id="wholesale"
      className="py-16 md:py-24 bg-dark dark:bg-[#141210] relative overflow-hidden"
      aria-labelledby="wholesale-heading"
    >
      <div className="absolute top-0 left-0 w-48 h-48 bg-accent/8 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-primary/10 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-wood-grain pointer-events-none opacity-30" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 relative z-10">
        <Reveal>
          <p className="text-accent font-body font-semibold uppercase tracking-widest text-xs sm:text-sm mb-3 text-center">
            For Businesses
          </p>
        </Reveal>

        <SectionHeading>Wholesale Supply</SectionHeading>

        <Reveal delay={0.15}>
          <p className="mt-5 text-cream/70 text-base sm:text-lg md:text-xl max-w-3xl mx-auto text-center font-body leading-relaxed">
            Bulk orders for retailers, hotels, restaurants, offices, and event halls.
            Both manufactured and restored stock at <span className="text-accent font-semibold">factory rates</span> — shipped anywhere in Pakistan.
          </p>
        </Reveal>

        {/* Who we supply — 2 cols on mobile, 4 on sm+ */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 mt-10">
          {buyers.map(({ icon: Icon, label }, i) => (
            <Reveal key={label} delay={i * 0.08}>
              <div className="flex flex-col items-center gap-2.5 bg-white/5 border border-white/10 rounded-xl p-4 sm:p-6 text-center">
                <div className="w-11 h-11 rounded-full bg-accent/15 flex items-center justify-center">
                  <Icon size={22} className="text-accent" strokeWidth={1.5} />
                </div>
                <span className="text-cream/80 font-body text-xs sm:text-sm font-medium">{label}</span>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Perks + CTA */}
        <div className="mt-12 md:mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
          <Reveal direction="right">
            <ul className="space-y-3">
              {perks.map((p) => (
                <li key={p} className="flex items-start gap-3 font-body text-cream/80 text-base">
                  <CheckCircle2 size={17} className="text-accent flex-shrink-0 mt-0.5" strokeWidth={2} />
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal direction="left" delay={0.12}>
            <div className="bg-white/5 border border-accent/20 rounded-2xl p-6 sm:p-8 text-center">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-cream mb-3">
                Ready to Place a Bulk Order?
              </h3>
              <p className="text-cream/60 font-body text-base mb-7">
                Share your requirements and we'll send a detailed quote within 24 hours — no obligation.
              </p>
              {/* Full-width CTA on mobile */}
              <a
                href="https://wa.me/923007543381?text=Hi%2C%20I%27m%20interested%20in%20wholesale%20furniture%20supply.%20Please%20share%20your%20pricing%20and%20catalogue."
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine flex items-center justify-center gap-2 bg-accent hover:bg-accent-dark text-dark font-bold text-base sm:text-lg h-14 px-6 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 ease-premium w-full"
              >
                Request Wholesale Quote on WhatsApp
                <ArrowUpRight size={17} />
              </a>
              <p className="text-cream/35 text-xs font-body mt-4">
                Fast response • Nationwide delivery • Factory rates
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
