import React, { useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import type { StoryPaletteConfig } from '../../data/storyPalettes';

interface ScrapbookBackgroundProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  totalMilestones: number;
  palette: StoryPaletteConfig;
}

// Sticker placement configuration spanning the 10-chapter horizontal track
const STICKER_PLACEMENTS = [
  // Chapter 1 (0vw - 100vw: Office Treasure Hunt)
  { type: 'treasureClue', top: '14%', left: '5vw', rotate: -8 },
  { type: 'tapePink', top: '6%', left: '7vw', rotate: 6 },
  { type: 'coffeeRing', top: '72%', left: '12vw', rotate: 4 },
  { type: 'arrow', top: '76%', left: '80vw', rotate: -10 },

  // Chapter 2 (100vw - 200vw: Acquaintances to Friends)
  { type: 'polaroid', top: '10%', left: '110vw', rotate: 6 },
  { type: 'tapeAmber', top: '8%', left: '112vw', rotate: -4 },
  { type: 'chai', top: '72%', left: '120vw', rotate: 8 },
  { type: 'heart', top: '18%', left: '182vw', rotate: -12 },

  // Chapter 3 (200vw - 300vw: Chai, Man Utd, Messi, Charger)
  { type: 'football', top: '12%', left: '215vw', rotate: -5 },
  { type: 'charger', top: '75%', left: '225vw', rotate: 6 },
  { type: 'tapeBlue', top: '8%', left: '280vw', rotate: 4 },
  { type: 'chai', top: '18%', left: '285vw', rotate: -6 },

  // Chapter 4 (300vw - 400vw: Started Dating)
  { type: 'heart', top: '12%', left: '315vw', rotate: 12 },
  { type: 'tapePink', top: '8%', left: '318vw', rotate: -5 },
  { type: 'sparkles', top: '74%', left: '330vw', rotate: -8 },
  { type: 'camera', top: '16%', left: '382vw', rotate: 4 },

  // Chapter 5 (400vw - 500vw: Travels - Kerala, Pondicherry, Mumbai)
  { type: 'palm', top: '12%', left: '415vw', rotate: -4 },
  { type: 'tapeAmber', top: '9%', left: '418vw', rotate: 6 },
  { type: 'arrow', top: '72%', left: '430vw', rotate: 10 },
  { type: 'camera', top: '16%', left: '482vw', rotate: -6 },

  // Chapter 6 (500vw - 600vw: Japan Boarding Pass)
  { type: 'sakura', top: '12%', left: '515vw', rotate: 5 },
  { type: 'tapePink', top: '9%', left: '518vw', rotate: -4 },
  { type: 'polaroid', top: '74%', left: '535vw', rotate: 8 },
  { type: 'sparkles', top: '18%', left: '585vw', rotate: -6 },

  // Chapter 7 (600vw - 700vw: The Roka)
  { type: 'rokaBadge', top: '12%', left: '615vw', rotate: -4 },
  { type: 'tapeAmber', top: '8%', left: '618vw', rotate: 5 },
  { type: 'heart', top: '75%', left: '635vw', rotate: 10 },
  { type: 'sparkles', top: '16%', left: '685vw', rotate: 4 },

  // Chapter 8 (700vw - 800vw: Live Counter)
  { type: 'coffeeRing', top: '14%', left: '715vw', rotate: 4 },
  { type: 'tapeBlue', top: '10%', left: '718vw', rotate: -6 },
  { type: 'camera', top: '76%', left: '740vw', rotate: 6 },
  { type: 'heart', top: '18%', left: '782vw', rotate: -12 },

  // Chapter 9 (800vw - 900vw: Years Timeline)
  { type: 'football', top: '12%', left: '815vw', rotate: 6 },
  { type: 'tapeAmber', top: '8%', left: '818vw', rotate: -4 },
  { type: 'polaroid', top: '75%', left: '835vw', rotate: -6 },
  { type: 'rokaBadge', top: '18%', left: '885vw', rotate: 8 },

  // Chapter 10 (900vw - 1000vw: Planning Forever After)
  { type: 'sparkles', top: '12%', left: '915vw', rotate: -5 },
  { type: 'tapePink', top: '8%', left: '918vw', rotate: 6 },
  { type: 'heart', top: '75%', left: '935vw', rotate: 12 },
  { type: 'palm', top: '16%', left: '980vw', rotate: -4 },
];

