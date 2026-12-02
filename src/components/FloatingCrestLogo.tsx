import React from 'react';
import { motion } from 'framer-motion';

export const FloatingCrestLogo: React.FC = () => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
      onClick={handleScrollToTop}
      aria-label="Anushka & Yash Royal Crest — Scroll to top"
      title="Anushka & Yash · Back to Top"
      className="fixed top-4 left-4 sm:top-5 sm:left-6 z-40 w-[42px] h-[42px] sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-white ring-1 ring-[#D4AF37]/80 bg-[#FAF7F2] shadow-[0_8px_24px_rgba(142,14,22,0.22)] cursor-pointer select-none pointer-events-auto focus:outline-none"
    >
      <img
        src="/images/logo.png"
        alt="Anushka & Yash Hindi Crest Logo"
        className="w-full h-full object-cover"
      />
    </motion.button>
  );
};
