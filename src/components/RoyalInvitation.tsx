import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { MapPin, X } from "lucide-react";
import confetti from "canvas-confetti";
import { BotanicalWeaving } from "./BotanicalWeaving";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

// Authentic High-Fidelity Royal Scroll Rod (Studio Photography with Transparent Alpha)
const ScrollRod: React.FC<{
  isBottom?: boolean;
  rodType?: "sheesham" | "gold" | "sandalwood" | "ivory" | "champagne";
}> = ({ isBottom = false, rodType = "sandalwood" }) => {
  const imgSrc = isBottom
    ? `/images/realistic_scroll_rod_${rodType}.png`
    : rodType === "ivory" || rodType === "champagne"
      ? `/images/realistic_scroll_rod_${rodType}.png`
      : `/images/realistic_scroll_rod_${rodType}_top.png`;

  return (
    <div
      className={`relative w-full flex items-center justify-center select-none z-30 pointer-events-none ${isBottom ? "-mt-2 sm:-mt-3 md:-mt-3.5" : "-mb-2 sm:-mb-3 md:-mb-3.5"}`}
    >
      <img
        src={imgSrc}
        alt="Royal Mysore Sandalwood Scroll Bar"
        className={`w-[106%] sm:w-[132%] md:w-[148%] max-w-[96vw] md:max-w-none filter ${isBottom ? "drop-shadow-[0_12px_22px_rgba(180,120,60,0.28)] drop-shadow-[0_8px_16px_rgba(0,0,0,0.38)]" : "drop-shadow-[0_8px_18px_rgba(180,120,60,0.22)] drop-shadow-[0_6px_12px_rgba(0,0,0,0.32)]"} object-contain transition-all duration-300`}
      />
    </div>
  );
};

