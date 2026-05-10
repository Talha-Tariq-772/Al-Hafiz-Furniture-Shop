import { motion } from 'framer-motion';
import { Facebook, Instagram, Phone, MessageCircle } from 'lucide-react';
import { NAV_LINKS, BUSINESS_NAME, PHONE, PHONE_DISPLAY, WHATSAPP, SOCIALS } from '../data/siteConfig';

function TikTokIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.79a8.17 8.17 0 004.77 1.52V6.85a4.85 4.85 0 01-1-.16z"/>
    </svg>
  );
}

const SOCIAL_LINKS = [
  // TODO: Replace with real social URLs in siteConfig.js SOCIALS object
  { icon: Facebook,   href: SOCIALS.facebook,  label: 'Facebook' },
  { icon: Instagram,  href: SOCIALS.instagram, label: 'Instagram' },
  { icon: TikTokIcon, href: SOCIALS.tiktok,    label: 'TikTok' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-dark dark:bg-[#0E0C0A] text-cream relative overflow-hidden" role="contentinfo">
      <div className="h-1 bg-gradient-to-r from-primary via-accent to-primary" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a href="#home" className="inline-flex items-center gap-3 mb-4" aria-label="Go to top">
              <img src="/logo/logo.png" alt={`${BUSINESS_NAME} logo`} className="h-11 w-auto object-contain" width="44" height="44" />
              <div>
                <p className="font-heading font-bold text-base leading-tight">{BUSINESS_NAME}</p>
                <p className="text-accent text-[10px] tracking-wider uppercase">Furniture</p>
              </div>
            </a>
            <p className="text-cream/50 font-body text-sm leading-relaxed mb-5 max-w-xs">
              Crafting dreams into reality — new furniture, restored treasures, and wholesale excellence across Pakistan.
            </p>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  whileHover={{ scale: 1.12, y: -2 }}
                  transition={{ ease: [0.16, 1, 0.3, 1] }}
                  className="w-10 h-10 rounded-full bg-white/8 hover:bg-accent/20 flex items-center justify-center transition-all duration-300"
                >
                  <Icon size={18} className="text-cream/70" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-heading font-bold text-cream text-base mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="font-body text-cream/60 hover:text-accent text-sm transition-colors duration-200 min-h-[40px] inline-flex items-center">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-heading font-bold text-cream text-base mb-4">Services</h3>
            <ul className="space-y-3">
              {['New Furniture Manufacturing', 'Old Furniture Restoration', 'Re-Upholstery', 'Wholesale Supply', 'Hotel & Office Fitouts', 'Custom Orders'].map((s) => (
                <li key={s}>
                  <a href="#services" className="font-body text-cream/60 hover:text-accent text-sm transition-colors duration-200">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-heading font-bold text-cream text-base mb-4">Contact</h3>
            <ul className="space-y-4">
              <li>
                <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer"
                   className="flex items-center gap-2 text-cream/60 hover:text-accent text-sm font-body transition-colors duration-200 min-h-[40px]"
                   aria-label="Chat on WhatsApp">
                  <MessageCircle size={16} className="flex-shrink-0" />
                  WhatsApp: {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE}`}
                   className="flex items-center gap-2 text-cream/60 hover:text-accent text-sm font-body transition-colors duration-200 min-h-[40px]"
                   aria-label="Call us">
                  <Phone size={16} className="flex-shrink-0" />
                  {PHONE_DISPLAY}
                </a>
              </li>
            </ul>
            <a
              href={`https://wa.me/${WHATSAPP}?text=Hello%2C%20I%27d%20like%20to%20enquire%20about%20your%20furniture%20services.`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine inline-flex items-center gap-2 mt-5 bg-[#25D366] hover:bg-[#1da851] text-white text-sm font-semibold px-5 py-3 rounded-full transition-all duration-300 ease-premium shadow-md min-h-[48px]"
            >
              <MessageCircle size={16} /> Chat With Us
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 md:mt-14 pt-5 border-t border-white/8 flex flex-col sm:flex-row items-center justify-between gap-2 text-cream/35 font-body text-xs text-center">
          <p>© {year} {BUSINESS_NAME}. All rights reserved.</p>
          <p>Made with ❤️ in Pakistan &nbsp;•&nbsp; Serving businesses & homes nationwide</p>
        </div>
      </div>
    </footer>
  );
}
