import React from "react";
import { motion, type Variants } from "framer-motion";
import { MapPin, Compass, Plane, Train } from "lucide-react";
import { BotanicalWeaving } from "./BotanicalWeaving";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export const VenueTravel: React.FC = () => {

  return (
    <section
      id="venue"
      className="section-spacing px-4 sm:px-6 lg:px-8 overflow-hidden bg-velvet-museum border-y border-[#D4AF37]/25 relative"
    >
      {/* Subtle Botanical Weavings evoking Sahyadri Flora */}
      <BotanicalWeaving
        placement="top-left"
        opacity={0.32}
        width="clamp(9rem, 26vw, 15rem)"
        style={{ top: "1.5rem", left: "-0.5rem" }}
      />
      <BotanicalWeaving
        placement="bottom-right"
        opacity={0.28}
        width="clamp(8rem, 22vw, 13rem)"
        style={{ bottom: "1.5rem", right: "-0.5rem" }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* ── CREATIVE LAYERED EDITORIAL HEADING ── */}
        <div className="relative text-center mb-8 sm:mb-12 overflow-visible select-none">
          {/* Layer 1: Giant Devanagari Watermark in Background */}
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none whitespace-nowrap z-0 font-marathi font-bold tracking-normal text-[#941B26]/[0.07] select-none text-7xl sm:text-9xl md:text-[10.5rem] lg:text-[13rem] leading-none"
          >
            यात्रा
          </div>

          {/* Layer 2: Floating Location Kicker Badge */}
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="relative z-10 flex items-center justify-center mb-3"
          >
            <div className="inline-flex items-center gap-1.5 sm:gap-2.5 bg-[#FAF7F2]/90 backdrop-blur-xs px-3 sm:px-4 py-1.5 rounded-full border border-[#D4AF37]/50 shadow-xs max-w-full">
              <span className="w-1.5 h-1.5 rounded-full bg-[#8E0E16] shrink-0" />
              <span className="font-editorial text-[9.5px] sm:text-xs uppercase tracking-[0.10em] sm:tracking-[0.30em] font-bold text-[#9A6C20]">
                ॥{" "}
                <span className="font-marathi tracking-normal font-bold">
                  गंतव्य
                </span>{" "}
                &middot; DESTINATION &amp; TRAVEL BLUEPRINT ॥
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#8E0E16] shrink-0" />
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
              The Mountain{" "}
              <span className="font-editorial text-[#941B26]">Sanctuary</span>
            </h2>
            <div className="inline-flex items-center justify-center gap-2 sm:gap-3 mt-2 sm:mt-3 max-w-full">
              <span className="w-4 sm:w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-[#D4AF37] shrink-0" />
              <p className="font-marathi text-xs sm:text-sm tracking-normal uppercase font-bold text-[#8E0E16]">
                टचवूड ब्लिस &middot; इगतपुरी &middot; महाराष्ट्र
              </p>
              <span className="w-4 sm:w-16 h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37]/60 to-[#D4AF37] shrink-0" />
            </div>
            <p className="font-editorial text-xs sm:text-sm italic text-[#705851] mt-2.5 max-w-xl mx-auto">
              Perched in the misty Sahyadri Western Ghats &mdash; where Delhi
              meets Maharashtra in golden celebration.
            </p>
          </motion.div>
        </div>

        {/* ── FLAGSHIP: TWO STATES, ONE SANCTUARY (100% CARD-LESS EDITORIAL MONOLITH) ── */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full text-left font-cormorant space-y-6 sm:space-y-8"
        >
            {/* ── PART 1: TWO STATES, ONE SAHYADRI SANCTUARY ── */}
            <div className="relative w-full py-6 sm:py-8 border-y-2 border-[#D4AF37]/35 overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#FAF6EF]/60 to-[#FAF7F2]">
              {/* Animated Rotating Rings Background SVG */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-10 overflow-hidden">
                <svg
                  className="w-[580px] h-[580px] animate-spin-slow"
                  viewBox="0 0 400 400"
                  fill="none"
                >
                  <circle
                    cx="200"
                    cy="200"
                    r="195"
                    stroke="#941B26"
                    strokeWidth="1"
                    strokeDasharray="5 5"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="160"
                    stroke="#D4AF37"
                    strokeWidth="1.2"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="120"
                    stroke="#9A6C20"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx="200"
                    cy="200"
                    r="75"
                    stroke="#8E0E16"
                    strokeWidth="0.8"
                  />
                  <line
                    x1="200"
                    y1="0"
                    x2="200"
                    y2="400"
                    stroke="#D4AF37"
                    strokeWidth="0.8"
                  />
                  <line
                    x1="0"
                    y1="200"
                    x2="400"
                    y2="200"
                    stroke="#D4AF37"
                    strokeWidth="0.8"
                  />
                </svg>
              </div>

              {/* Edge-to-Edge Top Geographic Coordinate Ribbon */}
              <div className="relative z-10 flex flex-wrap items-center justify-center sm:justify-between gap-2.5 sm:gap-3 pb-3.5 mb-6 border-b border-[#D4AF37]/25 text-[#9A6C20] text-[10px] sm:text-xs tracking-[0.12em] sm:tracking-[0.22em] uppercase font-bold text-center sm:text-left">
                <div className="flex items-center gap-1.5 text-[#8E0E16]">
                  <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8E0E16] shrink-0" />
                  <span className="font-mono text-[11px] sm:text-xs font-bold">
                    19&deg;41&prime;22&Prime; N, 73&deg;33&prime;45&Prime; E
                  </span>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
                  <span>TOUCHWOOD BLISS &bull; IGATPURI</span>
                  <span className="text-[#D4AF37]">&bull;</span>
                  <span className="text-[#8E0E16] font-bold">
                    ELEVATION 600M MSL
                  </span>
                </div>
                <span className="font-marathi tracking-normal text-[#8E0E16] font-bold text-xs sm:text-sm">
                  ॥ सह्याद्री पावन संगम ॥
                </span>
              </div>

              {/* ── SAHYADRI SANCTUARY HEADER ── */}
              <div className="relative z-10 flex flex-col items-center justify-center text-center mb-2">
                {/* Royal Sanctuary Crest Medallion */}
                <div className="relative p-4 rounded-full border-2 border-dashed border-[#D4AF37]/70 bg-[#FAF7F2] shadow-md mb-3 flex items-center justify-center">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full border-2 border-[#8E0E16] bg-gradient-to-br from-[#FAF7F2] via-white to-[#F5ECE0] flex items-center justify-center shadow-inner">
                    <MapPin className="w-6 h-6 sm:w-7 sm:h-7 text-[#8E0E16]" />
                  </div>
                </div>

                <div className="space-y-1 max-w-xl mx-auto">
                  <span className="font-marathi text-xs sm:text-sm font-bold text-[#8E0E16] tracking-wide block">
                    ॥ सह्याद्री पर्वतशिखर &middot; स्वागतम् ॥
                  </span>
                  <h3 className="font-editorial text-2xl sm:text-3xl lg:text-4xl font-bold text-[#2E1015] tracking-tight">
                    Two States, One Sahyadri Sanctuary
                  </h3>
                  <p className="font-editorial text-xs sm:text-sm text-[#5C4540] italic leading-relaxed">
                    Bilateral travel passages uniting Delhi and Maharashtra in
                    the misty peaks of Touchwood Bliss, Igatpuri.
                  </p>
                </div>
              </div>
            </div>

            {/* ── PART 2: STREAMLINED BILATERAL TRAVEL GUIDE (DELHI VS NANDED) ── */}
            <div className="grid grid-cols-1 lg:grid-cols-11 gap-8 lg:gap-10 items-start pt-4">
              {/* ── LEFT PASSAGE: DELHI TO IGATPURI (3 FLIGHT OPTIONS + 1 TRAIN OPTION) ── */}
              <div className="lg:col-span-5 space-y-5">
                {/* Header */}
                <div className="pb-3 border-b-2 border-[#8E0E16]">
                  <div className="inline-flex items-center gap-1.5 text-[#8E0E16] text-[11px] font-bold uppercase tracking-widest mb-1">
                    <Plane className="w-3.5 h-3.5" />
                    <span>॥ दिल्ली प्रस्थान मार्ग ॥</span>
                  </div>
                  <h4 className="font-editorial text-xl sm:text-2xl font-bold text-[#2E1015]">
                    Delhi &rarr; Igatpuri Travel
                  </h4>
                  <p className="text-xs text-[#705851] italic mt-0.5">
                    Flight &amp; rail options for Verma Family &amp; Delhi guests
                  </p>
                </div>

                {/* Generic Flight & Rail Options */}
                <div className="divide-y divide-[#D4AF37]/30 font-editorial">
                  {/* Flight 1: Via Mumbai */}
                  <div className="py-3.5 first:pt-0 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
                      <h5 className="font-bold text-base text-[#2E1015] flex items-center gap-2">
                        <span className="font-mono text-xs text-[#8E0E16]">01.</span>
                        <span>Flight via Mumbai (BOM)</span>
                      </h5>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8E0E16] bg-[#8E0E16]/10 px-2.5 py-0.5 rounded-full shrink-0">
                        ★ Most Flexible
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#8E0E16]">
                      ~2h 15m flight &bull; 2.5&ndash;3h cab (~120 km)
                    </p>
                    <p className="text-xs text-[#5C4540] leading-relaxed">
                      Frequent non-stop flights throughout the day with easy cab
                      transfers via the scenic Kasara Ghat highway.
                    </p>
                  </div>

                  {/* Flight 2: Via Nashik */}
                  <div className="py-3.5 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
                      <h5 className="font-bold text-base text-[#2E1015] flex items-center gap-2">
                        <span className="font-mono text-xs text-emerald-700">02.</span>
                        <span>Flight via Nashik (ISK)</span>
                      </h5>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-500/10 px-2.5 py-0.5 rounded-full shrink-0">
                        Shortest Drive
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-emerald-800">
                      ~2h flight &bull; ~1h cab (~65 km)
                    </p>
                    <p className="text-xs text-[#5C4540] leading-relaxed">
                      Closest airport to Igatpuri offering the quickest road
                      transfer; check seasonal flight availability.
                    </p>
                  </div>

                  {/* Flight 3: Via Shirdi */}
                  <div className="py-3.5 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
                      <h5 className="font-bold text-base text-[#2E1015] flex items-center gap-2">
                        <span className="font-mono text-xs text-[#9A6C20]">03.</span>
                        <span>Flight via Shirdi (SAG)</span>
                      </h5>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#9A6C20] bg-amber-500/10 px-2.5 py-0.5 rounded-full shrink-0">
                        Direct Flight
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#9A6C20]">
                      ~2h flight &bull; 2&ndash;2.5h cab (~117 km)
                    </p>
                    <p className="text-xs text-[#5C4540] leading-relaxed">
                      Direct flight connectivity from Delhi with convenient
                      pre-booked airport cabs to Igatpuri.
                    </p>
                  </div>

                  {/* Rail Option: Train */}
                  <div className="py-3.5 last:pb-0 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
                      <h5 className="font-bold text-base text-[#2E1015] flex items-center gap-2">
                        <span className="font-mono text-xs text-[#705851]">04.</span>
                        <span>Direct Train (Delhi &rarr; Igatpuri / Nashik)</span>
                      </h5>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#705851] bg-[#D4AF37]/15 px-2.5 py-0.5 rounded-full shrink-0">
                        Rail Option
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#705851]">
                      ~15h overnight rail &bull; Quick station transfer
                    </p>
                    <p className="text-xs text-[#5C4540] leading-relaxed">
                      Regular express trains run directly from Delhi to Igatpuri
                      or Nashik Road stations.
                    </p>
                  </div>
                </div>
              </div>

              {/* ── MOBILE/TABLET COMPACT MERIDIAN DIVIDER (< lg) ── */}
              <div className="lg:hidden flex items-center justify-center gap-3 py-2 select-none">
                <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#FFFDF9] border border-[#D4AF37]/60 shadow-2xs text-[10px] font-editorial font-bold text-[#2E1015]">
                  <Compass className="w-3.5 h-3.5 text-[#8E0E16] shrink-0" />
                  <span className="uppercase tracking-[0.14em] text-[#8E0E16]">Igatpuri &bull; 600M</span>
                  <span className="text-[#D4AF37]">|</span>
                  <span className="text-[#705851]">☀️ 24&deg;C &middot; 🌙 14&deg;C</span>
                </div>
                <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent via-[#D4AF37]/60 to-[#D4AF37]" />
              </div>

              {/* ── CENTRAL COMPACT MERIDIAN SPINE (1 COL) ── */}
              <div className="lg:col-span-1 hidden lg:flex flex-col items-center justify-between self-stretch py-2 select-none">
                <div className="w-[1px] flex-1 bg-gradient-to-b from-[#8E0E16]/20 via-[#D4AF37] to-[#D4AF37]/40" />

                <div className="py-4 text-center space-y-2">
                  <div className="w-8 h-8 rounded-full border border-[#D4AF37] flex items-center justify-center bg-[#FFFDF9] text-[#8E0E16] shadow-2xs mx-auto">
                    <Compass className="w-4 h-4 text-[#8E0E16]" />
                  </div>
                  <div className="space-y-0.5">
                    <span className="font-editorial text-[9px] uppercase tracking-[0.22em] font-bold text-[#8E0E16] block">
                      IGATPURI
                    </span>
                    <span className="font-editorial text-xs font-bold text-[#2E1015] block">
                      600M
                    </span>
                  </div>
                  <div className="pt-1.5 border-t border-[#D4AF37]/30 text-[9px] text-[#705851] space-y-0.5 font-semibold">
                    <div>☀️ 24&deg;C</div>
                    <div>🌙 14&deg;C</div>
                  </div>
                </div>

                <div className="w-[1px] flex-1 bg-gradient-to-b from-[#D4AF37]/40 via-[#D4AF37] to-[#8E0E16]/20" />
              </div>

              {/* ── RIGHT PASSAGE: NANDED TO IGATPURI (TRAIN, BUS & FLIGHT OPTIONS) ── */}
              <div className="lg:col-span-5 space-y-5">
                {/* Header */}
                <div className="pb-3 border-b-2 border-[#D4AF37]">
                  <div className="inline-flex items-center gap-1.5 text-[#9A6C20] text-[11px] font-bold uppercase tracking-widest mb-1">
                    <Train className="w-3.5 h-3.5" />
                    <span>॥ महाराष्ट्र व नांदेड मार्ग ॥</span>
                  </div>
                  <h4 className="font-editorial text-xl sm:text-2xl font-bold text-[#2E1015]">
                    Nanded &rarr; Igatpuri Travel
                  </h4>
                  <p className="text-xs text-[#705851] italic mt-0.5">
                    Rail, road &amp; air options for Biyani Family &amp; guests
                  </p>
                </div>

                {/* Generic Train, Bus & Flight Options */}
                <div className="divide-y divide-[#D4AF37]/30 font-editorial">
                  {/* Option 1: Train */}
                  <div className="py-3.5 first:pt-0 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
                      <h5 className="font-bold text-base text-[#2E1015] flex items-center gap-2">
                        <span className="font-mono text-xs text-[#8E0E16]">01.</span>
                        <span>Direct Trains (NED &rarr; IGP)</span>
                      </h5>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#8E0E16] bg-[#8E0E16]/10 px-2.5 py-0.5 rounded-full shrink-0">
                        ★ Most Convenient
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#8E0E16]">
                      ~8.5&ndash;9.5h direct rail &bull; 10 min transfer to resort
                    </p>
                    <p className="text-xs text-[#5C4540] leading-relaxed">
                      Multiple daily daytime and overnight direct trains connect
                      Nanded straight to Igatpuri Station with zero layovers.
                    </p>
                  </div>

                  {/* Option 2: Bus & Road */}
                  <div className="py-3.5 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
                      <h5 className="font-bold text-base text-[#2E1015] flex items-center gap-2">
                        <span className="font-mono text-xs text-[#9A6C20]">02.</span>
                        <span>Overnight Bus or Road Drive</span>
                      </h5>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#9A6C20] bg-amber-500/10 px-2.5 py-0.5 rounded-full shrink-0">
                        Highway Route
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-[#9A6C20]">
                      ~9&ndash;10h by road (~440 km)
                    </p>
                    <p className="text-xs text-[#5C4540] leading-relaxed">
                      Regular AC sleeper buses operate toward Nashik &amp;
                      Igatpuri, or enjoy a smooth highway drive via Samruddhi
                      Mahamarg.
                    </p>
                  </div>

                  {/* Option 3: Flight */}
                  <div className="py-3.5 last:pb-0 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
                      <h5 className="font-bold text-base text-[#2E1015] flex items-center gap-2">
                        <span className="font-mono text-xs text-emerald-700">03.</span>
                        <span>Flight via Mumbai / Shirdi</span>
                      </h5>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-500/10 px-2.5 py-0.5 rounded-full shrink-0">
                        Air Option
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-emerald-800">
                      Connecting flights &bull; 2&ndash;3h cab transfer
                    </p>
                    <p className="text-xs text-[#5C4540] leading-relaxed">
                      Direct flights from Nanded are limited; guests preferring
                      air travel can connect via Mumbai or Shirdi and take a cab
                      to Igatpuri.
                    </p>
                  </div>
                </div>

                {/* Concise Station Pickup Note */}
                <div className="pt-3 border-t border-[#D4AF37]/25 text-xs text-[#5C4540] flex items-center gap-2 font-editorial">
                  <span>📍</span>
                  <p>
                    <strong>Igatpuri Station (IGP)</strong> is just 5 km (10
                    mins) away &mdash; resort shuttles meet arrivals.
                  </p>
                </div>
              </div>
            </div>

            {/* ── PART 3: DESTINATION FOOTER & EXACT GPS NAVIGATION (COMPACT) ── */}
            <div className="pt-4 border-t border-[#D4AF37]/35 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-editorial text-center sm:text-left">
              <div className="flex items-center justify-center sm:justify-start gap-1.5 text-[#2E1015]">
                <MapPin className="w-3.5 h-3.5 text-[#8E0E16] shrink-0" />
                <span>
                  Touchwood Bliss &bull; Bhavali Dam Road, Igatpuri, Maharashtra
                  422403
                </span>
              </div>
              <a
                href="https://maps.google.com/?q=Touchwood+Bliss+Igatpuri+Maharashtra"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-bold text-[#8E0E16] hover:text-[#560309] border-b border-[#8E0E16] py-1 tracking-wider uppercase text-[11px] transition-all shrink-0"
              >
                <span>Open Exact Coordinates in Google Maps &rarr;</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    );
  };