export const RoyalInvitation: React.FC = () => {
  const [isUnfurled, setIsUnfurled] = useState(false);
  const [isLogoEnlarged, setIsLogoEnlarged] = useState(false);
  const [farmanCoupleFont, setFarmanCoupleFont] = useState<string>(() => {
    try {
      const saved = localStorage.getItem("farman_couple_font");
      if (saved && saved !== "prata") return saved;
      return "rozha";
    } catch {
      return "rozha";
    }
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem("farman_couple_font");
      if (!saved || saved === "prata") {
        localStorage.setItem("farman_couple_font", "rozha");
        setFarmanCoupleFont("rozha");
      }
    } catch {}

    const handleStorage = () => {
      try {
        const saved = localStorage.getItem("farman_couple_font");
        if (saved) setFarmanCoupleFont(saved);
      } catch {}
    };
    window.addEventListener("storage", handleStorage);
    return () => window.removeEventListener("storage", handleStorage);
  }, []);

  const handleUnfurl = () => {
    setIsUnfurled(true);
    confetti({
      particleCount: 65,
      spread: 85,
      origin: { y: 0.6 },
      colors: ["#D4AF37", "#8E0E16", "#C21D27", "#E6BD70", "#F3E5AB"],
      disableForReducedMotion: true,
    });
  };

  return (
    <section
      id="invitation"
      className="section-spacing px-3 sm:px-6 lg:px-8 overflow-hidden bg-velvet-museum relative z-20"
    >
      {/* Subtle Botanical Weavings framing the Royal Farman Invitation */}
      <BotanicalWeaving placement="top-left" opacity={0.32} width="clamp(9rem, 26vw, 15rem)" style={{ top: '1.5rem', left: '-0.5rem' }} />
      <BotanicalWeaving placement="bottom-right" opacity={0.28} width="clamp(8rem, 22vw, 13rem)" style={{ bottom: '1rem', right: '-0.5rem' }} />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        {/* ── CREATIVE LAYERED EDITORIAL HEADING ── */}
        <div className="relative text-center mb-10 sm:mb-14 overflow-visible select-none">
          {/* Layer 1: Giant Light Devanagari Watermark in Background */}
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none whitespace-nowrap z-0 font-marathi font-bold tracking-normal text-[#941B26]/[0.08] select-none text-7xl sm:text-9xl md:text-[10rem] lg:text-[12rem] leading-none"
          >
            निमंत्रण
          </div>

          {/* Layer 2: Floating Circular Crest Cameo */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="relative z-10 flex items-center justify-center mb-3"
          >
            <div className="inline-flex items-center gap-1.5 sm:gap-2.5 bg-[#FAF7F2]/90 backdrop-blur-xs px-3 sm:px-4 py-1.5 rounded-full border border-[#D4AF37]/50 shadow-xs max-w-full">
              <div className="w-5 h-5 rounded-full overflow-hidden border border-[#D4AF37] shrink-0 shadow-2xs">
                <img
                  src="/images/logo.png"
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
              <span className="font-editorial text-[9.5px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.32em] font-bold text-[#9A6C20] inline-flex items-center">
                <span className="font-marathi tracking-normal font-bold mr-1 sm:mr-1.5 text-[11px] sm:text-xs">
                  ॥ श्री गणेशाय नमः ॥
                </span>
                <span>&middot; ROYAL NIMANTRAN</span>
              </span>
              <div className="w-5 h-5 rounded-full overflow-hidden border border-[#D4AF37] shrink-0 shadow-2xs hidden sm:block">
                <img
                  src="/images/logo.png"
                  alt=""
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* Layer 3: Bold Editorial English Serif in Foreground */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="relative z-10"
          >
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#1F191B] font-bold tracking-tight leading-tight">
              The Royal{" "}
              <span className="font-editorial text-[#941B26]">Invitation</span>
            </h2>
            <div className="inline-flex items-center justify-center gap-3 mt-2 sm:mt-3">
              <span className="w-8 sm:w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
              <p className="font-marathi text-xs sm:text-sm tracking-normal uppercase font-bold text-[#8E0E16]">
                शाही निमंत्रण पत्रिका
              </p>
              <span className="w-8 sm:w-16 h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── THE ROYAL SCROLL CONTAINER ── */}
      <div className="flex justify-center w-full">
        <div className="max-w-2xl w-full flex flex-col items-center">
          {/* ROLLED STATE (Click to Unfurl, NO BUTTONS) */}
          {!isUnfurled ? (
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={fadeUp}
              className="w-full flex flex-col items-center"
            >
              {/* Scroll Roll interactive cylinder */}
              <motion.div
                whileHover={{ scale: 1.025, y: -4 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleUnfurl}
                className="w-full cursor-pointer relative group flex flex-col items-center py-4"
                title="Click to unfurl royal scroll"
              >
                {/* Ambient Royal Gold Glow on Hover */}
                <div className="absolute inset-0 bg-gradient-to-r from-[#8E0E16]/20 via-[#D4AF37]/30 to-[#C21D27]/20 rounded-3xl blur-2xl opacity-60 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

                {/* Top Scroll Rod */}
                <ScrollRod />

                {/* Tightly Rolled Parchment Cylinder */}
                <div className="w-[90%] sm:w-[94%] md:w-[96%] relative py-8 sm:py-10 px-4 sm:px-10 bg-gradient-to-b from-[#F2ECE4] via-[#F8F5EF] to-[#E9DFD3] border-x-2 border-[#D4AF37]/50 shadow-[0_15px_35px_rgba(0,0,0,0.18)] flex flex-col items-center justify-center my-[-2px] z-10 rounded-sm">
                  {/* Parchment Cylinder 3D Cylindrical lighting overlay */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.12)_0%,rgba(255,255,255,0.7)_25%,rgba(255,255,255,0.9)_50%,rgba(0,0,0,0.08)_75%,rgba(0,0,0,0.2)_100%)] pointer-events-none" />

                  {/* Royal Red & Gold Velvet Ribbon wrapping around roll */}
                  <div className="absolute inset-y-0 w-24 sm:w-28 bg-gradient-to-r from-[#7A1E2E] via-[#9B2C3E] to-[#7A1E2E] border-x border-[#F3E5AB]/60 shadow-[0_4px_16px_rgba(0,0,0,0.3)] flex items-center justify-center z-10">
                    {/* Gold thread stitching */}
                    <div className="absolute inset-y-0 left-1 w-0.5 border-r border-dashed border-[#F3E5AB]/70" />
                    <div className="absolute inset-y-0 right-1 w-0.5 border-l border-dashed border-[#F3E5AB]/70" />
                  </div>

                  {/* Royal Seal (Center) with Intuitive Tap/Unfurl Affordance */}
                  <div className="relative z-20 flex flex-col items-center group-hover:scale-105 transition-transform duration-500">
                    {/* Pulsing Gold Halo Beacon Ring */}
                    <div className="absolute -inset-3 rounded-full bg-[#D4AF37]/30 animate-ping pointer-events-none" />
                    <div className="absolute -inset-1.5 rounded-full border border-[#D4AF37]/60 pointer-events-none" />

                    <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden shadow-xl flex items-center justify-center border-4 border-white relative z-10">
                      <img
                        src="/images/logo.png"
                        alt="Royal Wedding Logo Seal"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Floating Ivory-Gold Callout Badge */}
                    <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FAF7F2]/95 border border-[#D4AF37]/70 shadow-sm text-[9.5px] sm:text-xs font-editorial uppercase tracking-[0.12em] sm:tracking-[0.22em] font-bold text-[#8E0E16] group-hover:bg-[#8E0E16] group-hover:text-white transition-all duration-300 whitespace-nowrap">
                      <span>✦</span>
                      <span>TAP TO UNFURL NIMANTRAN</span>
                      <span>✦</span>
                    </div>
                  </div>
                </div>

                {/* Bottom Scroll Rod */}
                <ScrollRod isBottom />
              </motion.div>
            </motion.div>
          ) : (
            /* UNFURLED STATE (The Open Scroll — 100% CARD-LESS) */
            <AnimatePresence>
              <div className="w-full flex flex-col items-center">
                {/* Top Scroll Rod */}
                <motion.div
                  initial={{ y: -10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="w-full"
                >
                  <ScrollRod />
                </motion.div>

                {/* Unfurling Parchment Paper Body (Longer Regal Length) */}
                <motion.div
                  initial={{ scaleY: 0, opacity: 0.7 }}
                  animate={{ scaleY: 1, opacity: 1 }}
                  exit={{ scaleY: 0, opacity: 0 }}
                  transition={{
                    duration: 0.9,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={{ transformOrigin: "top center" }}
                  className="w-[90%] sm:w-[94%] md:w-[96%] relative bg-gradient-to-b from-[#FBF8F2] via-[#FAF6EF] to-[#F5EFE6] border-x-2 border-[#D4AF37]/50 shadow-[0_20px_50px_rgba(0,0,0,0.22)] py-12 sm:py-24 md:py-28 px-7 sm:px-14 my-[-2px] z-10 text-[#2E2438] overflow-hidden min-h-[700px] sm:min-h-[1020px] flex flex-col justify-between"
                >
                  {/* Authentic Subtle Parchment Texture & Deckle Border */}
                  <div className="absolute inset-2 sm:inset-5 border-2 border-[#C58F64]/40 rounded-sm pointer-events-none" />
                  <div className="absolute inset-3.5 sm:inset-7 border border-[#C58F64]/20 rounded-sm pointer-events-none" />

                  {/* Corner Ornaments */}
                  <div className="absolute top-3 left-3 sm:top-5 sm:left-5 w-4 h-4 border-t-2 border-l-2 border-[#B0542C]" />
                  <div className="absolute top-3 right-3 sm:top-5 sm:right-5 w-4 h-4 border-t-2 border-r-2 border-[#B0542C]" />
                  <div className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 w-4 h-4 border-b-2 border-l-2 border-[#B0542C]" />
                  <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 w-4 h-4 border-b-2 border-r-2 border-[#B0542C]" />

                  {/* Inner Content - Fades up gently as the scroll unrolls */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35, duration: 0.8 }}
                    className="relative z-10 flex flex-col items-center"
                  >
                    {/* Sanskrit Auspicious Shloka */}
                    <p className="font-marathi text-xs sm:text-sm tracking-normal text-[#8E0E16] uppercase font-bold mb-1">
                      ॥ श्री गणेशाय नमः ॥
                    </p>
                    <p className="font-marathi text-xs sm:text-sm tracking-normal text-[#8F5A62] mb-7 sm:mb-9 max-w-md font-bold">
                      वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ । निर्विघ्नं कुरु मे देव
                      सर्वकार्येषु सर्वदा ॥
                    </p>

                    {/* Royal Hallmark Crest (Clickable to Enlarge) */}
                    <div className="flex justify-center mb-7 sm:mb-9">
                      <button
                        type="button"
                        onClick={() => setIsLogoEnlarged(true)}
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

                    {/* Couple Calligraphy */}
                    <div className="my-3 sm:my-5 text-center w-full">
                      <h4
                        className={`text-[clamp(1.35rem,6.2vw,2rem)] sm:text-5xl lg:text-6xl leading-tight whitespace-nowrap transition-all duration-300 ${
                          farmanCoupleFont === 'atavian'
                            ? 'font-bold tracking-[0.06em]'
                            : farmanCoupleFont === 'cinzel'
                            ? 'font-cinzel font-bold tracking-[0.10em] sm:tracking-[0.14em]'
                            : farmanCoupleFont === 'cormorant'
                            ? 'font-editorial font-bold tracking-[0.08em] sm:tracking-[0.10em]'
                            : farmanCoupleFont === 'script'
                            ? 'font-script text-[clamp(1.9rem,8.5vw,2.75rem)] sm:text-6xl lg:text-7xl font-normal tracking-normal'
                            : farmanCoupleFont === 'rozha'
                            ? 'font-bold tracking-[0.03em] sm:tracking-[0.04em]'
                            : 'font-royal-custom font-bold tracking-[0.06em] sm:tracking-[0.08em]'
                        }`}
                        style={
                          farmanCoupleFont === 'atavian'
                            ? { fontFamily: "'Atavian', 'Bodoni Moda', serif" }
                            : farmanCoupleFont === 'rozha'
                            ? { fontFamily: "'Rozha One', serif" }
                            : undefined
                        }
                      >
                        {farmanCoupleFont === 'script' ? (
                          <>
                            <span className="text-[#8E0E16]">Anushka</span>
                            <span className="mx-1.5 sm:mx-3 text-[#D4AF37] font-script text-[clamp(1.9rem,8.5vw,2.75rem)] sm:text-6xl lg:text-7xl font-normal">
                              &amp;
                            </span>
                            <span className="text-[#8E0E16]">Yash</span>
                          </>
                        ) : (
                          <>
                            <span className="text-[#8E0E16]">ANUSHKA</span>
                            <span
                              className={`mx-1.5 sm:mx-3 text-[#D4AF37] ${
                                farmanCoupleFont === 'cormorant'
                                  ? 'font-editorial italic text-[clamp(1.4rem,6.2vw,2rem)] sm:text-5xl lg:text-6xl font-semibold'
                                  : 'font-script text-[clamp(1.75rem,7.8vw,2.5rem)] sm:text-6xl lg:text-7xl font-normal'
                              }`}
                            >
                              &amp;
                            </span>
                            <span className="text-[#8E0E16]">YASH</span>
                          </>
                        )}
                      </h4>
                      <div className="inline-flex items-center gap-2 mt-2">
                        <span className="text-xs normal-case tracking-widest text-[#9A6C20] font-bold hashtag-brand">
                          #AnushKaYash
                        </span>
                        <span className="text-[#D4AF37]">&bull;</span>
                        <span className="text-xs normal-case tracking-widest text-[#8E0E16] font-bold hashtag-brand">
                          #2states
                        </span>
                      </div>
                    </div>

                    {/* Elder Invocation */}
                    <p className="font-editorial text-[#342226] text-sm sm:text-base leading-relaxed max-w-xl my-5 sm:my-7 font-normal">
                      With the auspicious blessings of our elders and the
                      almighty, the families cordially request the honour of
                      your presence and warm blessings to celebrate our holy
                      union.
                    </p>

                    {/* ── DUAL PARIVAAR FOLIO DIRECTLY INSIDE NIMANTRAN PATRIKA (ZERO CARDS) ── */}
                    <div className="w-full my-8 sm:my-10 py-7 sm:py-9 border-y border-[#D4AF37]/40 relative">
                      {/* Center vertical hairline for desktop */}
                      <div className="hidden md:block absolute left-1/2 top-4 bottom-4 w-[1px] bg-gradient-to-b from-transparent via-[#D4AF37]/50 to-transparent transform -translate-x-1/2" />

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6 lg:gap-8 xl:gap-10 text-center">
                        {/* Verma Parivar (Delhi) */}
                        <div className="space-y-4 text-center">
                          <div className="space-y-1">
                            <h5 className="font-editorial text-xl sm:text-2xl font-semibold text-[#2E1015]">
                              Verma Parivar
                            </h5>
                            <span className="text-[11px] sm:text-xs uppercase tracking-[0.24em] font-bold text-[#8E0E16] block">
                              Delhi
                            </span>
                          </div>
                          <div className="text-xs sm:text-sm text-[#5A4540] font-editorial space-y-3 pt-1">
                            <div>
                              <div className="font-semibold text-[#2E1015] text-[12.5px] sm:text-sm md:text-[13px] lg:text-[13.5px] xl:text-[15px] sm:whitespace-nowrap">
                                K. L. Verma and Shakuntala Devi
                              </div>
                              <div className="text-[11px] sm:text-xs text-[#9A6C20] italic mt-0.5">
                                (Grandparents)
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-[#2E1015] text-sm sm:text-base sm:whitespace-nowrap">
                                G. K. Verma and Rajni Verma
                              </div>
                              <div className="text-[11px] sm:text-xs text-[#9A6C20] italic mt-0.5">
                                (Parents)
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-[#2E1015] text-sm sm:text-base sm:whitespace-nowrap">
                                Ayush Verma and Aditi Kumar
                              </div>
                              <div className="text-[11px] sm:text-xs text-[#9A6C20] italic mt-0.5">
                                (Brother and Sister in Law)
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Biyani Parivar (Nanded) */}
                        <div className="space-y-4 text-center pt-6 md:pt-0 border-t md:border-t-0 border-[#D4AF37]/25">
                          <div className="space-y-1">
                            <h5 className="font-editorial text-xl sm:text-2xl font-semibold text-[#2E1015]">
                              Biyani Parivar
                            </h5>
                            <span className="text-[11px] sm:text-xs uppercase tracking-[0.24em] font-bold text-[#8E0E16] block">
                              Nanded
                            </span>
                          </div>
                          <div className="text-xs sm:text-sm text-[#5A4540] font-editorial space-y-3 pt-1">
                            <div>
                              <div className="font-semibold text-[#2E1015] text-[12.5px] sm:text-sm md:text-[13px] lg:text-[13.5px] xl:text-[15px] sm:whitespace-nowrap">
                                Madan Lal Biyani and Kachri Bai Biyani
                              </div>
                              <div className="text-[11px] sm:text-xs text-[#9A6C20] italic mt-0.5">
                                (Grandparents)
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-[#2E1015] text-sm sm:text-base sm:whitespace-nowrap">
                                Jugalkishor Biyani and Meena Biyani
                              </div>
                              <div className="text-[11px] sm:text-xs text-[#9A6C20] italic mt-0.5">
                                (Parents)
                              </div>
                            </div>
                            <div>
                              <div className="font-semibold text-[#2E1015] text-sm sm:text-base sm:whitespace-nowrap">
                                Siddhi Biyani
                              </div>
                              <div className="text-[11px] sm:text-xs text-[#9A6C20] italic mt-0.5">
                                (Sister)
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Venue & Dates Banner (CARD-LESS) */}
                    <div className="w-full pt-6 pb-2 text-center">
                      <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 text-[#2E1015] text-sm sm:text-base font-semibold mb-1">
                        <MapPin className="w-4 h-4 text-[#8E0E16] shrink-0" />
                        <span className="font-editorial">
                          Touchwood Bliss, Igatpuri, Maharashtra
                        </span>
                      </div>
                      <p className="font-editorial text-xs sm:text-sm uppercase tracking-[0.14em] sm:tracking-[0.24em] text-[#8E0E16] font-bold">
                        JANUARY 31 &ndash; FEBRUARY 3, 2027
                      </p>
                    </div>
                  </motion.div>
                </motion.div>

                {/* Bottom Scroll Rod */}
                <motion.div
                  initial={{ y: -20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full"
                >
                  <ScrollRod isBottom />
                </motion.div>

                {/* Subtle Re-roll Option */}
                <div className="mt-5 flex justify-center">
                  <button
                    type="button"
                    onClick={() => setIsUnfurled(false)}
                    className="font-editorial text-[11px] sm:text-xs uppercase tracking-[0.24em] font-semibold text-[#8E0E16]/75 hover:text-[#8E0E16] hover:underline transition-colors cursor-pointer py-1"
                  >
                    &uarr; Roll Scroll Up
                  </button>
                </div>
              </div>
            </AnimatePresence>
          )}
        </div>
      </div>

      {/* Enlarged Crest Lightbox Modal */}
      <AnimatePresence>
        {isLogoEnlarged && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsLogoEnlarged(false)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1222]/80 backdrop-blur-md cursor-zoom-out"
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.85, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-lg w-full p-4 sm:p-8 flex flex-col items-center"
            >
              {/* Close button */}
              <button
                type="button"
                onClick={() => setIsLogoEnlarged(false)}
                className="absolute top-2 right-2 sm:top-4 sm:right-4 p-2.5 rounded-full bg-white/90 hover:bg-white text-[#1A1222] shadow-xl hover:scale-105 active:scale-95 transition-all cursor-pointer z-10"
                title="Close"
              >
                <X className="w-5 h-5" />
              </button>

              {/* High-res Crest Display */}
              <div className="relative rounded-full border-4 border-white shadow-2xl overflow-hidden">
                <img
                  src="/images/logo.png"
                  alt="Anushka & Yash Royal Logo - Enlarged"
                  className="w-[min(70vw,16rem)] h-[min(70vw,16rem)] sm:w-80 sm:h-80 md:w-96 md:h-96 object-cover"
                />
              </div>

              <p
                className="font-serif-custom text-white text-sm sm:text-base tracking-[0.2em] uppercase mt-6 font-semibold text-center"
                style={{ textShadow: "0 2px 8px rgba(0,0,0,0.8)" }}
              >
                Anushka &amp; Yash &middot; Royal Wedding Crest
              </p>
              <p className="font-serif-custom text-white/70 text-xs tracking-wider mt-1 text-center">
                Tap anywhere outside to close
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
