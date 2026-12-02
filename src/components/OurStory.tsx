import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { STORY_MILESTONES } from '../data/storyData';
import { ScrapbookBackground } from './story/ScrapbookBackground';
import { TimelineScrubber } from './story/TimelineScrubber';
import { MilestoneCard } from './story/MilestoneCard';
import { BotanicalWeaving } from './BotanicalWeaving';
import { getStoredStoryPalette, type StoryPaletteConfig } from '../data/storyPalettes';

interface OurStoryProps {
  onBackToHome?: () => void;
  onNavigateToEvents?: () => void;
}

export const OurStory: React.FC<OurStoryProps> = ({
  onBackToHome,
  onNavigateToEvents,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showHint, setShowHint] = useState(true);
  const [palette, setPalette] = useState<StoryPaletteConfig>(() => getStoredStoryPalette());

  useEffect(() => {
    const onStorage = () => {
      setPalette(getStoredStoryPalette());
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const milestones = STORY_MILESTONES;
  const totalMilestones = milestones.length;

  // Convert vertical mouse-wheel into horizontal scroll
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleWheel = (e: WheelEvent) => {
      // If predominantly scrolling vertically (standard mouse wheel), translate to horizontal
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        container.scrollBy({
          left: e.deltaY * 1.3,
          behavior: 'auto',
        });
      }
    };

    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => {
      container.removeEventListener('wheel', handleWheel);
    };
  }, []);

  // Update active milestone index and scroll progress on scroll
  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;
    const { scrollLeft, clientWidth, scrollWidth } = containerRef.current;

    const maxScroll = scrollWidth - clientWidth;
    const progress = maxScroll > 0 ? Math.min(1, Math.max(0, scrollLeft / maxScroll)) : 0;
    setScrollProgress(progress);

    const closestIdx = Math.min(
      totalMilestones - 1,
      Math.max(0, Math.round(scrollLeft / clientWidth))
    );
    setActiveIndex(closestIdx);

    if (scrollLeft > 50 && showHint) {
      setShowHint(false);
    }
  }, [totalMilestones, showHint]);

  // Jump to specific milestone
  const scrollToMilestone = (index: number) => {
    if (!containerRef.current) return;
    const clientWidth = containerRef.current.clientWidth;
    containerRef.current.scrollTo({
      left: index * clientWidth,
      behavior: 'smooth',
    });
  };

  const handleNext = useCallback(() => {
    if (activeIndex < totalMilestones - 1) {
      scrollToMilestone(activeIndex + 1);
    }
  }, [activeIndex, totalMilestones]);

  const handlePrev = useCallback(() => {
    if (activeIndex > 0) {
      scrollToMilestone(activeIndex - 1);
    }
  }, [activeIndex]);

  // Keyboard navigation (ArrowLeft & ArrowRight)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev]);

  return (
    <main
      className="relative z-30 w-full h-screen font-sans overflow-hidden select-none transition-colors duration-700"
      style={{ backgroundColor: palette.baseBg, color: palette.textPrimary }}
    >
      {/* ── DYNAMIC OUR STORY ATMOSPHERIC FOUNDATION ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0 transition-all duration-700"
        style={{ background: palette.radialOverlay }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none z-0 transition-all duration-700"
        style={{ background: palette.vignetteOverlay }}
      />

      {/* Subtle Botanical Weaving with warm golden aura */}
      <BotanicalWeaving placement="top-right" opacity={0.35} width="clamp(9rem, 24vw, 15rem)" style={{ top: '1rem', right: '-0.5rem' }} />
      <BotanicalWeaving placement="bottom-left" opacity={0.30} width="clamp(8rem, 20vw, 13rem)" style={{ bottom: '1rem', left: '-0.5rem' }} />

      {/* Scrapbook Dotted Paper Background & Floating Stickers */}
      <ScrapbookBackground
        containerRef={containerRef}
        totalMilestones={totalMilestones}
        palette={palette}
      />

      {/* Discreet Floating Back Button (no header bar; global mute lives top-right) */}
      {onBackToHome && (
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={onBackToHome}
          className="fixed top-4 left-4 sm:top-5 sm:left-6 z-50 flex items-center gap-2 px-3.5 py-2 rounded-full backdrop-blur-md border font-sans font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
          style={{
            backgroundColor: palette.pillBg,
            borderColor: palette.pillBorder,
            color: palette.pillText,
            boxShadow: palette.pillShadow,
          }}
        >
          <ArrowLeft className="w-3.5 h-3.5" style={{ color: palette.pillAccent }} />
          <span className="hidden sm:inline">Back to Invitation</span>
          <span className="sm:hidden">Back</span>
        </motion.button>
      )}

      {/* Floating Swipe / Scroll Hint (Fades out after user scrolls) */}
      <AnimatePresence>
        {showHint && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.5 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-40 pointer-events-none"
          >
            <div
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full backdrop-blur-md border text-[10px] sm:text-xs font-mono uppercase tracking-widest font-bold"
              style={{
                backgroundColor: palette.pillBg,
                borderColor: palette.pillBorder,
                color: palette.pillText,
                boxShadow: palette.pillShadow,
              }}
            >
              <span>Scroll or drag horizontally</span>
              <span style={{ color: palette.pillAccent }}>→</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Left / Right Chevrons for quick browsing */}
      {activeIndex > 0 && (
        <button
          onClick={handlePrev}
          title="Previous chapter"
          className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-40 p-2.5 sm:p-3 rounded-full backdrop-blur-md border hover:scale-110 active:scale-95 transition-all cursor-pointer hidden md:flex items-center justify-center"
          style={{
            backgroundColor: palette.arrowBg,
            borderColor: palette.arrowBorder,
            color: palette.arrowIcon,
            boxShadow: palette.arrowShadow,
          }}
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
      )}

      {activeIndex < totalMilestones - 1 && (
        <button
          onClick={handleNext}
          title="Next chapter"
          className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-40 p-2.5 sm:p-3 rounded-full backdrop-blur-md border hover:scale-110 active:scale-95 transition-all cursor-pointer hidden md:flex items-center justify-center"
          style={{
            backgroundColor: palette.arrowBg,
            borderColor: palette.arrowBorder,
            color: palette.arrowIcon,
            boxShadow: palette.arrowShadow,
          }}
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      )}

      {/* Horizontal Scroll Track */}
      <div
        ref={containerRef}
        onScroll={handleScroll}
        className="absolute inset-0 overflow-x-scroll overflow-y-hidden flex snap-x snap-mandatory scroll-smooth z-20 no-scrollbar"
      >
        {milestones.map((milestone, idx) => (
          <section
            key={milestone.id}
            id={milestone.id}
            className="relative min-w-[100vw] w-full h-screen flex-shrink-0 flex items-center justify-center overflow-hidden snap-center snap-always"
          >
            <MilestoneCard
              milestone={milestone}
              index={idx}
              onNavigateToEvents={onNavigateToEvents}
            />
          </section>
        ))}
      </div>

      {/* Bottom Atmosphere Gradient & Interactive Timeline Scrubber */}
      <div
        className="absolute bottom-0 left-0 w-full z-40 pointer-events-none h-36 sm:h-44 backdrop-blur-[2px] transition-all duration-700"
        style={{ background: palette.scrubberFade }}
      >
        <TimelineScrubber
          containerRef={containerRef}
          milestones={milestones}
          activeIndex={activeIndex}
          scrollProgress={scrollProgress}
          onSelectMilestone={scrollToMilestone}
          palette={palette}
        />
      </div>
    </main>
  );
};
