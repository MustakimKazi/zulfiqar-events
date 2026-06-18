import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaWhatsapp, FaPhoneAlt, FaBars, FaTimes } from 'react-icons/fa';
import AnimatedLogo from './AnimatedLogo';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Services', href: '#services' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'About', href: '#about' },
  { name: 'Reviews', href: '#reviews' },
  { name: 'Contact', href: '#contact' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [announcementHidden, setAnnouncementHidden] = useState(false);
  const [activeLink, setActiveLink] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 60);
      setAnnouncementHidden(y > 120);

      const sections = navLinks.map(l => l.href.slice(1));
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveLink(`#${sections[i]}`);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Announcement Bar */}
      <motion.div
        initial={false}
        animate={{ height: announcementHidden ? 0 : 'auto', opacity: announcementHidden ? 0 : 1 }}
        className="bg-neutral-900 text-white overflow-hidden relative z-[60]"
      >
        <div className="container-luxury py-2 text-xs sm:text-sm font-medium flex justify-between items-center">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse-slow" />
            <span>Available Now — Nagpur & Surrounding Areas</span>
          </div>
          <div className="hidden sm:flex items-center gap-5">
            <a href="tel:+919373209203" className="flex items-center gap-1.5 hover:text-gold transition-colors">
              <FaPhoneAlt size={10} />
              <span>+91 93732 09203</span>
            </a>
            <a href="https://wa.me/919405958551" className="flex items-center gap-1.5 text-green-400 hover:text-green-300 transition-colors">
              <FaWhatsapp size={13} />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </motion.div>

      {/* Main Navbar */}
      <motion.nav
        initial={{ y: 0 }}
        className={`sticky top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/75 backdrop-blur-2xl shadow-glass-lg border-b border-white/20'
            : 'bg-white/40 backdrop-blur-md border-b border-transparent'
        }`}
      >
        <div className="container-luxury">
          <div className="flex justify-between items-center h-20 lg:h-20 w-full">
            {/* Logo */}
            <div className="flex-shrink-0 h-16 w-16 lg:h-20 lg:w-20 flex items-center justify-center">
              <AnimatedLogo className="[&>div]:!w-12 [&>div]:lg:!w-16" />
            </div>
            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                    activeLink === link.href
                      ? 'text-brand'
                      : 'text-neutral-600 hover:text-brand hover:bg-brand-50'
                  }`}
                >
                  {activeLink === link.href && (
                    <motion.div
                      layoutId="nav-active"
                      className="absolute inset-0 bg-brand-50 rounded-full"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              ))}
            </div>

            {/* Desktop CTA */}
            <div className="hidden lg:flex items-center gap-3">
              <a href="tel:+919373209203" className="text-sm font-medium text-neutral-600 hover:text-brand transition-colors px-3 py-2">
                Call Us
              </a>
              <a href="#contact" className="btn-primary !px-6 !py-2.5 text-sm">
                Book Consultation
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm border border-neutral-200 flex items-center justify-center text-neutral-700 hover:bg-brand-50 hover:text-brand hover:border-brand transition-all"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <FaTimes size={18} /> : <FaBars size={18} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-white/90 backdrop-blur-2xl border-t border-neutral-100 overflow-hidden shadow-glass-lg"
            >
              <div className="container-luxury py-6 space-y-1">
                {navLinks.map((link, i) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.05 }}
                    onClick={() => setMobileOpen(false)}
                    className={`block px-4 py-3 text-base font-medium rounded-xl transition-all ${
                      activeLink === link.href
                        ? 'text-brand bg-brand-50'
                        : 'text-neutral-700 hover:text-brand hover:bg-brand-50'
                    }`}
                  >
                    {link.name}
                  </motion.a>
                ))}
                <div className="pt-4 border-t border-neutral-100 mt-4 space-y-2">
                  <a href="tel:+919373209203" onClick={() => setMobileOpen(false)} className="flex items-center justify-center gap-2 w-full py-3 bg-neutral-100 text-neutral-800 rounded-xl font-semibold text-sm hover:bg-neutral-200 transition-colors">
                    <FaPhoneAlt size={12} />
                    Call +91 93732 09203
                  </a>
                  <a href="#contact" onClick={() => setMobileOpen(false)} className="btn-primary w-full text-center">
                    Book Consultation
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </>
  );
};

export default Navbar;
