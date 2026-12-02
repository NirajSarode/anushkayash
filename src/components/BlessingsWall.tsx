import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Send, Heart, Feather, Sparkles, ChevronDown, ChevronUp, Plus, X } from 'lucide-react';
import confetti from 'canvas-confetti';
import { BotanicalWeaving } from './BotanicalWeaving';
import {
  fetchBlessingsFromSheet,
  postBlessingToSheet,
  getSheetApiUrl,
  STORAGE_KEY,
  LIKES_KEY,
  sideLabels,
  isAllowedBlessing,
  DEFAULT_BLESSINGS,
  type Blessing,
} from '../services/blessingsService';

export interface BlessingsWallProps {
  maxDisplay?: number;
}

interface FloatingHeartParticle {
  id: string;
  x: number;
  size: number;
  color: string;
  rotation: number;
  drift: number;
  rise: number;
  delay: number;
  duration: number;
  scale: number;
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
};

export const BlessingsWall: React.FC<BlessingsWallProps> = ({ maxDisplay = 6 }) => {
  const [blessings, setBlessings] = useState<Blessing[]>(() => {
    if (typeof window === 'undefined') return DEFAULT_BLESSINGS;
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          const clean = parsed.filter((b) => isAllowedBlessing(b));
          if (clean.length > 0) return clean;
        }
      }
    } catch {
      // Fallback
    }
    return DEFAULT_BLESSINGS;
  });

  const [likedIds, setLikedIds] = useState<string[]>(() => {
    if (typeof window === 'undefined') return [];
    try {
      const stored = localStorage.getItem(LIKES_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  const [newName, setNewName] = useState('');
  const [newRelation, setNewRelation] = useState('');
  const [newMessage, setNewMessage] = useState('');
  const [newSide, setNewSide] = useState<'bride' | 'groom' | 'mutual'>('mutual');
  const [showAllInline, setShowAllInline] = useState(false);
  const [formStyle, setFormStyle] = useState<'ribbon-bar' | 'expandable-pill' | 'postcard-strip' | 'modal-trigger'>(() => {
    try {
      const saved = localStorage.getItem('wedding_blessing_form_style');
      if (saved === 'ribbon-bar' || saved === 'expandable-pill' || saved === 'postcard-strip' || saved === 'modal-trigger') {
        return saved;
      }
    } catch {}
    return 'ribbon-bar';
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    const onStorage = () => {
      try {
        const saved = localStorage.getItem('wedding_blessing_form_style');
        if (saved === 'ribbon-bar' || saved === 'expandable-pill' || saved === 'postcard-strip' || saved === 'modal-trigger') {
          setFormStyle(saved);
        }
      } catch {}
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const [floatingHearts, setFloatingHearts] = useState<{ [cardId: string]: FloatingHeartParticle[] }>({});
  const [centerPulseId, setCenterPulseId] = useState<string | null>(null);
  const lastTapRef = useRef<Record<string, number>>({});

  const triggerWishCelebration = (id: string, targetEl?: HTMLElement | null) => {
    if (!likedIds.includes(id)) {
      handleLike(id, targetEl);
    } else {
      triggerHeartAnimation(id, targetEl);
    }
    setCenterPulseId(id);
    setTimeout(() => setCenterPulseId(null), 850);
  };

  const displayedBlessings = showAllInline ? blessings : blessings.slice(0, maxDisplay);
  const hasMore = blessings.length > maxDisplay;

  // Sync from Google Sheet in background on load
  useEffect(() => {
    const url = getSheetApiUrl();
    if (!url) return;

    let isMounted = true;
    fetchBlessingsFromSheet().then((sheetBlessings) => {
      if (!isMounted || !sheetBlessings || sheetBlessings.length === 0) return;
      const validSheet = sheetBlessings.filter((b) => isAllowedBlessing(b));
      setBlessings((prev) => {
        const existingKeys = new Set(prev.map((b) => `${b.name}-${b.message.slice(0, 30)}`));
        const newFromSheet = validSheet.filter(
          (b) => !existingKeys.has(`${b.name}-${b.message.slice(0, 30)}`)
        );
        return [...newFromSheet, ...prev].filter((b) => isAllowedBlessing(b));
      });
    });

    return () => {
      isMounted = false;
    };
  }, []);

  // Save to localStorage when blessings change
  useEffect(() => {
    try {
      const clean = blessings.filter((b) => isAllowedBlessing(b));
      localStorage.setItem(STORAGE_KEY, JSON.stringify(clean));
    } catch {}
  }, [blessings]);

  // Save liked IDs
  useEffect(() => {
    try {
      localStorage.setItem(LIKES_KEY, JSON.stringify(likedIds));
    } catch {}
  }, [likedIds]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newMessage.trim()) return;

    const now = new Date();
    const newBlessing: Blessing = {
      id: now.getTime().toString(),
      name: newName.trim(),
      relation: newRelation.trim() || 'Well Wisher',
      message: newMessage.trim(),
      date: now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      timestamp: now.toISOString(),
      side: newSide,
      likes: 1,
    };

    setBlessings([newBlessing, ...blessings]);
    setLikedIds([...likedIds, newBlessing.id]);
    setNewName('');
    setNewRelation('');
    setNewMessage('');
    setNewSide('mutual');
    setDrawerOpen(false);
    setModalOpen(false);

    confetti({
      particleCount: 65,
      spread: 70,
      origin: { y: 0.7 },
      colors: ['#8E0E16', '#D4AF37', '#C21D27', '#E5C158'],
      disableForReducedMotion: true,
    });

    if (getSheetApiUrl()) {
      postBlessingToSheet(newBlessing);
    }
  };

  const triggerHeartAnimation = (id: string, targetEl?: HTMLElement | null) => {
    if (targetEl) {
      const rect = targetEl.getBoundingClientRect();
      const x = (rect.left + rect.width / 2) / window.innerWidth;
      const y = (rect.top + rect.height / 2) / window.innerHeight;

      try {
        const heart1 = confetti.shapeFromText({ text: '❤️', scalar: 2.2 });
        const rosePetal = confetti.shapeFromText({ text: '🌹', scalar: 2.2 });
        const sparkle = confetti.shapeFromText({ text: '✨', scalar: 1.8 });

        confetti({
          shapes: [heart1, rosePetal, sparkle],
          particleCount: 28,
          spread: 70,
          origin: { x, y },
          startVelocity: 22,
          gravity: 0.65,
          ticks: 120,
          scalar: 1.8,
          disableForReducedMotion: true,
        });
      } catch {
        confetti({
          particleCount: 28,
          spread: 70,
          origin: { x, y },
          colors: ['#8E0E16', '#C21D27', '#D4AF37', '#E6BD70'],
          disableForReducedMotion: true,
        });
      }
    }

    const HEART_COLORS = ['#8E0E16', '#C21D27', '#D4AF37', '#E6BD70', '#9A6C20', '#F43F5E'];
    const newHearts: FloatingHeartParticle[] = Array.from({ length: 10 }).map((_, idx) => ({
      id: `${id}-${Date.now()}-${idx}-${Math.random()}`,
      x: (Math.random() - 0.5) * 14,
      size: Math.floor(Math.random() * 14) + 12,
      color: HEART_COLORS[Math.floor(Math.random() * HEART_COLORS.length)],
      rotation: (Math.random() - 0.5) * 45,
      drift: (Math.random() - 0.5) * 70,
      rise: Math.floor(Math.random() * 60) + 65,
      delay: idx * 0.03,
      duration: 0.9 + Math.random() * 0.35,
      scale: 0.85 + Math.random() * 0.45,
    }));

    setFloatingHearts((prev) => ({
      ...prev,
      [id]: [...(prev[id] || []).slice(-8), ...newHearts],
    }));

    setTimeout(() => {
      setFloatingHearts((prev) => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }, 1700);
  };

  const handleLike = (id: string, element?: HTMLElement | null) => {
    const isLiked = likedIds.includes(id);
    if (isLiked) {
      setLikedIds(likedIds.filter((likedId) => likedId !== id));
      setBlessings(
        blessings.map((b) => (b.id === id ? { ...b, likes: Math.max((b.likes || 1) - 1, 0) } : b))
      );
    } else {
      setLikedIds([...likedIds, id]);
      setBlessings(
        blessings.map((b) => (b.id === id ? { ...b, likes: (b.likes || 0) + 1 } : b))
      );
      triggerHeartAnimation(id, element);
    }
  };

  return (
    <section
      id="blessings"
      className="py-12 sm:py-16 px-4 sm:px-6 lg:px-8 overflow-hidden relative bg-velvet-museum text-[#1F191B]"
    >
      {/* Subtle Botanical Weavings framing Blessings & Wishes */}
      <BotanicalWeaving
        placement="top-right"
        opacity={0.28}
        width="clamp(8rem, 22vw, 13rem)"
        style={{ top: '1rem', right: '-0.5rem' }}
      />
      <BotanicalWeaving
        placement="bottom-left"
        opacity={0.24}
        width="clamp(7rem, 18vw, 11rem)"
        style={{ bottom: '1rem', left: '-0.5rem' }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* ── COMPACT EDITORIAL HEADING ── */}
        <div className="relative text-center mb-7 sm:mb-9 overflow-visible select-none">
          <div
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none whitespace-nowrap z-0 font-marathi font-bold tracking-normal select-none text-6xl sm:text-8xl md:text-[9rem] leading-none text-[#941B26]/[0.06]"
          >
            आशीर्वाद
          </div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="relative z-10 flex items-center justify-center mb-2"
          >
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-3.5 py-1 rounded-full border shadow-xs bg-[#FAF7F2]/90 backdrop-blur-xs border-[#D4AF37]/50 text-[#9A6C20] max-w-full">
              <Sparkles className="w-3 h-3 text-[#D4AF37] shrink-0" />
              <span className="font-editorial text-[9.5px] sm:text-xs uppercase tracking-[0.10em] sm:tracking-[0.28em] font-bold">
                ॥ <span className="font-marathi tracking-normal font-bold">कल्पवृक्ष शुभाशीर्वाद</span> &middot; SACRED WISH CANOPY ॥
              </span>
            </div>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="relative z-10"
          >
            <h2 className="font-editorial text-3xl sm:text-5xl font-bold tracking-tight leading-tight text-[#1F191B]">
              Blessings <span className="font-script text-3xl sm:text-5xl text-[#D4AF37] italic mx-1 font-normal">&amp;</span> Wishes
            </h2>
            <p className="font-editorial text-xs sm:text-sm italic mt-1.5 max-w-lg mx-auto text-[#705851]">
              Tie your prayers to the sacred Kalpavriksha canopy. Tap the heart or double-tap any wish to shower it with rose petals.
            </p>
          </motion.div>
        </div>

        {/* ── COMPACT INSCRIPTION FORM (4 EQUIPABLE COMPACT LAYOUTS) ── */}
        {formStyle === 'ribbon-bar' && (
          <motion.form
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            onSubmit={handleAdd}
            className="max-w-5xl mx-auto mb-8 py-3.5 px-4 sm:px-5 rounded-2xl bg-[#FFFDF9]/90 border border-[#D4AF37]/50 shadow-xs space-y-2.5 text-left"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center">
              <input
                type="text"
                required
                placeholder="Your Name *"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                className="md:col-span-3 py-2 sm:py-1.5 bg-transparent border-b border-[#D4AF37]/45 text-base sm:text-sm font-editorial focus:outline-none focus:border-[#8E0E16] text-[#1F191B] placeholder-[#9A8A84]"
              />
              <input
                type="text"
                placeholder="Relation"
                value={newRelation}
                onChange={(e) => setNewRelation(e.target.value)}
                className="md:col-span-2 py-2 sm:py-1.5 bg-transparent border-b border-[#D4AF37]/45 text-base sm:text-sm font-editorial focus:outline-none focus:border-[#8E0E16] text-[#1F191B] placeholder-[#9A8A84]"
              />
              <input
                type="text"
                required
                placeholder="Write your blessing for Anushka & Yash... *"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="md:col-span-5 py-2 sm:py-1.5 bg-transparent border-b border-[#D4AF37]/45 text-base sm:text-sm font-editorial italic focus:outline-none focus:border-[#8E0E16] text-[#1F191B] placeholder-[#9A8A84]"
              />
              <button
                type="submit"
                className="md:col-span-2 py-2.5 sm:py-2 px-4 rounded-full bg-gradient-to-r from-[#8E0E16] to-[#B8222C] text-[#FFFDF9] text-[11px] font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 cursor-pointer shadow-xs hover:shadow-md transition-all"
              >
                <Send className="w-3 h-3" />
                <span>Tie Wish</span>
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-[#705851]">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="uppercase tracking-wider font-bold text-[#9A6C20]">Side:</span>
                {(['mutual', 'bride', 'groom'] as const).map((side) => (
                  <button
                    key={side}
                    type="button"
                    onClick={() => setNewSide(side)}
                    className={`px-2.5 py-1 sm:py-0.5 rounded-full transition-all cursor-pointer border ${
                      newSide === side
                        ? 'bg-[#8E0E16] text-white font-bold border-[#8E0E16]'
                        : 'border-[#D4AF37]/45 text-[#705851] hover:border-[#8E0E16]'
                    }`}
                  >
                    {side === 'bride' ? "Bride's Side" : side === 'groom' ? "Groom's Side" : 'Friends & All'}
                  </button>
                ))}
              </div>
              <span className="italic hidden sm:inline">🍃 Ties directly to the Kalpavriksha Canopy</span>
            </div>
          </motion.form>
        )}

        {formStyle === 'expandable-pill' && (
          <div className="max-w-3xl mx-auto mb-8 text-center">
            <button
              type="button"
              onClick={() => setDrawerOpen(!drawerOpen)}
              className="inline-flex items-center gap-2.5 px-6 py-2.5 rounded-full bg-gradient-to-r from-[#8E0E16] to-[#B8222C] text-[#FFFDF9] text-xs font-editorial uppercase tracking-[0.2em] font-bold shadow-md hover:scale-[1.02] transition-all cursor-pointer border border-[#D4AF37]/60"
            >
              <span>🍃</span>
              <span>{drawerOpen ? 'Close Wish Composer' : 'Tie Your Wish to the Canopy'}</span>
              {drawerOpen ? <X className="w-3.5 h-3.5 text-[#F3E5AB]" /> : <Plus className="w-3.5 h-3.5 text-[#F3E5AB]" />}
            </button>

            <AnimatePresence>
              {drawerOpen && (
                <motion.form
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  onSubmit={handleAdd}
                  className="overflow-hidden"
                >
                  <div className="mt-3 p-5 rounded-2xl bg-[#FFFDF9]/95 border border-[#D4AF37]/50 text-left space-y-3 shadow-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input type="text" required placeholder="Your Full Name *" value={newName} onChange={(e) => setNewName(e.target.value)} className="py-2 sm:py-1.5 bg-transparent border-b border-[#D4AF37]/50 text-base sm:text-sm font-editorial focus:outline-none focus:border-[#8E0E16]" />
                      <input type="text" placeholder="Relation (e.g. Aunt, Friend)" value={newRelation} onChange={(e) => setNewRelation(e.target.value)} className="py-2 sm:py-1.5 bg-transparent border-b border-[#D4AF37]/50 text-base sm:text-sm font-editorial focus:outline-none focus:border-[#8E0E16]" />
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-end">
                      <input type="text" required placeholder="Write your heartfelt prayer for Anushka & Yash... *" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} className="flex-1 py-2 sm:py-1.5 bg-transparent border-b border-[#D4AF37]/50 text-base sm:text-sm font-editorial italic focus:outline-none focus:border-[#8E0E16]" />
                      <button type="submit" className="px-5 py-2 rounded-full bg-[#8E0E16] text-white text-[11px] font-bold uppercase tracking-wider cursor-pointer">
                        Tie Wish &rarr;
                      </button>
                    </div>
                    <div className="flex items-center gap-1.5 text-[10px]">
                      {(['mutual', 'bride', 'groom'] as const).map((side) => (
                        <button key={side} type="button" onClick={() => setNewSide(side)} className={`px-2.5 py-0.5 rounded-full cursor-pointer border ${newSide === side ? 'bg-[#8E0E16] text-white font-bold border-[#8E0E16]' : 'border-[#D4AF37]/45 text-[#705851]'}`}>
                          {side === 'bride' ? "Bride's Side" : side === 'groom' ? "Groom's Side" : 'Friends & All'}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        )}

        {formStyle === 'postcard-strip' && (
          <motion.form
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            onSubmit={handleAdd}
            className="max-w-4xl mx-auto mb-8 grid grid-cols-1 md:grid-cols-12 gap-4 p-4 sm:p-5 bg-[#FFFDF9]/90 border-y-2 border-[#D4AF37]/55 text-left"
          >
            <div className="md:col-span-7 flex flex-col justify-between md:border-r md:border-[#D4AF37]/35 md:pr-5 space-y-1.5">
              <span className="text-[10px] font-editorial uppercase tracking-[0.22em] font-bold text-[#9A6C20]">
                ✒️ Your Prayer for Anushka &amp; Yash
              </span>
              <textarea
                required
                rows={2}
                placeholder="Write your heartfelt prayer, memory, or blessing... *"
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                className="w-full bg-transparent text-base font-editorial italic text-[#2B1B17] placeholder-[#A4948E] focus:outline-none resize-none leading-relaxed"
              />
            </div>
            <div className="md:col-span-5 flex flex-col justify-between space-y-2.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input type="text" required placeholder="From (Name) *" value={newName} onChange={(e) => setNewName(e.target.value)} className="py-1.5 sm:py-1 bg-transparent border-b border-[#D4AF37]/45 text-base sm:text-sm font-editorial focus:outline-none focus:border-[#8E0E16]" />
                <input type="text" placeholder="Relation" value={newRelation} onChange={(e) => setNewRelation(e.target.value)} className="py-1.5 sm:py-1 bg-transparent border-b border-[#D4AF37]/45 text-base sm:text-sm font-editorial focus:outline-none focus:border-[#8E0E16]" />
              </div>
              <div className="flex items-center justify-between gap-2 pt-1">
                <div className="flex items-center gap-1 text-[10px]">
                  {(['mutual', 'bride', 'groom'] as const).map((side) => (
                    <button key={side} type="button" onClick={() => setNewSide(side)} className={`px-2 py-0.5 rounded-full cursor-pointer border ${newSide === side ? 'bg-[#8E0E16] text-white font-bold border-[#8E0E16]' : 'border-[#D4AF37]/45 text-[#705851]'}`}>
                      {side === 'bride' ? 'Bride' : side === 'groom' ? 'Groom' : 'All'}
                    </button>
                  ))}
                </div>
                <button type="submit" className="px-4 py-1.5 rounded-full bg-[#8E0E16] text-[#FFFDF9] text-[10px] font-bold uppercase tracking-widest inline-flex items-center gap-1.5 cursor-pointer">
                  <Send className="w-3 h-3" />
                  <span>Seal &amp; Tie</span>
                </button>
              </div>
            </div>
          </motion.form>
        )}

        {formStyle === 'modal-trigger' && (
          <div className="max-w-3xl mx-auto mb-8">
            <div className="py-3 px-5 border-y border-[#D4AF37]/45 flex flex-col sm:flex-row items-center justify-between gap-3">
              <span className="font-editorial italic text-sm text-[#5C4540]">
                Have a heartfelt prayer or blessing for Anushka &amp; Yash?
              </span>
              <button
                type="button"
                onClick={() => setModalOpen(true)}
                className="px-5 py-2 rounded-full bg-[#8E0E16] text-[#FFFDF9] text-[11px] font-editorial uppercase tracking-[0.18em] font-bold inline-flex items-center gap-2 cursor-pointer hover:bg-[#6A0A10] shadow-xs"
              >
                <Feather className="w-3.5 h-3.5 text-[#F3E5AB]" />
                <span>Inscribe a Blessing</span>
              </button>
            </div>

            <AnimatePresence>
              {modalOpen && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onClick={() => setModalOpen(false)}
                  className="fixed inset-0 z-[9999] bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
                >
                  <motion.form
                    initial={{ scale: 0.94, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.94, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    onSubmit={handleAdd}
                    className="bg-[#FAF7F2] border-2 border-[#D4AF37]/70 rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-4 relative text-left"
                  >
                    <button type="button" onClick={() => setModalOpen(false)} className="absolute top-4 right-4 p-1.5 rounded-full text-[#705851] hover:text-[#8E0E16] cursor-pointer">
                      <X className="w-4 h-4" />
                    </button>
                    <div>
                      <span className="font-marathi text-xs font-bold text-[#8E0E16]">॥ मंगल कामना पत्रम् ॥</span>
                      <h4 className="font-editorial text-2xl font-bold text-[#1F191B]">Tie Your Wish to the Canopy</h4>
                    </div>
                    <div className="space-y-3">
                      <input type="text" required placeholder="Your Full Name & Family *" value={newName} onChange={(e) => setNewName(e.target.value)} className="w-full py-2 bg-transparent border-b border-[#D4AF37]/50 text-base sm:text-sm font-editorial focus:outline-none focus:border-[#8E0E16]" />
                      <input type="text" placeholder="Relation (e.g. Grandparents, Friend)" value={newRelation} onChange={(e) => setNewRelation(e.target.value)} className="w-full py-2 bg-transparent border-b border-[#D4AF37]/50 text-base sm:text-sm font-editorial focus:outline-none focus:border-[#8E0E16]" />
                      <div className="flex flex-wrap items-center gap-1.5 pt-1 text-[11px]">
                        {(['mutual', 'bride', 'groom'] as const).map((side) => (
                          <button key={side} type="button" onClick={() => setNewSide(side)} className={`px-3 py-1 rounded-full cursor-pointer border ${newSide === side ? 'bg-[#8E0E16] text-white font-bold border-[#8E0E16]' : 'border-[#D4AF37]/45 text-[#705851]'}`}>
                            {side === 'bride' ? "Bride's Side" : side === 'groom' ? "Groom's Side" : 'Friends & All'}
                          </button>
                        ))}
                      </div>
                      <textarea required rows={3} placeholder="Write your blessing for Anushka & Yash... *" value={newMessage} onChange={(e) => setNewMessage(e.target.value)} className="w-full py-2 bg-transparent border-b border-[#D4AF37]/50 text-base sm:text-sm font-editorial italic focus:outline-none focus:border-[#8E0E16] resize-none" />
                    </div>
                    <button type="submit" className="w-full py-2.5 rounded-full bg-[#8E0E16] text-white text-xs font-bold uppercase tracking-widest cursor-pointer">
                      🍃 Tie Blessing to Canopy
                    </button>
                  </motion.form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* ── SACRED KALPAVRIKSHA WISH CANOPY (COMPACT 2-COL GRID) ── */}
        {blessings.length === 0 ? (
          <div className="text-center py-10 px-4 border-y border-[#D4AF37]/30 max-w-xl mx-auto">
            <Heart className="w-7 h-7 text-[#8E0E16] mx-auto mb-2 animate-pulse" />
            <h3 className="font-editorial text-xl font-bold">The Canopy Awaits Your Wish</h3>
            <p className="font-editorial italic text-xs text-[#705851] mt-1">
              Be the first to tie your blessing for Anushka &amp; Yash.
            </p>
          </div>
        ) : (
          <div className="relative">
            {/* Golden Canopy Branch Cord */}
            <div
              aria-hidden="true"
              className="hidden md:block w-full h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37]/75 to-transparent mb-6"
            />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5 text-left">
              {displayedBlessings.map((b) => {
                const isLiked = likedIds.includes(b.id);
                const hearts = floatingHearts[b.id] || [];
                const isPulsing = centerPulseId === b.id;

                return (
                  <div
                    key={b.id}
                    onDoubleClick={(e) => {
                      e.preventDefault();
                      triggerWishCelebration(b.id, e.currentTarget);
                    }}
                    onTouchEnd={(e) => {
                      const now = Date.now();
                      const prevTap = lastTapRef.current[b.id] || 0;
                      if (now - prevTap < 320) {
                        lastTapRef.current[b.id] = 0;
                        triggerWishCelebration(b.id, e.currentTarget);
                      } else {
                        lastTapRef.current[b.id] = now;
                      }
                    }}
                    className="relative pl-5 border-l-2 border-[#D4AF37]/80 space-y-2 pb-4 border-b border-[#D4AF37]/20 select-none cursor-pointer group min-w-0"
                  >
                    {/* Hanging Sacred Mauli Thread Knot */}
                    <div className="absolute -top-0.5 -left-[7px] w-3 h-3 rounded-full bg-[#8E0E16] border-2 border-[#D4AF37] shadow-2xs" />

                    {/* Double-click Heart Pulse Overlay */}
                    <AnimatePresence>
                      {isPulsing && (
                        <motion.div
                          initial={{ scale: 0.5, opacity: 0 }}
                          animate={{ scale: 1.3, opacity: 1 }}
                          exit={{ scale: 1.7, opacity: 0 }}
                          transition={{ duration: 0.6 }}
                          className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
                        >
                          <Heart className="w-10 h-10 text-[#8E0E16] fill-[#8E0E16] drop-shadow-md" />
                        </motion.div>
                      )}
                    </AnimatePresence>

                    {/* Floating Micro Hearts */}
                    {hearts.map((h) => (
                      <motion.span
                        key={h.id}
                        initial={{ opacity: 1, y: 0, x: h.x, scale: 0.5, rotate: 0 }}
                        animate={{ opacity: 0, y: -h.rise, x: h.drift, scale: h.scale, rotate: h.rotation }}
                        transition={{ duration: h.duration, delay: h.delay, ease: 'easeOut' }}
                        className="absolute bottom-2 right-6 pointer-events-none z-20"
                        style={{ fontSize: `${h.size}px`, color: h.color }}
                      >
                        ♥
                      </motion.span>
                    ))}

                    <div className="flex items-center justify-between gap-2">
                      <span className="font-editorial text-[11px] uppercase tracking-[0.18em] font-bold text-[#9A6C20] flex items-center gap-1">
                        <span>🍃</span>
                        <span>{sideLabels[b.side]}</span>
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleLike(b.id, e.currentTarget);
                        }}
                        onTouchEnd={(e) => e.stopPropagation()}
                        className={`text-xs font-editorial font-bold hover:underline cursor-pointer transition-colors py-1 px-2 -mr-2 ${
                          isLiked ? 'text-[#8E0E16]' : 'text-[#705851]'
                        }`}
                      >
                        ❤️ {b.likes || 1}
                      </button>
                    </div>

                    <blockquote className="font-editorial italic text-base sm:text-lg text-[#2B1B17] leading-snug break-words">
                      &ldquo;{b.message}&rdquo;
                    </blockquote>

                    <div className="flex flex-wrap items-baseline gap-1.5 pt-1 text-[11px] text-[#705851]">
                      <span className="font-editorial font-bold text-xs sm:text-sm text-[#1F191B]">{b.name}</span>
                      <span className="text-[#D4AF37]">&bull;</span>
                      <span>{b.relation}</span>
                      <span className="text-[#D4AF37]">&bull;</span>
                      <span>{b.date}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Inline Compact Expand / Collapse (No Separate Page) */}
            {hasMore && (
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllInline(!showAllInline)}
                  className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-[11px] font-editorial uppercase tracking-[0.18em] font-bold border border-[#D4AF37]/60 text-[#8E0E16] hover:border-[#8E0E16] bg-[#FAF7F2]/80 transition-all cursor-pointer"
                >
                  <span>
                    {showAllInline
                      ? 'Show Fewer Wishes'
                      : `Show All ${blessings.length} Wishes`}
                  </span>
                  {showAllInline ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default BlessingsWall;
