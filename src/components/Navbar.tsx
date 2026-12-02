import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Menu, X } from 'lucide-react';
import { audioSynth } from '../utils/audioSynth';
import { NAVBAR_THEMES, type NavbarThemeId } from '../data/headerOptions';

interface NavbarProps {
  currentPage: 'home' | 'story';
  onNavigate: (page: 'home' | 'story', targetSection?: string) => void;
  hasUnveiled?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate, hasUnveiled = true }) => {
  const [scrolled, setScrolled] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [navbarTheme, setNavbarTheme] = useState<NavbarThemeId>(() => {
    try {
      const saved = localStorage.getItem('navbar_theme');
      if (saved && NAVBAR_THEMES.some((t) => t.id === saved)) return saved as NavbarThemeId;
    } catch (e) {}
    return 'opt1-floating-capsule';
  });

  useEffect(() => {
    const handleStorage = () => {
      try {
        const saved = localStorage.getItem('navbar_theme');
        if (saved && NAVBAR_THEMES.some((t) => t.id === saved)) {
          setNavbarTheme(saved as NavbarThemeId);
        }
      } catch (e) {}
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      // Keep menu hidden on first page (herofold); reveal when scrolled down
      const threshold = currentPage === 'home' ? Math.min(window.innerHeight * 0.42, 340) : 40;
      setScrolled(window.scrollY > threshold);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    const unsubscribeAudio = audioSynth.subscribe((playing) => {
      setIsPlaying(playing);
    });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      unsubscribeAudio();
    };
  }, [currentPage]);

  interface NavLinkItem {
    id: string;
    label: string;
    action: () => void;
    active?: boolean;
    href?: string;
  }

  const navLinks: NavLinkItem[] = [
    { id: 'home', label: 'Home', action: () => { onNavigate('home'); setMobileMenuOpen(false); }, active: currentPage === 'home' },
    { id: 'events', label: 'Events', action: () => { onNavigate('home', 'events'); setMobileMenuOpen(false); } },
    { id: 'venue', label: 'Venue', action: () => { onNavigate('home', 'venue'); setMobileMenuOpen(false); } },
    { id: 'blessings', label: 'Blessings', action: () => { onNavigate('home', 'blessings'); setMobileMenuOpen(false); } },
  ];

  // Do not show navigation on the landing page
  if (currentPage === 'home' && !hasUnveiled) {
    return null;
  }

  // Keep navigation hidden on the first page (hero) until scrolled
  const isHiddenOnFirstPage = currentPage === 'home' && !scrolled;

  // Split links for symmetric layouts (Option 2)
  const leftLinks = navLinks.slice(0, 2); // Home, Events
  const rightLinks = navLinks.slice(2); // Venue, Blessings

  // Render header container classes based on theme
  const getHeaderClasses = () => {
    if (navbarTheme === 'opt2-imperial-silk') {
      return `fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out ${
        isHiddenOnFirstPage ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100 pointer-events-auto'
      } ${
        scrolled
          ? 'bg-[#FAF7F2]/95 backdrop-blur-md py-2.5 border-b-2 border-[#D4AF37]/60 shadow-[0_4px_25px_rgba(46,36,56,0.08)]'
          : 'bg-[#FAF7F2]/80 backdrop-blur-sm py-3.5 border-b border-[#D4AF37]/30'
      }`;
    }

    if (navbarTheme === 'opt3-vogue-ledger') {
      return `fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out ${
        isHiddenOnFirstPage ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100 pointer-events-auto'
      } ${
        scrolled
          ? 'bg-white/70 backdrop-blur-lg py-2.5 border-b border-[#C8BEAF]/25 shadow-xs'
          : 'bg-transparent py-4'
      }`;
    }

    if (navbarTheme === 'opt4-crimson-ribbon') {
      return `fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out ${
        isHiddenOnFirstPage ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100 pointer-events-auto'
      } ${
        scrolled
          ? 'bg-[#8E0E16]/95 backdrop-blur-md py-2.5 border-b-2 border-[#D4AF37] shadow-[0_8px_30px_rgba(142,14,22,0.35)] text-[#FAF7F2]'
          : 'bg-[#8E0E16]/90 backdrop-blur-sm py-3.5 border-b-2 border-[#D4AF37]/80 shadow-md text-[#FAF7F2]'
      }`;
    }

    // Default: opt1-floating-capsule
    return `fixed top-0 left-0 right-0 z-40 transition-all duration-500 ease-in-out ${
      isHiddenOnFirstPage ? '-translate-y-full opacity-0 pointer-events-none' : 'translate-y-0 opacity-100 pointer-events-auto'
    } ${
      scrolled
        ? 'bg-[#F0EBE3]/85 backdrop-blur-2xl py-3 border-b border-[#C8BEAF]/40 shadow-[0_4px_25px_rgba(46,36,56,0.06)]'
        : 'bg-transparent py-5'
    }`;
  };

  return (
    <header className={getHeaderClasses()}>
      {/* ── OPTION 2: IMPERIAL RAW SILK TOPBAR (SYMMETRICAL CREST) ── */}
      {navbarTheme === 'opt2-imperial-silk' ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-8 flex items-center justify-between">
          {/* Left Links */}
          <nav className="hidden md:flex items-center gap-6">
            {leftLinks.map((link) => (
              <button
                key={link.id}
                onClick={link.action}
                className={`text-[11px] uppercase tracking-[0.22em] font-bold transition-colors cursor-pointer ${
                  link.active ? 'text-[#8E0E16] border-b-2 border-[#8E0E16] pb-0.5' : 'text-[#705851] hover:text-[#8E0E16]'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Centered Royal Crest Proclamation */}
          <motion.button
            whileHover={{ scale: 1.03 }}
            onClick={() => onNavigate('home')}
            className="flex flex-col items-center group cursor-pointer focus:outline-none"
          >
            <span className="font-marathi text-[9px] text-[#9A6C20] font-bold tracking-widest block leading-none mb-0.5">॥ श्री गणेशाय नमः ॥</span>
            <span className="font-royal-custom text-xl sm:text-2xl font-bold tracking-[0.08em] normal-case">
              <span className="text-[#8E0E16]">Anush</span>
              <span className="text-[#D4AF37]">Ka</span>
              <span className="text-[#8E0E16]">Yash</span>
            </span>
          </motion.button>

          {/* Right Links + Audio */}
          <div className="flex items-center gap-5">
            <nav className="hidden md:flex items-center gap-6">
              {rightLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={link.action}
                  className={`text-[11px] uppercase tracking-[0.22em] font-bold transition-colors cursor-pointer ${
                    link.active ? 'text-[#8E0E16] border-b-2 border-[#8E0E16] pb-0.5' : 'text-[#705851] hover:text-[#8E0E16]'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <motion.button
              whileHover={{ scale: 1.08 }}
              onClick={() => setIsPlaying(audioSynth.toggle())}
              className="p-1.5 rounded-full text-[#8E0E16] hover:bg-[#8E0E16]/10 border border-[#D4AF37]/50 transition-colors cursor-pointer"
              title="Toggle Music"
            >
              {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </motion.button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#8E0E16] cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      ) : navbarTheme === 'opt3-vogue-ledger' ? (
        /* ── OPTION 3: ARCHIVAL VOGUE EDITORIAL LEDGER (BORDERLESS TYPOGRAPHY) ── */
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.03 }}
            onClick={() => onNavigate('home')}
            className="flex items-baseline gap-1 cursor-pointer focus:outline-none"
          >
            <span className="font-editorial text-xl sm:text-2xl font-bold tracking-[0.14em] text-[#1A1222]">
              ANUSH<span className="text-[#9A6C20]">KA</span>YASH
            </span>
          </motion.button>

          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link, idx) => (
              <React.Fragment key={link.id}>
                <button
                  onClick={link.action}
                  className={`text-[10px] uppercase tracking-[0.28em] font-semibold transition-all cursor-pointer ${
                    link.active ? 'text-[#8E0E16] font-bold underline underline-offset-4' : 'text-[#5A4843] hover:text-[#1A1222]'
                  }`}
                >
                  {link.label}
                </button>
                {idx < navLinks.length - 1 && <span className="text-[#D4AF37] text-[8px] opacity-60">&bull;</span>}
              </React.Fragment>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.08 }}
              onClick={() => setIsPlaying(audioSynth.toggle())}
              className="p-1.5 text-[#5A4843] hover:text-[#1A1222] transition-colors cursor-pointer"
              title="Toggle Music"
            >
              {isPlaying ? <Volume2 className="w-4 h-4 text-[#8E0E16]" /> : <VolumeX className="w-4 h-4" />}
            </motion.button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#5A4843] cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      ) : navbarTheme === 'opt4-crimson-ribbon' ? (
        /* ── OPTION 4: ROYAL CRIMSON VELVET & GOLD RIBBON ── */
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <motion.button
            whileHover={{ scale: 1.04 }}
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 cursor-pointer focus:outline-none"
          >
            <div className="w-7 h-7 rounded-full bg-[#D4AF37] text-[#8E0E16] flex items-center justify-center font-bold text-xs shadow">
              👑
            </div>
            <span className="font-royal-custom text-lg sm:text-2xl tracking-[0.08em] font-bold text-[#FFF7E8]">
              Anush<span className="text-[#D4AF37]">Ka</span>Yash
            </span>
          </motion.button>

          <nav className="hidden md:flex items-center gap-2 p-1 rounded-full bg-black/20 border border-[#D4AF37]/40">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={link.action}
                className={`px-3 py-1 rounded-full text-[11px] uppercase tracking-[0.18em] font-bold transition-all cursor-pointer ${
                  link.active
                    ? 'bg-[#D4AF37] text-[#8E0E16] shadow-sm'
                    : 'text-[#FAF7F2]/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.08 }}
              onClick={() => setIsPlaying(audioSynth.toggle())}
              className="p-1.5 rounded-full bg-black/20 text-[#D4AF37] border border-[#D4AF37]/50 hover:bg-[#D4AF37] hover:text-[#8E0E16] transition-all cursor-pointer"
              title="Toggle Music"
            >
              {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </motion.button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#FAF7F2] cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      ) : (
        /* ── OPTION 1: FLOATING GLASS JEWEL CAPSULE (DEFAULT) ── */
        <div className="max-w-6xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          {/* Brand Name on Top-Left with gentle glow & hover scale */}
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onNavigate('home')}
            className="flex items-center group cursor-pointer focus:outline-none"
            title="Anushka & Yash"
          >
            <span className="font-royal-custom text-lg sm:text-2xl tracking-[0.1em] font-bold normal-case transition-all duration-300">
              <span className="text-royal-crimson">Anush</span>
              <span className="text-royal-gold">Ka</span>
              <span className="text-royal-crimson">Yash</span>
            </span>
          </motion.button>

          {/* Desktop Nav — modern animated floating capsule bar */}
          <nav className="hidden md:flex items-center p-1.5 rounded-full bg-[#FFFDF9]/80 backdrop-blur-md border border-[#DFCAB0]/70 shadow-xs">
            {navLinks.map((link) => {
              const isCurrent = link.active;
              const isHovered = hoveredNav === link.id;

              if (link.href) {
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onMouseEnter={() => setHoveredNav(link.id)}
                    onMouseLeave={() => setHoveredNav(null)}
                    className="relative px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] font-semibold text-[#8E0E16] hover:text-[#560309] transition-colors duration-300 flex items-center gap-1.5"
                    title="Open Design Mockups in New Tab"
                  >
                    {isHovered && (
                      <motion.div
                        layoutId="hoverNavPill"
                        className="absolute inset-0 bg-black/5 rounded-full pointer-events-none -z-10"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    <span>{link.label}</span>
                  </a>
                );
              }

              return (
                <button
                  key={link.id}
                  onClick={link.action}
                  onMouseEnter={() => setHoveredNav(link.id)}
                  onMouseLeave={() => setHoveredNav(null)}
                  className={`relative px-4 py-1.5 text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors duration-300 cursor-pointer ${
                    isCurrent ? 'text-[#2E1015] font-bold' : 'text-[#6E3840] hover:text-[#2E1015]'
                  }`}
                >
                  {/* Active Indicator Pill */}
                  {isCurrent && (
                    <motion.div
                      layoutId="activeNavPill"
                      className="absolute inset-0 bg-white/95 rounded-full shadow-sm border border-[#D4AF37]/50 pointer-events-none -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}

                  {/* Hover Indicator Pill */}
                  {!isCurrent && isHovered && (
                    <motion.div
                      layoutId="hoverNavPill"
                      className="absolute inset-0 bg-black/5 rounded-full pointer-events-none -z-10"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}

                  <span>{link.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right — audio + Mobile toggle */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Audio Music Toggle with Animated Soundwave Bars */}
            <motion.button
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.94 }}
              onClick={() => {
                const a = audioSynth.toggle();
                setIsPlaying(a);
              }}
              className={`flex items-center gap-2 px-3 py-2 rounded-full transition-all duration-300 cursor-pointer ${
                isPlaying
                  ? 'text-[#8E0E16] bg-[#8E0E16]/10 shadow-sm border border-[#D4AF37]/40'
                : 'text-[#6E3840] hover:text-[#2E1015] hover:bg-black/5 border border-transparent'
            }`}
            title="Toggle Wedding Sangeet Music"
          >
            {isPlaying ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}

            {/* Micro Equalizer Animation when playing */}
            {isPlaying && (
              <div className="flex items-end gap-0.5 h-3.5 px-0.5">
                <span className="w-0.5 bg-[#8E0E16] rounded-full equalizer-bar-1" />
                <span className="w-0.5 bg-[#D4AF37] rounded-full equalizer-bar-2" />
                <span className="w-0.5 bg-[#C59A45] rounded-full equalizer-bar-3" />
              </div>
            )}
          </motion.button>

          {/* Mobile Menu Hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 rounded-full text-[#6E3840] hover:text-[#2E1015] hover:bg-black/5 transition-colors cursor-pointer"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>
      )}

      {/* Mobile Animated Dropdown Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-[#FFFDF9]/95 backdrop-blur-2xl border-b border-[#DFCAB0]/70 shadow-xl"
          >
            <div className="px-6 py-5 flex flex-col gap-3">
              {navLinks.map((link, idx) => {
                if (link.href) {
                  return (
                    <motion.a
                      key={link.id}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-left text-xs uppercase tracking-[0.22em] font-semibold py-2 px-3 rounded-xl transition-colors cursor-pointer text-[#8E0E16] hover:bg-black/5 flex items-center justify-between"
                    >
                      <span>{link.label}</span>
                      <span className="text-[10px] text-neutral-400">↗</span>
                    </motion.a>
                  );
                }

                return (
                  <motion.button
                    key={link.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    onClick={link.action}
                    className={`text-left text-xs uppercase tracking-[0.22em] font-semibold py-2 px-3 rounded-xl transition-colors cursor-pointer ${
                      link.active
                        ? 'bg-[#8E0E16]/10 text-[#8E0E16] font-bold border border-[#D4AF37]/30'
                        : 'text-[#6E3840] hover:text-[#2E1015] hover:bg-black/5'
                    }`}
                  >
                    {link.label}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

