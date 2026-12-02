import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BotanicalWeaving } from './BotanicalWeaving';

export const FamilyMarquee: React.FC = () => {
  // Presence background theme selector (defaults to sacred gold mandala aura)
  const [presenceBgTheme, setPresenceBgTheme] = useState<string>(() => {
    try {
      return localStorage.getItem('marquee_bg_theme') || 'mandala-gold';
    } catch {
      return 'mandala-gold';
    }
  });

  useEffect(() => {
    const handleStorage = () => {
      try {
        const saved = localStorage.getItem('marquee_bg_theme');
        if (saved) setPresenceBgTheme(saved);
      } catch {}
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  return (
    <section
      id="family-lineage"
      className="relative w-full py-12 sm:py-16 overflow-hidden select-none bg-gradient-to-b from-transparent via-[#F7F2EA]/40 to-transparent border-y border-[#D4AF37]/30 z-10"
    >
      {/* Subtle Botanical Weaving */}
      <BotanicalWeaving placement="top-right" opacity={0.30} width="clamp(8rem, 24vw, 14rem)" style={{ top: '0.8rem', right: '-0.5rem' }} />
      <BotanicalWeaving placement="bottom-left" opacity={0.25} width="clamp(7.5rem, 20vw, 12rem)" style={{ bottom: '0.8rem', left: '-0.5rem' }} />

      {/* ── CREATIVE LAYERED EDITORIAL HEADING ── */}
      <div className="relative max-w-4xl mx-auto px-4 text-center mb-8 sm:mb-12 overflow-visible">
        
        {/* ── LAYER 1: ARTISTIC BACKGROUND THEMES (NO TEXT CLUTTER) ── */}
        {presenceBgTheme === 'mandala-gold' && (
          /* Option 1: Sacred Gold Lotus Mandala Halo & Sunburst Aura */
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 flex items-center justify-center select-none"
          >
            {/* Radiant Amber-Gold Aura Glow */}
            <div
              className="w-[340px] sm:w-[500px] md:w-[600px] h-[240px] sm:h-[320px] md:h-[360px] rounded-full blur-2xl pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at 50% 50%, rgba(212,175,55,0.20) 0%, rgba(247,241,232,0.6) 45%, transparent 72%)',
              }}
            />
            {/* Sacred Fine-Line Lotus Mandala SVG */}
            <svg
              className="absolute w-[280px] sm:w-[390px] md:w-[450px] h-[280px] sm:h-[390px] md:h-[450px] text-[#D4AF37]/35"
              viewBox="0 0 400 400"
              fill="none"
              stroke="currentColor"
            >
              {/* Concentric Sacred Rings */}
              <circle cx="200" cy="200" r="190" strokeWidth="0.75" strokeDasharray="3 3" />
              <circle cx="200" cy="200" r="172" strokeWidth="0.5" />
              <circle cx="200" cy="200" r="150" strokeWidth="1" />
              <circle cx="200" cy="200" r="128" strokeWidth="0.5" strokeDasharray="2 2" />
              <circle cx="200" cy="200" r="105" strokeWidth="0.85" />
              <circle cx="200" cy="200" r="75" strokeWidth="0.5" />
              <circle cx="200" cy="200" r="42" strokeWidth="0.85" />
              <circle cx="200" cy="200" r="6" fill="currentColor" opacity="0.9" />

              {/* 16 Radial Rays */}
              {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map((angle, idx) => {
                const rad = (angle * Math.PI) / 180;
                const x1 = 200 + 45 * Math.cos(rad);
                const y1 = 200 + 45 * Math.sin(rad);
                const x2 = 200 + 170 * Math.cos(rad);
                const y2 = 200 + 170 * Math.sin(rad);
                return <line key={idx} x1={x1} y1={y1} x2={x2} y2={y2} strokeWidth="0.5" opacity="0.6" />;
              })}

              {/* Sacred 8-Petaled Lotus Arcs */}
              {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, idx) => (
                <g key={idx} transform={`rotate(${angle} 200 200)`}>
                  <path
                    d="M 200 95 C 185 130 185 165 200 200 C 215 165 215 130 200 95 Z"
                    strokeWidth="0.85"
                    opacity="0.8"
                  />
                  <circle cx="200" cy="85" r="2.5" fill="currentColor" opacity="0.85" />
                </g>
              ))}

              {/* Outer Sacred 16 Petal Tips */}
              {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map((angle, idx) => (
                <circle
                  key={idx}
                  cx={200 + 182 * Math.cos((angle * Math.PI) / 180)}
                  cy={200 + 182 * Math.sin((angle * Math.PI) / 180)}
                  r="1.75"
                  fill="currentColor"
                  opacity="0.85"
                />
              ))}
            </svg>
          </div>
        )}

        {presenceBgTheme === 'velvet-cream' && (
          /* Option 2: Ultra-Clean Velvet Cream with Minimalist Gold Diamond Bindu */
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center select-none"
          >
            <div className="w-full max-w-xl h-full flex flex-col justify-between items-center py-1 opacity-60">
              <div className="flex items-center gap-3 text-[#D4AF37] text-[11px]">
                <span className="w-20 h-[0.5px] bg-[#D4AF37]/60" />
                <span>✦</span>
                <span className="w-20 h-[0.5px] bg-[#D4AF37]/60" />
              </div>
              <div className="flex items-center gap-3 text-[#D4AF37] text-[11px]">
                <span className="w-20 h-[0.5px] bg-[#D4AF37]/60" />
                <span>✦</span>
                <span className="w-20 h-[0.5px] bg-[#D4AF37]/60" />
              </div>
            </div>
          </div>
        )}

        {presenceBgTheme === 'palace-arch' && (
          /* Option 3: Scalloped Indian Palace Mehrab Entrance Arch */
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 flex items-center justify-center select-none"
          >
            <div
              className="w-[320px] sm:w-[480px] md:w-[580px] h-[220px] sm:h-[280px] rounded-t-full border-t-2 border-x border-[#D4AF37]/35 relative"
              style={{
                background: 'radial-gradient(ellipse at 50% 30%, rgba(212,175,55,0.14) 0%, rgba(247,242,234,0.45) 50%, transparent 75%)',
              }}
            >
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[#D4AF37] text-sm">
                ❖
              </div>
              <div className="absolute inset-2 sm:inset-3 rounded-t-full border-t border-x border-[#D4AF37]/20 border-dashed" />
            </div>
          </div>
        )}

        {presenceBgTheme === 'sahyadri-ridge' && (
          /* Option 4: Sahyadri Mountain Horizon at Dawn */
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none z-0 flex items-end justify-center overflow-hidden opacity-35 select-none"
          >
            <svg className="w-full h-32 text-[#9A6C20]" viewBox="0 0 1200 120" preserveAspectRatio="none" fill="currentColor">
              <path d="M0,120 L0,90 Q120,40 240,75 T480,50 T720,80 T960,35 T1200,70 L1200,120 Z" opacity="0.3" />
              <path d="M0,120 L0,100 Q150,65 320,85 T650,60 T920,75 T1200,85 L1200,120 Z" opacity="0.5" />
            </svg>
          </div>
        )}

        {presenceBgTheme === 'shloka-ring' && (
          /* Option 5: Sacred Vedic Calligraphic Ring */
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 flex items-center justify-center select-none"
          >
            <div className="relative w-[300px] sm:w-[420px] md:w-[480px] h-[300px] sm:h-[420px] md:h-[480px] rounded-full border border-[#D4AF37]/30 flex items-center justify-center">
              <svg className="w-full h-full animate-[spin_140s_linear_infinite]" viewBox="0 0 400 400">
                <path id="shlokaCircle" d="M 200, 200 m -160, 0 a 160,160 0 1,1 320,0 a 160,160 0 1,1 -320,0" fill="none" />
                <text className="font-marathi text-[9.5px] fill-[#941B26]/40 tracking-[3.5px] font-bold">
                  <textPath href="#shlokaCircle" startOffset="0%">
                    ॥ सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते ॥ मातृ-पितृ चरणेभ्यो नमः ॥
                  </textPath>
                </text>
              </svg>
            </div>
          </div>
        )}

        {/* ── LAYER 2: AUSPICIOUS KICKER WITH HAIRLINE ACCENTS ── */}
        <div className="relative z-10 flex items-center justify-center mb-2.5">
          <div className="inline-flex items-center gap-2 bg-[#FAF7F2]/95 backdrop-blur-xs px-4 py-1 rounded-full border border-[#D4AF37]/50 shadow-xs">
            <span className="font-editorial text-[10px] sm:text-xs tracking-[0.32em] uppercase font-bold text-[#9A6C20]">
              ॥ <span className="font-marathi tracking-normal font-bold">मातृ-पितृ चरणेभ्यो नमः</span> ॥
            </span>
          </div>
        </div>

        {/* ── LAYER 3: BOLD EDITORIAL ENGLISH SERIF IN FOREGROUND ── */}
        <div className="relative z-10">
          <h2 className="font-editorial text-2xl sm:text-4xl lg:text-5xl text-[#1F191B] font-bold tracking-tight drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
            Awaiting Your Auspicious Presence
          </h2>
          <p className="font-editorial text-xs sm:text-sm italic text-[#634832] mt-1.5 max-w-xl mx-auto font-medium">
            &ldquo;With the eternal blessings of our revered ancestors and elders, the <strong className="font-bold text-[#8E0E16] not-italic">Biyani and Verma families</strong> cordially invite you.&rdquo;
          </p>
        </div>
      </div>

      {/* ── CONTINUOUS RUNNING MARQUEE (100% CARD-LESS) ── */}
      <div className="relative w-full border-y border-[#D4AF37]/35 py-4 bg-[#F5EFE6]/60 backdrop-blur-xs">
        {/* Subtle Fade Edge Gradients */}
        <div className="absolute left-0 inset-y-0 w-8 sm:w-20 md:w-28 bg-gradient-to-r from-[var(--color-bg)] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 inset-y-0 w-8 sm:w-20 md:w-28 bg-gradient-to-l from-[var(--color-bg)] to-transparent z-10 pointer-events-none" />

        <div className="flex overflow-hidden">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 38, ease: 'linear', repeat: Infinity }}
            className="flex items-center gap-6 sm:gap-10 whitespace-nowrap will-change-transform py-1"
          >
            {/* Segment 1: Verma Family Lineage */}
            <div className="inline-flex items-center gap-6">
              <div className="inline-flex flex-col items-center justify-center text-center px-3.5 py-1.5 rounded-xl bg-[#941B26]/10 border border-[#941B26]/25">
                <span className="text-[11px] tracking-[0.28em] uppercase font-bold text-[#941B26] leading-tight">
                  VERMA PARIVAR
                </span>
                <span className="text-[10px] tracking-[0.22em] uppercase font-semibold text-[#9A6C20] mt-0.5 leading-tight">
                  DELHI
                </span>
              </div>
              <div className="inline-flex flex-col items-center justify-center text-center">
                <span className="font-editorial text-lg sm:text-xl font-medium text-[#2B1B17]">
                  K. L. Verma and Shakuntala Devi
                </span>
                <span className="text-xs text-[#9A6C20] italic font-editorial mt-0.5">
                  (Grandparents)
                </span>
              </div>
              <span className="text-[#D4AF37] text-sm">&bull;</span>
              <div className="inline-flex flex-col items-center justify-center text-center">
                <span className="font-editorial text-lg sm:text-xl font-medium text-[#2B1B17]">
                  G. K. Verma and Rajni Verma
                </span>
                <span className="text-xs text-[#9A6C20] italic font-editorial mt-0.5">
                  (Parents)
                </span>
              </div>
              <span className="text-[#D4AF37] text-sm">&bull;</span>
              <div className="inline-flex flex-col items-center justify-center text-center">
                <span className="font-editorial text-lg sm:text-xl font-medium text-[#2B1B17]">
                  Ayush Verma and Aditi Kumar
                </span>
                <span className="text-xs text-[#9A6C20] italic font-editorial mt-0.5">
                  (Brother and Sister in Law)
                </span>
              </div>
            </div>

            {/* Central Auspicious Diamond */}
            <div className="inline-flex items-center gap-3 px-4 text-[#D4AF37]">
              <span className="text-xs">&diams;</span>
              <span className="text-xs tracking-[0.28em] uppercase font-semibold text-[#9A6C20]">
                DELHI &bull; NANDED
              </span>
              <span className="text-xs">&diams;</span>
            </div>

            {/* Segment 2: Biyani Family Lineage */}
            <div className="inline-flex items-center gap-6">
              <div className="inline-flex flex-col items-center justify-center text-center px-3.5 py-1.5 rounded-xl bg-[#941B26]/10 border border-[#941B26]/25">
                <span className="text-[11px] tracking-[0.28em] uppercase font-bold text-[#941B26] leading-tight">
                  BIYANI PARIVAR
                </span>
                <span className="text-[10px] tracking-[0.22em] uppercase font-semibold text-[#9A6C20] mt-0.5 leading-tight">
                  NANDED
                </span>
              </div>
              <div className="inline-flex flex-col items-center justify-center text-center">
                <span className="font-editorial text-lg sm:text-xl font-medium text-[#2B1B17]">
                  Madan Lal Biyani and Kachri Bai Biyani
                </span>
                <span className="text-xs text-[#9A6C20] italic font-editorial mt-0.5">
                  (Grandparents)
                </span>
              </div>
              <span className="text-[#D4AF37] text-sm">&bull;</span>
              <div className="inline-flex flex-col items-center justify-center text-center">
                <span className="font-editorial text-lg sm:text-xl font-medium text-[#2B1B17]">
                  Jugalkishor Biyani and Meena Biyani
                </span>
                <span className="text-xs text-[#9A6C20] italic font-editorial mt-0.5">
                  (Parents)
                </span>
              </div>
              <span className="text-[#D4AF37] text-sm">&bull;</span>
              <div className="inline-flex flex-col items-center justify-center text-center">
                <span className="font-editorial text-lg sm:text-xl font-medium text-[#2B1B17]">
                  Siddhi Biyani
                </span>
                <span className="text-xs text-[#9A6C20] italic font-editorial mt-0.5">
                  (Sister)
                </span>
              </div>
            </div>

            {/* Central Auspicious Shubh Vivah */}
            <div className="inline-flex items-center gap-3 px-4 text-[#D4AF37]">
              <span className="text-xs">&diams;</span>
              <span className="font-marathi tracking-normal text-xs font-bold text-[#9A6C20]">
                ॥ शुभ विवाह ॥
              </span>
              <span className="text-xs">&diams;</span>
            </div>

            {/* Duplicate for seamless 100% loop */}
            <div className="inline-flex items-center gap-6">
              <div className="inline-flex flex-col items-center justify-center text-center px-3.5 py-1.5 rounded-xl bg-[#941B26]/10 border border-[#941B26]/25">
                <span className="text-[11px] tracking-[0.28em] uppercase font-bold text-[#941B26] leading-tight">
                  VERMA PARIVAR
                </span>
                <span className="text-[10px] tracking-[0.22em] uppercase font-semibold text-[#9A6C20] mt-0.5 leading-tight">
                  DELHI
                </span>
              </div>
              <div className="inline-flex flex-col items-center justify-center text-center">
                <span className="font-editorial text-lg sm:text-xl font-medium text-[#2B1B17]">
                  K. L. Verma and Shakuntala Devi
                </span>
                <span className="text-xs text-[#9A6C20] italic font-editorial mt-0.5">
                  (Grandparents)
                </span>
              </div>
              <span className="text-[#D4AF37] text-sm">&bull;</span>
              <div className="inline-flex flex-col items-center justify-center text-center">
                <span className="font-editorial text-lg sm:text-xl font-medium text-[#2B1B17]">
                  G. K. Verma and Rajni Verma
                </span>
                <span className="text-xs text-[#9A6C20] italic font-editorial mt-0.5">
                  (Parents)
                </span>
              </div>
              <span className="text-[#D4AF37] text-sm">&bull;</span>
              <div className="inline-flex flex-col items-center justify-center text-center">
                <span className="font-editorial text-lg sm:text-xl font-medium text-[#2B1B17]">
                  Ayush Verma and Aditi Kumar
                </span>
                <span className="text-xs text-[#9A6C20] italic font-editorial mt-0.5">
                  (Brother and Sister in Law)
                </span>
              </div>
            </div>

            <div className="inline-flex items-center gap-3 px-4 text-[#D4AF37]">
              <span className="text-xs">&diams;</span>
              <span className="text-xs tracking-[0.28em] uppercase font-semibold text-[#9A6C20]">
                DELHI &bull; NANDED
              </span>
              <span className="text-xs">&diams;</span>
            </div>

            <div className="inline-flex items-center gap-6">
              <div className="inline-flex flex-col items-center justify-center text-center px-3.5 py-1.5 rounded-xl bg-[#941B26]/10 border border-[#941B26]/25">
                <span className="text-[11px] tracking-[0.28em] uppercase font-bold text-[#941B26] leading-tight">
                  BIYANI PARIVAR
                </span>
                <span className="text-[10px] tracking-[0.22em] uppercase font-semibold text-[#9A6C20] mt-0.5 leading-tight">
                  NANDED
                </span>
              </div>
              <div className="inline-flex flex-col items-center justify-center text-center">
                <span className="font-editorial text-lg sm:text-xl font-medium text-[#2B1B17]">
                  Madan Lal Biyani and Kachri Bai Biyani
                </span>
                <span className="text-xs text-[#9A6C20] italic font-editorial mt-0.5">
                  (Grandparents)
                </span>
              </div>
              <span className="text-[#D4AF37] text-sm">&bull;</span>
              <div className="inline-flex flex-col items-center justify-center text-center">
                <span className="font-editorial text-lg sm:text-xl font-medium text-[#2B1B17]">
                  Jugalkishor Biyani and Meena Biyani
                </span>
                <span className="text-xs text-[#9A6C20] italic font-editorial mt-0.5">
                  (Parents)
                </span>
              </div>
              <span className="text-[#D4AF37] text-sm">&bull;</span>
              <div className="inline-flex flex-col items-center justify-center text-center">
                <span className="font-editorial text-lg sm:text-xl font-medium text-[#2B1B17]">
                  Siddhi Biyani
                </span>
                <span className="text-xs text-[#9A6C20] italic font-editorial mt-0.5">
                  (Sister)
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
