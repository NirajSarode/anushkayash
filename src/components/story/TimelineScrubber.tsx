import React from 'react';
import { motion } from 'framer-motion';
import type { StoryMilestone } from '../../data/storyData';
import type { StoryPaletteConfig } from '../../data/storyPalettes';

interface TimelineScrubberProps {
  containerRef: React.RefObject<HTMLDivElement | null>;
  milestones: StoryMilestone[];
  activeIndex: number;
  scrollProgress: number;
  onSelectMilestone: (index: number) => void;
  palette: StoryPaletteConfig;
}

export const TimelineScrubber: React.FC<TimelineScrubberProps> = ({
  milestones,
  activeIndex,
  scrollProgress,
  onSelectMilestone,
  palette,
}) => {
  const total = milestones.length;
  // Dynamic track width based on count of milestones
  const trackWidthVw = Math.max(100, 22 * total);

  // Translate track to keep active milestone under the centered walking avatar
  const trackTranslateX = -scrollProgress * (trackWidthVw - 100);

  return (
    <div className="relative w-full h-full overflow-hidden pointer-events-none flex items-end pb-6 sm:pb-8 md:pb-12 bg-transparent select-none">
      {/* Walking Couple Avatar pinned in the horizontal center */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full z-40 pb-2 md:pb-3 pointer-events-none">
        <motion.div
          animate={{ y: [0, -6, 0], rotate: [-2, 2, -2] }}
          transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
          className="relative w-11 h-11 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-full overflow-hidden border-[3px] flex justify-center items-center transition-colors duration-500"
          style={{
            backgroundColor: palette.avatarBg,
            borderColor: palette.avatarBorder,
            boxShadow: palette.pillShadow,
          }}
        >
          <img
            src="/images/couple_transparent.webp"
            alt="Anushka & Yash"
            className="object-contain w-[92%] h-[92%] filter drop-shadow-sm"
          />
        </motion.div>
      </div>

      {/* Sliding Timeline Track */}
      <div className="absolute inset-y-0 left-1/2 w-full pointer-events-none flex items-center">
        <div
          className="relative flex items-center shrink-0 h-full pointer-events-auto transition-transform duration-100 ease-out"
          style={{
            width: `${trackWidthVw}vw`,
            transform: `translateX(${trackTranslateX}vw)`,
          }}
        >
          <div className="relative w-full h-1 md:h-1.5 mx-auto">
            {/* Background line track */}
            <div
              className="absolute inset-0 backdrop-blur-sm rounded-full shadow-inner border transition-colors duration-500"
              style={{
                backgroundColor: palette.trackBg,
                borderColor: palette.trackBorder,
              }}
            />

            {/* Glowing Gradient Active Line */}
            <div
              className="absolute left-0 top-0 bottom-0 rounded-full transition-all duration-150 ease-out"
              style={{
                width: `${scrollProgress * 100}%`,
                background: palette.progressGradient,
              }}
            >
              <div className="absolute inset-0 bg-[#D4AF37]/30 blur-xs rounded-full" />
            </div>

            {/* Milestone Interactive Nodes */}
            <div className="absolute inset-0 z-20">
              {milestones.map((milestone, idx) => {
                const isActive = activeIndex === idx;
                const isPassed = activeIndex >= idx;
                const percentPosition = (idx / (total - 1)) * 100;

                return (
                  <div
                    key={milestone.id}
                    id={`timeline-node-${idx}`}
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex flex-col items-center cursor-pointer group shrink-0"
                    style={{ left: `${percentPosition}%` }}
                    onClick={() => onSelectMilestone(idx)}
                  >
                    {/* Node Dot / Avatar thumbnail */}
                    <div className="relative z-10 flex items-center justify-center transition-transform group-hover:scale-110">
                      {isPassed ? (
                        <div
                          className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 rounded-full overflow-hidden border-2 flex items-center justify-center transition-colors duration-500"
                          style={{
                            backgroundColor: palette.avatarBg,
                            borderColor: palette.avatarBorder,
                            boxShadow: '0 0 12px rgba(212,175,55,0.45)',
                          }}
                        >
                          <img
                            src="/images/couple_transparent.webp"
                            alt="Milestone"
                            className="object-contain w-full h-full"
                          />
                        </div>
                      ) : (
                        <div
                          className="w-3 h-3 md:w-3.5 md:h-3.5 rounded-full border-2 transition-colors shadow-sm"
                          style={{
                            backgroundColor: palette.nodeInactiveBg,
                            borderColor: palette.nodeInactiveBorder,
                          }}
                        />
                      )}
                    </div>

                    {/* Floating Chapter Date Badge */}
                    <motion.div
                      className="absolute top-6 sm:top-7 md:top-8 flex flex-col items-center whitespace-nowrap backdrop-blur-md px-2.5 py-1 sm:px-3 sm:py-1.5 rounded-full border transition-all duration-300"
                      style={{
                        backgroundColor: isActive ? palette.dateBadgeActiveBg : palette.dateBadgeBg,
                        borderColor: palette.dateBadgeBorder,
                        boxShadow: palette.pillShadow,
                      }}
                      animate={{
                        opacity: isActive ? 1 : 0.82,
                        y: isActive ? 0 : -2,
                        scale: isActive ? 1.06 : 0.95,
                      }}
                    >
                      <span
                        className={`text-[9px] sm:text-[10px] md:text-xs uppercase tracking-wider ${
                          isActive ? 'font-black' : 'font-bold'
                        }`}
                        style={{
                          color: isActive
                            ? palette.dateBadgeActiveText
                            : palette.dateBadgeInactiveText,
                        }}
                      >
                        {milestone.date}
                      </span>
                    </motion.div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
