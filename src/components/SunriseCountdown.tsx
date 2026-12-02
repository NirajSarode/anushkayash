import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { BotanicalWeaving } from './BotanicalWeaving';

export type SunriseStyleId =
  | 'surya-mandala'
  | 'astronomical-arc'
  | 'sahyadri-dawn'
  | 'editorial-couture';

export interface SunriseCountdownProps {
  currentStyle?: SunriseStyleId;
  onStyleChange?: (style: SunriseStyleId) => void;
  showSelector?: boolean;
}

export const SunriseCountdown: React.FC<SunriseCountdownProps> = ({
  currentStyle: controlledStyle,
  onStyleChange,
  showSelector = true,
}) => {
  const targetDate = new Date('2027-02-02T06:00:00+05:30').getTime();
  const [sunrisesLeft, setSunrisesLeft] = useState(88);

  useEffect(() => {
    const calc = () => {
      const diff = targetDate - Date.now();
      setSunrisesLeft(diff > 0 ? Math.ceil(diff / (1000 * 60 * 60 * 24)) : 88);
    };
    calc();
    const t = setInterval(calc, 60000);
    return () => clearInterval(t);
  }, [targetDate]);

  const [activeStyle, setActiveStyle] = useState<SunriseStyleId>(() => {
    if (controlledStyle) return controlledStyle;
    try {
      const saved = localStorage.getItem('sunrise_countdown_style') as SunriseStyleId;
      if (['surya-mandala', 'astronomical-arc', 'sahyadri-dawn', 'editorial-couture'].includes(saved)) {
        return saved;
      }
    } catch {}
    return 'surya-mandala';
  });

  useEffect(() => {
    if (controlledStyle && controlledStyle !== activeStyle) {
      setActiveStyle(controlledStyle);
    }
  }, [controlledStyle]);

  const handleSelectStyle = (style: SunriseStyleId) => {
    setActiveStyle(style);
    try {
      localStorage.setItem('sunrise_countdown_style', style);
      window.dispatchEvent(new Event('storage'));
    } catch {}
    if (onStyleChange) onStyleChange(style);
  };

  return (
    <section
      id="sunrise-countdown-section"
      className="relative w-full overflow-hidden select-none py-14 sm:py-20 px-4 sm:px-8 border-y border-[#D4AF37]/35 shadow-xs"
    >
      {/* Subtle Botanical Weavings matching Landing Page */}
      <BotanicalWeaving placement="top-left" opacity={0.32} width="clamp(8rem, 20vw, 15rem)" style={{ top: '0.5rem', left: '0.2rem' }} />
      <BotanicalWeaving placement="bottom-right" opacity={0.28} width="clamp(7.5rem, 18vw, 14rem)" style={{ bottom: '0.5rem', right: '0.2rem' }} />

      {/* ── LANDING PAGE MATCHING BACKGROUND ARCHITECTURE (SPANS ENTIRE HORIZONTAL WIDTH) ── */}
      {/* 1. Base Velvet Ivory / Cream Paper Canvas */}
      <div className="absolute inset-0 bg-[#FAF7F2] -z-20 pointer-events-none" />

      {/* 2. Soft Watercolor Sky Glow (Spanning Full Viewport Width) */}
      <div
        className="absolute inset-0 pointer-events-none -z-10"
        style={{
          background: `
            radial-gradient(ellipse at 50% 20%, rgba(245, 195, 75, 0.22) 0%, rgba(230, 180, 50, 0.10) 40%, transparent 75%),
            radial-gradient(ellipse at 12% 80%, rgba(142, 190, 218, 0.14) 0%, transparent 45%),
            radial-gradient(ellipse at 88% 80%, rgba(237, 177, 145, 0.14) 0%, transparent 45%)
          `,
        }}
      />

      {/* 3. Paper Micro-Texture Weave Overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30 -z-10"
        style={{
          backgroundImage: `repeating-radial-gradient(circle at 20% 30%, rgba(94, 72, 45, 0.10) 0 0.45px, transparent 0.65px 3.8px)`,
          mixBlendMode: 'multiply',
        }}
      />

      {/* 4. Top & Bottom Subtle Golden Horizon Filament Sheens */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/65 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/65 to-transparent pointer-events-none" />

      {/* Subtle Golden Horizon Dividers */}
      <div className="max-w-4xl mx-auto flex items-center justify-center gap-2 sm:gap-3 mb-6 sm:mb-8">
        <span className="w-5 sm:w-24 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-[#D4AF37] shrink-0" />
        <span className="font-editorial text-[9.5px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.32em] font-bold text-[#9A6C20] inline-flex items-center gap-1.5 sm:gap-2 text-center">
          <span>॥</span>
          <span className="font-marathi tracking-normal font-bold">उषाकाल &middot; पावन लग्न मुहूर्त काल</span>
          <span>॥</span>
        </span>
        <span className="w-5 sm:w-24 h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37]/70 to-[#D4AF37] shrink-0" />
      </div>

      {/* ── STYLE SWITCHER PILLS (Shown for User to Choose) ── */}
      {showSelector && (
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-8 sm:mb-10 max-w-2xl mx-auto z-10 relative">
          {[
            { id: 'surya-mandala', label: '✦ 1. Surya Mandala' },
            { id: 'astronomical-arc', label: '✦ 2. Celestial Arc' },
            { id: 'sahyadri-dawn', label: '✦ 3. Sahyadri Dawn' },
            { id: 'editorial-couture', label: '✦ 4. Haute Couture' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => handleSelectStyle(item.id as SunriseStyleId)}
              className={`px-3 sm:px-4 py-1.5 rounded-full text-[11px] sm:text-xs font-editorial uppercase tracking-[0.16em] transition-all cursor-pointer ${
                activeStyle === item.id
                  ? 'bg-[#8E0E16] text-[#FFFDF9] font-bold shadow-xs ring-1 ring-[#D4AF37]'
                  : 'bg-white/80 border border-[#D4AF37]/45 text-[#705851] hover:text-[#8E0E16]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}

      {/* ── 4 STYLISH VISUAL DESIGN OPTIONS ── */}
      <AnimatePresence mode="wait">
        {activeStyle === 'surya-mandala' && (
          /* OPTION 1: RADIANT GOLDEN SURYA MANDALA HALO */
          <motion.div
            key="surya-mandala"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5 }}
            className="relative max-w-xl mx-auto flex flex-col items-center justify-center py-6 px-4"
          >
            {/* Concentric Rotating Sunburst Halo SVG */}
            <div aria-hidden="true" className="absolute inset-0 flex items-center justify-center pointer-events-none -z-10">
              <div className="w-[320px] sm:w-[420px] h-[320px] sm:h-[420px] rounded-full blur-2xl bg-radial from-[#F5C54B]/25 via-[#FAF6EF]/60 to-transparent" />
              <svg className="w-[300px] sm:w-[380px] h-[300px] sm:h-[380px] text-[#D4AF37]/35 animate-spin-slow" viewBox="0 0 400 400" fill="none">
                <circle cx="200" cy="200" r="190" stroke="currentColor" strokeWidth="0.8" strokeDasharray="3 3" />
                <circle cx="200" cy="200" r="165" stroke="currentColor" strokeWidth="0.6" />
                <circle cx="200" cy="200" r="130" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
                <circle cx="200" cy="200" r="95" stroke="currentColor" strokeWidth="0.8" />
                {Array.from({ length: 16 }).map((_, i) => (
                  <line
                    key={i}
                    x1="200"
                    y1="25"
                    x2="200"
                    y2="55"
                    stroke="currentColor"
                    strokeWidth="1"
                    transform={`rotate(${i * 22.5} 200 200)`}
                  />
                ))}
              </svg>
            </div>

            {/* Central Giant Stylish Sunrise Numeral */}
            <div className="relative flex flex-col items-center justify-center text-center">
              <span className="font-editorial text-6xl sm:text-7xl lg:text-8xl font-bold tracking-tight text-[#8E0E16] drop-shadow-[0_2px_4px_rgba(255,255,255,0.9)] leading-none">
                {sunrisesLeft}
              </span>

              {/* Sunburst Crest & Icon */}
              <div className="inline-flex items-center gap-2 mt-3 mb-1">
                <span className="w-8 sm:w-12 h-[1px] bg-[#D4AF37]" />
                <span className="text-[#8E0E16] text-sm">☀️</span>
                <span className="w-8 sm:w-12 h-[1px] bg-[#D4AF37]" />
              </div>

              <h4 className="font-editorial text-base sm:text-2xl font-bold text-[#1F191B] tracking-[0.10em] sm:tracking-[0.14em] uppercase">
                Sunrises Until The Sacred Muhurat
              </h4>
              <p className="font-editorial text-xs sm:text-sm tracking-[0.14em] font-semibold text-[#8E0E16] mt-1.5 normal-case">
                #AnushKaYash #2states
              </p>
            </div>
          </motion.div>
        )}

        {activeStyle === 'astronomical-arc' && (
          /* OPTION 2: CELESTIAL HOROLOGY ASTROLABE ARC */
          <motion.div
            key="astronomical-arc"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5 }}
            className="relative max-w-xl mx-auto flex flex-col items-center justify-center py-6 px-4"
          >
            {/* Celestial Horizon Arc */}
            <div className="relative w-full max-w-md pt-4 pb-2 flex flex-col items-center">
              <svg className="w-full h-24 text-[#D4AF37]" viewBox="0 0 400 90" fill="none">
                <path d="M 20 85 Q 200 5 380 85" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 3" />
                <circle cx="200" cy="45" r="7" fill="#8E0E16" stroke="#D4AF37" strokeWidth="1.5" />
                <circle cx="200" cy="45" r="14" stroke="#D4AF37" strokeWidth="0.8" opacity="0.6" />
                <circle cx="60" cy="72" r="3" fill="#D4AF37" />
                <circle cx="340" cy="72" r="3" fill="#D4AF37" />
                <text x="60" y="87" fill="#8E0E16" fontSize="9" textAnchor="middle" fontFamily="monospace">DELHI</text>
                <text x="200" y="25" fill="#8E0E16" fontSize="10" fontWeight="bold" textAnchor="middle" fontFamily="sans-serif">ZENITH</text>
                <text x="340" y="87" fill="#9A6C20" fontSize="9" textAnchor="middle" fontFamily="monospace">MAHARASHTRA</text>
              </svg>

              <div className="mt-1 flex items-baseline justify-center gap-2">
                <span className="font-editorial text-5xl sm:text-7xl font-bold text-[#1F191B]">
                  {sunrisesLeft}
                </span>
                <span className="font-editorial text-xs sm:text-sm uppercase tracking-[0.24em] font-bold text-[#8E0E16]">
                  Golden Dawns
                </span>
              </div>

              <p className="font-editorial text-xs sm:text-sm uppercase tracking-[0.20em] font-bold text-[#9A6C20] mt-1">
                Awaiting The Sacred Solar Conjunction &bull; Feb 2, 2027
              </p>
            </div>
          </motion.div>
        )}

        {activeStyle === 'sahyadri-dawn' && (
          /* OPTION 3: SAHYADRI MOUNTAIN DAWN HORIZON */
          <motion.div
            key="sahyadri-dawn"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5 }}
            className="relative max-w-xl mx-auto flex flex-col items-center justify-center py-6 px-4"
          >
            {/* Sahyadri Etched Ridge Silhouette */}
            <div className="relative w-full max-w-lg mb-2 overflow-hidden flex flex-col items-center">
              <svg className="w-full h-20 text-[#D4AF37]/50" viewBox="0 0 500 80" preserveAspectRatio="none" fill="currentColor">
                <path d="M0,80 L0,55 Q100,25 180,45 T320,30 T420,50 L500,40 L500,80 Z" opacity="0.3" />
                <path d="M0,80 L0,65 Q130,40 240,55 T380,38 L500,60 L500,80 Z" opacity="0.5" />
              </svg>

              {/* Radiant Sun Rising Behind Peak */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-gradient-to-t from-[#F5C54B] to-[#FFEAA7] blur-xs shadow-[0_0_24px_rgba(245,197,75,0.7)]" />
            </div>

            <div className="text-center space-y-1 relative z-10 -mt-4">
              <span className="font-editorial text-5xl sm:text-7xl font-bold text-[#8E0E16] drop-shadow-sm">
                {sunrisesLeft}
              </span>
              <p className="font-editorial text-sm sm:text-base font-bold uppercase tracking-[0.22em] text-[#2E1015]">
                Mountain Sunrises Over Sahyadri Crest
              </p>
              <p className="font-editorial italic text-xs text-[#705851]">
                Touchwood Bliss &bull; Igatpuri &bull; The Sacred Muhurat Approaches
              </p>
            </div>
          </motion.div>
        )}

        {activeStyle === 'editorial-couture' && (
          /* OPTION 4: HAUTE COUTURE SABYASACHI BROADSHEET */
          <motion.div
            key="editorial-couture"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.5 }}
            className="relative max-w-xl mx-auto flex flex-col items-center justify-center py-6 px-4 border-y border-[#D4AF37]/40 text-center"
          >
            <span className="font-editorial text-[10px] sm:text-xs uppercase tracking-[0.32em] font-bold text-[#8E0E16]">
              AWAITING THE SACRED UNION
            </span>
            <div className="flex items-center justify-center gap-4 my-2">
              <span className="w-10 sm:w-16 h-[1px] bg-[#D4AF37]" />
              <span className="font-editorial text-6xl sm:text-8xl font-medium tracking-tight text-[#1F191B]">
                {sunrisesLeft}
              </span>
              <span className="w-10 sm:w-16 h-[1px] bg-[#D4AF37]" />
            </div>
            <p className="font-editorial italic text-base sm:text-lg text-[#5A4540]">
              Sunrises until Anushka &amp; Yash walk around the sacred agni.
            </p>
            <span className="font-marathi text-xs text-[#9A6C20] font-bold mt-1">
              ॥ अखंड सौभाग्यवती भव ॥
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

