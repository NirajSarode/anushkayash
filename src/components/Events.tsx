import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Calendar, Clock, Shirt, Music, X } from 'lucide-react';
import { WEDDING_EVENTS, type WeddingEvent } from '../data/eventsData';
import { type EventLayoutStyle } from '../utils/themeStore';
import { BotanicalWeaving } from './BotanicalWeaving';

interface EventsProps {
  layoutOverride?: EventLayoutStyle;
  hideHeader?: boolean;
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' as const } },
};

const getEventTransparentArt = (id: string) => {
  switch (id) {
    case 'mehendi':
      return '/images/real_event_mehendi.jpg';
    case 'haldi':
      return '/images/real_event_haldi.jpg';
    case 'mayera':
      return '/images/real_event_mayra_ghadoli.jpg';
    case 'sangeet':
      return '/images/real_event_sangeet.jpg';
    case 'baraat':
      return '/images/real_event_baraat.jpg';
    case 'varmala':
      return '/images/real_event_varmala.jpg';
    case 'phere':
      return '/images/real_event_phere.jpg';
    case 'lavaan':
      return '/images/real_event_lavaan.jpg';
    case 'reception':
      return '/images/transparent_event_reception.png';
    default:
      return '/images/real_event_mehendi.jpg';
  }
};

const EVENT_PHOTO_OBJECT_POSITION: Record<string, string> = {
  mayera: 'object-[50%_42%]',
  baraat: 'object-[50%_52%]',
  varmala: 'object-[50%_42%]',
  lavaan: 'object-[50%_55%]',
};

const getEventPhotoClassName = (id: string) => {
  if (id === 'reception') {
    return 'w-full h-full object-contain p-3 mix-blend-multiply transform group-hover:scale-105 transition-transform duration-700 opacity-95';
  }
  const pos = EVENT_PHOTO_OBJECT_POSITION[id] ?? 'object-center';
  return `w-full h-full object-cover ${pos} saturate-[0.94] contrast-[1.02] sepia-[0.06] transform group-hover:scale-105 transition-transform duration-700`;
};

const getEventAtmosphere = (id: string) => {
  const glow = 'rgba(212, 175, 55, 0.08)';
  switch (id) {
    case 'mehendi':
      return { watermark: 'मेहंदी', glow };
    case 'haldi':
      return { watermark: 'हल्दी', glow };
    case 'mayera':
      return { watermark: 'मायरा · घड़ोली', glow };
    case 'sangeet':
      return { watermark: 'संगीत', glow };
    case 'baraat':
      return { watermark: 'बारात', glow };
    case 'varmala':
      return { watermark: 'वरमाला', glow };
    case 'phere':
      return { watermark: 'फेरे', glow };
    case 'lavaan':
      return { watermark: 'लावां', glow };
    case 'reception':
      return { watermark: 'प्रीतिभोज', glow };
    default:
      return { watermark: 'उत्सव', glow };
  }
};

