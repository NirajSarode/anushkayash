import React from "react";
import { motion, type Variants } from "framer-motion";
import { BotanicalWeaving } from "./BotanicalWeaving";
import { RotatingCollageGallery } from "./RotatingCollageGallery";

interface StoryTeaserProps {
  onOpenStory?: () => void;
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" as const },
  },
};

export const StoryTeaser: React.FC<StoryTeaserProps> = () => {
  return (
    <section
      id="two-states-story-teaser"
      className="relative z-20 min-h-[580px] sm:min-h-[640px] md:min-h-[680px] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-[#38050B] border-y border-[#D4AF37]/35 flex items-center justify-center isolate"
    >
      {/* ── BACKGROUND: CONSTANTLY ROTATING CIRCULAR MOVEABLE COLLAGE GALLERY ── */}
      <RotatingCollageGallery opacity={0.65} speed={0.65} />

      {/* Subtle Botanical Flourishes */}
      <BotanicalWeaving
        placement="top-right"
        opacity={0.3}
        width="clamp(8rem, 24vw, 14rem)"
        style={{ top: "1rem", right: "-0.5rem" }}
      />
      <BotanicalWeaving
        placement="bottom-left"
        opacity={0.25}
        width="clamp(7rem, 20vw, 12rem)"
        style={{ bottom: "1rem", left: "-0.5rem" }}
      />

      <div className="max-w-3xl mx-auto text-center relative z-10">
        {/* ── CREATIVE LAYERED EDITORIAL HEADING ── */}
        <div className="relative text-center mb-6 sm:mb-10 overflow-visible select-none">
          {/* Layer 1: Giant Light Devanagari Watermark in Background */}
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none whitespace-nowrap z-0 font-marathi font-bold tracking-normal text-[#D4AF37]/[0.10] select-none text-7xl sm:text-9xl md:text-[10rem] lg:text-[12rem] leading-none"
          >
            प्रणयगाथा
          </div>

          {/* Layer 2: Auspicious Kicker */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="relative z-10 flex items-center justify-center mb-3"
          >
            <div className="inline-flex items-center gap-2 bg-[#1A0407]/90 backdrop-blur-md px-3 sm:px-4 py-1.5 rounded-full border border-[#D4AF37]/60 shadow-xs max-w-full">
              <span className="font-editorial text-[9.5px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.32em] font-bold text-[#E5CF8E]">
                ॥{" "}
                <span className="font-marathi tracking-normal font-bold text-[#F3E5AB]">
                  प्रेम कथा
                </span>{" "}
                &middot; OUR SACRED ODYSSEY ॥
              </span>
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
            <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#FAF7F2] font-bold tracking-tight leading-tight drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
              Two States,{" "}
              <span className="font-editorial text-[#D4AF37]">One Love</span>
            </h2>
            <div className="inline-flex items-center justify-center gap-3 mt-2 sm:mt-3">
              <span className="w-8 sm:w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
              <p className="font-marathi text-xs sm:text-sm tracking-normal uppercase font-bold text-[#F3E5AB] drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
                महाराष्ट्र एवं दिल्ली का संगम
              </p>
              <span className="w-8 sm:w-16 h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
            </div>
          </motion.div>
        </div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="relative"
        >
          {/* Two states indicators */}
          <div className="flex justify-center items-center gap-3 sm:gap-6 my-6 sm:my-8 relative flex-wrap">
            <span className="text-xs sm:text-sm uppercase tracking-[0.2em] font-bold text-[#FAF7F2] drop-shadow-xs">
              Delhi
            </span>
            <span className="text-sm text-[#D4AF37]">&hearts;</span>
            <span className="inline-flex flex-col items-center gap-1">
              <span className="text-xs sm:text-sm normal-case tracking-[0.12em] font-bold text-[#F3E5AB] font-royal-custom hashtag-brand leading-tight">
                #AnushKaYash
              </span>
              <span className="text-xs sm:text-sm normal-case tracking-[0.12em] font-bold text-[#E5CF8E] font-royal-custom hashtag-brand leading-tight">
                #2states
              </span>
            </span>
            <span className="text-sm text-[#D4AF37]">&hearts;</span>
            <span className="text-xs sm:text-sm uppercase tracking-[0.2em] font-bold text-[#FAF7F2] drop-shadow-xs">
              Maharashtra
            </span>
          </div>

          {/* ── BESPOKE ROYAL WAX SEAL & GOLDEN THREAD CALLOUT (COMING SOON) ── */}
          <div className="flex flex-col items-center justify-center mt-4 px-2">
            <div
              className="relative inline-flex items-center gap-3 sm:gap-6 bg-[#1A0407]/90 backdrop-blur-md px-4 sm:px-5 py-2 sm:py-2.5 rounded-full border border-[#D4AF37]/70 shadow-lg cursor-default select-none max-w-full"
            >
              {/* Left Fine Gold Hairline */}
              <span className="hidden sm:inline-block sm:w-10 h-[1px] bg-gradient-to-r from-transparent to-[#D4AF37]/80" />

              {/* 3D Molten Wax Seal Stamp */}
              <div className="cta-wax-seal-stamp shadow-md">
                <span className="font-marathi text-xs font-bold text-amber-200 select-none tracking-normal drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
                  ॥ कथा ॥
                </span>
              </div>

              {/* Typography Colophon */}
              <div className="flex flex-col items-start text-left">
                <span className="font-marathi text-[11px] font-bold text-[#D4AF37] tracking-normal flex items-center gap-1.5">
                  <span>प्रणयगाथा &middot; शीघ्र ही</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E5CF8E]" />
                </span>
                <span className="font-editorial text-sm sm:text-base uppercase tracking-[0.16em] sm:tracking-[0.26em] font-bold text-[#FAF7F2]">
                  COMING SOON
                </span>
              </div>

              {/* Right Fine Gold Hairline */}
              <span className="hidden sm:inline-block sm:w-10 h-[1px] bg-gradient-to-l from-transparent to-[#D4AF37]/80" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
