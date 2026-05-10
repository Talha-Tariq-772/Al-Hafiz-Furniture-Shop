import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { BUSINESS_DESCRIPTION, WHATSAPP_URL } from '../data/siteConfig';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const HERO_IMAGE = '/furniture-pics/Taupe-Sectional-Sofa-Ideas-for-Modern-Living-Rooms.jpeg';

const headline = ['Crafted.', 'Restored.', 'Delivered.'];

export default function Hero() {
  const reduced = usePrefersReducedMotion();

  const wordVariants = {
    hidden: { opacity: 0, y: reduced ? 0 : 24 },
    visible: (i) => ({
      opacity: 1, y: 0,
      transition: { delay: reduced ? 0 : 0.25 + i * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    }),
  };

  return (
    <section
      id="home"
      className="relative w-full min-h-[85vh] md:min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background with Ken-Burns (disabled on reduced-motion) */}
      <div className="absolute inset-0 z-0">
        <motion.img
          src={HERO_IMAGE}
          alt="Elegant furniture showroom"
          loading="eager"
          width="1920"
          height="1080"
          className="w-full h-full object-cover object-center"
          style={{ objectPosition: '50% 40%' }}
          initial={{ scale: 1 }}
          animate={reduced ? {} : { scale: 1.08 }}
          transition={{ duration: 18, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }}
        />
        {/* Slightly lighter overlay on mobile so photo shows through */}
        <div className="absolute inset-0 bg-gradient-to-b from-dark/60 via-dark/45 to-dark/75 md:from-dark/70 md:via-dark/50 md:to-dark/80" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-5 sm:px-8 max-w-5xl mx-auto w-full pt-20 md:pt-0">

        {/* Urdu greeting */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.5 }}
          className="text-accent font-body text-base sm:text-xl mb-3 tracking-wider"
          lang="ur"
          dir="rtl"
        >
          خوش آمدید
        </motion.p>

        {/* Staggered headline */}
        <h1 className="font-heading font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-cream text-shadow-lg mb-5 leading-tight">
          {headline.map((word, i) => (
            <motion.span
              key={word}
              custom={i}
              variants={wordVariants}
              initial="hidden"
              animate="visible"
              className="inline-block mr-3 md:mr-4 last:mr-0"
            >
              {word}
            </motion.span>
          ))}
        </h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: reduced ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduced ? 0 : 0.85, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-cream/85 font-body text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          {BUSINESS_DESCRIPTION}
        </motion.p>

        {/* CTAs — stacked full-width on mobile, row on sm+ */}
        <motion.div
          initial={{ opacity: 0, y: reduced ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: reduced ? 0 : 1.05, duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-3 justify-center items-stretch sm:items-center max-w-sm sm:max-w-none mx-auto"
        >
          {/* WhatsApp — primary, always first */}
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#1da851] text-white font-semibold text-base sm:text-lg h-14 px-8 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 ease-premium w-full sm:w-auto"
          >
            <svg className="w-5 h-5 flex-shrink-0" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WhatsApp Us
          </a>

          {/* Gallery — secondary */}
          <a
            href="#gallery"
            className="btn-shine inline-flex items-center justify-center gap-2 border-2 border-cream/70 hover:border-cream text-cream font-semibold text-base sm:text-lg h-14 px-8 rounded-full hover:bg-cream/10 transition-all duration-300 ease-premium backdrop-blur-sm w-full sm:w-auto"
          >
            View Gallery
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator — bottom-6 stays clear of mobile browser bars */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: reduced ? 0 : 1.8, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-cream/55 pointer-events-none"
      >
        <span className="text-[10px] tracking-widest uppercase font-body">Scroll</span>
        <motion.div
          animate={reduced ? {} : { y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
