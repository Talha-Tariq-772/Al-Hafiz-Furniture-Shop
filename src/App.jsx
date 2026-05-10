import { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { useLenis } from './hooks/useLenis';

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import Process from './components/Process';
import Wholesale from './components/Wholesale';
import Testimonials from './components/Testimonials';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import BackToTop from './components/BackToTop';
import StickyBottomBar from './components/StickyBottomBar';

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const stored = localStorage.getItem('theme');
      if (stored) return stored === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  useLenis();

  return (
    <div className="min-h-screen bg-cream dark:bg-dark transition-colors duration-300">
      <Toaster
        position="top-center"
        toastOptions={{ duration: 3500 }}
      />

      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

      {/*
        pb-16 on mobile: clears the sticky bottom bar (h-16).
        md:pb-0: remove on desktop where sticky bar is hidden.
      */}
      <main className="pb-16 md:pb-0">
        <Hero />
        <Services />
        <Gallery />
        <Process />
        <Wholesale />
        <Testimonials />
        <About />
        <Contact />
      </main>

      <Footer />

      {/* Desktop: floating WhatsApp circle. Mobile: sticky bottom bar */}
      <FloatingWhatsApp />
      <StickyBottomBar />

      {/* Back to top — left side, both mobile and desktop */}
      <BackToTop />
    </div>
  );
}
