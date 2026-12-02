import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { audioSynth } from "../utils/audioSynth";
import { MountainBackdrop } from "./MountainBackdrop";
import { BotanicalWeaving } from "./BotanicalWeaving";

interface HeroProps {
  onEnter?: () => void;
  hasUnveiled?: boolean;
  onUnveil?: () => void;
}

const toDevanagari = (num: number | string): string => {
  const devanagariDigits = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];
  return String(num).replace(
    /[0-9]/g,
    (d) => devanagariDigits[parseInt(d, 10)],
  );
};

export const Hero: React.FC<HeroProps> = ({
  onEnter: _onEnter,
  hasUnveiled = false,
  onUnveil,
}) => {
  const [curtainRevealed, setCurtainRevealed] = useState(hasUnveiled);
  const [showCurtain, setShowCurtain] = useState(!hasUnveiled);
  const targetDate = new Date("2027-02-02T10:00:00+05:30").getTime();
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Hero Proclamation Header Theme
  const [heroHeaderTheme, setHeroHeaderTheme] = useState<string>(() => {
    try {
      return (
        localStorage.getItem("hero_header_theme") || "hero1-mountain-watermark"
      );
    } catch {
      return "hero1-mountain-watermark";
    }
  });

  useEffect(() => {
    const onStorage = () => {
      try {
        const savedHero = localStorage.getItem("hero_header_theme");
        if (savedHero) {
          setHeroHeaderTheme(savedHero);
        }
      } catch (e) {}
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const isRevealing = useRef(hasUnveiled);

  const handleUnveil = () => {
    if (curtainRevealed || isRevealing.current) return;
    isRevealing.current = true;
    setCurtainRevealed(true);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });

    // Play background wedding music on unveil unless user explicitly muted it
    audioSynth.start(false).catch((err) => console.warn("Audio play:", err));

    setTimeout(() => {
      setShowCurtain(false);
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      if (onUnveil) onUnveil();
    }, 1400);
  };

  // Lock background scroll completely until curtain is fully removed
  useEffect(() => {
    if (showCurtain) {
      const prevBodyOverflow = document.body.style.overflow;
      const prevHtmlOverflow = document.documentElement.style.overflow;
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      window.scrollTo(0, 0);

      return () => {
        document.body.style.overflow = prevBodyOverflow;
        document.documentElement.style.overflow = prevHtmlOverflow;
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      };
    }
  }, [showCurtain]);

  // Handle wheel, touch swipe, and keyboard gestures to unveil without scrolling background
  useEffect(() => {
    if (!showCurtain) return;

    let touchStartY = 0;

    const onWheel = (e: WheelEvent) => {
      // Intercept and prevent the browser from scrolling the background website
      e.preventDefault();

      if (isRevealing.current || curtainRevealed) return;
      if (Math.abs(e.deltaY) > 8 || Math.abs(e.deltaX) > 8) {
        handleUnveil();
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      // Prevent mobile drag / background scroll bounce
      if (e.cancelable) {
        e.preventDefault();
      }
      if (isRevealing.current || curtainRevealed) return;
      if (e.touches.length > 0) {
        const deltaY = Math.abs(e.touches[0].clientY - touchStartY);
        if (deltaY > 15) {
          handleUnveil();
        }
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (["Space", "ArrowDown", "PageDown", "Enter"].includes(e.code)) {
        e.preventDefault();
        handleUnveil();
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [showCurtain, curtainRevealed]);

  const handleCurtainTouchEnd = () => {
    if (!audioSynth.getIsPlaying() && !audioSynth.getIsMuted()) {
      audioSynth.start(false).catch(() => {});
    }
    handleUnveil();
  };

  useEffect(() => {
    const calc = () => {
      const diff = targetDate - Date.now();
      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / 86400000),
          hours: Math.floor((diff / 3600000) % 24),
          minutes: Math.floor((diff / 60000) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    };
    calc();
    const t = setInterval(calc, 1000);
    return () => clearInterval(t);
  }, [targetDate]);

  const stagger: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 0.3 } },
  };
  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: "easeOut" as const },
    },
  };

  // Ultra-smooth physical easing curve
  const curtainTransition = {
    duration: 1.4,
    ease: [0.16, 1, 0.3, 1] as const,
  };

  return (
    <section className="relative w-full flex flex-col items-center text-center overflow-x-hidden overflow-y-visible">
      {/* ── Mountain Background (Transparent, subtle, Yumisani aesthetic) ── */}
      <MountainBackdrop />

      {/* ── Curtain Reveal Overlay ── */}
      <AnimatePresence>
        {showCurtain && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6 }}
            onClick={handleUnveil}
            onTouchEnd={handleCurtainTouchEnd}
            role="button"
            tabIndex={0}
            aria-label="Click or tap anywhere to unveil the wedding celebration"
            className="fixed inset-0 z-[100] bg-[#EFE8DD] pointer-events-auto overflow-hidden h-[100dvh] w-full touch-none select-none cursor-pointer overscroll-none"
          >
            {/* Left Division — Maharashtra Heritage */}
            <motion.div
              initial={{ x: 0 }}
              animate={curtainRevealed ? { x: "-102%" } : { x: 0 }}
              transition={curtainTransition}
              className="curtain-half-left"
            >
              <picture className="w-full h-full">
                <source
                  media="(max-width: 767px)"
                  srcSet="/images/landing_background_mobile.webp"
                />
                <img
                  src="/images/landing_background.webp"
                  alt=""
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover select-none pointer-events-none"
                />
              </picture>
            </motion.div>

            {/* Right Division — Delhi Heritage */}
            <motion.div
              initial={{ x: 0 }}
              animate={curtainRevealed ? { x: "102%" } : { x: 0 }}
              transition={curtainTransition}
              className="curtain-half-right"
            >
              <picture className="w-full h-full">
                <source
                  media="(max-width: 767px)"
                  srcSet="/images/landing_background_mobile.webp"
                />
                <img
                  src="/images/landing_background.webp"
                  alt=""
                  decoding="async"
                  fetchPriority="high"
                  className="w-full h-full object-cover select-none pointer-events-none"
                />
              </picture>
            </motion.div>

            {/* Center — merging names, couple figures, and tagline (matching reference proportions) */}
            <motion.div
              animate={
                curtainRevealed
                  ? { opacity: 0, scale: 0.94 }
                  : { opacity: 1, scale: 1 }
              }
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 pointer-events-none z-20 flex flex-col items-center justify-center"
            >
              {/* Couple Figure — perfectly centered on desktop, slightly raised on short phones for bottom title clearance */}
              <div className="absolute top-[45%] sm:top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center justify-center">
                {/* Ambient radiant glow behind the couple */}
                <div
                  className="absolute w-[320px] h-[320px] sm:w-[500px] sm:h-[500px] lg:w-[440px] lg:h-[440px] rounded-full animate-breathe pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle, rgba(255, 235, 215, 0.35) 0%, rgba(230, 189, 112, 0.18) 45%, transparent 70%)",
                  }}
                />

                {/* ── Couple Figure (scaled appropriately on laptop) ── */}
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 1.2, delay: 0.1, ease: "easeOut" }}
                  className="relative flex flex-col items-center justify-center pointer-events-none shrink-0"
                >
                  {/* Soft warm champagne gold backlight glow */}
                  <div className="absolute -inset-6 sm:-inset-8 bg-gradient-to-r from-[#E6BD70]/25 via-[#FDE047]/30 to-[#D47B50]/25 rounded-full blur-2xl sm:blur-3xl opacity-75 animate-pulse" />

                  <picture>
                    <source
                      media="(max-width: 767px)"
                      srcSet="/images/couple_mobile.webp"
                    />
                    <img
                      src="/images/couple_transparent.webp"
                      alt="Anushka & Yash"
                      decoding="async"
                      fetchPriority="high"
                      className="relative z-10 h-[min(34vh,280px)] sm:h-[44vh] md:h-[40vh] lg:h-[38vh] max-h-[420px] w-auto object-contain filter drop-shadow-[0_12px_28px_rgba(0,0,0,0.32)]"
                    />
                  </picture>
                </motion.div>

                {/* Names & Tagline — anchored below couple lehenga, moved SLIGHTLY LOWER */}
                <div className="absolute top-full pt-3 sm:pt-5 lg:pt-6 flex flex-col items-center justify-center whitespace-nowrap w-max max-w-[94vw]">
                  {/* Names: AnushKaYash — styled in the same grand Hindi-English editorial way */}
                  <div className="relative flex items-center justify-center flex-nowrap max-w-full overflow-visible shrink-0">
                    <motion.div
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{
                        duration: 1.4,
                        ease: "easeOut",
                        delay: 0.2,
                      }}
                      className="inline-flex items-baseline"
                    >
                      <h1 className="font-editorial tracking-[0.02em] font-bold leading-none select-none text-[clamp(2.35rem,11.2vw,3.3rem)] sm:text-6xl md:text-7xl lg:text-[5.8rem] xl:text-[6.8rem] drop-shadow-xs">
                        <span className="text-royal-crimson">Anush</span>
                        <span className="text-royal-gold mx-0.5 sm:mx-1">
                          Ka
                        </span>
                        <span className="text-royal-crimson">Yash</span>
                      </h1>
                    </motion.div>
                  </div>

                  {/* Hindi & English subtitle matching rest of headings — reduced size */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.8, duration: 1.0 }}
                    className="flex items-center justify-center gap-2 sm:gap-3 mt-2 sm:mt-2.5 shrink-0"
                  >
                    <span className="w-4 sm:w-8 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-[#D4AF37]" />
                    <p className="font-editorial text-[10px] sm:text-xs md:text-xs tracking-[0.16em] sm:tracking-[0.22em] uppercase font-bold text-[#764309] inline-flex items-center">
                      <span>TWO STATES &bull; ONE LOVE</span>
                    </p>
                    <span className="w-4 sm:w-8 h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37]/70 to-[#D4AF37]" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── SCREEN 1: Royal Announcement & Astrolabe Countdown (Strictly 100dvh Initial Screen) ── */}
      <div className="relative z-10 w-full min-h-[100dvh] flex flex-col justify-center items-center px-3 sm:px-6 py-8 sm:py-12">
        <motion.div
          variants={stagger}
          initial="hidden"
          animate="show"
          className="w-full max-w-[96vw] md:max-w-2xl lg:max-w-4xl xl:max-w-5xl mx-auto flex flex-col items-center my-auto"
        >
          {/* ── HERO PROCLAMATION HEADER ARCHITECTURES (4 OPTIONS) ── */}
          {heroHeaderTheme === "hero2-archival-cameo" ? (
            /* Option B: Archival Cameo Medallion & Shirorekha Calligraphy */
            <div className="flex flex-col items-center justify-center w-full my-auto">
              {/* Cameo Seal Medallion */}
              <motion.div variants={fadeUp} className="mb-2">
                <div className="w-12 h-12 rounded-full border-2 border-[#D4AF37] bg-white/80 shadow-md flex items-center justify-center text-[#8E0E16] text-xl font-bold">
                  🪷
                </div>
              </motion.div>
              {/* Continuous Shirorekha Calligraphy */}
              <motion.div variants={fadeUp} className="mb-1 text-center">
                <span className="font-marathi text-xs sm:text-sm tracking-[0.25em] text-[#9A6C20] font-bold block">
                  ॥ श्री गणेशाय नमः &bull; अखंड सौभाग्यवती भव ॥
                </span>
              </motion.div>
              {/* Names */}
              <motion.div
                variants={fadeUp}
                className="flex flex-nowrap whitespace-nowrap items-center justify-center mb-2 w-full overflow-hidden"
              >
                <h1 className="font-editorial tracking-[0.02em] font-bold leading-none shrink-0 text-[clamp(2.5rem,12vw,3.75rem)] sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-[7.6rem] text-[#8E0E16]">
                  <span>Anush</span>
                  <span className="text-[#D4AF37] mx-0.5 sm:mx-1 font-serif">
                    Ka
                  </span>
                  <span>Yash</span>
                </h1>
              </motion.div>
            </div>
          ) : heroHeaderTheme === "hero3-jharokha-crest" ? (
            /* Option C: Rajputana Jharokha Arch Crest & Muhurat Ribbon */
            <div className="flex flex-col items-center justify-center w-full my-auto">
              {/* Muhurat Ribbon Kicker */}
              <motion.div variants={fadeUp} className="mb-2">
                <div className="px-4 py-1 rounded-full bg-[#8E0E16]/10 border border-[#D4AF37]/70 text-[#8E0E16] font-marathi font-bold text-xs sm:text-sm tracking-wider shadow-xs">
                  ॥ कुल परम्परा &bull; पावन विवाह मुहूर्त ॥
                </div>
              </motion.div>
              {/* Names */}
              <motion.div
                variants={fadeUp}
                className="flex flex-nowrap whitespace-nowrap items-center justify-center mb-1.5 w-full overflow-hidden"
              >
                <h1 className="font-editorial tracking-[0.02em] font-bold leading-none shrink-0 text-[clamp(2.5rem,12vw,3.75rem)] sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-[7.6rem] text-[#8E0E16]">
                  <span>Anush</span>
                  <span className="text-[#D4AF37] mx-0.5 sm:mx-1 font-serif">
                    Ka
                  </span>
                  <span>Yash</span>
                </h1>
              </motion.div>
              {/* Flanked Sanskrit Divider */}
              <motion.div
                variants={fadeUp}
                className="flex items-center justify-center gap-3 mb-2"
              >
                <span className="w-8 sm:w-16 h-[1px] bg-[#D4AF37]" />
                <p className="font-marathi text-xs sm:text-sm font-bold text-[#9A6C20]">
                  ॥ शुभमंगल सावधान ॥
                </p>
                <span className="w-8 sm:w-16 h-[1px] bg-[#D4AF37]" />
              </motion.div>
            </div>
          ) : heroHeaderTheme === "hero4-astrolabe-meridian" ? (
            /* Option D: Astrolabe Meridian & Floating Celestial Monolith */
            <div className="flex flex-col items-center justify-center w-full my-auto">
              {/* Astrolabe Meridian Kicker */}
              <motion.div variants={fadeUp} className="mb-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/70 border border-[#D4AF37]/60 shadow-xs">
                  <span className="font-mono text-[10px] tracking-widest text-[#705851] uppercase font-bold">
                    SACRED PROCLAMATION
                  </span>
                </div>
              </motion.div>
              {/* Names */}
              <motion.div
                variants={fadeUp}
                className="flex flex-nowrap whitespace-nowrap items-center justify-center mb-2 w-full overflow-hidden"
              >
                <h1 className="font-editorial tracking-[0.02em] font-bold leading-none shrink-0 text-[clamp(2.5rem,12vw,3.75rem)] sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-[7.6rem] text-[#8E0E16]">
                  <span>Anush</span>
                  <span className="text-[#D4AF37] mx-0.5 sm:mx-1 font-serif">
                    Ka
                  </span>
                  <span>Yash</span>
                </h1>
              </motion.div>
            </div>
          ) : (
            /* Option A: Layered Editorial Heading */
            <div className="relative text-center w-full overflow-visible select-none my-1">
              {/* Layer 1: Auspicious Kicker Badge */}
              <motion.div
                variants={fadeUp}
                className="relative z-10 flex items-center justify-center mb-1.5 sm:mb-2"
              >
                <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#FAF7F2]/90 backdrop-blur-xs px-3 sm:px-3.5 py-1 rounded-full border border-[#D4AF37]/50 shadow-2xs max-w-full">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8E0E16] shrink-0" />
                  <span className="font-editorial text-[8.5px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.28em] font-bold text-[#9A6C20] inline-flex items-center">
                    <span className="font-marathi tracking-normal font-bold mr-1 sm:mr-1.5 text-[11px] sm:text-xs text-[#8E0E16]">
                      ॥ श्री गणेशाय नमः ॥
                    </span>
                    <span>&middot; THE SACRED UNION</span>
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] shrink-0" />
                </div>
              </motion.div>

              {/* Layer 3: Grand Headline AnushKaYash (Magnified Scale) */}
              <motion.div
                variants={fadeUp}
                className="relative z-10 flex flex-nowrap whitespace-nowrap items-center justify-center w-full overflow-visible"
              >
                <h1 className="font-editorial tracking-[0.02em] font-bold leading-none shrink-0 text-[clamp(2.5rem,12vw,3.75rem)] sm:text-7xl md:text-8xl lg:text-[6.5rem] xl:text-[7.6rem] 2xl:text-[8.2rem] select-none drop-shadow-xs">
                  <span className="text-[#8E0E16]">Anush</span>
                  <span className="text-[#D4AF37] mx-0.5 sm:mx-1 font-serif font-bold">
                    Ka
                  </span>
                  <span className="text-[#8E0E16]">Yash</span>
                </h1>
              </motion.div>

              {/* Hindi subtitle flanked by golden divider lines */}
              <motion.div
                variants={fadeUp}
                className="relative z-10 flex items-center justify-center gap-2.5 sm:gap-4 mt-2 sm:mt-2.5"
              >
                <span className="w-6 sm:w-14 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/70 to-[#D4AF37]" />
                <p className="font-editorial text-[10px] sm:text-xs tracking-[0.26em] uppercase font-bold text-[#941B26] inline-flex items-center">
                  <span className="font-marathi tracking-normal font-bold text-xs sm:text-sm text-[#8E0E16]">
                    ॥ शुभमंगल सावधान ॥
                  </span>
                </p>
                <span className="w-6 sm:w-14 h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37]/70 to-[#D4AF37]" />
              </motion.div>
            </div>
          )}

          {/* ── CELESTIAL ASTROLABE & CALIPER MONOLITH FUSED COUNTDOWN (100% CARD-LESS) ── */}
          <motion.div
            variants={fadeUp}
            className="my-3 sm:my-5 relative flex flex-col items-center justify-center select-none w-full"
          >
            {/* Celestial Astrolabe Rotating Ring Container */}
            <div className="relative flex items-center justify-center w-full max-w-2xl py-3 sm:py-5 px-2 sm:px-6">
              {/* Animated Rotating Astrolabe Orbit Ring */}
              <div className="astrolabe-orbit-ring hidden sm:block">
                <div className="astrolabe-orbit-node" />
              </div>

              {/* Inner Concentric Celestial Meridian Dashed Ring */}
              <div
                className="absolute inset-1 sm:inset-2 border border-dashed border-[#E5CF8E]/30 rounded-full pointer-events-none hidden sm:block"
                style={{
                  animation: "astrolabe-orbit 75s linear infinite reverse",
                }}
              />

              {/* Ambient Warm Golden Backlight Glow */}
              <div className="absolute inset-0 bg-radial from-[#FCE7B2]/30 via-[#FDF8EE]/20 to-transparent blur-2xl pointer-events-none" />

              {/* Caliper Monolith Numerals Grid (High Contrast & Legible over Mountain Crags) */}
              <div className="relative z-10 w-full grid grid-cols-4 items-center">
                {/* COL 1: DAYS */}
                <div className="flex flex-col items-center relative px-0.5 sm:px-3">
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 sm:-top-4 left-1/2 -translate-x-1/2 font-marathi font-bold text-4xl sm:text-6xl md:text-7xl text-[#941B26]/[0.10] select-none pointer-events-none tracking-normal leading-none"
                  >
                    {toDevanagari(timeLeft.days)}
                  </span>
                  <span
                    className="font-numeral text-[2.15rem] sm:text-5xl md:text-6xl font-bold text-[#7A0C14] z-10 leading-none"
                    style={{
                      fontFeatureSettings: '"lnum" 1, "tnum" 1',
                      textShadow:
                        "0 1px 4px rgba(255, 255, 255, 0.98), 0 0 16px rgba(255, 250, 240, 0.95)",
                    }}
                  >
                    {String(timeLeft.days).padStart(2, "0")}
                  </span>
                  <span
                    className="text-[7px] sm:text-[9px] font-mono tracking-[0.08em] sm:tracking-[0.20em] uppercase text-[#7A0C14] font-bold mt-2 sm:mt-2.5 z-10 flex items-center gap-0.5 sm:gap-1 whitespace-nowrap"
                    style={{
                      textShadow: "0 1px 3px rgba(255, 255, 255, 0.95)",
                    }}
                  >
                    <span>DAYS</span>
                    <span className="w-1 h-1 rounded-full bg-[#D4AF37]" />
                    <span className="font-marathi text-[8px] sm:text-[9.5px] font-bold normal-case text-[#8E0E16]">
                      दिवस
                    </span>
                  </span>
                </div>

                {/* COL 2: HOURS */}
                <div className="flex flex-col items-center relative px-0.5 sm:px-3 border-l border-[#D4AF37]/45">
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 sm:-top-4 left-1/2 -translate-x-1/2 font-marathi font-bold text-4xl sm:text-6xl md:text-7xl text-[#941B26]/[0.09] select-none pointer-events-none tracking-normal leading-none"
                  >
                    {toDevanagari(String(timeLeft.hours).padStart(2, "0"))}
                  </span>
                  <span
                    className="font-numeral text-[2.15rem] sm:text-5xl md:text-6xl font-bold text-[#1F0E12] z-10 leading-none"
                    style={{
                      fontFeatureSettings: '"lnum" 1, "tnum" 1',
                      textShadow:
                        "0 1px 4px rgba(255, 255, 255, 0.98), 0 0 16px rgba(255, 250, 240, 0.95)",
                    }}
                  >
                    {String(timeLeft.hours).padStart(2, "0")}
                  </span>
                  <span
                    className="text-[7px] sm:text-[9px] font-mono tracking-[0.08em] sm:tracking-[0.20em] uppercase text-[#1F0E12] font-bold mt-2 sm:mt-2.5 z-10 flex items-center gap-0.5 sm:gap-1 whitespace-nowrap"
                    style={{
                      textShadow: "0 1px 3px rgba(255, 255, 255, 0.95)",
                    }}
                  >
                    <span>HOURS</span>
                    <span className="w-1 h-1 rounded-full bg-[#D4AF37]" />
                    <span className="font-marathi text-[8px] sm:text-[9.5px] font-bold normal-case text-[#8E0E16]">
                      घण्टा
                    </span>
                  </span>
                </div>

                {/* COL 3: MINUTES */}
                <div className="flex flex-col items-center relative px-0.5 sm:px-3 border-l border-[#D4AF37]/45">
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 sm:-top-4 left-1/2 -translate-x-1/2 font-marathi font-bold text-4xl sm:text-6xl md:text-7xl text-[#941B26]/[0.09] select-none pointer-events-none tracking-normal leading-none"
                  >
                    {toDevanagari(String(timeLeft.minutes).padStart(2, "0"))}
                  </span>
                  <span
                    className="font-numeral text-[2.15rem] sm:text-5xl md:text-6xl font-bold text-[#1F0E12] z-10 leading-none"
                    style={{
                      fontFeatureSettings: '"lnum" 1, "tnum" 1',
                      textShadow:
                        "0 1px 4px rgba(255, 255, 255, 0.98), 0 0 16px rgba(255, 250, 240, 0.95)",
                    }}
                  >
                    {String(timeLeft.minutes).padStart(2, "0")}
                  </span>
                  <span
                    className="text-[7px] sm:text-[9px] font-mono tracking-[0.08em] sm:tracking-[0.20em] uppercase text-[#1F0E12] font-bold mt-2 sm:mt-2.5 z-10 flex items-center gap-0.5 sm:gap-1 whitespace-nowrap"
                    style={{
                      textShadow: "0 1px 3px rgba(255, 255, 255, 0.95)",
                    }}
                  >
                    <span>MINS</span>
                    <span className="w-1 h-1 rounded-full bg-[#D4AF37]" />
                    <span className="font-marathi text-[8px] sm:text-[9.5px] font-bold normal-case text-[#8E0E16]">
                      कला
                    </span>
                  </span>
                </div>

                {/* COL 4: SECONDS */}
                <div className="flex flex-col items-center relative px-0.5 sm:px-3 border-l border-[#D4AF37]/45">
                  <span
                    aria-hidden="true"
                    className="absolute -top-2 sm:-top-4 left-1/2 -translate-x-1/2 font-marathi font-bold text-4xl sm:text-6xl md:text-7xl text-[#941B26]/[0.09] select-none pointer-events-none tracking-normal leading-none"
                  >
                    {toDevanagari(String(timeLeft.seconds).padStart(2, "0"))}
                  </span>
                  <span
                    className="font-numeral text-[2.15rem] sm:text-5xl md:text-6xl font-bold text-[#9E7422] z-10 leading-none"
                    style={{
                      fontFeatureSettings: '"lnum" 1, "tnum" 1',
                      textShadow:
                        "0 1px 4px rgba(255, 255, 255, 0.98), 0 0 16px rgba(255, 250, 240, 0.95)",
                    }}
                  >
                    {String(timeLeft.seconds).padStart(2, "0")}
                  </span>
                  <span
                    className="text-[7px] sm:text-[9px] font-mono tracking-[0.08em] sm:tracking-[0.20em] uppercase text-[#9E7422] font-bold mt-2 sm:mt-2.5 z-10 flex items-center gap-0.5 sm:gap-1 whitespace-nowrap"
                    style={{
                      textShadow: "0 1px 3px rgba(255, 255, 255, 0.95)",
                    }}
                  >
                    <span>SECS</span>
                    <span className="w-1 h-1 rounded-full bg-[#8E0E16]" />
                    <span className="font-marathi text-[8px] sm:text-[9.5px] font-bold normal-case text-[#8E0E16]">
                      विकला
                    </span>
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* ── Wedding Date & Location (Centered Below Countdown) ── */}
          <motion.div
            variants={fadeUp}
            className="mt-3 sm:mt-5 text-center flex flex-col items-center justify-center gap-1.5 relative z-10 select-none"
          >
            <p
              className="font-editorial text-xs sm:text-sm md:text-base uppercase tracking-[0.14em] sm:tracking-[0.26em] font-bold text-[#8E0E16]"
              style={{
                textShadow:
                  "0 1px 4px rgba(255, 255, 255, 0.98), 0 0 14px rgba(255, 250, 240, 0.95)",
              }}
            >
              January 31 &ndash; February 3, 2027
            </p>
            <p
              className="font-editorial text-xs sm:text-sm tracking-[0.08em] sm:tracking-[0.14em] font-semibold text-[#2E1015]"
              style={{
                textShadow:
                  "0 1px 4px rgba(255, 255, 255, 0.98), 0 0 14px rgba(255, 250, 240, 0.95)",
              }}
            >
              Touchwood Bliss, Igatpuri, Maharashtra
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* ── SCREEN 2 (NEW SCREEN): Dedicated Biyani & Verma Family Mandap Screen ── */}
      <section
        id="family-section"
        className="relative z-10 w-full min-h-[100dvh] flex flex-col justify-center items-center px-4 py-16 sm:py-24 select-none overflow-hidden border-t border-[#D4AF37]/35 bg-gradient-to-b from-[#FAF7F2]/40 via-transparent to-[#FAF7F2]/40"
      >
        {/* Subtle Botanical Weavings framing Family Screen */}
        <BotanicalWeaving
          placement="top-left"
          opacity={0.34}
          width="clamp(9rem, 28vw, 15rem)"
          style={{ top: "1.5rem", left: "-0.5rem" }}
        />
        <BotanicalWeaving
          placement="bottom-right"
          opacity={0.28}
          width="clamp(8rem, 22vw, 13rem)"
          style={{ bottom: "1rem", right: "-0.5rem" }}
        />

        <div className="relative w-full max-w-5xl mx-auto flex flex-col items-center">
          {/* Overhead Family Sacred Proclamation */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-5 sm:mb-6 space-y-3 w-full relative overflow-visible select-none"
          >
            {/* Layer 1: Giant Light Devanagari Watermark in Background */}
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none whitespace-nowrap z-0 font-marathi font-bold tracking-normal text-[#941B26]/[0.07] select-none text-7xl sm:text-9xl md:text-[10.5rem] lg:text-[12.5rem] leading-none"
            >
              परिवार
            </div>

            {/* Layer 2: Auspicious Kicker */}
            <div className="relative z-10 flex items-center justify-center">
              <div className="inline-flex items-center gap-1.5 sm:gap-2.5 bg-[#FAF7F2]/95 px-3 sm:px-4 py-1.5 rounded-full border border-[#D4AF37]/50 shadow-xs max-w-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8E0E16] shrink-0" />
                <span className="font-editorial text-[9.5px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.28em] font-bold text-[#9A6C20]">
                  ॥{" "}
                  <span className="font-marathi tracking-normal font-bold">
                    कुलदीपक &middot; पावन परिवार संगम
                  </span>{" "}
                  ॥
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#8E0E16] shrink-0" />
              </div>
            </div>

            {/* Layer 3: Bold Editorial English Serif in Foreground */}
            <div className="relative z-10">
              <h2 className="font-editorial tracking-[0.02em] font-bold leading-tight sm:leading-none text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[4.75rem] select-none drop-shadow-xs text-[#1F191B]">
                The <span className="font-editorial text-[#941B26]">Families</span>
              </h2>
              {/* Hindi subtitle flanked by golden divider lines */}
              <div className="inline-flex items-center justify-center gap-3 mt-2 sm:mt-3">
                <span className="w-8 sm:w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
                <p className="font-marathi text-xs sm:text-sm tracking-normal uppercase font-bold text-[#8E0E16]">
                  बियाणी एवं वर्मा परिवार
                </p>
                <span className="w-8 sm:w-16 h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
              </div>
            </div>

            <p className="relative z-10 font-editorial text-xs sm:text-sm text-[#705851] italic max-w-lg mx-auto font-medium">
              United in reverence and boundless joy to celebrate Anushka and
              Yash.
            </p>
          </motion.div>

          {/* Wide Grand Wedding Family Gathering under the Older Mandap (Transparent Cutout) */}
          <motion.div
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="relative w-full max-w-[88vw] sm:max-w-[75vw] md:max-w-lg lg:max-w-[620px] xl:max-w-[660px] flex flex-col items-center group cursor-pointer overflow-visible"
          >
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="relative w-full flex justify-center overflow-visible"
            >
              <div
                className="w-full flex justify-center"
                style={{
                  transform: "translateX(11.215%)",
                }}
              >
                <picture className="w-full flex justify-center">
                  <source
                    srcSet="/images/family_with_older_mandap.webp"
                    type="image/webp"
                  />
                  <img
                    src="/images/family_with_older_mandap.png"
                    alt="Anushka and Yash with Biyani and Verma families under the auspicious traditional wedding mandap"
                    decoding="async"
                    loading="lazy"
                    className="w-auto max-w-full h-auto max-h-[35vh] sm:max-h-[40vh] md:max-h-[360px] lg:max-h-[400px] object-contain filter drop-shadow-[0_18px_44px_rgba(46,36,56,0.15)] group-hover:scale-[1.015] transition-transform duration-700"
                  />
                </picture>
              </div>
            </motion.div>
          </motion.div>

          {/* Family Names Banner */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6 sm:mt-8 inline-flex items-center justify-center gap-2 sm:gap-5 px-3.5 sm:px-6 py-2 rounded-full bg-[#FAF7F2]/95 border border-[#D4AF37]/50 shadow-xs text-[10px] sm:text-sm lg:text-[0.92rem] tracking-[0.14em] sm:tracking-[0.24em] uppercase text-[#8E0E16] font-editorial font-bold whitespace-nowrap max-w-full"
          >
            <span className="hover:text-[#9A6C20] transition-colors">
              BIYANI FAMILY
            </span>
            <span className="w-4 sm:w-10 h-[2px] bg-[#D4AF37] inline-block shrink-0" />
            <span className="hover:text-[#9A6C20] transition-colors">
              VERMA FAMILY
            </span>
          </motion.div>
        </div>
      </section>
    </section>
  );
};
