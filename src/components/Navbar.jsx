import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Moon, Sun, Phone } from 'lucide-react';
import { NAV_LINKS, BUSINESS_NAME, PHONE } from '../data/siteConfig';

export default function Navbar({ darkMode, setDarkMode }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll lock when mobile menu is open
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  // Active section tracking
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSection(e.target.id);
        });
      },
      { threshold: 0.25, rootMargin: '-72px 0px 0px 0px' }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const closeMobile = useCallback(() => setMobileOpen(false), []);

  const navBg = scrolled
    ? 'bg-cream/96 dark:bg-dark/96 backdrop-blur-md shadow-md'
    : 'bg-transparent';

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-premium ${navBg}`}
        aria-label="Main navigation"
      >
        <div className="max-w-7xl mx-auto px-5 h-16 md:h-20 flex items-center justify-between gap-3">

          {/* Logo */}
          <a
            href="#home"
            className="flex items-center gap-2.5 flex-shrink-0 min-h-[44px]"
            aria-label={`${BUSINESS_NAME} – home`}
          >
            <img
              src="/logo/logo.png"
              alt={`${BUSINESS_NAME} logo`}
              className="h-10 md:h-12 w-auto object-contain"
              width="48"
              height="48"
            />
            <div className="leading-tight">
              <p className={`font-heading font-bold text-base md:text-xl transition-colors duration-300 ${
                scrolled ? 'text-dark dark:text-cream' : 'text-cream drop-shadow-lg'
              }`}>
                Al Hafiz
              </p>
              <p className="text-accent text-[10px] md:text-xs font-body font-semibold tracking-widest uppercase">
                Furniture
              </p>
            </div>
          </a>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex items-center gap-1 flex-1 justify-center">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ease-premium min-h-[44px] inline-flex items-center
                    ${activeSection === link.href.slice(1)
                      ? 'bg-primary text-cream'
                      : scrolled
                        ? 'text-dark dark:text-cream hover:text-primary dark:hover:text-accent'
                        : 'text-cream/90 hover:text-cream hover:bg-white/10'
                    }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Right controls */}
          <div className="flex items-center gap-1.5">

            {/* Dark mode toggle — always visible */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              className={`tap-target flex items-center justify-center rounded-full transition-all duration-300 ease-premium
                ${scrolled
                  ? 'text-dark dark:text-cream hover:bg-primary/10 dark:hover:bg-cream/10'
                  : 'text-cream hover:bg-white/10'
                }`}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {/* Call button — mobile only, always visible */}
            <a
              href={`tel:${PHONE}`}
              aria-label="Call us now"
              className={`lg:hidden tap-target flex items-center justify-center rounded-full transition-all duration-300 ease-premium
                ${scrolled
                  ? 'text-dark dark:text-cream hover:bg-primary/10 dark:hover:bg-cream/10'
                  : 'text-cream hover:bg-white/10'
                }`}
            >
              <Phone size={20} />
            </a>

            {/* Desktop WhatsApp CTA */}
            <a
              href="https://wa.me/923007543381"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-2 btn-shine bg-primary hover:bg-primary-dark text-cream text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-300 ease-premium shadow-md hover:shadow-lg min-h-[44px]"
            >
              WhatsApp
            </a>

            {/* Hamburger — mobile only */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className={`lg:hidden tap-target flex items-center justify-center rounded-full transition-all duration-300 ease-premium
                ${scrolled
                  ? 'text-dark dark:text-cream hover:bg-primary/10'
                  : 'text-cream hover:bg-white/10'
                }`}
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile full-screen drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 bg-black/60 z-40 lg:hidden"
              onClick={closeMobile}
            />

            {/* Drawer */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 w-[min(300px,85vw)] bg-cream dark:bg-dark-surface z-50 lg:hidden flex flex-col shadow-2xl"
              style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
            >
              {/* Drawer header */}
              <div className="flex items-center justify-between px-5 h-16 border-b border-primary/10 dark:border-cream/10 flex-shrink-0">
                <span className="font-heading font-bold text-primary dark:text-accent text-lg">Menu</span>
                <button
                  onClick={closeMobile}
                  aria-label="Close menu"
                  className="tap-target flex items-center justify-center rounded-full hover:bg-primary/10 dark:hover:bg-cream/10 transition"
                >
                  <X size={22} className="text-dark dark:text-cream" />
                </button>
              </div>

              {/* Nav links — big, generous tap targets */}
              <nav className="flex-1 overflow-y-auto py-4 px-4" aria-label="Mobile navigation">
                <ul className="space-y-1">
                  {NAV_LINKS.map((link, i) => (
                    <motion.li
                      key={link.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.055, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <a
                        href={link.href}
                        onClick={closeMobile}
                        className={`flex items-center px-4 py-4 rounded-xl text-2xl font-heading font-semibold transition-all duration-250 min-h-[60px]
                          ${activeSection === link.href.slice(1)
                            ? 'bg-primary text-cream'
                            : 'text-dark dark:text-cream hover:bg-primary/10 dark:hover:bg-cream/10'
                          }`}
                      >
                        {link.label}
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              {/* Bottom CTAs */}
              <div className="p-4 border-t border-primary/10 dark:border-cream/10 flex flex-col gap-3 flex-shrink-0">
                <a
                  href={`tel:${PHONE}`}
                  onClick={closeMobile}
                  className="btn-shine flex items-center justify-center gap-2 w-full border-2 border-primary text-primary dark:text-accent dark:border-accent font-semibold py-3.5 rounded-full transition-all duration-300 text-base min-h-[52px]"
                >
                  <Phone size={18} /> Call Now
                </a>
                <a
                  href="https://wa.me/923007543381"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={closeMobile}
                  className="btn-shine flex items-center justify-center gap-2 w-full bg-primary hover:bg-primary-dark text-cream font-semibold py-3.5 rounded-full transition-all duration-300 text-base min-h-[52px]"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp Us
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