export const ScrapbookBackground: React.FC<ScrapbookBackgroundProps> = ({
  containerRef,
  totalMilestones,
  palette,
}) => {
  const { scrollXProgress } = useScroll({
    container: containerRef,
    axis: 'x',
  });

  const translateX = useTransform(
    scrollXProgress,
    [0, 1],
    ['0%', `-${100 - 100 / totalMilestones}%`]
  );

  // Vintage Hand-drawn & Scrapbook SVG elements dynamically harmonized with the active palette
  const stickers = useMemo<Record<string, React.ReactNode>>(() => {
    const cardStyle: React.CSSProperties = {
      backgroundColor: palette.stickerBg,
      borderColor: palette.stickerBorder,
      boxShadow: palette.pillShadow,
    };
    const strokeGold = palette.stickerAccent;
    const strokeCrimson = palette.stickerTitle;
    const fillCard = palette.isLight ? '#FAF7F2' : '#FFFDF9';

    return {
      // Treasure Hunt Clue Stamp
      treasureClue: (
        <div
          className="w-24 h-24 md:w-28 md:h-28 rounded-md border-2 border-dashed p-2 flex flex-col items-center justify-center rotate-[-10deg] opacity-90 select-none backdrop-blur-xs"
          style={cardStyle}
        >
          <span
            className="text-[7px] md:text-[8px] font-mono font-bold uppercase tracking-wider"
            style={{ color: palette.stickerAccent }}
          >
            CLUE #1 · 22 JUN
          </span>
          <span
            className="text-[10px] md:text-xs font-serif font-black my-0.5 tracking-tight text-center"
            style={{ color: palette.stickerTitle }}
          >
            TREASURE HUNT
          </span>
          <span
            className="text-[7px] font-mono uppercase font-semibold"
            style={{ color: palette.stickerSubtext }}
          >
            OFFICE EVENT 🏆
          </span>
        </div>
      ),

      // Football Doodle (Man Utd & Lionel Messi)
      football: (
        <div className="flex flex-col items-center opacity-80 drop-shadow-sm select-none">
          <svg viewBox="0 0 100 100" className="w-12 h-12 md:w-16 md:h-16">
            <circle cx="50" cy="50" r="38" fill={fillCard} stroke={strokeGold} strokeWidth="2.5" />
            <polygon points="50,30 65,42 60,60 40,60 35,42" fill={strokeCrimson} opacity="0.85" />
            <line x1="50" y1="30" x2="50" y2="12" stroke={strokeGold} strokeWidth="2" />
            <line x1="65" y1="42" x2="82" y2="38" stroke={strokeGold} strokeWidth="2" />
            <line x1="60" y1="60" x2="72" y2="78" stroke={strokeGold} strokeWidth="2" />
            <line x1="40" y1="60" x2="28" y2="78" stroke={strokeGold} strokeWidth="2" />
            <line x1="35" y1="42" x2="18" y2="38" stroke={strokeGold} strokeWidth="2" />
            <circle cx="50" cy="50" r="4" fill="#D4AF37" />
          </svg>
          <div
            className="flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full border shadow-sm"
            style={cardStyle}
          >
            <span className="text-[8px] font-mono font-bold text-[#8E0E16]">MAN UTD</span>
            <span style={{ color: palette.stickerSubtext }}>·</span>
            <span className="text-[8px] font-mono font-bold text-[#9A6C20]">MESSI #10</span>
          </div>
        </div>
      ),

      // Borrowed Charger Doodle
      charger: (
        <div
          className="flex items-center gap-1.5 px-3 py-1 rounded-full border opacity-90 rotate-[-8deg] select-none"
          style={cardStyle}
        >
          <span className="text-base">🔌</span>
          <span
            className="font-mono text-[9px] font-bold tracking-wider"
            style={{ color: palette.stickerTitle }}
          >
            &quot;WHO HAS A CHARGER?&quot;
          </span>
        </div>
      ),

      // Kerala & Pondicherry Palm Silhouette
      palm: (
        <svg viewBox="0 0 100 100" className="w-14 h-14 md:w-20 md:h-20 opacity-55">
          <path d="M50 90 Q 52 50 48 20" stroke={strokeGold} strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M48 20 Q 25 15 10 30" stroke="#4D7C5B" strokeWidth="2.5" fill="none" />
          <path d="M48 20 Q 30 5 18 10" stroke="#4D7C5B" strokeWidth="2.5" fill="none" />
          <path d="M48 20 Q 70 5 82 10" stroke="#4D7C5B" strokeWidth="2.5" fill="none" />
          <path d="M48 20 Q 75 15 90 30" stroke="#4D7C5B" strokeWidth="2.5" fill="none" />
        </svg>
      ),

      // Tokyo Sakura Stamp
      sakura: (
        <div
          className="flex items-center gap-1.5 px-3 py-1 rounded-full border opacity-90 rotate-6 select-none"
          style={cardStyle}
        >
          <span className="text-lg">🌸</span>
          <span
            className="font-mono text-[9px] tracking-widest font-bold uppercase"
            style={{ color: palette.stickerTitle }}
          >
            TOKYO 2025
          </span>
        </div>
      ),

      // Roka Blessing Stamp
      rokaBadge: (
        <div
          className="w-22 h-22 rounded-full border-2 border-double p-2 flex flex-col items-center justify-center rotate-4 opacity-90 select-none"
          style={cardStyle}
        >
          <span className="text-sm">💍</span>
          <span
            className="text-[8px] font-royal-custom font-bold uppercase tracking-wider"
            style={{ color: palette.stickerTitle }}
          >
            THE ROKA
          </span>
          <span
            className="text-[7px] font-mono font-semibold"
            style={{ color: palette.stickerSubtext }}
          >
            SEP 2026
          </span>
        </div>
      ),

      // Chai Glass Doodle
      chai: (
        <svg viewBox="0 0 100 100" className="w-16 h-16 md:w-24 md:h-24 opacity-65 select-none">
          <path d="M30 25 L35 85 L65 85 L70 25 Z" fill={fillCard} stroke={strokeGold} strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M28 25 L72 25" stroke={strokeCrimson} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M33 45 L35 80 L65 80 L67 45 Z" fill={strokeGold} opacity="0.35" />
          <path d="M42 18 Q40 8 46 4" stroke={strokeGold} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.8" />
          <path d="M54 20 Q56 10 50 6" stroke={strokeGold} strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.8" />
        </svg>
      ),

      // Coffee Ring Stain
      coffeeRing: (
        <svg viewBox="0 0 100 100" className="w-24 h-24 md:w-36 md:h-36 opacity-25 select-none">
          <circle cx="50" cy="50" r="36" stroke={strokeGold} strokeWidth="3.5" fill="none" strokeDasharray="140" strokeDashoffset="12" />
          <circle cx="48" cy="52" r="39" stroke={strokeCrimson} strokeWidth="1.5" fill="none" strokeDasharray="170" strokeDashoffset="45" opacity="0.6" />
          <circle cx="62" cy="18" r="3" fill={strokeGold} opacity="0.7" />
          <circle cx="22" cy="68" r="2.5" fill={strokeCrimson} opacity="0.6" />
        </svg>
      ),

      // Vintage Polaroid Outline
      polaroid: (
        <svg viewBox="0 0 100 120" className="w-20 h-24 md:w-28 md:h-36 opacity-75 drop-shadow-sm select-none">
          <rect x="5" y="5" width="90" height="110" fill={fillCard} rx="2" stroke={strokeGold} strokeWidth="1.5" />
          <rect x="10" y="10" width="80" height="75" fill={palette.isLight ? '#EFE6D8' : '#3A060E'} />
          <path d="M22 98 Q 42 92 58 100 T 78 95" stroke={strokeCrimson} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.65" />
        </svg>
      ),

      // Washi Tapes
      tapePink: (
        <div
          className="w-16 h-5 sm:w-24 sm:h-7 md:w-32 md:h-8 bg-[#941B26]/20 opacity-85 border-b border-[#941B26]/25 shadow-2xs"
          style={{ clipPath: 'polygon(2% 0%, 98% 4%, 95% 100%, 0% 96%)' }}
        />
      ),
      tapeAmber: (
        <div
          className="w-16 h-5 sm:w-24 sm:h-7 md:w-32 md:h-8 bg-[#D4AF37]/30 opacity-85 border-b border-[#B88E3E]/35 shadow-2xs"
          style={{ clipPath: 'polygon(0% 4%, 96% 0%, 100% 96%, 4% 100%)' }}
        />
      ),
      tapeBlue: (
        <div
          className="w-16 h-5 sm:w-24 sm:h-7 md:w-28 md:h-8 bg-[#C5A265]/25 opacity-85 border-b border-[#B88E3E]/30 shadow-2xs"
          style={{ clipPath: 'polygon(3% 0%, 97% 6%, 94% 100%, 0% 94%)' }}
        />
      ),

      // Sketchy Heart
      heart: (
        <svg viewBox="0 0 100 100" className="w-8 h-8 md:w-12 md:h-12 opacity-65 select-none">
          <path
            d="M50 88 C 20 60 10 40 10 25 C 10 10 30 5 50 20 C 70 5 90 10 90 25 C 90 40 80 60 50 88 Z"
            fill="none"
            stroke={strokeCrimson}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path d="M30 30 Q 50 40 40 60 T 60 40" stroke={strokeGold} fill="none" strokeWidth="2" opacity="0.7" />
        </svg>
      ),

      // Hand-drawn Arrow
      arrow: (
        <svg viewBox="0 0 100 100" className="w-10 h-10 md:w-16 md:h-16 opacity-60 select-none">
          <path
            d="M20 75 Q 35 30 80 20 M 60 15 L 80 20 L 75 40"
            fill="none"
            stroke={strokeGold}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),

      // Camera Doodle
      camera: (
        <svg viewBox="0 0 100 100" className="w-12 h-12 md:w-16 md:h-16 opacity-55 select-none">
          <rect x="15" y="30" width="70" height="50" rx="6" fill="none" stroke={strokeGold} strokeWidth="2.5" />
          <path d="M32 30 L37 20 L63 20 L68 30" fill="none" stroke={strokeGold} strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="50" cy="55" r="14" fill="none" stroke={strokeGold} strokeWidth="2.5" />
          <circle cx="73" cy="40" r="4" fill={strokeCrimson} />
        </svg>
      ),

      // Sparkles
      sparkles: (
        <svg viewBox="0 0 80 80" className="w-10 h-10 md:w-14 md:h-14 opacity-70 select-none">
          <path d="M40 5 L43 32 L70 35 L43 38 L40 65 L37 38 L10 35 L37 32 Z" fill={strokeGold} />
          <path d="M62 12 L64 22 L74 24 L64 26 L62 36 L60 26 L50 24 L60 22 Z" fill={strokeCrimson} opacity="0.65" />
        </svg>
      ),
    };
  }, [palette]);

  return (
    <motion.div
      className="absolute top-0 bottom-0 left-0 h-full pointer-events-none z-0"
      style={{
        width: `${100 * totalMilestones}vw`,
        x: translateX,
        backgroundImage: `radial-gradient(${palette.dotColor} 1.35px, transparent 1.35px)`,
        backgroundSize: '36px 36px',
      }}
    >
      {/* Sinuous Hand-drawn Connecting Journey Line across all 10 chapters */}
      <svg
        className="absolute inset-0 w-full h-full opacity-55 pointer-events-none"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="storyJourneyGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor={palette.journeyLineColors[0]} />
            <stop offset="25%" stopColor={palette.journeyLineColors[1]} />
            <stop offset="50%" stopColor={palette.journeyLineColors[2]} />
            <stop offset="75%" stopColor={palette.journeyLineColors[1]} />
            <stop offset="100%" stopColor={palette.journeyLineColors[0]} />
          </linearGradient>
          <filter id="glowStoryLine" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor={palette.journeyLineGlow} floodOpacity="0.8" />
          </filter>
        </defs>
        <path
          d={`M -100 500 Q 500 800, 1000 400 T 2500 650 T 4000 350 T 5500 600 T 7000 380 T 8500 620 T 9500 390 T ${1000 * totalMilestones} 450`}
          fill="none"
          stroke="url(#storyJourneyGrad)"
          strokeWidth="2.8"
          strokeDasharray="12 12"
          filter="url(#glowStoryLine)"
        />
      </svg>

      {/* Floating Vintage Scrapbook Stickers */}
      {STICKER_PLACEMENTS.map((sticker, idx) => (
        <div
          key={idx}
          className="absolute pointer-events-none transition-transform"
          style={{
            top: sticker.top,
            left: sticker.left,
            transform: `rotate(${sticker.rotate}deg)`,
          }}
        >
          {stickers[sticker.type]}
        </div>
      ))}
    </motion.div>
  );
};
