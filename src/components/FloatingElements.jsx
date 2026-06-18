import { useState, useEffect } from 'react';
import { FaWhatsapp, FaArrowUp, FaPhoneAlt } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';
import ScrollProgressBar from './ScrollProgressBar';

const FloatingElements = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowScrollTop(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <ScrollProgressBar />

      {/* Floating Buttons - Bottom Right */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, scale: 0.5, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.5, y: 20 }}
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="w-12 h-12 bg-white/80 backdrop-blur-md rounded-full shadow-glass-lg border border-white/50 flex items-center justify-center text-neutral-600 hover:text-brand hover:border-brand transition-all hover:scale-110"
            >
              <FaArrowUp size={14} />
            </motion.button>
          )}
        </AnimatePresence>

        {/* Call Button */}
        <motion.a
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
          href="tel:+919373209203"
          className="w-14 h-14 gradient-brand text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-all"
          aria-label="Call Now"
        >
          <FaPhoneAlt size={20} />
        </motion.a>

        {/* WhatsApp Button */}
        <motion.a
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2, type: 'spring', stiffness: 200 }}
          href="https://wa.me/919373209203?text=Hi%20Mustakim%2C%20I%20visited%20your%20website%20and%20I'm%20interested%20in%20booking%20an%20event%20decoration.%20Please%20share%20more%20details."
          target="_blank"
          rel="noreferrer"
          className="w-14 h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:bg-green-600 hover:scale-110 transition-all"
          aria-label="WhatsApp Direct Message"
        >
          <FaWhatsapp size={26} />
        </motion.a>
      </div>

      {/* Mobile Bottom Sticky Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 lg:hidden bg-white/90 backdrop-blur-xl border-t border-neutral-100 shadow-glass-lg px-4 py-2.5 flex gap-2 safe-area-bottom">
        <a
          href="tel:+919373209203"
          className="flex-1 flex items-center justify-center gap-2 py-3 gradient-brand text-white rounded-xl font-semibold text-sm"
        >
          <FaPhoneAlt size={14} />
          Call Now
        </a>
        <a
          href="https://wa.me/919373209203?text=Hi%2C%20I%20want%20to%20book%20an%20event%20decoration"
          target="_blank"
          rel="noreferrer"
          className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-500 text-white rounded-xl font-semibold text-sm"
        >
          <FaWhatsapp size={16} />
          WhatsApp
        </a>
      </div>
    </>
  );
};

export default FloatingElements;
