import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
  Calendar,
  Volume2,
  Sparkles,
  Compass,
  Check,
  ExternalLink,
  Mountain,
  Feather,
  Send,
  Plus,
  X,
} from 'lucide-react';
import { MOUNTAIN_OPTIONS } from '../data/mountainOptions';
import { CELEBRATION_THEMES } from '../data/celebrationThemes';
import { BotanicalWeaving } from './BotanicalWeaving';
import { NAVBAR_THEMES, HERO_HEADER_THEMES } from '../data/headerOptions';
import { PRESENCE_BG_OPTIONS } from '../data/presenceOptions';
import { Events } from './Events';
import { SunriseCountdown } from './SunriseCountdown';
import { STORY_PALETTES, getStoredStoryPalette, type StoryPaletteId } from '../data/storyPalettes';

interface MockupsPageProps {
  onBackToHome: () => void;
}

export const MockupsPage: React.FC<MockupsPageProps> = ({ onBackToHome }) => {
  const [activeTab, setActiveTab] = useState<'presence' | 'header' | 'mountain' | 'guestbook' | 'blessings' | 'blueprint' | 'celebration' | 'events' | 'countdown' | 'story-bg'>(() => {
    if (typeof window !== 'undefined') {
      const hash = (window.location.hash || '').toLowerCase();
      if (hash.includes('story')) return 'story-bg';
      if (hash.includes('countdown') || hash.includes('timer')) return 'countdown';
      if (hash.includes('blessing') || hash.includes('guestbook')) return 'guestbook';
      if (hash.includes('event')) return 'events';
      if (hash.includes('celebration')) return 'celebration';
      if (hash.includes('header')) return 'header';
      if (hash.includes('mountain')) return 'mountain';
      if (hash.includes('blueprint')) return 'blueprint';
    }
    return 'story-bg';
  });
  const [storyPaletteOption, setStoryPaletteOption] = useState<StoryPaletteId>(() => getStoredStoryPalette().id);
  const [presenceBgOption, setPresenceBgOption] = useState<string>(() => {
    try {
      return localStorage.getItem('marquee_bg_theme') || 'mandala-gold';
    } catch {
      return 'mandala-gold';
    }
  });
  const [blessingFormStyle, setBlessingFormStyle] = useState<'ribbon-bar' | 'expandable-pill' | 'postcard-strip' | 'modal-trigger'>(() => {
    try {
      const saved = localStorage.getItem('wedding_blessing_form_style');
      if (saved === 'ribbon-bar' || saved === 'expandable-pill' || saved === 'postcard-strip' || saved === 'modal-trigger') {
        return saved;
      }
    } catch {}
    return 'ribbon-bar';
  });
  const [demoDrawerOpen, setDemoDrawerOpen] = useState<boolean>(false);
  const [demoModalOpen, setDemoModalOpen] = useState<boolean>(false);
  const [countdownSubTheme, setCountdownSubTheme] = useState<'astrolabe' | 'surya-mandala' | 'astronomical-arc' | 'sahyadri-dawn' | 'zero-hour'>('astrolabe');
  const [showAllCountdownMockups, setShowAllCountdownMockups] = useState<boolean>(false);
  const [countdownTime, setCountdownTime] = useState({ days: 88, hours: 14, minutes: 22, seconds: 45 });

  React.useEffect(() => {
    const targetDate = new Date('2027-02-02T10:00:00+05:30').getTime();
    const calc = () => {
      const diff = targetDate - Date.now();
      if (diff > 0) {
        setCountdownTime({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / (1000 * 60)) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        });
      }
    };
    calc();
    const t = setInterval(calc, 1000);
    return () => clearInterval(t);
  }, []);

  const toDevanagari = (num: number | string) =>
    String(num).replace(/[0-9]/g, (d) => ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'][parseInt(d, 10)]);

  const [celebrationSubOption, setCelebrationSubOption] = useState<string>(() => {
    try {
      const saved = localStorage.getItem('grand_celebration_theme');
      if (saved && saved !== 'opt1-palace-cinematic') return saved;
      return 'opt2-twilight-terrace';
    } catch {
      return 'opt2-twilight-terrace';
    }
  });
  const [navbarThemeOption, setNavbarThemeOption] = useState<string>(() => {
    try {
      return localStorage.getItem('navbar_theme') || 'opt1-floating-capsule';
    } catch {
      return 'opt1-floating-capsule';
    }
  });
  const [heroHeaderOption, setHeroHeaderOption] = useState<string>(() => {
    try {
      return localStorage.getItem('hero_header_theme') || 'hero1-mountain-watermark';
    } catch {
      return 'hero1-mountain-watermark';
    }
  });
  const [celebrationStyleOption, setCelebrationStyleOption] = useState<string>(() => {
    try {
      return localStorage.getItem('wedding_celebration_style') || 'gazette';
    } catch {
      return 'gazette';
    }
  });
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Sync state if theme is equipped from another window or component
  React.useEffect(() => {
    const onStorage = () => {
      try {
        const savedForm = localStorage.getItem('wedding_blessing_form_style');
        if (savedForm === 'ribbon-bar' || savedForm === 'expandable-pill' || savedForm === 'postcard-strip' || savedForm === 'modal-trigger') {
          setBlessingFormStyle(savedForm);
        }
        const savedPres = localStorage.getItem('marquee_bg_theme');
        if (savedPres) setPresenceBgOption(savedPres);
        const savedCeleb = localStorage.getItem('grand_celebration_theme');
        if (savedCeleb) setCelebrationSubOption(savedCeleb);
        const savedNav = localStorage.getItem('navbar_theme');
        if (savedNav) setNavbarThemeOption(savedNav);
        const savedHero = localStorage.getItem('hero_header_theme');
        if (savedHero) setHeroHeaderOption(savedHero);
        const savedCelebStyle = localStorage.getItem('wedding_celebration_style');
        if (savedCelebStyle) setCelebrationStyleOption(savedCelebStyle);
        setStoryPaletteOption(getStoredStoryPalette().id);
      } catch {}
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  const equipTheme = (key: string, val: string, name: string) => {
    try {
      localStorage.setItem(key, val);
      if (key === 'wedding_blessing_form_style') {
        setBlessingFormStyle(val as any);
      }
      if (key === 'grand_celebration_theme') {
        setCelebrationSubOption(val);
      }
      if (key === 'navbar_theme') {
        setNavbarThemeOption(val);
      }
      if (key === 'hero_header_theme') {
        setHeroHeaderOption(val);
      }
      if (key === 'marquee_bg_theme') {
        setPresenceBgOption(val);
      }
      if (key === 'wedding_celebration_style') {
        setCelebrationStyleOption(val);
      }
      if (key === 'story_bg_palette') {
        setStoryPaletteOption(val as StoryPaletteId);
      }
      window.dispatchEvent(new Event('storage'));
      showToast(`✓ ${name} equipped on live website!`);
    } catch {
      showToast(`✓ ${name} selected!`);
    }
  };

  return (
    <div className="min-h-screen pt-24 sm:pt-28 pb-24 px-4 sm:px-6 lg:px-8 bg-[#FAF7F2] text-[#1A1222] relative overflow-hidden">
      {/* Subtle Botanical Weavings */}
      <BotanicalWeaving placement="top-right" opacity={0.32} width="clamp(9rem, 24vw, 15rem)" style={{ top: '1.5rem', right: '-0.5rem' }} />
      <BotanicalWeaving placement="bottom-left" opacity={0.26} width="clamp(8rem, 20vw, 13rem)" style={{ bottom: '1.5rem', left: '-0.5rem' }} />

      <div className="max-w-6xl mx-auto space-y-8 relative z-10">
        
        {/* Navigation & Header */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-[#D4AF37]/40 pb-5">
          <button
            onClick={onBackToHome}
            className="group inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] font-bold text-[#8E0E16] hover:text-[#1A1222] transition-colors cursor-pointer border-b border-[#D4AF37]/50 pb-0.5"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
            <span>॥ मुख्य द्वार ॥ &middot; Back to Celebration</span>
          </button>

          <a
            href="/mockups.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#16141D] text-white text-xs font-semibold tracking-wider hover:bg-[#2E1015] transition-all shadow-sm"
          >
            <span>Open Standalone HTML Studio</span>
            <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
          </a>
        </div>

        {/* Page Hero */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/90 border border-[#D4AF37]/50 shadow-xs text-xs uppercase tracking-[0.25em] font-bold text-[#8E0E16]">
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>Interactive Design Mockups Atelier</span>
          </div>
          <h1 className="font-royal-custom text-3xl sm:text-5xl font-bold text-[#1A1222] tracking-tight">
            Anushka &amp; Yash Visual Mockups
          </h1>
          <p className="font-serif-custom text-sm sm:text-base text-[#5A4F44] italic max-w-2xl mx-auto">
            Live in-app preview of all requested section mockups. Choose any aesthetic to inspect or equip it live across the site.
          </p>

          {/* Master Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
            {[
              { id: 'story-bg', label: '🎨 Our Story Carousel Color Schemes (5 Mockups)' },
              { id: 'guestbook', label: '✒️ Blessing Form Mockups (4 Compact Designs)' },
              { id: 'countdown', label: '⏳ Countdown Screens (4 Visions + Final State)' },
              { id: 'events', label: '🎉 Wedding Celebrations & Programme (3 Views)' },
              { id: 'celebration', label: '★ Save The Date Banners (4 Mockups)' },
              { id: 'presence', label: '✨ Auspicious Presence BG (5 Options)' },
              { id: 'header', label: '👑 Header Architectures (4 Navbar + 4 Hero Titles)' },
              { id: 'mountain', label: '1. Mountain Backdrop (Realistic Sahyadri Massif)' },
              { id: 'blueprint', label: '3. Destination & Travel Blueprint (Astrolabe & Monolith)' },
            ].map(tab => {
              const isActive = activeTab === tab.id || (tab.id === 'guestbook' && (activeTab as string) === 'blessings');
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#8E0E16] text-white shadow-md'
                      : 'bg-white/80 border border-[#D4AF37]/40 text-[#705851] hover:text-[#1A1222]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── SECTION: OUR STORY CAROUSEL COLOR SCHEMES (5 VISUAL MOCKUPS) ── */}
        {activeTab === 'story-bg' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="bg-[#FFFDF9] rounded-2xl p-6 sm:p-8 border border-[#D4AF37]/50 shadow-sm space-y-3 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#D4AF37]/40 text-xs uppercase tracking-widest font-bold text-[#8E0E16]">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>5 WEBSITE-MATCHED CAROUSEL PALETTES &middot; OUR STORY PAGE</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold inline-flex items-center gap-1.5 shadow-2xs self-center sm:self-auto">
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span>
                    Active: {STORY_PALETTES.find((p) => p.id === storyPaletteOption)?.name}
                  </span>
                </span>
              </div>

              <h2 className="font-royal-custom text-2xl sm:text-4xl font-bold text-[#1A1222]">
                Our Story Carousel Color Scheme Mockups
              </h2>
              <p className="text-sm text-[#705851] max-w-3xl leading-relaxed">
                Re-harmonized with the website&rsquo;s signature <strong>350 GSM Ivory Parchment (<code>#FAF7F2</code>), Royal Crimson (<code>#8E0E16</code>), and Temple Gold (<code>#D4AF37</code>)</strong> stationery palette. Every mockup updates the entire carousel end-to-end: canvas, top navigation pills, prev/next arrows, scrapbook stickers, and bottom timeline scrubber. Click <strong>Equip to Our Story</strong> on any design to apply it live.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {STORY_PALETTES.map((pal, idx) => {
                const isEquipped = storyPaletteOption === pal.id;
                return (
                  <div
                    key={pal.id}
                    className={`rounded-3xl border-2 overflow-hidden bg-[#FAF7F2] shadow-lg transition-all ${
                      isEquipped ? 'border-[#8E0E16] ring-2 ring-[#8E0E16]/30' : 'border-[#D4AF37]/50'
                    }`}
                  >
                    {/* Header Bar */}
                    <div className="p-5 border-b border-[#D4AF37]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-[#FAF7F2] via-white to-[#FAF7F2]">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-[#8E0E16] text-white tracking-wider">
                            Option {idx + 1}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#D4AF37]/20 text-[#8E0E16] border border-[#D4AF37]/40">
                            {pal.badge}
                          </span>
                          <span className="text-[11px] font-serif italic text-[#705851]">
                            &middot; {pal.vibe}
                          </span>
                          {isEquipped && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-800 border border-emerald-500/40 inline-flex items-center gap-1">
                              <Check className="w-3 h-3 text-emerald-700" />
                              Equipped on Live Story Page
                            </span>
                          )}
                        </div>
                        <h3 className="font-royal-custom text-xl sm:text-2xl font-bold text-[#1A1222]">
                          {pal.name}
                        </h3>
                        <p className="text-xs text-[#705851] max-w-2xl">
                          {pal.description}
                        </p>

                        {/* Color Swatches */}
                        <div className="flex flex-wrap items-center gap-3 pt-2">
                          {pal.swatches.map((sw) => (
                            <div
                              key={sw.hex}
                              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-[#D4AF37]/35 shadow-2xs"
                            >
                              <span
                                className="w-3.5 h-3.5 rounded-full border border-black/15 shrink-0"
                                style={{ backgroundColor: sw.hex }}
                              />
                              <span className="text-[10px] font-bold text-[#1F191B]">{sw.label}</span>
                              <span className="text-[9px] font-mono text-[#705851]">{sw.hex}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => equipTheme('story_bg_palette', pal.id, pal.name)}
                        className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 shrink-0 ${
                          isEquipped
                            ? 'bg-emerald-700 text-white shadow-md'
                            : 'bg-[#8E0E16] text-white hover:bg-[#68090F] shadow-sm'
                        }`}
                      >
                        {isEquipped ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Equipped Live</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Equip to Our Story</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* ── LIVE MINIATURE FULL OUR STORY CAROUSEL PREVIEW ── */}
                    <div
                      className="relative w-full min-h-[430px] sm:min-h-[470px] overflow-hidden flex flex-col justify-between p-4 sm:p-6 select-none"
                      style={{ backgroundColor: pal.baseBg, color: pal.textPrimary }}
                    >
                      {/* Radial Atmospheric Glow */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 pointer-events-none"
                        style={{ background: pal.radialOverlay }}
                      />
                      {/* Soft Edge Vignette */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 pointer-events-none"
                        style={{ background: pal.vignetteOverlay }}
                      />
                      {/* Dotted Scrapbook Paper Micro-Dots */}
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          backgroundImage: `radial-gradient(${pal.dotColor} 1.4px, transparent 1.4px)`,
                          backgroundSize: '26px 26px',
                        }}
                      />
                      {/* Connecting Golden/Crimson Journey Wave */}
                      <svg
                        aria-hidden="true"
                        className="absolute inset-0 w-full h-full pointer-events-none opacity-60"
                        viewBox="0 0 800 380"
                        preserveAspectRatio="none"
                        fill="none"
                      >
                        <path
                          d="M 0 215 Q 200 120 400 195 T 800 155"
                          stroke={pal.journeyLineColors[0]}
                          strokeWidth="2.4"
                          strokeDasharray="10 10"
                        />
                      </svg>

                      {/* Mini Scrapbook Sticker Stamp (top-left background accent) */}
                      <div
                        aria-hidden="true"
                        className="hidden sm:flex absolute top-16 left-6 w-20 h-20 rounded-md border-2 border-dashed p-1.5 flex-col items-center justify-center -rotate-8 opacity-85 pointer-events-none z-1"
                        style={{
                          backgroundColor: pal.stickerBg,
                          borderColor: pal.stickerBorder,
                          boxShadow: pal.pillShadow,
                        }}
                      >
                        <span className="text-[7px] font-mono font-bold uppercase" style={{ color: pal.stickerAccent }}>
                          CLUE #1
                        </span>
                        <span className="text-[9px] font-serif font-black text-center leading-tight" style={{ color: pal.stickerTitle }}>
                          TREASURE HUNT
                        </span>
                      </div>

                      {/* Simulated Floating Top Navigation Header */}
                      <div className="relative z-20 flex items-center justify-between gap-2">
                        <div
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider border backdrop-blur-md"
                          style={{
                            backgroundColor: pal.pillBg,
                            borderColor: pal.pillBorder,
                            color: pal.pillText,
                            boxShadow: pal.pillShadow,
                          }}
                        >
                          <ArrowLeft className="w-3 h-3" style={{ color: pal.pillAccent }} />
                          <span>Back to Invitation</span>
                        </div>

                        <div
                          className="hidden sm:inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs border backdrop-blur-md"
                          style={{
                            backgroundColor: pal.pillBg,
                            borderColor: pal.pillBorder,
                            color: pal.pillText,
                            boxShadow: pal.pillShadow,
                          }}
                        >
                          <span className="font-royal-custom font-bold" style={{ color: pal.pillAccent }}>
                            Anushka &amp; Yash
                          </span>
                          <span className="opacity-45">&middot;</span>
                          <span className="font-serif italic text-[11px] opacity-90">Two States, One Story</span>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <div
                            className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-wider border backdrop-blur-md"
                            style={{
                              backgroundColor: pal.pillBg,
                              borderColor: pal.pillBorder,
                              color: pal.pillText,
                              boxShadow: pal.pillShadow,
                            }}
                          >
                            <Calendar className="w-3 h-3" style={{ color: pal.pillAccent }} />
                            <span>Events</span>
                          </div>
                          <div
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[10px] font-mono font-bold border backdrop-blur-md"
                            style={{
                              backgroundColor: pal.pillBg,
                              borderColor: pal.pillBorder,
                              color: pal.pillText,
                              boxShadow: pal.pillShadow,
                            }}
                          >
                            <Volume2 className="w-3 h-3" style={{ color: pal.pillAccent }} />
                            <span className="hidden sm:inline">Music</span>
                          </div>
                        </div>
                      </div>

                      {/* Left / Right Carousel Arrows */}
                      <div
                        aria-hidden="true"
                        className="hidden sm:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full border items-center justify-center backdrop-blur-md"
                        style={{
                          backgroundColor: pal.arrowBg,
                          borderColor: pal.arrowBorder,
                          color: pal.arrowIcon,
                          boxShadow: pal.arrowShadow,
                        }}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </div>
                      <div
                        aria-hidden="true"
                        className="hidden sm:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full border items-center justify-center backdrop-blur-md"
                        style={{
                          backgroundColor: pal.arrowBg,
                          borderColor: pal.arrowBorder,
                          color: pal.arrowIcon,
                          boxShadow: pal.arrowShadow,
                        }}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </div>

                      {/* Simulated Carousel Slide: Polaroid + Parchment Milestone Card */}
                      <div className="relative z-10 my-6 flex flex-col md:flex-row items-center justify-center gap-5 sm:gap-8 max-w-3xl mx-auto w-full px-4 sm:px-10">
                        {/* Tilted Polaroid */}
                        <div className="relative bg-white p-2.5 pb-7 rounded-sm shadow-[0_14px_32px_rgba(46,16,21,0.18)] -rotate-2 max-w-[205px] w-full border border-stone-200 shrink-0">
                          {/* Washi Tape */}
                          <div
                            className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 rounded-[1px] rotate-2 opacity-85 shadow-2xs"
                            style={{ backgroundColor: 'rgba(185, 28, 42, 0.45)' }}
                          />
                          <div className="w-full aspect-[4/3] rounded-[2px] overflow-hidden bg-stone-100 border border-stone-200/70">
                            <img
                              src="/images/delhi_side.webp"
                              alt="Story milestone preview"
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <p className="font-serif italic text-[10px] text-stone-500 text-center mt-2">
                            &ldquo;Where the journey began · 2022&rdquo;
                          </p>
                        </div>

                        {/* Aged Parchment Story Card (matches actual MilestoneCard) */}
                        <div className="relative bg-[#FAF6EE] p-5 sm:p-6 rounded-xs shadow-[0_14px_34px_rgba(46,16,21,0.14)] border border-[#E8DEC8] rotate-1 text-left max-w-md w-full">
                          {/* Tear-off Calendar Block */}
                          <div className="absolute -top-4 -right-2.5 w-11 bg-[#FFFDF9] rounded-xs shadow-md border border-stone-300 overflow-hidden rotate-6">
                            <div className="bg-[#8E0E16] text-white text-[7px] font-bold uppercase py-0.5 text-center tracking-wider">
                              JUN
                            </div>
                            <div className="py-0.5 text-stone-800 font-serif font-black text-xs text-center">
                              2022
                            </div>
                          </div>
                          <span className="text-[9px] font-bold uppercase tracking-widest text-[#8E0E16] block mb-1">
                            Office Event &middot; Clue #1: Destiny
                          </span>
                          <h4 className="font-royal-custom text-lg sm:text-2xl font-bold text-[#2E1015] leading-tight mb-1.5">
                            The Office Treasure Hunt
                          </h4>
                          <p className="font-serif italic text-[11px] sm:text-xs text-[#8E0E16] font-semibold mb-2">
                            &ldquo;We were looking for clues, but ended up finding the greatest treasure of all.&rdquo;
                          </p>
                          <p className="font-sans text-[10px] sm:text-[11px] text-stone-700 leading-relaxed line-clamp-2">
                            On 22nd June 2022, our paths crossed amidst solving riddles and friendly chaos — and a lifelong spark ignited.
                          </p>
                        </div>
                      </div>

                      {/* Simulated Bottom Interactive Timeline Scrubber */}
                      <div
                        className="relative z-20 -mx-4 sm:-mx-6 -mb-4 sm:-mb-6 px-6 sm:px-10 pt-8 pb-6"
                        style={{ background: pal.scrubberFade }}
                      >
                        <div className="relative max-w-2xl mx-auto">
                          {/* Walking Couple Avatar above Active Node */}
                          <div className="absolute -top-8 left-[35%] -translate-x-1/2 z-30">
                            <div
                              className="w-9 h-9 rounded-full overflow-hidden border-2 flex items-center justify-center"
                              style={{
                                backgroundColor: pal.avatarBg,
                                borderColor: pal.avatarBorder,
                                boxShadow: pal.pillShadow,
                              }}
                            >
                              <img
                                src="/images/couple_transparent.webp"
                                alt="Anushka & Yash"
                                className="w-[88%] h-[88%] object-contain"
                              />
                            </div>
                          </div>

                          {/* Track Bar */}
                          <div
                            className="relative h-1.5 rounded-full border"
                            style={{
                              backgroundColor: pal.trackBg,
                              borderColor: pal.trackBorder,
                            }}
                          >
                            <div
                              className="absolute inset-y-0 left-0 w-[35%] rounded-full"
                              style={{ background: pal.progressGradient }}
                            />

                            {/* Milestone Nodes & Date Badges */}
                            {[
                              { label: 'Jun 2022', pos: 8, passed: true, active: false },
                              { label: 'Dec 2022', pos: 35, passed: true, active: true },
                              { label: '2024 Trips', pos: 64, passed: false, active: false },
                              { label: 'Feb 2027', pos: 92, passed: false, active: false },
                            ].map((node) => (
                              <div
                                key={node.label}
                                className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center"
                                style={{ left: `${node.pos}%` }}
                              >
                                <div
                                  className="w-3.5 h-3.5 rounded-full border-2"
                                  style={{
                                    backgroundColor: node.passed ? pal.avatarBg : pal.nodeInactiveBg,
                                    borderColor: node.passed ? pal.avatarBorder : pal.nodeInactiveBorder,
                                  }}
                                />
                                <span
                                  className="mt-2 px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border whitespace-nowrap"
                                  style={{
                                    backgroundColor: node.active ? pal.dateBadgeActiveBg : pal.dateBadgeBg,
                                    borderColor: pal.dateBadgeBorder,
                                    color: node.active ? pal.dateBadgeActiveText : pal.dateBadgeInactiveText,
                                    boxShadow: pal.pillShadow,
                                  }}
                                >
                                  {node.label}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ── SECTION: AUSPICIOUS PRESENCE BACKGROUND OPTIONS (5 VISIONS) ── */}
        {activeTab === 'presence' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="bg-[#FFFDF9] rounded-2xl p-6 sm:p-8 border border-[#D4AF37]/50 shadow-sm space-y-3 text-center sm:text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#D4AF37]/40 text-xs uppercase tracking-widest font-bold text-[#8E0E16]">
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span>5 BESPOKE BACKGROUND VISIONS &middot; AWAITING YOUR AUSPICIOUS PRESENCE</span>
              </div>
              <h2 className="font-royal-custom text-2xl sm:text-4xl font-bold text-[#1A1222]">
                Artistic Backgrounds Behind &ldquo;Awaiting Your Auspicious Presence&rdquo;
              </h2>
              <p className="text-sm text-[#705851] max-w-3xl leading-relaxed">
                Direct implementation of your design critique to change the background behind the family welcome banner. The distracting Devanagari text-watermark collision has been removed in favor of sacred gold geometry, minimalist velvet calm, royal palace architecture, mountain horizons, and authentic Vedic halos. Click any option to equip it immediately on the live website.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {PRESENCE_BG_OPTIONS.map((opt, idx) => {
                const isEquipped = presenceBgOption === opt.id;
                return (
                  <div
                    key={opt.id}
                    className={`rounded-3xl border-2 overflow-hidden bg-[#FAF7F2] shadow-lg transition-all flex flex-col justify-between ${
                      isEquipped ? 'border-[#8E0E16] ring-2 ring-[#8E0E16]/30' : 'border-[#D4AF37]/50'
                    }`}
                  >
                    {/* Header bar */}
                    <div className="p-5 border-b border-[#D4AF37]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-[#FAF7F2] via-white to-[#FAF7F2]">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-[#8E0E16] text-white tracking-wider">
                            Option {idx + 1}
                          </span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#D4AF37]/20 text-[#8E0E16] border border-[#D4AF37]/40">
                            {opt.badge}
                          </span>
                          {isEquipped && (
                            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-800 border border-emerald-500/40 flex items-center gap-1">
                              <Check className="w-3 h-3 text-emerald-700" />
                              Equipped on Live Site
                            </span>
                          )}
                        </div>
                        <h3 className="font-royal-custom text-xl sm:text-2xl font-bold text-[#1A1222]">
                          {opt.name}
                        </h3>
                        <p className="text-xs text-[#705851] italic mt-0.5">{opt.subtitle}</p>
                      </div>

                      <button
                        onClick={() => equipTheme('marquee_bg_theme', opt.id, opt.name)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-2 ${
                          isEquipped
                            ? 'bg-emerald-700 text-white shadow'
                            : 'bg-[#8E0E16] text-white hover:bg-[#68090F] shadow-sm'
                        }`}
                      >
                        {isEquipped ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Currently Active</span>
                          </>
                        ) : (
                          <>
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Equip to Live Site</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Live Preview Canvas */}
                    <div className="p-6 sm:p-12 border-b border-[#D4AF37]/25 relative overflow-hidden bg-gradient-to-b from-[#FAF7F2] via-[#F7F2EA]/90 to-[#FAF7F2] select-none min-h-[220px] flex items-center justify-center">
                      
                      {/* Background Art for each option */}
                      {opt.id === 'mandala-gold' && (
                        <div
                          aria-hidden="true"
                          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 flex items-center justify-center select-none"
                        >
                          <div
                            className="w-[320px] sm:w-[460px] h-[220px] sm:h-[300px] rounded-full blur-2xl"
                            style={{
                              background: 'radial-gradient(ellipse at 50% 50%, rgba(212,175,55,0.22) 0%, rgba(247,241,232,0.6) 45%, transparent 72%)',
                            }}
                          />
                          <svg className="absolute w-[260px] sm:w-[360px] h-[260px] sm:h-[360px] text-[#D4AF37]/35" viewBox="0 0 400 400" fill="none" stroke="currentColor">
                            <circle cx="200" cy="200" r="190" strokeWidth="0.75" strokeDasharray="3 3" />
                            <circle cx="200" cy="200" r="172" strokeWidth="0.5" />
                            <circle cx="200" cy="200" r="150" strokeWidth="1" />
                            <circle cx="200" cy="200" r="128" strokeWidth="0.5" strokeDasharray="2 2" />
                            <circle cx="200" cy="200" r="105" strokeWidth="0.85" />
                            <circle cx="200" cy="200" r="75" strokeWidth="0.5" />
                            <circle cx="200" cy="200" r="42" strokeWidth="0.85" />
                            <circle cx="200" cy="200" r="6" fill="currentColor" opacity="0.9" />
                            {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5].map((angle, k) => {
                              const rad = (angle * Math.PI) / 180;
                              return <line key={k} x1={200 + 45 * Math.cos(rad)} y1={200 + 45 * Math.sin(rad)} x2={200 + 170 * Math.cos(rad)} y2={200 + 170 * Math.sin(rad)} strokeWidth="0.5" opacity="0.6" />;
                            })}
                            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, k) => (
                              <g key={k} transform={`rotate(${angle} 200 200)`}>
                                <path d="M 200 95 C 185 130 185 165 200 200 C 215 165 215 130 200 95 Z" strokeWidth="0.85" opacity="0.8" />
                              </g>
                            ))}
                          </svg>
                        </div>
                      )}

                      {opt.id === 'velvet-cream' && (
                        <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-0 flex items-center justify-center select-none">
                          <div className="w-full max-w-lg h-full flex flex-col justify-between items-center py-2 opacity-60">
                            <div className="flex items-center gap-3 text-[#D4AF37] text-[11px]">
                              <span className="w-16 h-[0.5px] bg-[#D4AF37]/60" />
                              <span>✦</span>
                              <span className="w-16 h-[0.5px] bg-[#D4AF37]/60" />
                            </div>
                            <div className="flex items-center gap-3 text-[#D4AF37] text-[11px]">
                              <span className="w-16 h-[0.5px] bg-[#D4AF37]/60" />
                              <span>✦</span>
                              <span className="w-16 h-[0.5px] bg-[#D4AF37]/60" />
                            </div>
                          </div>
                        </div>
                      )}

                      {opt.id === 'palace-arch' && (
                        <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 flex items-center justify-center select-none">
                          <div className="w-[300px] sm:w-[460px] h-[190px] sm:h-[240px] rounded-t-full border-t-2 border-x border-[#D4AF37]/35 relative" style={{ background: 'radial-gradient(ellipse at 50% 30%, rgba(212,175,55,0.16) 0%, rgba(247,242,234,0.5) 50%, transparent 75%)' }}>
                            <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-[#D4AF37] text-sm">❖</div>
                            <div className="absolute inset-2 rounded-t-full border-t border-x border-[#D4AF37]/20 border-dashed" />
                          </div>
                        </div>
                      )}

                      {opt.id === 'sahyadri-ridge' && (
                        <div aria-hidden="true" className="absolute inset-0 pointer-events-none z-0 flex items-end justify-center overflow-hidden opacity-35 select-none">
                          <svg className="w-full h-24 text-[#9A6C20]" viewBox="0 0 1200 120" preserveAspectRatio="none" fill="currentColor">
                            <path d="M0,120 L0,90 Q120,40 240,75 T480,50 T720,80 T960,35 T1200,70 L1200,120 Z" opacity="0.3" />
                            <path d="M0,120 L0,100 Q150,65 320,85 T650,60 T920,75 T1200,85 L1200,120 Z" opacity="0.5" />
                          </svg>
                        </div>
                      )}

                      {opt.id === 'shloka-ring' && (
                        <div aria-hidden="true" className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-0 flex items-center justify-center select-none">
                          <div className="relative w-[280px] sm:w-[380px] h-[280px] sm:h-[380px] rounded-full border border-[#D4AF37]/30 flex items-center justify-center">
                            <svg className="w-full h-full" viewBox="0 0 400 400">
                              <path id={`shlokaCircle-${opt.id}`} d="M 200, 200 m -160, 0 a 160,160 0 1,1 320,0 a 160,160 0 1,1 -320,0" fill="none" />
                              <text className="font-marathi text-[9.5px] fill-[#941B26]/40 tracking-[3.5px] font-bold">
                                <textPath href={`#shlokaCircle-${opt.id}`} startOffset="0%">
                                  ॥ सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके शरण्ये त्र्यम्बके गौरि नारायणि नमोऽस्तु ते ॥ मातृ-पितृ चरणेभ्यो नमः ॥
                                </textPath>
                              </text>
                            </svg>
                          </div>
                        </div>
                      )}

                      {/* Foreground Live Typography */}
                      <div className="relative z-10 text-center max-w-2xl mx-auto space-y-2 py-4">
                        <div className="inline-flex items-center gap-2 bg-[#FAF7F2]/95 backdrop-blur-xs px-3.5 py-1 rounded-full border border-[#D4AF37]/50 shadow-xs">
                          <span className="font-editorial text-[10px] sm:text-xs tracking-[0.32em] uppercase font-bold text-[#9A6C20]">
                            ॥ <span className="font-marathi tracking-normal font-bold">मातृ-पितृ चरणेभ्यो नमः</span> ॥
                          </span>
                        </div>
                        <h2 className="font-editorial text-2xl sm:text-4xl text-[#1F191B] font-bold tracking-tight drop-shadow-[0_1px_1px_rgba(255,255,255,0.8)]">
                          Awaiting Your Auspicious Presence
                        </h2>
                        <p className="font-editorial text-xs sm:text-sm italic text-[#634832] mt-1 font-medium max-w-lg mx-auto">
                          &ldquo;With the eternal blessings of our revered ancestors and elders, the Biyani and Verma families cordially invite you.&rdquo;
                        </p>
                      </div>
                    </div>

                    {/* Footer description */}
                    <div className="p-4 bg-white/70 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-[#705851] gap-2">
                      <p className="leading-relaxed">
                        <strong className="text-[#1A1222]">Design Detail:</strong> {opt.description}
                      </p>
                      <span className="text-[11px] font-medium text-[#8E0E16] whitespace-nowrap">
                        Aesthetic: {opt.aesthetic}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* ── SECTION: HEADER & NAVIGATION ARCHITECTURES (4 NAVBAR + 4 HERO TITLES) ── */}
        {activeTab === 'header' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
            
            {/* PART 1: TOP NAVIGATION BAR MOCKUPS */}
            <div className="space-y-6">
              <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#D4AF37]/50 shadow-sm space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#D4AF37]/40 text-xs uppercase tracking-widest font-bold text-[#8E0E16]">
                  <span>✦ PART 1 &middot; TOP NAVIGATION HEADER ARCHITECTURES ✦</span>
                </div>
                <h3 className="font-royal-custom text-2xl sm:text-3xl font-bold text-[#1A1222]">
                  4 Unique Visual Mockups for the Top Navigation Header
                </h3>
                <p className="text-sm text-[#705851] leading-relaxed">
                  Explore 4 distinct design architectures for the persistent top navigation bar &mdash; ranging from modern floating frosted glass capsules to Sabyasachi imperial raw silk topbars, archival Vogue ledgers, and royal crimson velvet ribbons.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8">
                {NAVBAR_THEMES.map((theme, idx) => {
                  const isEquipped = navbarThemeOption === theme.id;
                  return (
                    <div
                      key={theme.id}
                      className={`rounded-3xl border-2 overflow-hidden bg-[#FFFDF9] shadow-lg transition-all flex flex-col justify-between ${
                        isEquipped ? 'border-[#8E0E16] ring-2 ring-[#8E0E16]/30' : 'border-[#D4AF37]/50'
                      }`}
                    >
                      <div className="p-6 border-b border-[#D4AF37]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-[#FAF7F2] to-white">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase bg-[#8E0E16] text-white tracking-wider">
                              Navbar Option {idx + 1}
                            </span>
                            {isEquipped && (
                              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-300">
                                ✓ Active on Live Site
                              </span>
                            )}
                            <span className="text-xs font-mono uppercase tracking-wider text-[#9A6C20] font-semibold">
                              {theme.vibe}
                            </span>
                          </div>
                          <h4 className="font-royal-custom text-xl sm:text-2xl font-bold text-[#1A1222]">
                            {theme.name}
                          </h4>
                          <p className="text-xs text-[#705851] italic mt-0.5">
                            {theme.subtitle}
                          </p>
                        </div>

                        <button
                          onClick={() => equipTheme('navbar_theme', theme.id, theme.name)}
                          className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 cursor-pointer shadow ${
                            isEquipped
                              ? 'bg-emerald-600 text-white'
                              : 'bg-[#8E0E16] hover:bg-[#680A10] text-white'
                          }`}
                        >
                          {isEquipped ? '✓ Equipped' : 'Equip on Live Header ➔'}
                        </button>
                      </div>

                      {/* Live Mini Preview Canvas */}
                      <div className="p-8 sm:p-12 bg-gradient-to-b from-[#F7F3EE] to-[#EFE8DD] flex items-center justify-center">
                        {theme.id === 'opt1-floating-capsule' && (
                          <div className="w-full max-w-4xl p-3 rounded-2xl bg-[#F0EBE3]/90 backdrop-blur-md border border-[#DFCAB0] shadow-md flex items-center justify-between">
                            <span className="font-royal-custom text-xl font-bold text-[#8E0E16]">
                              Anush<span className="text-[#D4AF37]">Ka</span>Yash
                            </span>
                            <div className="flex items-center gap-1.5 p-1 rounded-full bg-white/90 border border-[#DFCAB0]/60 text-xs font-semibold uppercase tracking-wider text-[#8E0E16]">
                              <span className="px-3 py-1 rounded-full bg-black/5 font-bold">Home</span>
                              <span className="px-3 py-1 opacity-75">Story</span>
                              <span className="px-3 py-1 opacity-75">Events</span>
                              <span className="px-3 py-1 opacity-75">Venue</span>
                              <span className="px-3 py-1 opacity-75">Blessings</span>
                            </div>
                            <span className="px-3 py-1.5 rounded-full bg-[#8E0E16]/10 text-xs font-bold text-[#8E0E16]">
                              ♫ Sangeet Audio
                            </span>
                          </div>
                        )}

                        {theme.id === 'opt2-imperial-silk' && (
                          <div className="w-full max-w-4xl py-3 px-6 bg-[#FBF7EF] border-y-2 border-[#D4AF37] shadow-md flex items-center justify-between">
                            <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-[#8E0E16]">
                              <span>Home</span>
                              <span>Story</span>
                              <span>Events</span>
                            </div>
                            <div className="text-center px-4">
                              <span className="font-royal-custom text-2xl font-bold text-[#1A1222] block">
                                Anush<span className="text-[#D4AF37]">Ka</span>Yash
                              </span>
                              <span className="font-marathi text-[9px] text-[#9A6C20] tracking-normal font-bold">॥ श्री गणेशाय नमः ॥</span>
                            </div>
                            <div className="flex items-center gap-4 text-xs font-bold uppercase tracking-widest text-[#8E0E16]">
                              <span>Venue</span>
                              <span>Blessings</span>
                              <span className="text-[#D4AF37]">♫ Audio</span>
                            </div>
                          </div>
                        )}

                        {theme.id === 'opt3-vogue-ledger' && (
                          <div className="w-full max-w-4xl py-3 px-6 bg-transparent border-b border-[#D4AF37]/40 flex items-center justify-between">
                            <span className="font-serif-custom text-xl tracking-[0.16em] uppercase font-bold text-[#1A1222]">
                              ANUSHKA &bull; YASH
                            </span>
                            <div className="flex items-center gap-3 text-xs tracking-[0.24em] uppercase font-semibold text-[#705851]">
                              <span className="text-[#8E0E16] font-bold">HOME</span>
                              <span>&bull;</span>
                              <span>STORY</span>
                              <span>&bull;</span>
                              <span>EVENTS</span>
                              <span>&bull;</span>
                              <span>VENUE</span>
                              <span>&bull;</span>
                              <span>BLESSINGS</span>
                            </div>
                            <span className="text-xs uppercase tracking-widest font-mono text-[#9A6C20]">
                              [SOUND: ON]
                            </span>
                          </div>
                        )}

                        {theme.id === 'opt4-crimson-ribbon' && (
                          <div className="w-full max-w-4xl py-3 px-6 bg-[#180A0E] border-b-2 border-[#D4AF37] shadow-xl text-white flex items-center justify-between rounded-lg">
                            <span className="font-royal-custom text-xl font-bold text-white tracking-wider">
                              Anush<span className="text-[#D4AF37]">Ka</span>Yash
                            </span>
                            <div className="flex items-center gap-3 text-xs uppercase tracking-[0.22em] font-medium text-white/90">
                              <span className="text-[#D4AF37] font-bold">Home</span>
                              <span>Story</span>
                              <span>Events</span>
                              <span>Venue</span>
                              <span>Blessings</span>
                            </div>
                            <span className="px-3 py-1 rounded-full bg-white/10 text-[#D4AF37] text-xs font-bold border border-[#D4AF37]/50">
                              ♫ Raga Bhairavi
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* PART 2: HERO PROCLAMATION TITLE MOCKUPS */}
            <div className="space-y-6 pt-6 border-t-2 border-[#D4AF37]/30">
              <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#D4AF37]/50 shadow-sm space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#D4AF37]/40 text-xs uppercase tracking-widest font-bold text-[#8E0E16]">
                  <span>✦ PART 2 &middot; HERO PROCLAMATION HEADER ARCHITECTURES ✦</span>
                </div>
                <h3 className="font-royal-custom text-2xl sm:text-3xl font-bold text-[#1A1222]">
                  4 Unique Visual Mockups for the Hero Title Proclamation
                </h3>
                <p className="text-sm text-[#705851] leading-relaxed">
                  Design variations for the opening royal proclamation banner &mdash; from the active high-key Sahyadri mountain watermark to unbroken Devanagari calligraphy, Rajputana jharokha arch crests, and astrolabe celestial meridians.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-8">
                {HERO_HEADER_THEMES.map((theme, idx) => {
                  const isEquipped = heroHeaderOption === theme.id;
                  return (
                    <div
                      key={theme.id}
                      className={`rounded-3xl border-2 overflow-hidden bg-[#FFFDF9] shadow-lg transition-all flex flex-col justify-between ${
                        isEquipped ? 'border-[#8E0E16] ring-2 ring-[#8E0E16]/30' : 'border-[#D4AF37]/50'
                      }`}
                    >
                      <div className="p-6 border-b border-[#D4AF37]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-[#FAF7F2] to-white">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase bg-[#8E0E16] text-white tracking-wider">
                              Hero Title Option {idx + 1}
                            </span>
                            {isEquipped && (
                              <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-300">
                                ✓ Active on Live Site
                              </span>
                            )}
                            <span className="text-xs font-mono uppercase tracking-wider text-[#9A6C20] font-semibold">
                              {theme.vibe}
                            </span>
                          </div>
                          <h4 className="font-royal-custom text-xl sm:text-2xl font-bold text-[#1A1222]">
                            {theme.name}
                          </h4>
                          <p className="text-xs text-[#705851] italic mt-0.5">
                            {theme.subtitle}
                          </p>
                        </div>

                        <button
                          onClick={() => equipTheme('hero_header_theme', theme.id, theme.name)}
                          className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 cursor-pointer shadow ${
                            isEquipped
                              ? 'bg-emerald-600 text-white'
                              : 'bg-[#8E0E16] hover:bg-[#680A10] text-white'
                          }`}
                        >
                          {isEquipped ? '✓ Equipped' : 'Equip on Live Hero ➔'}
                        </button>
                      </div>

                      {/* Live Mini Preview Canvas */}
                      <div className="relative p-10 sm:p-16 bg-[#FBF7EF] border-y border-[#D4AF37]/40 flex flex-col items-center justify-center text-center overflow-hidden isolate select-none">
                        {theme.id === 'hero1-mountain-watermark' && (
                          <>
                            <div className="absolute inset-0 pointer-events-none opacity-20" style={{ backgroundImage: `url('/images/realistic_sahyadri_gold_cutout.png')`, backgroundPosition: 'center 40%', backgroundSize: 'contain', backgroundRepeat: 'no-repeat' }} />
                            <div className="relative z-10 space-y-2">
                              <span className="font-marathi text-xs sm:text-sm font-bold text-[#9A6C20] tracking-normal">॥ शुभमंगल सावधान ॥</span>
                              <h3 className="font-royal-custom text-4xl sm:text-6xl font-bold text-[#941B26]">
                                Anush<span className="text-[#D4AF37]">Ka</span>Yash
                              </h3>
                              <p className="font-editorial text-xs sm:text-sm uppercase tracking-[0.24em] font-bold text-[#9A6C20]">
                                JANUARY 31 &ndash; FEBRUARY 3, 2027 &bull; TOUCHWOOD BLISS &bull; IGATPURI
                              </p>
                            </div>
                          </>
                        )}

                        {theme.id === 'hero2-archival-cameo' && (
                          <>
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
                              <span className="font-marathi text-8xl sm:text-9xl font-bold text-[#8E0E16]">शुभविवाह</span>
                            </div>
                            <div className="relative z-10 space-y-2">
                              <div className="w-12 h-12 rounded-full border-2 border-[#D4AF37] p-1 mx-auto bg-white shadow-sm">
                                <img src="/images/couple_transparent.webp" alt="" className="w-full h-full object-cover rounded-full" />
                              </div>
                              <h3 className="font-royal-custom text-4xl sm:text-6xl font-bold text-[#1A1222]">
                                Anush<span className="text-[#D4AF37]">Ka</span>Yash
                              </h3>
                              <p className="font-serif-custom text-xs sm:text-sm italic text-[#705851]">
                                Two states &bull; One love &bull; Two families united in eternal grace
                              </p>
                            </div>
                          </>
                        )}

                        {theme.id === 'hero3-jharokha-crest' && (
                          <div className="relative z-10 p-6 sm:p-8 rounded-2xl border-2 border-[#D4AF37]/60 bg-white/60 shadow-sm max-w-xl mx-auto space-y-2">
                            <span className="px-3 py-1 rounded-full bg-[#941B26]/10 text-xs uppercase tracking-widest font-bold text-[#8E0E16] inline-block font-marathi">
                              ॥ कुल परम्परा &middot; विवाह मुहूर्त ॥
                            </span>
                            <h3 className="font-royal-custom text-4xl sm:text-5xl font-bold text-[#941B26]">
                              Anush<span className="text-[#D4AF37]">Ka</span>Yash
                            </h3>
                            <div className="w-16 h-[2px] bg-[#D4AF37] mx-auto my-1" />
                            <p className="font-mono text-xs uppercase tracking-widest text-[#9A6C20] font-bold">
                              Touchwood Bliss &bull; Igatpuri &bull; Maharashtra
                            </p>
                          </div>
                        )}

                        {theme.id === 'hero4-astrolabe-meridian' && (
                          <div className="relative z-10 space-y-3">
                            <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-[#FAF7F2] border border-[#D4AF37]/50 text-xs font-bold text-[#9A6C20]">
                              <span className="font-marathi font-bold">॥ कालचक्र &middot; नक्षत्र मुहूर्त ॥</span>
                              <span>&bull;</span>
                              <span>SACRED COUNTDOWN</span>
                            </div>
                            <h3 className="font-royal-custom text-4xl sm:text-6xl font-bold text-[#941B26]">
                              Anush<span className="text-[#D4AF37]">Ka</span>Yash
                            </h3>
                            <div className="grid grid-cols-4 gap-4 max-w-md mx-auto pt-2">
                              {['88 DAYS', '12 HOURS', '24 MINS', '31 SECS'].map((val, i) => (
                                <div key={i} className="p-2 rounded-xl bg-white border border-[#D4AF37]/40 shadow-xs">
                                  <span className="font-numeral text-lg font-bold text-[#8E0E16] block">{val.split(' ')[0]}</span>
                                  <span className="text-[9px] font-mono tracking-widest text-[#9A6C20] uppercase">{val.split(' ')[1]}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </motion.div>
        )}

        {/* ── SECTION: MOUNTAIN BACKDROP (YUMISANI REFERENCE REPLICATION • 4 OPTIONS) ── */}
        {activeTab === 'mountain' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            {/* Architectural Reference Explanation Banner */}
            <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#D4AF37]/50 shadow-sm space-y-3">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#D4AF37]/40 text-xs uppercase tracking-widest font-bold text-[#8E0E16]">
                  <Mountain className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>Yumisani.com Architecture Deconstructed</span>
                </div>
                <a
                  href="https://www.yumisani.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-[#8E0E16] hover:underline font-semibold flex items-center gap-1"
                >
                  <span>Open yumisani.com</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <h3 className="font-royal-custom text-xl sm:text-2xl font-bold text-[#1A1222]">
                Celebrating in Khajuraho &rarr; Sahyadri Mountains (Touchwood Bliss, Igatpuri)
              </h3>
              <p className="text-xs sm:text-sm text-[#5A4F44] leading-relaxed">
                In <strong>yumisani.com</strong>, the background is <em>not</em> an overwhelming full-screen wallpaper. It consists of:
                <br className="hidden sm:inline" />
                <strong>1)</strong> A micro-textured handmade paper foundation with soft watercolor corner tints,
                <strong>2)</strong> A subtle etched heritage architectural watermark sitting behind the title typography (<code className="bg-[#FAF6EE] px-1 py-0.5 rounded text-[11px]">opacity: 0.205, mix-blend-mode: multiply, sepia(0.2)</code>), and
                <strong>3)</strong> An antique gold botanical branch flourish framing the upper right corner (<code className="bg-[#FAF6EE] px-1 py-0.5 rounded text-[11px]">opacity: 0.36</code>).
              </p>
            </div>

            {/* Realistic Sahyadri Massif Flagship Showcase */}
            <div className="w-full">
              {MOUNTAIN_OPTIONS.map((opt) => (
                <div
                  key={opt.id}
                  className="rounded-2xl border-2 border-[#8E0E16] ring-2 ring-[#8E0E16]/20 bg-[#FFFDF9] p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-md"
                >
                    <div>
                      {/* Header Badge */}
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-xs font-bold text-[#8E0E16] bg-[#8E0E16]/10 px-3 py-1 rounded-full uppercase tracking-wider">
                          Exclusive Flagship Background &bull; Realistic Sahyadri Massif
                        </span>
                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-300 px-2.5 py-1 rounded-full">
                          <Check className="w-3.5 h-3.5" />
                          <span>Active on Home</span>
                        </span>
                      </div>
                      <h4 className="font-royal-custom text-xl sm:text-2xl font-bold text-[#1A1222]">
                        {opt.name}
                      </h4>
                      <p className="text-xs sm:text-sm text-[#705851] italic mt-1">{opt.subtitle}</p>

                      {/* Live Mockup Canvas */}
                      <div className="relative mt-6 h-80 sm:h-96 rounded-2xl border border-[#D4AF37]/50 overflow-hidden bg-[#FAF7F2] flex flex-col items-center justify-center text-center p-6 isolate shadow-inner">
                        {/* 1. Yumisani Sky Gradients */}
                        <div
                          className="absolute inset-0 pointer-events-none"
                          style={{
                            background: `
                              radial-gradient(ellipse at -7% 4%, rgba(142, 190, 218, 0.28) 0%, rgba(174, 208, 226, 0.16) 17%, transparent 35%),
                              radial-gradient(ellipse at 106% 5%, rgba(237, 177, 145, 0.22) 0%, rgba(242, 200, 174, 0.10) 18%, transparent 35%),
                              transparent
                            `,
                          }}
                        />

                        {/* 2. Paper Micro-Texture */}
                        <div
                          className="absolute inset-0 pointer-events-none opacity-30"
                          style={{
                            backgroundImage: `
                              repeating-radial-gradient(circle at 20% 30%, rgba(94, 72, 45, 0.10) 0 0.45px, transparent 0.65px 3.8px),
                              repeating-linear-gradient(101deg, rgba(126, 96, 58, 0.03) 0 1px, transparent 1px 6px)
                            `,
                            mixBlendMode: 'multiply',
                          }}
                        />

                        {/* 3. Photorealistic Sahyadri Massif (Positioned Lower, Enhanced Realism) */}
                        <div
                          className="absolute pointer-events-none select-none transition-all duration-700"
                          style={{
                            top: '4.5rem',
                            left: '50%',
                            transform: 'translate(-50%, 6%) scale(1.18)',
                            width: '135%',
                            zIndex: 1,
                            mixBlendMode: 'multiply',
                            opacity: 0.48,
                            filter: 'contrast(1.10) saturate(1.05) brightness(0.96)',
                            WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 50%, rgba(0,0,0,0.85) 66%, rgba(0,0,0,0.3) 80%, transparent 92%)',
                            maskImage: 'linear-gradient(to bottom, #000 0%, #000 50%, rgba(0,0,0,0.85) 66%, rgba(0,0,0,0.3) 80%, transparent 92%)',
                          }}
                        >
                          <img
                            src={opt.artSrc}
                            alt=""
                            className="w-full h-auto object-contain pointer-events-none"
                          />
                        </div>

                        {/* 4. Top-Right Botanical Branch */}
                        {opt.botanicalSrc && (
                          <div
                            className="absolute top-2 right-2 w-28 pointer-events-none select-none"
                            style={{ mixBlendMode: 'multiply', opacity: 0.36, zIndex: 1 }}
                          >
                            <img src={opt.botanicalSrc} alt="" className="w-full h-auto object-contain" />
                          </div>
                        )}

                        {/* 5. Regal Typography on Foreground */}
                        <div className="relative z-10 space-y-2">
                          <span className="font-editorial text-[10px] sm:text-xs uppercase tracking-[0.24em] font-bold text-[#9A6C20]">
                            ॥ शुभमंगल सावधान ॥
                          </span>
                          <h2 className="font-editorial text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#8E0E16]">
                            <span>Anush</span>
                            <span className="text-[#D4AF37]">Ka</span>
                            <span>Yash</span>
                          </h2>
                          <p className="font-editorial text-[10px] sm:text-xs tracking-[0.20em] uppercase font-bold text-[#9A6C20]">
                            JAN 31 &ndash; FEB 3, 2027 &bull; TOUCHWOOD BLISS, IGATPURI
                          </p>

                          {/* Bold Sacred Muhurat & Date, Time, Location Proclamation */}
                          <div className="pt-3 font-royal-custom font-bold space-y-1">
                            <p className="text-xs sm:text-sm text-[#8E0E16] flex items-center justify-center gap-1.5">
                              <span className="text-[#D4AF37]">&diams;</span>
                              <span>Awaiting the Sacred Wedding Muhurat</span>
                              <span className="text-[#D4AF37]">&diams;</span>
                            </p>
                            <p className="text-[11px] sm:text-xs text-[#2E1015] flex items-center justify-center gap-1.5">
                              <span>Tuesday, February 2, 2027</span>
                              <span className="text-[#D4AF37]">&bull;</span>
                              <span>10:00 AM IST</span>
                            </p>
                            <p className="text-[10px] sm:text-[11px] text-[#634832] flex items-center justify-center gap-1.5">
                              <span>Touchwood Bliss &bull; Igatpuri, Maharashtra</span>
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Active Confirmation */}
                    <div className="w-full py-3 rounded-xl font-editorial text-xs font-bold uppercase tracking-wider bg-[#8E0E16] text-white shadow-md flex items-center justify-center gap-2">
                      <span>✓ Equipped as Sole Sovereign Background on Home</span>
                    </div>
                  </div>
                ))}
            </div>

            {/* Part 2: 3-Day Wedding Programme Festivities (Gazette, Palace, Ledger) */}
            <div className="pt-8 border-t-2 border-[#D4AF37]/30 space-y-6">
              <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#D4AF37]/45 shadow-sm space-y-2">
                <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#8E0E16] block font-marathi">॥ कार्यक्रम उत्सव ॥</span>
                <h3 className="font-royal-custom text-2xl sm:text-3xl font-bold text-[#1A1222]">
                  Part 2 &middot; 3-Day Wedding Festivity Programmes (3 Haute Couture Formats)
                </h3>
                <p className="text-sm text-[#705851] leading-relaxed">
                  Full ceremonial spreads for Mehendi, Sangeet, Haldi, Varmala, and Grand Reception. Choose your preferred layout format:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    id: 'gazette',
                    title: '1. Sabyasachi Raw Silk Gazette',
                    desc: 'Full-screen horizontal magazine spreads with transparent ceremony art, giant Devanagari watermarks, and velvet dress-code tags.',
                  },
                  {
                    id: 'palace',
                    title: '2. Rajputana Palace Colonnade',
                    desc: 'Ornate jharokha arches, gold filigree crests, and heritage palace courtyard timeline.',
                  },
                  {
                    id: 'ledger',
                    title: '3. Card-less Minimalist Ledger',
                    desc: 'Understated archival ledger with serif typography, brass hairline dividers, and dress code palettes.',
                  },
                ].map((st) => (
                  <div
                    key={st.id}
                    className="p-6 rounded-2xl bg-[#FFFDF9] border border-[#D4AF37]/50 shadow-md flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase bg-[#D4AF37]/20 text-[#8F6826] tracking-wider">
                          Format
                        </span>
                      </div>
                      <h4 className="font-royal-custom text-lg font-bold text-[#1A1222] mb-1">
                        {st.title}
                      </h4>
                      <p className="text-xs text-[#5A4F44] italic leading-relaxed">{st.desc}</p>
                    </div>
                    <button
                      onClick={() => equipTheme('wedding_celebration_style', st.id, st.title)}
                      className="w-full py-2.5 rounded-xl bg-[#8E0E16] hover:bg-[#680A10] text-white transition-all text-xs font-bold uppercase tracking-wider cursor-pointer shadow-sm"
                    >
                      Equip on Live Site ➔
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ── SECTION: COMPACT INSCRIBE-A-BLESSING FORM MOCKUPS (4 DESIGNS) ── */}
        {(activeTab === 'guestbook' || (activeTab as string) === 'blessings') && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            {/* Header Banner */}
            <div className="bg-[#FFFDF9] rounded-2xl p-6 sm:p-8 border border-[#D4AF37]/50 shadow-sm space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#D4AF37]/40 text-xs uppercase tracking-widest font-bold text-[#8E0E16]">
                  <Feather className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>॥ मंगल कामना पत्रम् ॥ &middot; 4 COMPACT BLESSING FORM DESIGNS</span>
                </div>
                <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold inline-flex items-center gap-1.5 shadow-2xs self-start sm:self-auto">
                  <Check className="w-3 h-3 text-emerald-600" />
                  <span>
                    Active Form: {
                      blessingFormStyle === 'ribbon-bar' ? '1. Single-Row Ribbon Composer' :
                      blessingFormStyle === 'expandable-pill' ? '2. Collapsible Wish Pill & Drawer' :
                      blessingFormStyle === 'postcard-strip' ? '3. Vintage Royal Postcard Strip' :
                      '4. Minimal Trigger + Focused Modal'
                    }
                  </span>
                </span>
              </div>

              <h2 className="font-royal-custom text-2xl sm:text-4xl font-bold text-[#1A1222]">
                Compact &ldquo;Inscribe a New Blessing&rdquo; Form Mockups
              </h2>
              <p className="text-sm text-[#705851] max-w-3xl leading-relaxed">
                Designed to sit cleanly above the <strong>Sacred Kalpavriksha Canopy</strong> without taking up vertical space. Test the interactive previews below and click <strong>Equip</strong> on any design to apply it live to the Blessings Wall.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-7">
              {/* ── OPTION 1: SINGLE-ROW RIBBON COMPOSER ── */}
              <div className={`rounded-3xl border-2 overflow-hidden bg-[#FAF7F2] shadow-md transition-all ${blessingFormStyle === 'ribbon-bar' ? 'border-[#8E0E16] ring-2 ring-[#8E0E16]/25' : 'border-[#D4AF37]/50'}`}>
                <div className="p-5 border-b border-[#D4AF37]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-[#FAF7F2] via-white to-[#FAF7F2]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-[#8E0E16] text-white tracking-wider">Option 1</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#D4AF37]/20 text-[#8E0E16] border border-[#D4AF37]/40">Ultra-Compact &middot; ~100px Tall</span>
                    </div>
                    <h3 className="font-royal-custom text-xl font-bold text-[#1A1222]">Single-Row Silk Ribbon Composer</h3>
                    <p className="text-xs text-[#705851] italic mt-0.5">All fields neatly aligned in one sleek horizontal ribbon with tiny side pills underneath &mdash; zero vertical bulk, always ready to type.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => equipTheme('wedding_blessing_form_style', 'ribbon-bar', 'Single-Row Ribbon Composer')}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shrink-0 ${blessingFormStyle === 'ribbon-bar' ? 'bg-emerald-700 text-white shadow-md' : 'bg-[#8E0E16] text-white hover:bg-[#68090F] shadow-sm'}`}
                  >
                    {blessingFormStyle === 'ribbon-bar' ? <><Check className="w-3.5 h-3.5" /><span>Equipped Live</span></> : <><Sparkles className="w-3.5 h-3.5" /><span>Equip Option 1</span></>}
                  </button>
                </div>

                {/* Live Compact Preview */}
                <div className="p-6 sm:p-8 max-w-4xl mx-auto">
                  <div className="py-3.5 px-4 sm:px-5 rounded-2xl bg-[#FFFDF9]/90 border border-[#D4AF37]/50 shadow-xs space-y-2.5">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
                      <input type="text" placeholder="Your Name *" className="md:col-span-3 py-1.5 bg-transparent border-b border-[#D4AF37]/45 text-sm font-editorial focus:outline-none focus:border-[#8E0E16]" />
                      <input type="text" placeholder="Relation" className="md:col-span-2 py-1.5 bg-transparent border-b border-[#D4AF37]/45 text-sm font-editorial focus:outline-none focus:border-[#8E0E16]" />
                      <input type="text" placeholder="Write your blessing for Anushka & Yash... *" className="md:col-span-5 py-1.5 bg-transparent border-b border-[#D4AF37]/45 text-sm font-editorial italic focus:outline-none focus:border-[#8E0E16]" />
                      <button type="button" onClick={() => showToast('Preview: Single-Row Ribbon Composer')} className="md:col-span-2 py-2 px-4 rounded-full bg-[#8E0E16] text-[#FFFDF9] text-[11px] font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer hover:bg-[#6D0A10]">
                        <Send className="w-3 h-3" />
                        <span>Tie Wish</span>
                      </button>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#705851]">
                      <div className="flex items-center gap-1.5">
                        <span className="uppercase tracking-wider font-bold text-[#9A6C20]">Side:</span>
                        <span className="px-2.5 py-0.5 rounded-full bg-[#8E0E16] text-white font-bold">Friends &amp; All</span>
                        <span className="px-2.5 py-0.5 rounded-full border border-[#D4AF37]/45">Bride&apos;s Side</span>
                        <span className="px-2.5 py-0.5 rounded-full border border-[#D4AF37]/45">Groom&apos;s Side</span>
                      </div>
                      <span className="italic">🍃 Ties directly to the Kalpavriksha Canopy</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── OPTION 2: COLLAPSIBLE "TIE A WISH" PILL & DRAWER ── */}
              <div className={`rounded-3xl border-2 overflow-hidden bg-[#FAF7F2] shadow-md transition-all ${blessingFormStyle === 'expandable-pill' ? 'border-[#8E0E16] ring-2 ring-[#8E0E16]/25' : 'border-[#D4AF37]/50'}`}>
                <div className="p-5 border-b border-[#D4AF37]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-[#FAF7F2] via-white to-[#FAF7F2]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-[#9A6C20] text-white tracking-wider">Option 2 &middot; Cleanest</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#D4AF37]/20 text-[#8E0E16] border border-[#D4AF37]/40">Zero Clutter &middot; Click to Unfurl</span>
                    </div>
                    <h3 className="font-royal-custom text-xl font-bold text-[#1A1222]">Collapsible &ldquo;Tie a Wish&rdquo; Pill &amp; Smooth Drawer</h3>
                    <p className="text-xs text-[#705851] italic mt-0.5">Shows only one regal centered pill button above the canopy until a guest taps it, unfurling a crisp compact form inline.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => equipTheme('wedding_blessing_form_style', 'expandable-pill', 'Collapsible Wish Pill & Drawer')}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shrink-0 ${blessingFormStyle === 'expandable-pill' ? 'bg-emerald-700 text-white shadow-md' : 'bg-[#8E0E16] text-white hover:bg-[#68090F] shadow-sm'}`}
                  >
                    {blessingFormStyle === 'expandable-pill' ? <><Check className="w-3.5 h-3.5" /><span>Equipped Live</span></> : <><Sparkles className="w-3.5 h-3.5" /><span>Equip Option 2</span></>}
                  </button>
                </div>

                {/* Live Interactive Preview */}
                <div className="p-6 sm:p-8 max-w-3xl mx-auto text-center space-y-4">
                  <button
                    type="button"
                    onClick={() => setDemoDrawerOpen(!demoDrawerOpen)}
                    className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#8E0E16] to-[#B8222C] text-[#FFFDF9] text-xs font-editorial uppercase tracking-[0.2em] font-bold shadow-md hover:scale-[1.02] transition-all cursor-pointer border border-[#D4AF37]/60"
                  >
                    <span>🍃</span>
                    <span>{demoDrawerOpen ? 'Close Wish Composer' : 'Tie Your Wish to the Canopy'}</span>
                    {demoDrawerOpen ? <X className="w-3.5 h-3.5 text-[#F3E5AB]" /> : <Plus className="w-3.5 h-3.5 text-[#F3E5AB]" />}
                  </button>

                  <AnimatePresence>
                    {demoDrawerOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-2 p-5 rounded-2xl bg-[#FFFDF9] border border-[#D4AF37]/50 text-left space-y-3 shadow-sm">
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <input type="text" placeholder="Your Full Name *" className="py-1.5 bg-transparent border-b border-[#D4AF37]/50 text-sm font-editorial focus:outline-none focus:border-[#8E0E16]" />
                            <input type="text" placeholder="Relation (e.g. Aunt, Friend)" className="py-1.5 bg-transparent border-b border-[#D4AF37]/50 text-sm font-editorial focus:outline-none focus:border-[#8E0E16]" />
                          </div>
                          <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
                            <input type="text" placeholder="Write your heartfelt prayer for Anushka & Yash... *" className="flex-1 py-1.5 bg-transparent border-b border-[#D4AF37]/50 text-sm font-editorial italic focus:outline-none focus:border-[#8E0E16]" />
                            <button type="button" onClick={() => setDemoDrawerOpen(false)} className="px-5 py-2 rounded-full bg-[#8E0E16] text-white text-[11px] font-bold uppercase tracking-wider cursor-pointer">
                              Tie Wish &rarr;
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                  <p className="text-[11px] italic text-[#705851]">(Click the crimson button above to test the smooth drawer open/close!)</p>
                </div>
              </div>

              {/* ── OPTION 3: VINTAGE ROYAL POSTCARD STRIP ── */}
              <div className={`rounded-3xl border-2 overflow-hidden bg-[#FAF7F2] shadow-md transition-all ${blessingFormStyle === 'postcard-strip' ? 'border-[#8E0E16] ring-2 ring-[#8E0E16]/25' : 'border-[#D4AF37]/50'}`}>
                <div className="p-5 border-b border-[#D4AF37]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-[#FAF7F2] via-white to-[#FAF7F2]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-[#7A0C14] text-white tracking-wider">Option 3</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#D4AF37]/20 text-[#8E0E16] border border-[#D4AF37]/40">Stationery Split &middot; Compact 2-Column</span>
                    </div>
                    <h3 className="font-royal-custom text-xl font-bold text-[#1A1222]">Vintage Royal Postcard Strip</h3>
                    <p className="text-xs text-[#705851] italic mt-0.5">Styled like a real wedding postcard: handwritten blessing message on the left, sender name/relation &amp; wax-seal stamp button on the right.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => equipTheme('wedding_blessing_form_style', 'postcard-strip', 'Vintage Royal Postcard Strip')}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shrink-0 ${blessingFormStyle === 'postcard-strip' ? 'bg-emerald-700 text-white shadow-md' : 'bg-[#8E0E16] text-white hover:bg-[#68090F] shadow-sm'}`}
                  >
                    {blessingFormStyle === 'postcard-strip' ? <><Check className="w-3.5 h-3.5" /><span>Equipped Live</span></> : <><Sparkles className="w-3.5 h-3.5" /><span>Equip Option 3</span></>}
                  </button>
                </div>

                {/* Live Compact Postcard Preview */}
                <div className="p-6 sm:p-8 max-w-4xl mx-auto">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 p-5 bg-[#FFFDF9] border-y-2 border-[#D4AF37]/55 relative">
                    <div className="md:col-span-7 flex flex-col justify-between md:border-r md:border-[#D4AF37]/35 md:pr-5 space-y-2">
                      <span className="text-[10px] font-editorial uppercase tracking-[0.22em] font-bold text-[#9A6C20]">
                        ✒️ Your Prayer for Anushka &amp; Yash
                      </span>
                      <textarea
                        rows={2}
                        placeholder="May your journey together be filled with endless laughter, warmth, and grace..."
                        className="w-full bg-transparent text-base font-editorial italic text-[#2B1B17] placeholder-[#A4948E] focus:outline-none resize-none leading-relaxed"
                      />
                    </div>
                    <div className="md:col-span-5 flex flex-col justify-between space-y-2.5">
                      <div className="grid grid-cols-2 gap-3">
                        <input type="text" placeholder="From (Name) *" className="py-1 bg-transparent border-b border-[#D4AF37]/45 text-xs sm:text-sm font-editorial focus:outline-none focus:border-[#8E0E16]" />
                        <input type="text" placeholder="Relation" className="py-1 bg-transparent border-b border-[#D4AF37]/45 text-xs sm:text-sm font-editorial focus:outline-none focus:border-[#8E0E16]" />
                      </div>
                      <div className="flex items-center justify-between gap-2 pt-1">
                        <div className="flex items-center gap-1 text-[10px]">
                          <span className="px-2 py-0.5 rounded-full bg-[#8E0E16] text-white font-bold">All</span>
                          <span className="px-2 py-0.5 rounded-full border border-[#D4AF37]/45 text-[#705851]">Bride</span>
                          <span className="px-2 py-0.5 rounded-full border border-[#D4AF37]/45 text-[#705851]">Groom</span>
                        </div>
                        <button type="button" onClick={() => showToast('Preview: Royal Postcard Strip')} className="px-4 py-1.5 rounded-full bg-[#8E0E16] text-[#FFFDF9] text-[10px] font-bold uppercase tracking-widest inline-flex items-center gap-1.5 cursor-pointer">
                          <Send className="w-3 h-3" />
                          <span>Seal &amp; Tie</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* ── OPTION 4: MINIMAL HEADER STRIP + FOCUSED PARCHMENT MODAL ── */}
              <div className={`rounded-3xl border-2 overflow-hidden bg-[#FAF7F2] shadow-md transition-all ${blessingFormStyle === 'modal-trigger' ? 'border-[#8E0E16] ring-2 ring-[#8E0E16]/25' : 'border-[#D4AF37]/50'}`}>
                <div className="p-5 border-b border-[#D4AF37]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-[#FAF7F2] via-white to-[#FAF7F2]">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-[#5A4540] text-white tracking-wider">Option 4</span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#D4AF37]/20 text-[#8E0E16] border border-[#D4AF37]/40">Shortest Page Height &middot; Modal Popup</span>
                    </div>
                    <h3 className="font-royal-custom text-xl font-bold text-[#1A1222]">Minimal Hairline Strip + Focused Parchment Modal</h3>
                    <p className="text-xs text-[#705851] italic mt-0.5">Takes just 1 slim line on the home page; clicking opens a serene, distraction-free parchment modal for writing the wish.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => equipTheme('wedding_blessing_form_style', 'modal-trigger', 'Minimal Strip + Focused Modal')}
                    className={`px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer flex items-center gap-2 shrink-0 ${blessingFormStyle === 'modal-trigger' ? 'bg-emerald-700 text-white shadow-md' : 'bg-[#8E0E16] text-white hover:bg-[#68090F] shadow-sm'}`}
                  >
                    {blessingFormStyle === 'modal-trigger' ? <><Check className="w-3.5 h-3.5" /><span>Equipped Live</span></> : <><Sparkles className="w-3.5 h-3.5" /><span>Equip Option 4</span></>}
                  </button>
                </div>

                {/* Live Interactive Strip Preview */}
                <div className="p-6 sm:p-8 max-w-3xl mx-auto">
                  <div className="py-3 px-5 border-y border-[#D4AF37]/45 flex flex-col sm:flex-row items-center justify-between gap-3">
                    <span className="font-editorial italic text-sm text-[#5C4540]">
                      Have a heartfelt prayer or blessing for Anushka &amp; Yash?
                    </span>
                    <button
                      type="button"
                      onClick={() => setDemoModalOpen(true)}
                      className="px-5 py-2 rounded-full bg-[#8E0E16] text-[#FFFDF9] text-[11px] font-editorial uppercase tracking-[0.18em] font-bold inline-flex items-center gap-2 cursor-pointer hover:bg-[#6A0A10] shadow-xs"
                    >
                      <Feather className="w-3.5 h-3.5 text-[#F3E5AB]" />
                      <span>Inscribe a Blessing</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Interactive Demo Modal for Option 4 */}
            <AnimatePresence>
              {demoModalOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setDemoModalOpen(false)}
                  className="fixed inset-0 z-[9999] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
                >
                  <motion.div
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.94, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="bg-[#FAF7F2] border-2 border-[#D4AF37]/70 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-5 relative text-left"
                  >
                    <button
                      type="button"
                      onClick={() => setDemoModalOpen(false)}
                      className="absolute top-4 right-4 p-1.5 rounded-full text-[#705851] hover:text-[#8E0E16] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                    <div className="space-y-1">
                      <span className="font-marathi text-xs font-bold text-[#8E0E16]">॥ मंगल कामना पत्रम् ॥</span>
                      <h4 className="font-editorial text-2xl font-bold text-[#1F191B]">Tie Your Wish to the Canopy</h4>
                    </div>
                    <div className="space-y-3">
                      <input type="text" placeholder="Your Full Name & Family *" className="w-full py-2 bg-transparent border-b border-[#D4AF37]/50 text-sm font-editorial focus:outline-none focus:border-[#8E0E16]" />
                      <input type="text" placeholder="Relation (e.g. Grandparents, Friend)" className="w-full py-2 bg-transparent border-b border-[#D4AF37]/50 text-sm font-editorial focus:outline-none focus:border-[#8E0E16]" />
                      <textarea rows={3} placeholder="Write your blessing for Anushka & Yash... *" className="w-full py-2 bg-transparent border-b border-[#D4AF37]/50 text-sm font-editorial italic focus:outline-none focus:border-[#8E0E16] resize-none" />
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setDemoModalOpen(false);
                        showToast('Preview Modal: Blessing tied to Kalpavriksha!');
                      }}
                      className="w-full py-2.5 rounded-full bg-[#8E0E16] text-white text-xs font-bold uppercase tracking-widest cursor-pointer"
                    >
                      🍃 Tie Blessing to Canopy
                    </button>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}

        {/* ── SECTION 2: DESTINATION & TRAVEL BLUEPRINT ── */}
        {activeTab === 'blueprint' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="bg-[#FFFDF9] rounded-2xl p-5 border border-[#D4AF37]/45 shadow-sm">
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#8E0E16] block font-marathi">॥ स्थल दर्शन ॥</span>
              <h3 className="font-royal-custom text-lg sm:text-xl font-bold text-[#1A1222]">Destination &amp; Travel Blueprint &mdash; Card-less Architectural Concepts</h3>
              <p className="text-xs text-[#705851] italic mt-0.5">Architectural layouts combining celestial navigation with bilateral transit monoliths between Delhi and Maharashtra.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                {
                  id: 'astrolabe-monolith',
                  title: '✦ Flagship: Two States, One Sanctuary — Delhi & Maharashtra to Igatpuri',
                  desc: 'Card-less bilateral transit passages combining celestial coordinates with Delhi Flights & Nanded Direct Rail.',
                  details: [
                    'Delhi Flights: Mumbai BOM (400 weekly), Shirdi SAG (daily direct), Nashik ISK (1h cab), Pune PNQ',
                    'Nanded Direct Rail: Tapovan Express 17618 (10:05 AM → 6:55 PM · 8h 50m Daily Direct)',
                    'Other Daily Trains: Devagiri (6:50 PM), Nandigram (4:35 PM), Rajyarani (10:00 PM)',
                    'Astrolabe Meridian: 19°41′22″ N, 73°33′45″ E · 600M Elevation · Day 24°C / Night 14°C',
                  ],
                },
                {
                  id: 'cartography',
                  title: 'Option 2: The Antique Sahyadri Cartography',
                  desc: 'Illustrated convergence routes through the Western Ghats with contour elevations and compass coordinates.',
                  details: ['Route Alpha (Mumbai Airport): 128 km · 2.5 hrs', 'Route Beta (Nashik Airport): 45 km · 50 mins', 'Terrain: 600m Western Ghats Altitude'],
                },
                {
                  id: 'couture',
                  title: 'Option 3: The Sabyasachi Broadsheet',
                  desc: 'Three-column luxury fashion gazette spread with drop caps, mountain weather guidelines, and raw silk styling.',
                  details: ['Morning Mist Forecast: 16°C – 24°C', 'Scenic Kasara Ghat Road (NH-160)', 'Sacred Muhurat Timing for Sunset Pheres'],
                },
                {
                  id: 'stepper',
                  title: 'Option 4: The Two-States Convergence Stepper',
                  desc: 'Unbroken golden zari thread connecting Delhi (Vadhu Paksha) and Nanded (Var Paksha) to Touchwood Bliss.',
                  details: ['Milestone 1: Delhi Departure (Indira Gandhi Int’l)', 'Milestone 2: Nanded Departure (Hazur Sahib Gateway)', 'Milestone 3: Touchwood Bliss Convergence'],
                },
              ].map(c => (
                <div key={c.id} className="p-6 rounded-2xl bg-[#FFFDF9] border border-[#D4AF37]/50 shadow-sm space-y-4 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between border-b border-[#D4AF37]/25 pb-2 mb-2">
                      <span className="text-xs uppercase font-bold text-[#8E0E16]">{c.title}</span>
                      <Compass className="w-4 h-4 text-[#9A6C20]" />
                    </div>
                    <p className="text-xs text-[#5A4F44] italic mb-3">{c.desc}</p>
                    <div className="p-3.5 rounded-xl bg-[#FAF6EE] border border-[#DFCAB0] text-xs font-mono space-y-1 text-[#4A3834]">
                      {c.details.map((d, i) => (
                        <div key={i}>&bull; {d}</div>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => equipTheme('venue_blueprint_style', c.id, c.title)}
                    className="w-full py-2 rounded-xl border border-[#8E0E16]/30 bg-[#8E0E16]/5 text-[#8E0E16] hover:bg-[#8E0E16] hover:text-white transition-all text-xs font-bold uppercase tracking-wider cursor-pointer"
                  >
                    Equip on Live Venue Section ➔
                  </button>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── SECTION 3: THE GRAND CELEBRATION (EDGE-TO-EDGE FULL-BLEED ATELIER) ── */}
        {activeTab === 'celebration' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#D4AF37]/45 shadow-sm space-y-2">
              <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#8E0E16] block font-marathi">॥ शैलशिखर &middot; पूर्ण फलक ॥</span>
              <h3 className="font-royal-custom text-2xl sm:text-3xl font-bold text-[#1A1222]">
                The Grand Celebration &mdash; 4 Edge-to-Edge Full-Bleed Mockups
              </h3>
              <p className="text-sm text-[#705851] leading-relaxed">
                Full-width panoramic banners spanning <strong>edge-to-edge across the entire screen (100vw, strictly zero side gaps or margins)</strong>. Each mockup pairs authentic couple photography with royal typography and ambient scrims.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-8">
              {CELEBRATION_THEMES.map((theme, idx) => {
                const isEquipped = celebrationSubOption === theme.id;
                return (
                  <div
                    key={theme.id}
                    className={`rounded-3xl border-2 overflow-hidden bg-[#FFFDF9] shadow-lg transition-all flex flex-col justify-between ${
                      isEquipped ? 'border-[#8E0E16] ring-2 ring-[#8E0E16]/30' : 'border-[#D4AF37]/50'
                    }`}
                  >
                    {/* Header info */}
                    <div className="p-6 border-b border-[#D4AF37]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-[#FAF7F2] to-white">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase bg-[#8E0E16] text-white tracking-wider">
                            Option {idx + 1}
                          </span>
                          {isEquipped && (
                            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-300">
                              ✓ Currently Active on Live Site
                            </span>
                          )}
                          <span className="text-xs font-mono uppercase tracking-wider text-[#9A6C20] font-semibold">
                            Full-Bleed 100vw (Zero Gaps)
                          </span>
                        </div>
                        <h4 className="font-royal-custom text-xl sm:text-2xl font-bold text-[#1A1222]">
                          {theme.name}
                        </h4>
                        <p className="text-xs text-[#705851] italic mt-0.5">
                          {theme.subtitle}
                        </p>
                      </div>

                      <button
                        onClick={() => equipTheme('grand_celebration_theme', theme.id, theme.name)}
                        className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all shrink-0 cursor-pointer shadow-sm ${
                          isEquipped
                            ? 'bg-emerald-600 text-white'
                            : 'bg-[#8E0E16] hover:bg-[#680A10] text-white'
                        }`}
                      >
                        {isEquipped ? '✓ Equipped' : 'Equip on Live Site ➔'}
                      </button>
                    </div>

                    {/* Live 100% Horizontal Bleed Preview Canvas */}
                    <div className="relative w-full h-[320px] sm:h-[380px] overflow-hidden flex flex-col justify-between p-6 sm:p-8 isolate select-none border-y border-[#D4AF37]/40">
                      {/* Background Image */}
                      <img
                        src={theme.bgSrc}
                        alt=""
                        className="absolute inset-0 w-full h-full object-cover object-center"
                      />

                      {/* Scrim Overlay */}
                      <div
                        className="absolute inset-0 pointer-events-none"
                        style={{ background: theme.overlayGradient }}
                      />

                      {/* Micro-texture */}
                      <div
                        className="absolute inset-0 pointer-events-none opacity-20"
                        style={{
                          backgroundImage: `repeating-radial-gradient(circle at 20% 30%, rgba(212, 175, 55, 0.12) 0 0.5px, transparent 0.7px 4px)`,
                        }}
                      />

                      {/* Optional Couple Overlay for Theme 2 */}
                      {theme.hasCoupleOverlay && (
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10 pt-8">
                          <img
                            src="/images/couple_transparent.webp"
                            alt=""
                            className="h-[220px] sm:h-[260px] w-auto object-contain filter drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)]"
                          />
                        </div>
                      )}

                      {/* Top Header Text */}
                      <div className="relative z-20 text-center space-y-1">
                        <span
                          className="font-marathi text-[10px] sm:text-xs font-bold tracking-widest uppercase block"
                          style={{ color: theme.textColorTheme.kicker }}
                        >
                          ॥ शुभलग्नम् &bull; चिरंजीव ॥
                        </span>
                        <p
                          className="font-serif-custom text-[11px] sm:text-xs uppercase tracking-[0.34em] font-bold"
                          style={{ color: theme.textColorTheme.kicker }}
                        >
                          The Grand Celebration
                        </p>
                        <h3 className="font-royal-custom text-3xl sm:text-5xl font-bold tracking-wider hashtag-brand normal-case">
                          <span style={{ color: theme.textColorTheme.hashtagHer }}>Anush</span>
                          <span style={{ color: theme.textColorTheme.hashtagAccent }}>Ka</span>
                          <span style={{ color: theme.textColorTheme.hashtagHim }}>Yash</span>
                        </h3>
                      </div>

                      {/* Bottom Details */}
                      <div className="relative z-20 text-center space-y-2">
                        <p
                          className="font-serif-custom text-xs sm:text-sm font-bold tracking-wide"
                          style={{ color: theme.textColorTheme.details }}
                        >
                          Save the Date &mdash;{' '}
                          <span style={{ color: theme.textColorTheme.dateHighlight }}>
                            January 31 &ndash; February 3, 2027
                          </span>{' '}
                          &bull;{' '}
                          <span style={{ color: theme.textColorTheme.venueHighlight }}>
                            Touchwood Bliss, Igatpuri
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Bottom Action Footer */}
                    <div className="p-4 bg-[#FAF7F2] border-t border-[#D4AF37]/20 flex items-center justify-between">
                      <span className="text-xs text-[#705851] font-mono">
                        Edge-to-edge layout &bull; No container padding &bull; No gaps
                      </span>
                      <button
                        onClick={() => equipTheme('grand_celebration_theme', theme.id, theme.name)}
                        className="text-xs font-bold uppercase tracking-wider text-[#8E0E16] hover:text-[#D4AF37] transition-colors"
                      >
                        {isEquipped ? 'Active on Live Site' : 'Select This Look ➔'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Part 2: 3-Day Wedding Programme Festivities (Gazette, Palace, Ledger) */}
            <div className="pt-8 border-t-2 border-[#D4AF37]/30 space-y-6">
              <div className="bg-[#FFFDF9] rounded-2xl p-6 border border-[#D4AF37]/45 shadow-sm space-y-2">
                <span className="text-xs uppercase tracking-[0.25em] font-bold text-[#8E0E16] block font-marathi">॥ कार्यक्रम उत्सव ॥</span>
                <h3 className="font-royal-custom text-2xl sm:text-3xl font-bold text-[#1A1222]">
                  Part 2 &middot; 3-Day Wedding Festivity Programmes (3 Haute Couture Formats)
                </h3>
                <p className="text-sm text-[#705851] leading-relaxed">
                  Full ceremonial spreads for Mehendi, Sangeet, Haldi, Varmala, and Grand Reception. Choose your preferred layout format:
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    id: 'gazette',
                    title: '1. Sabyasachi Raw Silk Gazette',
                    desc: 'Full-screen horizontal magazine spreads with transparent ceremony art, giant Devanagari watermarks, and velvet dress-code tags.',
                  },
                  {
                    id: 'palace',
                    title: '2. Rajputana Palace Colonnade',
                    desc: 'Ornate jharokha arches, gold filigree crests, and heritage palace courtyard timeline.',
                  },
                  {
                    id: 'ledger',
                    title: '3. Card-less Minimalist Ledger',
                    desc: 'Understated archival ledger with serif typography, brass hairline dividers, and dress code palettes.',
                  },
                ].map((st) => (
                  <div
                    key={st.id}
                    className="p-6 rounded-2xl bg-[#FFFDF9] border border-[#D4AF37]/50 shadow-md flex flex-col justify-between space-y-4"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold uppercase bg-[#D4AF37]/20 text-[#8F6826] tracking-wider">
                          Format
                        </span>
                      </div>
                      <h4 className="font-royal-custom text-lg font-bold text-[#1A1222] mb-1">
                        {st.title}
                      </h4>
                      <p className="text-xs text-[#5A4F44] italic leading-relaxed">{st.desc}</p>
                    </div>
                    <button
                      onClick={() => equipTheme('wedding_celebration_style', st.id, st.title)}
                      className="w-full py-2.5 rounded-xl bg-[#8E0E16] hover:bg-[#680A10] text-white transition-all text-xs font-bold uppercase tracking-wider cursor-pointer shadow-sm"
                    >
                      Equip on Live Site ➔
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ── SECTION 4: WEDDING PROGRAMME (EVENTS) ── */}
        {activeTab === 'events' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
            <div className="bg-[#FFFDF9] rounded-2xl p-5 border border-[#D4AF37]/45 shadow-sm">
              <span className="text-xs uppercase tracking-[0.2em] font-bold text-[#8E0E16] block font-marathi">॥ कार्यक्रम ॥</span>
              <h3 className="font-royal-custom text-lg sm:text-xl font-bold text-[#1A1222]">Wedding Programme &mdash; 3 Celebration Views</h3>
              <p className="text-xs text-[#705851] italic mt-0.5">Horizontal raw silk spreads, Rajputana palace colonnades, and minimalist archival ledger.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                { id: 'gazette', title: '1. Raw Silk Gazette', desc: 'Full-screen horizontal magazine spreads with transparent ceremony art.' },
                { id: 'palace', title: '2. Rajputana Palace', desc: 'Ornate jharokha arches, gold filigree crests, and heritage palace colonnades.' },
                { id: 'ledger', title: '3. Minimalist Ledger', desc: 'Understated archival ledger with serif typography and dress code palettes.' },
              ].map(st => {
                const isEquipped = celebrationStyleOption === st.id;
                return (
                  <div
                    key={st.id}
                    className={`p-6 rounded-2xl bg-[#FFFDF9] border-2 shadow-sm flex flex-col justify-between space-y-4 transition-all ${
                      isEquipped ? 'border-[#8E0E16] ring-2 ring-[#8E0E16]/30' : 'border-[#D4AF37]/50'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <h4 className="font-royal-custom text-base font-bold text-[#1A1222]">{st.title}</h4>
                        {isEquipped && (
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-emerald-500/20 text-emerald-800 border border-emerald-500/40 flex items-center gap-1">
                            <Check className="w-3 h-3 text-emerald-700" />
                            Active
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#5A4F44] italic">{st.desc}</p>
                    </div>
                    <button
                      onClick={() => equipTheme('wedding_celebration_style', st.id, st.title)}
                      className={`w-full py-2.5 rounded-xl transition-all text-xs font-bold uppercase tracking-wider cursor-pointer flex items-center justify-center gap-1.5 ${
                        isEquipped
                          ? 'bg-emerald-700 text-white shadow'
                          : 'bg-[#8E0E16] text-white hover:bg-[#680A10] shadow-xs'
                      }`}
                    >
                      {isEquipped ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          <span>Currently Active</span>
                        </>
                      ) : (
                        <span>Equip on Events Section ➔</span>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Live Interactive Wedding Celebrations View */}
            <div className="rounded-3xl border-2 border-[#D4AF37]/50 overflow-hidden bg-[#FAF7F2] shadow-2xl mt-6">
              <div className="p-4 bg-gradient-to-r from-[#8E0E16] to-[#4A1017] text-white flex items-center justify-between text-xs font-bold tracking-wider">
                <span>✦ LIVE PREVIEW OF EQUIPPED CELEBRATIONS VIEW ✦</span>
                <span className="text-[#F3E5AB]">Scroll down to inspect all 3 days &bull; Mehendi, Sangeet, Haldi, Pheras &amp; Reception</span>
              </div>
              <Events />
            </div>
          </motion.div>
        )}

        {/* ── SECTION: COUNTDOWN NUMBER SCREENS (4 ARCHITECTURAL VISIONS + FINAL ZERO-HOUR STATE) ── */}
        {activeTab === 'countdown' && (
          <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
            {/* Header Banner */}
            <div className="bg-[#FFFDF9] rounded-2xl p-6 sm:p-8 border border-[#D4AF37]/50 shadow-sm space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF6EE] border border-[#D4AF37]/40 text-xs uppercase tracking-widest font-bold text-[#8E0E16]">
                  <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                  <span>॥ पावन विवाह मुहूर्त ॥ &middot; 4 BESPOKE COUNTDOWN ARCHITECTURES + FINAL ZERO-HOUR STATE</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase tracking-wider font-bold text-[#705851]">Active in Hero:</span>
                  <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold flex items-center gap-1.5 shadow-2xs">
                    <Check className="w-3 h-3 text-emerald-600" />
                    <span>Option 1: Astrolabe Monolith</span>
                  </span>
                </div>
              </div>

              <h2 className="font-royal-custom text-2xl sm:text-4xl font-bold text-[#1A1222]">
                Wedding Countdown &amp; Muhurat Screen Atelier
              </h2>
              <p className="text-sm text-[#705851] max-w-3xl leading-relaxed">
                Strictly zero rectangular digital countdown boxes. Continuous luxury horology inspired by ancient brass astrolabes, Vedic Surya Mandalas, celestial Delhi–Maharashtra meridian arcs, and the euphoric final &ldquo;Zero-Day Vivah Muhurat&rdquo; state. Click any option below to inspect its interactive physics or trigger the final celebration state.
              </p>

              {/* Navigation Pill Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-[#D4AF37]/30">
                <div className="flex flex-wrap items-center gap-2">
                  {[
                    { id: 'astrolabe' as const, label: '✦ 1. Astrolabe Monolith (Active)' },
                    { id: 'surya-mandala' as const, label: '✦ 2. Surya Mandala Sunburst' },
                    { id: 'astronomical-arc' as const, label: '✦ 3. Celestial Horology Arc' },
                    { id: 'sahyadri-dawn' as const, label: '✦ 4. Sahyadri Dawn Silhouette' },
                    { id: 'zero-hour' as const, label: '✦ 5. Final Muhurat (Zero-Day State)' },
                  ].map(th => {
                    const isSelected = countdownSubTheme === th.id && !showAllCountdownMockups;
                    return (
                      <button
                        key={th.id}
                        type="button"
                        onClick={() => {
                          setShowAllCountdownMockups(false);
                          setCountdownSubTheme(th.id);
                        }}
                        className={`px-4 py-2 rounded-xl text-xs font-bold tracking-wider transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#8E0E16] text-[#FFFDF9] shadow-md border border-[#D4AF37]/60'
                            : 'bg-white/80 border border-[#D4AF37]/45 text-[#705851] hover:text-[#1A1222] hover:border-[#8E0E16]'
                        }`}
                      >
                        {th.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setShowAllCountdownMockups(!showAllCountdownMockups)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer border flex items-center gap-1.5 ${
                    showAllCountdownMockups
                      ? 'bg-[#2E1015] text-[#D4AF37] border-[#D4AF37] shadow-md'
                      : 'bg-[#FAF6EE] text-[#8E0E16] border-[#D4AF37]/50 hover:bg-[#8E0E16] hover:text-white'
                  }`}
                >
                  <span>👁</span>
                  <span>{showAllCountdownMockups ? 'Viewing All 5 Visions' : 'Compare All 5 Stacked'}</span>
                </button>
              </div>
            </div>

            {/* ── OPTION 1: THE IMPERIAL ASTROLABE & CALIPER MONOLITH (ACTIVE ON HERO) ── */}
            {(showAllCountdownMockups || countdownSubTheme === 'astrolabe') && (
              <div className="rounded-3xl border-2 border-[#D4AF37]/60 overflow-hidden bg-[#FAF7F2] shadow-lg transition-all">
                <div className="p-5 border-b border-[#D4AF37]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-[#FAF7F2] via-white to-[#FAF7F2]">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-[#8E0E16] text-white tracking-wider">
                        Option 1 &middot; Active on Live Site
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#D4AF37]/20 text-[#8E0E16] border border-[#D4AF37]/40">
                        Astrolabe Horology &middot; 4-Column Live Grid
                      </span>
                    </div>
                    <h3 className="font-royal-custom text-xl sm:text-2xl font-bold text-[#1A1222]">
                      The Imperial Astrolabe &amp; Caliper Monolith
                    </h3>
                    <p className="text-xs text-[#705851] italic mt-0.5">
                      Concentric dashed orbit rings with golden celestial nodes, paired with giant Devanagari background watermark numerals and bilingual Hindi/English time units.
                    </p>
                  </div>

                  <span className="px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs font-bold inline-flex items-center gap-1.5 shadow-2xs shrink-0">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Currently Active on Landing Hero</span>
                  </span>
                </div>

                <div className="p-6 sm:p-12 relative flex flex-col items-center justify-center">
                  {/* Subtle Botanical Weaving Framing */}
                  <BotanicalWeaving placement="top-right" opacity={0.25} width="8rem" style={{ top: '0.5rem', right: '0.5rem' }} />

                  {/* Astrolabe Orbit Container */}
                  <div className="relative flex items-center justify-center w-full max-w-2xl py-6 px-2 sm:px-6">
                    <div className="astrolabe-orbit-ring hidden sm:block">
                      <div className="astrolabe-orbit-node" />
                    </div>

                    <div
                      className="absolute inset-1 sm:inset-2 border border-dashed border-[#E5CF8E]/30 rounded-full pointer-events-none hidden sm:block"
                      style={{ animation: 'astrolabe-orbit 75s linear infinite reverse' }}
                    />

                    <div className="absolute inset-0 bg-radial from-[#FCE7B2]/30 via-[#FDF8EE]/20 to-transparent blur-2xl pointer-events-none" />

                    {/* Numerals Grid */}
                    <div className="relative z-10 w-full grid grid-cols-4 items-center">
                      {/* DAYS */}
                      <div className="flex flex-col items-center relative px-2 sm:px-4">
                        <span aria-hidden="true" className="absolute -top-3 sm:-top-5 left-1/2 -translate-x-1/2 font-marathi font-bold text-5xl sm:text-7xl text-[#941B26]/[0.10] select-none pointer-events-none leading-none">
                          {toDevanagari(countdownTime.days)}
                        </span>
                        <span className="font-numeral text-4xl sm:text-6xl font-bold text-[#7A0C14] z-10 leading-none">
                          {String(countdownTime.days).padStart(2, '0')}
                        </span>
                        <span className="text-[8px] sm:text-[10px] font-mono tracking-[0.22em] uppercase text-[#7A0C14] font-bold mt-2 z-10 flex items-center gap-1">
                          <span>DAYS</span>
                          <span className="w-1 h-1 rounded-full bg-[#D4AF37]" />
                          <span className="font-marathi font-bold text-[#8E0E16]">दिवस</span>
                        </span>
                      </div>

                      {/* HOURS */}
                      <div className="flex flex-col items-center relative px-2 sm:px-4 border-l border-[#D4AF37]/45">
                        <span aria-hidden="true" className="absolute -top-3 sm:-top-5 left-1/2 -translate-x-1/2 font-marathi font-bold text-5xl sm:text-7xl text-[#941B26]/[0.09] select-none pointer-events-none leading-none">
                          {toDevanagari(String(countdownTime.hours).padStart(2, '0'))}
                        </span>
                        <span className="font-numeral text-4xl sm:text-6xl font-bold text-[#1F0E12] z-10 leading-none">
                          {String(countdownTime.hours).padStart(2, '0')}
                        </span>
                        <span className="text-[8px] sm:text-[10px] font-mono tracking-[0.22em] uppercase text-[#1F0E12] font-bold mt-2 z-10 flex items-center gap-1">
                          <span>HOURS</span>
                          <span className="w-1 h-1 rounded-full bg-[#D4AF37]" />
                          <span className="font-marathi font-bold text-[#8E0E16]">घण्टा</span>
                        </span>
                      </div>

                      {/* MINUTES */}
                      <div className="flex flex-col items-center relative px-2 sm:px-4 border-l border-[#D4AF37]/45">
                        <span aria-hidden="true" className="absolute -top-3 sm:-top-5 left-1/2 -translate-x-1/2 font-marathi font-bold text-5xl sm:text-7xl text-[#941B26]/[0.09] select-none pointer-events-none leading-none">
                          {toDevanagari(String(countdownTime.minutes).padStart(2, '0'))}
                        </span>
                        <span className="font-numeral text-4xl sm:text-6xl font-bold text-[#1F0E12] z-10 leading-none">
                          {String(countdownTime.minutes).padStart(2, '0')}
                        </span>
                        <span className="text-[8px] sm:text-[10px] font-mono tracking-[0.22em] uppercase text-[#1F0E12] font-bold mt-2 z-10 flex items-center gap-1">
                          <span>MINS</span>
                          <span className="w-1 h-1 rounded-full bg-[#D4AF37]" />
                          <span className="font-marathi font-bold text-[#8E0E16]">कला</span>
                        </span>
                      </div>

                      {/* SECONDS */}
                      <div className="flex flex-col items-center relative px-2 sm:px-4 border-l border-[#D4AF37]/45">
                        <span aria-hidden="true" className="absolute -top-3 sm:-top-5 left-1/2 -translate-x-1/2 font-marathi font-bold text-5xl sm:text-7xl text-[#941B26]/[0.09] select-none pointer-events-none leading-none">
                          {toDevanagari(String(countdownTime.seconds).padStart(2, '0'))}
                        </span>
                        <span className="font-numeral text-4xl sm:text-6xl font-bold text-[#9E7422] z-10 leading-none">
                          {String(countdownTime.seconds).padStart(2, '0')}
                        </span>
                        <span className="text-[8px] sm:text-[10px] font-mono tracking-[0.22em] uppercase text-[#9E7422] font-bold mt-2 z-10 flex items-center gap-1">
                          <span>SECS</span>
                          <span className="w-1 h-1 rounded-full bg-[#8E0E16]" />
                          <span className="font-marathi font-bold text-[#8E0E16]">विकला</span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 text-center">
                    <p className="font-editorial text-xs sm:text-sm uppercase tracking-[0.20em] font-bold text-[#9A6C20]">
                      ॥ शुभ मुहूर्त &middot; २ फरवरी २०२७ &middot; इगतपुरी ॥
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* ── OPTION 2: SURYA MANDALA & VEDIC SUNBURST HALO ── */}
            {(showAllCountdownMockups || countdownSubTheme === 'surya-mandala') && (
              <div className="rounded-3xl border-2 border-[#D4AF37]/60 overflow-hidden bg-[#FAF7F2] shadow-lg transition-all">
                <div className="p-5 border-b border-[#D4AF37]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-[#FAF7F2] via-white to-[#FAF7F2]">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-[#9A6C20] text-white tracking-wider">
                        Option 2
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#D4AF37]/20 text-[#8E0E16] border border-[#D4AF37]/40">
                        Vedic Sunburst &middot; Sacred Golden Dawns
                      </span>
                    </div>
                    <h3 className="font-royal-custom text-xl sm:text-2xl font-bold text-[#1A1222]">
                      Surya Mandala &amp; Vedic Sunburst Halo
                    </h3>
                    <p className="text-xs text-[#705851] italic mt-0.5">
                      Concentric rotating 16-ray solar halo geometry celebrating the morning muhurat, with a single monumental count of dawns until the wedding.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => equipTheme('sunrise_countdown_style', 'surya-mandala', 'Surya Mandala Halo')}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#8E0E16] text-white hover:bg-[#68090F] shadow-sm transition-all cursor-pointer flex items-center gap-2 shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Equip Surya Mandala</span>
                  </button>
                </div>

                <div className="p-4 sm:p-8">
                  <SunriseCountdown currentStyle="surya-mandala" showSelector={false} />
                </div>
              </div>
            )}

            {/* ── OPTION 3: CELESTIAL HOROLOGY ARC (ZENITH CONJUNCTION) ── */}
            {(showAllCountdownMockups || countdownSubTheme === 'astronomical-arc') && (
              <div className="rounded-3xl border-2 border-[#D4AF37]/60 overflow-hidden bg-[#FAF7F2] shadow-lg transition-all">
                <div className="p-5 border-b border-[#D4AF37]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-[#FAF7F2] via-white to-[#FAF7F2]">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-[#7A0C14] text-white tracking-wider">
                        Option 3
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#D4AF37]/20 text-[#8E0E16] border border-[#D4AF37]/40">
                        Astronomical Arc &middot; Delhi to Maharashtra Convergence
                      </span>
                    </div>
                    <h3 className="font-royal-custom text-xl sm:text-2xl font-bold text-[#1A1222]">
                      Celestial Horology Arc (Two States Conjunction)
                    </h3>
                    <p className="text-xs text-[#705851] italic mt-0.5">
                      An astronomical meridian trajectory curving from Delhi to Maharashtra, converging at Zenith at Touchwood Bliss Igatpuri.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => equipTheme('sunrise_countdown_style', 'astronomical-arc', 'Celestial Horology Arc')}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#8E0E16] text-white hover:bg-[#68090F] shadow-sm transition-all cursor-pointer flex items-center gap-2 shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Equip Celestial Arc</span>
                  </button>
                </div>

                <div className="p-4 sm:p-8">
                  <SunriseCountdown currentStyle="astronomical-arc" showSelector={false} />
                </div>
              </div>
            )}

            {/* ── OPTION 4: SAHYADRI DAWN SILHOUETTE & RISING CREST ── */}
            {(showAllCountdownMockups || countdownSubTheme === 'sahyadri-dawn') && (
              <div className="rounded-3xl border-2 border-[#D4AF37]/60 overflow-hidden bg-[#FAF7F2] shadow-lg transition-all">
                <div className="p-5 border-b border-[#D4AF37]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-[#FAF7F2] via-white to-[#FAF7F2]">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-[#5A4540] text-white tracking-wider">
                        Option 4
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-[#D4AF37]/20 text-[#8E0E16] border border-[#D4AF37]/40">
                        Sahyadri Mountain Dawn Crest
                      </span>
                    </div>
                    <h3 className="font-royal-custom text-xl sm:text-2xl font-bold text-[#1A1222]">
                      Sahyadri Mountain Dawn Silhouette
                    </h3>
                    <p className="text-xs text-[#705851] italic mt-0.5">
                      Hand-etched mountain ridges with a glowing sunrise aura peeking over Igatpuri peaks, accompanied by stately editorial serif numerals.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => equipTheme('sunrise_countdown_style', 'sahyadri-dawn', 'Sahyadri Dawn Crest')}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#8E0E16] text-white hover:bg-[#68090F] shadow-sm transition-all cursor-pointer flex items-center gap-2 shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Equip Sahyadri Dawn</span>
                  </button>
                </div>

                <div className="p-4 sm:p-8">
                  <SunriseCountdown currentStyle="sahyadri-dawn" showSelector={false} />
                </div>
              </div>
            )}

            {/* ── OPTION 5: FINAL MUHURAT CELEBRATION STATE (ZERO-DAY SCREEN) ── */}
            {(showAllCountdownMockups || countdownSubTheme === 'zero-hour') && (
              <div className="rounded-3xl border-2 border-[#D4AF37] overflow-hidden bg-gradient-to-b from-[#2B050B] via-[#160205] to-[#0A0102] text-[#FAF7F2] shadow-2xl transition-all">
                <div className="p-5 border-b border-[#D4AF37]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-[#3D0810] to-[#1F0408]">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold uppercase bg-[#D4AF37] text-[#3D0810] tracking-wider font-editorial">
                        ★ Final Screen &middot; Zero-Day State
                      </span>
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-white/10 text-[#F3E5AB] border border-[#D4AF37]/50">
                        Vivah Muhurat In Progress
                      </span>
                    </div>
                    <h3 className="font-royal-custom text-xl sm:text-2xl font-bold text-[#F3E5AB]">
                      The Zero-Hour Auspicious Muhurat Screen
                    </h3>
                    <p className="text-xs text-[#E5CF8E] italic mt-0.5">
                      Visual preview of what happens when the countdown completes on February 2, 2027: numerals lock to 00:00:00:00, auspicious Sanskrit proclamation unfurls, and celebration begins.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      import('canvas-confetti').then((m) => {
                        m.default({
                          particleCount: 80,
                          spread: 100,
                          origin: { y: 0.6 },
                          colors: ['#D4AF37', '#8E0E16', '#FFEAA7', '#C21D27'],
                        });
                      });
                      showToast('🎉 Shubh Vivah Muhurat Celebratory Confetti Showered!');
                    }}
                    className="px-5 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-[#D4AF37] text-[#2B050B] hover:bg-[#FFEAA7] shadow-lg transition-all cursor-pointer flex items-center gap-2 shrink-0"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Trigger Muhurat Confetti Shower</span>
                  </button>
                </div>

                <div className="p-8 sm:p-16 relative flex flex-col items-center justify-center text-center overflow-hidden">
                  {/* Radiant Gold Radial Glow */}
                  <div className="absolute inset-0 bg-radial from-[#D4AF37]/20 via-[#8E0E16]/10 to-transparent blur-3xl pointer-events-none" />

                  {/* Auspicious Muhurat Proclamation */}
                  <div className="relative z-10 space-y-4 max-w-2xl mx-auto">
                    <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#3D0810]/80 border border-[#D4AF37]/60 shadow-md">
                      <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse" />
                      <span className="font-marathi text-xs sm:text-sm font-bold text-[#F3E5AB] tracking-wide">
                        ॥ श्री गणेशाय नमः &middot; शुभमंगल सावधान ॥
                      </span>
                    </div>

                    <h2 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-bold text-[#FFFDF9] tracking-tight leading-tight">
                      The Sacred Vivah <span className="text-[#D4AF37]">Muhurat Is Here</span>
                    </h2>

                    {/* Zero Numerals Display */}
                    <div className="py-6 flex items-center justify-center gap-3 sm:gap-6">
                      {['DAYS', 'HOURS', 'MINS', 'SECS'].map((unit) => (
                        <div key={unit} className="flex flex-col items-center">
                          <span className="font-numeral text-4xl sm:text-6xl lg:text-7xl font-bold text-[#D4AF37] drop-shadow-[0_0_20px_rgba(212,175,55,0.6)]">
                            00
                          </span>
                          <span className="text-[8px] sm:text-[10px] font-mono tracking-[0.24em] uppercase text-[#E5CF8E] font-bold mt-1">
                            {unit}
                          </span>
                        </div>
                      ))}
                    </div>

                    <p className="font-editorial italic text-sm sm:text-base text-[#E5CF8E] max-w-lg mx-auto">
                      Anushka &amp; Yash are stepping into the holy mandap under the Sahyadri sky at Touchwood Bliss, Igatpuri.
                    </p>

                    <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                      <span className="px-4 py-1.5 rounded-full bg-white/10 border border-[#D4AF37]/40 text-xs font-editorial uppercase tracking-widest text-[#F3E5AB]">
                        Touchwood Bliss &bull; Igatpuri
                      </span>
                      <span className="px-4 py-1.5 rounded-full bg-white/10 border border-[#D4AF37]/40 text-xs font-editorial uppercase tracking-widest text-[#F3E5AB]">
                        Feb 2, 2027 &bull; 10:00 AM IST
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        )}

      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-[#1A1222] text-white text-xs font-semibold shadow-2xl border border-[#C58F64]/40"
          >
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{toastMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
