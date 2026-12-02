import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { CELEBRATION_THEMES, type CelebrationThemeId } from '../data/celebrationThemes';

interface SaveTheDateBannerProps {
  onNavigateToVenue?: () => void;
  currentTheme?: CelebrationThemeId;
  onThemeChange?: (theme: CelebrationThemeId) => void;
  showSelector?: boolean;
}

export const SaveTheDateBanner: React.FC<SaveTheDateBannerProps> = ({
  currentTheme: controlledTheme,
  onThemeChange,
  showSelector = false,
}) => {
  const STORAGE_KEY = 'grand_celebration_theme_v2';

  const [activeThemeId, setActiveThemeId] = useState<CelebrationThemeId>(() => {
    if (controlledTheme) return controlledTheme;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved && CELEBRATION_THEMES.some((t) => t.id === saved)) {
        return saved as CelebrationThemeId;
      }
    } catch {}
    return 'opt2-twilight-terrace';
  });

  useEffect(() => {
    if (controlledTheme && controlledTheme !== activeThemeId) {
      setActiveThemeId(controlledTheme);
    }
  }, [controlledTheme]);

  useEffect(() => {
    const handleStorage = () => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved && CELEBRATION_THEMES.some((t) => t.id === saved)) {
          setActiveThemeId(saved as CelebrationThemeId);
        }
      } catch {}
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const selectTheme = (themeId: CelebrationThemeId) => {
    setActiveThemeId(themeId);
    try {
      localStorage.setItem(STORAGE_KEY, themeId);
      window.dispatchEvent(new Event('storage'));
    } catch {}
    if (onThemeChange) onThemeChange(themeId);
  };

  const activeConfig =
    CELEBRATION_THEMES.find((t) => t.id === activeThemeId) || CELEBRATION_THEMES[0];

  return (
    <section
      id="grand-celebration-banner"
      aria-label="The Grand Celebration — Save the Date"
      className="relative w-full overflow-hidden p-0 m-0 border-y-2 border-[#D4AF37]/50 isolate select-none"
    >
      {/* ── 100% Full-Bleed Edge-to-Edge Canvas (Zero Horizontal Padding, Zero Gaps) ── */}
      <div
        className={`relative w-full min-h-[520px] sm:min-h-[580px] md:min-h-[640px] lg:min-h-[700px] flex flex-col justify-between overflow-hidden ${
          activeConfig.isLight ? 'bg-[#FAF7F2]' : 'bg-black'
        }`}
        style={{
          background: activeConfig.bgColor || (activeConfig.isLight ? '#FAF7F2' : '#000000'),
        }}
      >
        
        {/* Full-width Background Image stretching edge-to-edge */}
        <img
          key={activeConfig.bgSrc}
          src={activeConfig.bgSrc}
          alt="Anushka and Yash — The Grand Celebration"
          className="absolute inset-0 w-full h-full object-cover object-center transform scale-[1.01] transition-opacity duration-700"
          style={{
            opacity: activeConfig.bgOpacity ?? 1,
            ...(activeConfig.isLight
              ? { filter: 'brightness(1.02) saturate(1.08) contrast(1.02)' }
              : {}),
          }}
          loading="lazy"
        />

        {/* Dynamic Atmospheric Scrim Overlay spanning 100vw */}
        <div
          className="absolute inset-0 pointer-events-none transition-all duration-700"
          style={{ background: activeConfig.overlayGradient }}
        />

        {/* Paper Micro-Texture Weave Overlay across full width (light themes only) */}
        {activeConfig.isLight && (
          <div
            className="absolute inset-0 pointer-events-none opacity-15"
            style={{
              backgroundImage: `repeating-radial-gradient(circle at 20% 30%, rgba(212, 175, 55, 0.12) 0 0.5px, transparent 0.7px 4px)`,
              mixBlendMode: 'multiply',
            }}
          />
        )}

        {/* Optional Couple Centerpiece for Landscape/Terrace Themes — desktop absolute overlay, mobile stacked via flex order */}
        {activeConfig.hasCoupleOverlay && (
          <div className="relative order-2 md:order-none md:absolute md:inset-0 flex items-center justify-center pointer-events-none z-10 py-2 md:py-0 md:pt-16">
            <div className="relative flex flex-col items-center">
              {/* Backlight halo */}
              <div
                className={`absolute -inset-8 rounded-full blur-2xl ${
                  activeConfig.isLight
                    ? 'bg-gradient-to-t from-[#D4AF37]/25 via-[#FDE047]/15 to-transparent'
                    : 'bg-gradient-to-t from-[#D4AF37]/30 via-[#EA580C]/20 to-transparent'
                }`}
              />
              <img
                src="/images/couple_transparent.webp"
                alt="Anushka & Yash"
                className={`relative z-10 h-[230px] sm:h-[290px] md:h-[44vh] lg:h-[48vh] max-h-[460px] w-auto object-contain filter ${
                  activeConfig.isLight
                    ? 'drop-shadow-[0_12px_28px_rgba(46,16,21,0.28)]'
                    : 'drop-shadow-[0_16px_36px_rgba(0,0,0,0.65)]'
                }`}
              />
            </div>
          </div>
        )}

        {/* Optional Festive Marigold Toran Garlands along the top edge */}
        {activeConfig.hasGarlands && (
          <div className="absolute inset-x-0 top-0 z-20 pointer-events-none flex justify-between px-4 sm:px-12">
            {/* Left Hanging Garlands */}
            <div className="flex gap-2 -mt-1 sm:-mt-2">
              <div className="flex flex-col items-center">
                <span className="w-3.5 h-3.5 rounded-full bg-[#EA580C] shadow-sm animate-pulse" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#FACC15] -mt-1 shadow-sm" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#EA580C] -mt-1 shadow-sm" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#FACC15] -mt-1 shadow-sm" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#EA580C] -mt-1 shadow-sm" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#FACC15] -mt-1 shadow-sm" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-100 -mt-0.5 shadow-sm" />
                <span className="w-3 h-4 rounded-b-full bg-[#D97706] -mt-0.5 shadow-sm" />
              </div>
              <div className="flex flex-col items-center hidden sm:flex">
                <span className="w-3 h-3 rounded-full bg-amber-100 shadow-sm" />
                <span className="w-3 h-3 rounded-full bg-[#FACC15] -mt-1 shadow-sm" />
                <span className="w-3 h-3 rounded-full bg-amber-100 -mt-1 shadow-sm" />
                <span className="w-3 h-3 rounded-full bg-[#FACC15] -mt-1 shadow-sm" />
                <span className="w-2.5 h-3.5 rounded-b-full bg-[#EA580C] -mt-0.5 shadow-sm" />
              </div>
            </div>

            {/* Top Scalloped Garland Swag Overlay */}
            <div className="flex-1 px-4 hidden md:block opacity-85">
              <svg className="w-full h-10 text-[#FACC15]" viewBox="0 0 600 48" fill="none">
                <path d="M40 0 Q150 42 260 0" stroke="#EA580C" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="2 10" />
                <path d="M40 4 Q150 46 260 4" stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="3 9" />
                <path d="M340 0 Q450 42 560 0" stroke="#EA580C" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="2 10" />
                <path d="M340 4 Q450 46 560 4" stroke="#FACC15" strokeWidth="4.5" strokeLinecap="round" strokeDasharray="3 9" />
              </svg>
            </div>

            {/* Right Hanging Garlands */}
            <div className="flex gap-2 -mt-1 sm:-mt-2">
              <div className="flex flex-col items-center hidden sm:flex">
                <span className="w-3 h-3 rounded-full bg-amber-100 shadow-sm" />
                <span className="w-3 h-3 rounded-full bg-[#FACC15] -mt-1 shadow-sm" />
                <span className="w-3 h-3 rounded-full bg-amber-100 -mt-1 shadow-sm" />
                <span className="w-3 h-3 rounded-full bg-[#FACC15] -mt-1 shadow-sm" />
                <span className="w-2.5 h-3.5 rounded-b-full bg-[#EA580C] -mt-0.5 shadow-sm" />
              </div>
              <div className="flex flex-col items-center">
                <span className="w-3.5 h-3.5 rounded-full bg-[#EA580C] shadow-sm animate-pulse" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#FACC15] -mt-1 shadow-sm" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#EA580C] -mt-1 shadow-sm" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#FACC15] -mt-1 shadow-sm" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#EA580C] -mt-1 shadow-sm" />
                <span className="w-3.5 h-3.5 rounded-full bg-[#FACC15] -mt-1 shadow-sm" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-100 -mt-0.5 shadow-sm" />
                <span className="w-3 h-4 rounded-b-full bg-[#D97706] -mt-0.5 shadow-sm" />
              </div>
            </div>
          </div>
        )}

        {/* ── Top Header Text (Edge-to-Edge Panoramic Centering) ── */}
        <div className="relative order-1 md:order-none z-20 text-center pt-8 sm:pt-14 px-4 sm:px-8">
          {/* Sacred Auspicious Kicker */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center gap-2 sm:gap-3 mb-1"
          >
            <span className="w-6 sm:w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/80 to-[#D4AF37]" />
            <p
              className="font-marathi text-xs sm:text-sm font-bold tracking-widest uppercase"
              style={{ color: activeConfig.textColorTheme.kicker }}
            >
              ॥ शुभलग्नम् &bull; चिरंजीव ॥
            </p>
            <span className="w-6 sm:w-16 h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37]/80 to-[#D4AF37]" />
          </motion.div>

          {/* Section Kicker: The Grand Celebration */}
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className={`font-serif-custom text-xs sm:text-sm md:text-base tracking-[0.18em] sm:tracking-[0.34em] uppercase font-bold ${
              activeConfig.isLight
                ? 'drop-shadow-[0_1px_4px_rgba(255,255,255,0.95)]'
                : 'drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)]'
            }`}
            style={{ color: activeConfig.textColorTheme.kicker }}
          >
            The Grand Celebration
          </motion.p>

          {/* Monolith Hashtag Brand: AnushKaYash */}
          <motion.h2
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15 }}
            className={`font-royal-custom text-[clamp(2.25rem,10.5vw,3.5rem)] sm:text-7xl md:text-8xl tracking-[0.04em] sm:tracking-[0.06em] font-bold mt-1 sm:mt-2 hashtag-brand normal-case ${
              activeConfig.isLight
                ? 'drop-shadow-[0_2px_12px_rgba(255,255,255,0.95)]'
                : 'drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]'
            }`}
          >
            <span style={{ color: activeConfig.textColorTheme.hashtagHer }}>Anush</span>
            <span style={{ color: activeConfig.textColorTheme.hashtagAccent }}>Ka</span>
            <span style={{ color: activeConfig.textColorTheme.hashtagHim }}>Yash</span>
          </motion.h2>
        </div>

        {/* ── Bottom Save the Date Details & Venue Colophon ── */}
        <div className="relative order-3 md:order-none z-20 px-4 sm:px-8 pb-8 sm:pb-12 pt-3 md:pt-6">
          <div className="flex flex-col items-center justify-center text-center space-y-3">
            {/* Date & Destination Details */}
            <div
              className={`inline-flex flex-col items-center justify-center px-4 sm:px-8 py-2.5 rounded-2xl border shadow-xs max-w-full ${
                activeConfig.isLight
                  ? 'bg-[#FAF7F2]/90 backdrop-blur-xs border-[#D4AF37]/50'
                  : 'bg-black/30 backdrop-blur-xs border-white/10'
              }`}
            >
              <p
                className="font-serif-custom text-sm sm:text-lg md:text-xl tracking-[0.14em] font-extrabold"
                style={{ color: activeConfig.textColorTheme.dateHighlight }}
              >
                January 31 &ndash; February 3, 2027
              </p>
              <p
                className="font-serif-custom text-xs sm:text-base md:text-lg tracking-[0.14em] font-bold mt-0.5"
                style={{ color: activeConfig.textColorTheme.venueHighlight }}
              >
                Touchwood Bliss, Igatpuri
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── INTERACTIVE LIVE MOCKUP SELECTOR PILL (Edge-to-Edge Theme Switcher) ── */}
      {showSelector && (
        <div
          className={`relative z-30 w-full py-2.5 border-t border-[#D4AF37]/45 flex flex-wrap items-center justify-center gap-2 px-3 ${
            activeConfig.isLight
              ? 'bg-[#FAF7F2]/95 backdrop-blur-md text-[#2B1B17]'
              : 'bg-[#120A0C]/90 backdrop-blur-md text-white'
          }`}
        >
          <div className="flex items-center gap-1 font-editorial text-[10px] sm:text-xs uppercase tracking-[0.2em] font-bold shrink-0 pr-2 border-r border-[#D4AF37]/35 text-[#8E0E16]">
            <span>🎨</span>
            <span className="hidden sm:inline">Celebration Layout:</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-1 sm:gap-1.5">
            {CELEBRATION_THEMES.map((theme, idx) => {
              const isSelected = theme.id === activeThemeId;
              return (
                <button
                  key={theme.id}
                  onClick={() => selectTheme(theme.id)}
                  title={`${theme.name} — ${theme.subtitle}`}
                  className={`px-2.5 py-1 sm:px-3 sm:py-1 rounded-full font-editorial text-[10px] sm:text-xs uppercase tracking-[0.16em] font-bold transition-all duration-300 cursor-pointer flex items-center gap-1 shrink-0 ${
                    isSelected
                      ? 'bg-[#8E0E16] text-[#FFFDF9] shadow-xs ring-1 ring-[#D4AF37]'
                      : activeConfig.isLight
                      ? 'bg-[#FAF7F2] border border-[#D4AF37]/45 text-[#705851] hover:text-[#1F191B] hover:border-[#8E0E16]'
                      : 'bg-white/10 text-white/80 hover:bg-white/20 hover:text-white'
                  }`}
                >
                  <span className="font-mono text-[9px] opacity-75">{idx + 1}</span>
                  <span className="truncate max-w-[110px] sm:max-w-none">{theme.name.split('&')[0].trim()}</span>
                  {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
};

export default SaveTheDateBanner;