export const Events: React.FC<EventsProps> = ({ hideHeader = false }) => {
  const [selectedEvent, setSelectedEvent] = useState<WeddingEvent | null>(null);
  const [activeSwatchKey, setActiveSwatchKey] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('wedding_celebration_style', 'gazette');
    } catch {}
  }, []);

  return (
    <section id="events" className={`section-spacing px-0 overflow-hidden bg-french-twill border-y border-[#D4AF37]/25 relative w-full ${hideHeader ? 'pt-2 pb-6' : ''}`}>
      {/* Subtle Botanical Weavings framing Celebrations & Festivities */}
      <BotanicalWeaving placement="top-right" opacity={0.32} width="clamp(9rem, 26vw, 15rem)" style={{ top: '1.5rem', right: '-0.5rem' }} />
      <BotanicalWeaving placement="bottom-left" opacity={0.28} width="clamp(8rem, 22vw, 13rem)" style={{ bottom: '1.5rem', left: '-0.5rem' }} />

      {/* ── CREATIVE LAYERED EDITORIAL HEADING ── */}
      {!hideHeader && (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 relative text-center mb-14 sm:mb-20 overflow-visible select-none">
            
            {/* Layer 1: Giant Light Devanagari Watermark in Background */}
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none whitespace-nowrap z-0 font-marathi font-bold tracking-normal text-[#941B26]/[0.08] select-none text-7xl sm:text-9xl md:text-[10.5rem] lg:text-[12.5rem] leading-none"
            >
              कार्यक्रम
            </div>

            {/* Layer 2: Floating Atmospheric Cameo Vignettes */}
            <motion.div
              initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp}
              className="relative z-10 flex items-center justify-center mb-3"
            >
              <div className="inline-flex items-center gap-1.5 sm:gap-2.5 bg-[#FAF7F2]/90 backdrop-blur-xs px-3 sm:px-4 py-1.5 rounded-full border border-[#D4AF37]/50 shadow-xs max-w-full">
                <div className="w-5 h-5 rounded-full overflow-hidden border border-[#D4AF37] shrink-0 shadow-2xs">
                  <img
                    src="/images/mehendi.webp"
                    alt=""
                    className="w-full h-full object-cover scale-125"
                  />
                </div>
                <span className="font-editorial text-[9.5px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.32em] font-bold text-[#9A6C20] inline-flex items-center">
                  <span className="font-marathi tracking-normal font-bold mr-1 sm:mr-1.5 text-[11px] sm:text-xs">॥ शुभ कार्य ॥</span>
                  <span>&middot; THE SACRED ITINERARY</span>
                </span>
                <div className="w-5 h-5 rounded-full overflow-hidden border border-[#D4AF37] shrink-0 shadow-2xs hidden sm:block">
                  <img
                    src="/images/pheras.webp"
                    alt=""
                    className="w-full h-full object-cover scale-125"
                  />
                </div>
              </div>
            </motion.div>

            {/* Layer 3: Bold Editorial English Serif in Foreground */}
            <motion.div
              initial="hidden" whileInView="show" viewport={{ once: true }}
              variants={fadeUp}
              className="relative z-10"
            >
              <h2 className="font-editorial text-3xl sm:text-5xl lg:text-6xl text-[#1F191B] font-bold tracking-tight leading-tight">
                Celebrations <span className="font-script text-3xl sm:text-5xl lg:text-6xl text-[#D4AF37] italic mx-1 font-normal">&amp;</span> Festivities
              </h2>
              <div className="inline-flex items-center justify-center gap-2 sm:gap-3 mt-2 sm:mt-3 max-w-full">
                <span className="w-4 sm:w-16 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-[#D4AF37] shrink-0" />
                <p className="font-editorial text-[10.5px] sm:text-sm tracking-[0.12em] sm:tracking-[0.28em] uppercase font-bold text-[#941B26] inline-flex items-center">
                  <span>THE WEDDING PROGRAMME &middot;</span>
                  <span className="font-marathi tracking-normal font-bold ml-1 sm:ml-1.5">कार्यक्रम</span>
                </p>
                <span className="w-4 sm:w-16 h-[1px] bg-gradient-to-l from-transparent via-[#D4AF37]/60 to-[#D4AF37] shrink-0" />
              </div>
            </motion.div>

            {/* Stately Day Quick Links (Non-Button Architectural Colophon) */}
            <div className="w-full flex justify-center mt-5 sm:mt-6 px-2">
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:gap-x-4 lg:gap-x-4 py-1 max-w-xs sm:max-w-none w-full sm:w-auto">
                <a
                  href="#day-jan31"
                  className="group inline-flex items-center justify-center gap-1.5 py-1.5 sm:py-1 text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.16em] font-bold text-[#705851] hover:text-[#941B26] transition-colors border-b border-[#D4AF37]/30 hover:border-[#8E0E16] shrink-0 whitespace-nowrap"
                >
                  <span className="font-marathi font-bold text-[#8E0E16] hidden lg:inline">प्रथम दिवस</span>
                  <span className="text-[#D4AF37] hidden lg:inline">&bull;</span>
                  <span>Day 01 &middot; 31 Jan</span>
                </a>
                <span className="hidden sm:inline text-[#D4AF37] text-[10px] sm:text-xs shrink-0">&diams;</span>
                <a
                  href="#day-feb1"
                  className="group inline-flex items-center justify-center gap-1.5 py-1.5 sm:py-1 text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.16em] font-bold text-[#705851] hover:text-[#941B26] transition-colors border-b border-[#D4AF37]/30 hover:border-[#8E0E16] shrink-0 whitespace-nowrap"
                >
                  <span className="font-marathi font-bold text-[#8E0E16] hidden lg:inline">द्वितीय दिवस</span>
                  <span className="text-[#D4AF37] hidden lg:inline">&bull;</span>
                  <span>Day 02 &middot; 01 Feb</span>
                </a>
                <span className="hidden sm:inline text-[#D4AF37] text-[10px] sm:text-xs shrink-0">&diams;</span>
                <a
                  href="#day-feb2"
                  className="group inline-flex items-center justify-center gap-1.5 py-1.5 sm:py-1 text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.16em] font-bold text-[#705851] hover:text-[#941B26] transition-colors border-b border-[#D4AF37]/30 hover:border-[#8E0E16] shrink-0 whitespace-nowrap"
                >
                  <span className="font-marathi font-bold text-[#8E0E16] hidden lg:inline">तृतीय दिवस</span>
                  <span className="text-[#D4AF37] hidden lg:inline">&bull;</span>
                  <span>Day 03 &middot; 02 Feb</span>
                </a>
                <span className="hidden sm:inline text-[#D4AF37] text-[10px] sm:text-xs shrink-0">&diams;</span>
                <a
                  href="#day-feb3"
                  className="group inline-flex items-center justify-center gap-1.5 py-1.5 sm:py-1 text-[11px] sm:text-xs uppercase tracking-[0.12em] sm:tracking-[0.16em] font-bold text-[#705851] hover:text-[#941B26] transition-colors border-b border-[#D4AF37]/30 hover:border-[#8E0E16] shrink-0 whitespace-nowrap"
                >
                  <span className="font-marathi font-bold text-[#8E0E16] hidden lg:inline">आनंद कारज</span>
                  <span className="text-[#D4AF37] hidden lg:inline">&bull;</span>
                  <span>Day 04 &middot; 03 Feb</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {/* ══════════════════════════════════════════════════════════════════════════
            CELEBRATIONS & FESTIVITIES: SABYASACHI RAW SILK GAZETTE SPREADS
            ══════════════════════════════════════════════════════════════════════════ */}
        <div className="space-y-16 sm:space-y-24 w-full">
          {[
            { dayKey: 'jan31', title: 'Day 01 · Welcoming & Mehendi', date: 'Sunday, January 31, 2027', shloka: '॥ श्री गणेशाय नमः ॥' },
            { dayKey: 'feb1', title: 'Day 02 · Haldi, Mayra, Ghadoli & Sangeet', date: 'Monday, February 1, 2027', shloka: '॥ शुभ मंगल सावधान ॥' },
            { dayKey: 'feb2', title: 'Day 03 · Nikasi, Varmala & Phere', date: 'Tuesday, February 2, 2027', shloka: '॥ सप्तपदी · पावन फेरे ॥' },
            { dayKey: 'feb3', title: 'Day 04 · Lavaan Phere', date: 'Wednesday, February 3, 2027', shloka: '॥ ੴ सतिगुर प्रसादि ॥' },
          ].map((dayGroup) => {
            const dayEvents = WEDDING_EVENTS.filter((e) => e.day === dayGroup.dayKey);
            return (
              <div key={dayGroup.dayKey} id={`day-${dayGroup.dayKey}`} className="relative scroll-mt-24 w-full">
                {/* Editorial Day Header (Card-less, pure typography spanning full width) */}
                <div className="max-w-[1920px] mx-auto px-6 sm:px-12 md:px-16 lg:px-24 xl:px-32 2xl:px-44 border-b border-[#D4AF37]/50 pb-4 mb-8 sm:mb-12 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <span className="font-marathi text-xs sm:text-sm tracking-normal uppercase font-bold text-[#8E0E16]">
                      {dayGroup.shloka}
                    </span>
                    <h3 className="font-editorial text-2xl sm:text-4xl text-[#2B1B17] font-bold mt-1">
                      {dayGroup.title}
                    </h3>
                  </div>
                  <span className="text-xs sm:text-sm font-editorial tracking-[0.2em] uppercase font-medium text-[#9A6C20]">
                    {dayGroup.date}
                  </span>
                </div>

                {/* Day Events — Sabyasachi Raw Khadi Silk Horizontal Spreads with Transparent Event Artworks */}
                <div className="space-y-12 sm:space-y-16 w-full">
                  {dayEvents.map((ev) => {
                    const artSrc = getEventTransparentArt(ev.id);
                    const { watermark, glow } = getEventAtmosphere(ev.id);
                    return (
                      <div
                        key={ev.id}
                        className="relative w-full min-h-[460px] sm:min-h-[500px] overflow-hidden border-y border-[#D4AF37]/45 shadow-xs flex flex-col lg:flex-row lg:items-center group bg-gradient-to-br from-[#FAF7F2] via-[#FAF5EE] to-[#F3EDE2] hover:shadow-md transition-all duration-500"
                      >
                        {/* Full-width Deckle Gold Inset Frame */}
                        <div className="absolute inset-y-2 sm:inset-y-3 inset-x-0 border-y border-[#D4AF37]/25 pointer-events-none z-20" />

                        {/* Soft Unified Champagne Watercolor Sheen */}
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{ background: `radial-gradient(ellipse at 85% 50%, ${glow}, transparent 65%)` }}
                        />

                        {/* Giant Devanagari Watermark */}
                        <div
                          aria-hidden="true"
                          className="absolute top-1/2 left-4 sm:left-24 -translate-y-1/2 font-marathi font-bold text-6xl sm:text-[11rem] md:text-[15rem] text-[#941B26]/[0.045] pointer-events-none select-none leading-none z-0"
                        >
                          {watermark}
                        </div>

                        {/* Content Column (Left Silk Field) */}
                        <div className="relative z-10 w-full max-w-[1920px] mx-auto px-5 sm:px-12 md:px-16 lg:px-24 xl:px-32 2xl:px-44 pt-9 pb-5 lg:py-16 text-left text-[#1F191B]">
                          <div className="max-w-xl xl:max-w-2xl">
                            {/* Date/Time Pill */}
                            <div className="inline-flex items-center gap-2 mb-3 bg-[#FAF7F2]/95 backdrop-blur-xs px-3 sm:px-3.5 py-1 rounded-full border border-[#D4AF37]/50 shadow-2xs max-w-full">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#8E0E16] shrink-0" />
                              <span className="font-editorial text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.28em] font-bold text-[#8E0E16]">
                                {ev.dayLabel} &bull; {ev.time}
                              </span>
                            </div>

                            <h3 className="font-editorial text-3xl sm:text-5xl font-bold text-[#1F191B] tracking-tight leading-tight">
                              {ev.title}
                            </h3>
                            <p className="font-marathi font-bold text-xs sm:text-sm text-[#8E0E16] mt-1.5">
                              {ev.subTitle}
                            </p>

                            <p className="font-editorial italic text-sm sm:text-base text-[#4A3832] mt-3 leading-relaxed max-w-xl font-medium">
                              {ev.description}
                            </p>

                            {/* Color Palette Swatches & Attire Guidelines */}
                            <div className="mt-6 pt-4 border-t border-[#D4AF37]/40 space-y-2">
                              <span className="text-[10px] uppercase tracking-[0.24em] font-bold text-[#9A6C20] block">
                                COLOR PALETTE &amp; DRESS CODE:
                              </span>

                              {/* Visual Color Palette Swatches */}
                              <div className="flex flex-wrap items-center gap-3 py-1">
                                {ev.swatches.map((color, sIdx) => {
                                  const name = ev.swatchNames?.[sIdx] || `Tone ${sIdx + 1}`;
                                  const swatchKey = `${ev.id}-${sIdx}`;
                                  const isSwatchActive = activeSwatchKey === swatchKey;
                                  return (
                                    <div key={sIdx} className="group/swatch relative flex flex-col items-center">
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setActiveSwatchKey(isSwatchActive ? null : swatchKey)
                                        }
                                        className={`w-7 h-7 sm:w-7 sm:h-7 rounded-full shadow-xs border-2 border-white hover:scale-110 transition-transform cursor-pointer focus:outline-none ${isSwatchActive ? 'ring-2 ring-[#8E0E16]/50 scale-110' : 'ring-1 ring-[#D4AF37]/45'}`}
                                        style={{ backgroundColor: color }}
                                        title={name}
                                        aria-label={`Color swatch: ${name}`}
                                      />
                                      <span
                                        className={`absolute -bottom-5 text-[9px] font-sans font-medium text-[#705851] transition-opacity whitespace-nowrap pointer-events-none z-10 bg-white/95 px-1.5 py-0.5 rounded border border-[#D4AF37]/30 shadow-2xs ${
                                          isSwatchActive
                                            ? 'opacity-100'
                                            : 'opacity-0 group-hover/swatch:opacity-100'
                                        }`}
                                      >
                                        {name}
                                      </span>
                                    </div>
                                  );
                                })}
                              </div>

                              <p className="font-editorial text-sm font-semibold text-[#2B1B17]">
                                {ev.dressCodeTitle}
                              </p>
                            </div>
                          </div>
                        </div>

                        {/* Seamless Full-Height Right-Edge Real Event Photograph */}
                        <div className="event-photo-seam relative w-full h-[250px] sm:h-[340px] lg:h-auto lg:absolute lg:right-0 lg:inset-y-0 lg:w-[46%] xl:w-[43%] shrink-0 pointer-events-none select-none overflow-hidden z-0">
                          <img
                            src={artSrc}
                            alt={ev.title}
                            loading="lazy"
                            className={getEventPhotoClassName(ev.id)}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

      {/* Detail Modal with Smooth Spring Transition (Shared Across All Layouts) */}
      <AnimatePresence>
        {selectedEvent && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1A1222]/40 backdrop-blur-xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 25 }}
              transition={{ type: 'spring', damping: 26, stiffness: 300 }}
              className="bg-[#FFFDF9] rounded-3xl max-w-2xl w-full p-6 sm:p-8 relative shadow-2xl overflow-y-auto max-h-[90vh] text-[#2E1015] border border-[#DFCAB0]"
            >
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 p-2 rounded-full text-[#8E0E16] hover:text-[#2E1015] hover:bg-black/5 transition-colors cursor-pointer"
                aria-label="Close details"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="font-royal-custom text-xs font-bold px-2.5 py-0.5 rounded-full bg-white border border-[#DFCAB0]/70 text-[#8E0E16]">
                    {selectedEvent.dayLabel}
                  </span>
                  <span
                    className="text-xs uppercase tracking-[0.18em] font-bold px-2.5 py-0.5 rounded-full text-white"
                    style={{ backgroundColor: selectedEvent.accentColor }}
                  >
                    {selectedEvent.timeOfDay}
                  </span>
                </div>
                <h3 className="font-royal-custom text-2xl sm:text-3xl font-bold text-[#2E1015] tracking-[0.03em]">
                  {selectedEvent.title}
                </h3>
                <p className="font-serif-custom text-[#9A6C20] italic text-base mt-1 font-semibold">
                  {selectedEvent.subTitle}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6 text-xs sm:text-sm text-[#342226] font-medium p-4 rounded-2xl bg-[#FAF6F0] border border-[#DFCAB0]/50">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#8E0E16]" />
                  <span>{selectedEvent.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#9A6C20]" />
                  <span>{selectedEvent.time}</span>
                </div>
              </div>

              <p className="font-serif-custom text-[#342226] text-base leading-relaxed mb-6 font-normal">
                {selectedEvent.description}
              </p>

              {/* Dress code */}
              <div className="bg-[#FAF6F0] rounded-2xl p-5 mb-6 border border-[#DFCAB0]/50">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2 text-[#8E0E16] text-xs uppercase tracking-[0.1em] font-bold">
                    <Shirt className="w-4 h-4" />
                    <span>Dress Code</span>
                  </div>
                  <div className="flex gap-1.5">
                    {selectedEvent.swatches.map((c, i) => (
                      <span
                        key={i}
                        className="w-4 h-4 rounded-full shadow-sm border border-black/10"
                        style={{ backgroundColor: c }}
                      />
                    ))}
                  </div>
                </div>
                <p className="font-royal-custom text-sm font-bold text-[#2E1015]">
                  {selectedEvent.dressCodeTitle}
                </p>
              </div>

              <div className="flex items-center gap-3 text-xs text-[#8E0E16] mb-6 font-semibold">
                <Music className="w-4 h-4 text-[#8E0E16]" />
                <span><strong>Music Vibe:</strong> {selectedEvent.musicVibe}</span>
              </div>


            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
