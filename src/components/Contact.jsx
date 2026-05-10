import { useForm } from 'react-hook-form';
import toast from 'react-hot-toast';
import { useInView } from 'react-intersection-observer';
import { Phone, MessageCircle, MapPin, Clock, ArrowUpRight } from 'lucide-react';
import Reveal from './Reveal';
import { PHONE, PHONE_DISPLAY, WHATSAPP, ADDRESS, HOURS } from '../data/siteConfig';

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

const SERVICE_OPTIONS = ['New Furniture', 'Furniture Restoration', 'Wholesale Supply', 'Other'];

// Base input classes — 16px minimum font to prevent iOS zoom
const inputBase = [
  'w-full px-4 rounded-xl border font-body text-base transition-all duration-300 ease-premium',
  'bg-white dark:bg-dark-card',
  'border-primary/20 dark:border-cream/10',
  'text-dark dark:text-cream',
  'placeholder:text-dark/35 dark:placeholder:text-cream/30',
  'focus:outline-none focus:border-primary dark:focus:border-accent focus:ring-2 focus:ring-primary/20 dark:focus:ring-accent/20',
  'h-12', // min 48px touch target
].join(' ');

export default function Contact() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm();

  const onSubmit = (data) => {
    const msg = encodeURIComponent(
      `Hello Al Hafiz Furniture! 👋\n\n` +
      `*Name:* ${data.name}\n` +
      `*Phone:* ${data.phone}\n` +
      `*Service:* ${data.service}\n` +
      `*Message:* ${data.message}`
    );
    window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, '_blank', 'noopener,noreferrer');
    toast.success('Opening WhatsApp with your message!', {
      style: { background: '#1F1B17', color: '#FAF6F1', borderRadius: '12px', fontSize: '14px' },
      iconTheme: { primary: '#D4A373', secondary: '#1F1B17' },
    });
    reset();
  };

  return (
    <section
      id="contact"
      className="py-16 md:py-24 bg-cream dark:bg-dark relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary/5 rounded-full -translate-x-1/3 translate-y-1/3 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <Reveal>
            <p className="text-accent font-body font-semibold uppercase tracking-widest text-xs sm:text-sm mb-3">
              Get In Touch
            </p>
          </Reveal>
          <SectionHeading>Contact Us</SectionHeading>
          <Reveal delay={0.15}>
            <p className="mt-4 text-dark/60 dark:text-cream/60 text-base md:text-lg max-w-2xl mx-auto font-body leading-relaxed">
              Have a question, need a quote, or ready to start your project? We're just a message away.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">

          {/* Contact Info */}
          <Reveal direction="right">
            <div>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-dark dark:text-cream mb-6">
                Reach Us Directly
              </h3>

              <ul className="space-y-4">
                {[
                  { icon: MessageCircle, label: 'WhatsApp', content:
                    <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener noreferrer"
                       className="text-primary dark:text-accent hover:underline font-body text-lg font-medium">
                      {PHONE_DISPLAY}
                    </a>
                  },
                  { icon: Phone, label: 'Phone', content:
                    <a href={`tel:${PHONE}`} className="text-dark dark:text-cream hover:text-primary dark:hover:text-accent font-body text-lg">
                      {PHONE_DISPLAY}
                    </a>
                  },
                  { icon: MapPin, label: 'Address', content:
                    /* TODO: Update address in siteConfig.js */
                    <p className="text-dark/70 dark:text-cream/70 font-body text-base">{ADDRESS}</p>
                  },
                  { icon: Clock, label: 'Hours', content:
                    /* TODO: Update hours in siteConfig.js */
                    <p className="text-dark/70 dark:text-cream/70 font-body text-base whitespace-pre-line">{HOURS}</p>
                  },
                ].map(({ icon: Icon, label, content }) => (
                  <li key={label} className="flex items-start gap-3.5">
                    <div className="w-11 h-11 rounded-full bg-primary/10 dark:bg-accent/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Icon size={19} className="text-primary dark:text-accent" />
                    </div>
                    <div>
                      <p className="font-body font-semibold text-dark dark:text-cream text-xs uppercase tracking-wide mb-0.5">{label}</p>
                      {content}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Quick-action buttons — flex-wrap, buttons size to their content */}
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={`tel:${PHONE}`}
                  className="btn-shine inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-cream text-sm font-semibold px-5 py-3 rounded-full transition-all duration-300 ease-premium shadow-md min-h-[48px] whitespace-nowrap"
                  aria-label="Call us"
                >
                  <Phone size={15} />
                  Call Now
                </a>
                <a
                  href={`https://wa.me/${WHATSAPP}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1da851] text-white text-sm font-semibold px-5 py-3 rounded-full transition-all duration-300 ease-premium shadow-md min-h-[48px] whitespace-nowrap"
                  aria-label="WhatsApp us"
                >
                  <MessageCircle size={15} />
                  WhatsApp
                </a>
                <a
                  href="https://maps.google.com/?q=Al+Hafiz+Furniture+Pakistan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine inline-flex items-center justify-center gap-2 border border-primary/30 dark:border-accent/30 text-primary dark:text-accent text-sm font-semibold px-5 py-3 rounded-full hover:bg-primary/10 dark:hover:bg-accent/10 transition-all duration-300 ease-premium min-h-[48px] whitespace-nowrap"
                  aria-label="Get directions"
                >
                  <MapPin size={15} />
                  Get Directions
                </a>
              </div>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal direction="left" delay={0.12}>
            <div className="bg-white dark:bg-dark-card rounded-2xl p-6 sm:p-8 shadow-card dark:shadow-dark-card border border-primary/5 dark:border-cream/5">
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-dark dark:text-cream mb-5">
                Send a Message
              </h3>

              <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">

                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold font-body text-dark/80 dark:text-cream/80 mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="name"
                    type="text"
                    placeholder="e.g. Ahmed Khan"
                    autoComplete="name"
                    {...register('name', { required: 'Name is required' })}
                    className={inputBase}
                    aria-invalid={errors.name ? 'true' : 'false'}
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1 font-body">{errors.name.message}</p>}
                </div>

                {/* Phone — numeric keyboard on mobile */}
                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold font-body text-dark/80 dark:text-cream/80 mb-1.5">
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    placeholder="e.g. 0300-1234567"
                    autoComplete="tel"
                    {...register('phone', { required: 'Phone number is required' })}
                    className={inputBase}
                    aria-invalid={errors.phone ? 'true' : 'false'}
                  />
                  {errors.phone && <p className="text-red-500 text-sm mt-1 font-body">{errors.phone.message}</p>}
                </div>

                {/* Service — native select on mobile */}
                <div>
                  <label htmlFor="service" className="block text-sm font-semibold font-body text-dark/80 dark:text-cream/80 mb-1.5">
                    Service Interested In *
                  </label>
                  <select
                    id="service"
                    {...register('service', { required: 'Please select a service' })}
                    className={inputBase}
                    aria-invalid={errors.service ? 'true' : 'false'}
                  >
                    <option value="">Select a service…</option>
                    {SERVICE_OPTIONS.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  {errors.service && <p className="text-red-500 text-sm mt-1 font-body">{errors.service.message}</p>}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-semibold font-body text-dark/80 dark:text-cream/80 mb-1.5">
                    Message *
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    placeholder="Tell us about your project, dimensions, budget…"
                    {...register('message', { required: 'Please write a message' })}
                    className={`${inputBase} h-auto py-3 resize-none`}
                    aria-invalid={errors.message ? 'true' : 'false'}
                  />
                  {errors.message && <p className="text-red-500 text-sm mt-1 font-body">{errors.message.message}</p>}
                </div>

                {/* Submit — full-width, h-14 */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-shine w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark disabled:opacity-60 text-cream font-semibold text-base h-14 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 ease-premium"
                >
                  <MessageCircle size={18} />
                  Send via WhatsApp
                  <ArrowUpRight size={16} />
                </button>

                <p className="text-dark/40 dark:text-cream/40 text-xs text-center font-body">
                  Your message opens directly in WhatsApp for a faster response.
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
