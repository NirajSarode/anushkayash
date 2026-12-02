import React, { useState } from 'react';
import { Heart, ArrowUp, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SunriseCountdown } from './SunriseCountdown';

interface FooterProps {}

export const Footer: React.FC<FooterProps> = () => {
  const [isEnlarged, setIsEnlarged] = useState(false);

  return (
    <footer className="relative z-10 text-center">
      {/* ── UPPER FOOTER: ROYAL CREST & HASHTAG ── */}
      <div className="pt-16 pb-10 px-4">
        {/* Thin gradient line */}
        <div className="w-24 h-0.5 mx-auto mb-10 rounded-full" style={{ background: 'linear-gradient(to right, #8E0E16, #D4AF37, #C21D27)' }} />

        <div className="max-w-3xl mx-auto space-y-6">
          {/* Royal Hallmark Crest (Clickable to Enlarge) */}
          <div className="flex justify-center mb-6">
            <button
              onClick={() => setIsEnlarged(true)}
              className="rounded-full border-4 border-white shadow-xl hover:shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 cursor-zoom-in group focus:outline-none overflow-hidden"
              title="Click to view crest"
            >
              <img
                src="/images/logo.png"
                alt="Anushka & Yash Royal Hallmark"
                className="w-24 h-24 sm:w-32 sm:h-32 object-cover"
              />
            </button>
          </div>

          {/* Wedding hashtags */}
          <p className="font-royal-custom text-xl sm:text-2xl font-bold tracking-[0.14em] gradient-text-blend normal-case hashtag-brand flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <span>#AnushKaYash</span>
            <span className="text-[#D4AF37] text-lg font-bold">&bull;</span>
            <span>#2states</span>
          </p>
        </div>
      </div>

      {/* ── FULL-WIDTH SUNRISE COUNTDOWN SECTION (SPANS ENTIRE SCREEN WIDTH) ── */}
      <div className="w-full">
        <SunriseCountdown currentStyle="surya-mandala" showSelector={false} />
      </div>

      {/* ── LOWER FOOTER: ASCENT FINIAL & ROYAL COLOPHON ── */}
      <div className="py-14 px-4">
        <div className="max-w-3xl mx-auto space-y-6">
          <p className="font-cinzel text-sm sm:text-base uppercase tracking-[0.26em] font-semibold text-[#342226]">
            Two States &middot; One Love
          </p>

          {/* Sacred Ascent Finial (100% Non-Button Artifact) */}
          <div className="flex flex-col items-center justify-center py-2">
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="group flex flex-col items-center gap-1.5 bg-transparent border-0 cursor-pointer focus:outline-none transition-transform duration-300 hover:-translate-y-1"
              title="Ascend to the royal portal"
            >
              {/* Delicate Golden Finial Circle with Arrow */}
              <div className="w-8 h-8 rounded-full border border-[#D4AF37]/60 flex items-center justify-center group-hover:border-[#941B26] group-hover:bg-[#941B26]/10 transition-all duration-300 shadow-2xs">
                <ArrowUp className="w-3.5 h-3.5 text-[#9A6C20] group-hover:text-[#941B26] transition-transform duration-300 group-hover:-translate-y-0.5" />
              </div>
              <span className="font-editorial text-[11px] sm:text-xs uppercase tracking-[0.28em] font-bold text-[#8E0E16] group-hover:text-[#1F191B] transition-colors">
                ASCEND TO ROYAL PORTAL
              </span>
              <span className="font-marathi text-[10px] font-bold text-[#9A6C20] tracking-normal">
                ॥ पुनः शीर्षासन ॥
              </span>
            </button>
          </div>

          <div className="pt-8 text-xs text-[#8E0E16] font-semibold flex flex-col sm:flex-row justify-center items-center gap-2 tracking-wider">
            <span>Jan 31 &ndash; Feb 3, 2027 &middot; #AnushKaYash #2states</span>
            <span className="hidden sm:inline">&middot;</span>
            <span className="flex items-center gap-1 text-[#9A6C20]">
              Igatpuri, Maharashtra <Heart className="w-3 h-3 text-[#8E0E16] fill-[#8E0E16]" />
            </span>
          </div>
        </div>
      </div>

      {/* Enlarged Crest Lightbox Modal */}
      <AnimatePresence>
        {isEnlarged && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsEnlarged(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1222]/70 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full p-4 sm:p-8 flex flex-col items-center"
            >
              {/* Close button */}
              <button
                onClick={() => setIsEnlarged(false)}
                className="absolute top-2 right-2 sm:top-4 sm:right-4 p-2 rounded-full bg-white/80 hover:bg-white text-[#1A1222] shadow-lg transition-colors cursor-pointer z-10"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {/* High-res Crest Display */}
              <div className="relative rounded-full border-4 border-white shadow-2xl overflow-hidden">
                <img
                  src="/images/logo.png"
                  alt="Anushka & Yash Royal Logo - Enlarged"
                  className="w-[min(72vw,18rem)] h-[min(72vw,18rem)] sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] object-cover"
                />
              </div>

              <p className="font-serif-custom text-white/90 text-sm sm:text-base tracking-[0.2em] uppercase mt-6 font-semibold" style={{ textShadow: '0 2px 8px rgba(0,0,0,0.6)' }}>
                Anushka & Yash &middot; Royal Wedding Crest
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};
