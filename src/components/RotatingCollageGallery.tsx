import React, { useRef, useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export interface CollageItem {
  id: string;
  src: string;
  webSrc: string;
  alt: string;
}

export const COLLAGE_ITEMS: CollageItem[] = [
  {
    id: 'collage-1',
    src: '/images/collage_export_0A1C4992-3071-4E5F-9380-7CE36447EA1D.JPG',
    webSrc: '/images/collage_export_0A1C4992-3071-4E5F-9380-7CE36447EA1D_web.jpg',
    alt: 'Anushka & Yash Memories Collage 1',
  },
  {
    id: 'collage-2',
    src: '/images/collage_export_22FE28E9-7A5E-40E1-ABA1-E68B912825BB.JPG',
    webSrc: '/images/collage_export_22FE28E9-7A5E-40E1-ABA1-E68B912825BB_web.jpg',
    alt: 'Anushka & Yash Memories Collage 2',
  },
  {
    id: 'collage-3',
    src: '/images/collage_export_6A20BA6C-3A19-41E6-B946-83B757C27311.JPG',
    webSrc: '/images/collage_export_6A20BA6C-3A19-41E6-B946-83B757C27311_web.jpg',
    alt: 'Anushka & Yash Memories Collage 3',
  },
  {
    id: 'collage-4',
    src: '/images/collage_export_6DCA8D95-7A2C-41F3-B1AD-14875EE9123A.JPG',
    webSrc: '/images/collage_export_6DCA8D95-7A2C-41F3-B1AD-14875EE9123A_web.jpg',
    alt: 'Anushka & Yash Memories Collage 4',
  },
  {
    id: 'collage-5',
    src: '/images/collage_export_7337650B-DBC2-4DD7-A319-AFCCE51B773C.JPG',
    webSrc: '/images/collage_export_7337650B-DBC2-4DD7-A319-AFCCE51B773C_web.jpg',
    alt: 'Anushka & Yash Memories Collage 5',
  },
  {
    id: 'collage-6',
    src: '/images/collage_export_B6A648FA-093A-456E-A7BF-44F63D4D37EE.JPG',
    webSrc: '/images/collage_export_B6A648FA-093A-456E-A7BF-44F63D4D37EE_web.jpg',
    alt: 'Anushka & Yash Memories Collage 6',
  },
];

interface RotatingCollageGalleryProps {
  /** Base opacity of images for vibrant display (default ~0.55) */
  opacity?: number;
  /** Speed of constant rotation from left to right (pixels per frame, default 0.65) */
  speed?: number;
  className?: string;
}

export const RotatingCollageGallery: React.FC<RotatingCollageGalleryProps> = ({
  opacity = 0.55,
  speed = 0.65,
  className = '',
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Offset in pixels for transform: translate3d(offset, 0, 0)
  const offsetRef = useRef<number>(0);
  const velocityRef = useRef<number>(0);
  const isDraggingRef = useRef<boolean>(false);
  const startXRef = useRef<number>(0);
  const startYRef = useRef<number>(0);
  const isHorizontalIntentRef = useRef<boolean | null>(null);
  const startOffsetRef = useRef<number>(0);
  const lastPointerXRef = useRef<number>(0);
  const lastTimeRef = useRef<number>(0);
  const dragDistanceRef = useRef<number>(0);
  const setWidthRef = useRef<number>(0);

  const [activeModalItem, setActiveModalItem] = useState<CollageItem | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Repeat 4 sets of 6 images = 24 items for uninterrupted seamless circular looping
  const repeatedItems = [...COLLAGE_ITEMS, ...COLLAGE_ITEMS, ...COLLAGE_ITEMS, ...COLLAGE_ITEMS];

  // Measure single-set width whenever window resizes or images mount
  const updateSetWidth = useCallback(() => {
    if (!trackRef.current) return;
    const firstChild = trackRef.current.children[0] as HTMLElement | undefined;
    const secondChild = trackRef.current.children[1] as HTMLElement | undefined;
    if (firstChild && secondChild) {
      const itemWidth = secondChild.offsetLeft - firstChild.offsetLeft;
      if (itemWidth > 0) {
        setWidthRef.current = itemWidth * COLLAGE_ITEMS.length;
        if (offsetRef.current === 0) {
          offsetRef.current = -setWidthRef.current;
        }
      }
    }
  }, []);

  useEffect(() => {
    updateSetWidth();
    const timer = setTimeout(updateSetWidth, 150);
    window.addEventListener('resize', updateSetWidth);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', updateSetWidth);
    };
  }, [updateSetWidth]);

  // Main animation ticker: constant circular rotation from LEFT to RIGHT
  useEffect(() => {
    let animationFrameId: number;
    let lastTickTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(32, now - lastTickTime);
      lastTickTime = now;

      if (setWidthRef.current === 0) {
        updateSetWidth();
      }

      const setWidth = setWidthRef.current;

      if (!isDraggingRef.current && setWidth > 0) {
        if (Math.abs(velocityRef.current) > 0.05) {
          offsetRef.current += velocityRef.current;
          velocityRef.current *= 0.94;
        } else {
          velocityRef.current = 0;
          const currentSpeed = isHovered ? speed * 0.4 : speed;
          offsetRef.current += (currentSpeed * dt) / 16.667;
        }

        // Circular wrapping: seamless infinite loop
        if (offsetRef.current >= 0) {
          offsetRef.current -= setWidth;
        } else if (offsetRef.current < -2 * setWidth) {
          offsetRef.current += setWidth;
        }

        if (trackRef.current) {
          trackRef.current.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
        }
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animationFrameId);
  }, [speed, isHovered, updateSetWidth]);

  // Pointer drag events for moveable interaction
  const handlePointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0) return;

    isDraggingRef.current = true;
    startXRef.current = e.clientX;
    startYRef.current = e.clientY;
    isHorizontalIntentRef.current = null;
    startOffsetRef.current = offsetRef.current;
    lastPointerXRef.current = e.clientX;
    lastTimeRef.current = performance.now();
    dragDistanceRef.current = 0;
    velocityRef.current = 0;

    if (trackRef.current) {
      try {
        trackRef.current.setPointerCapture(e.pointerId);
      } catch {
        // Fallback
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;

    if (isHorizontalIntentRef.current === null) {
      const dx = Math.abs(e.clientX - startXRef.current);
      const dy = Math.abs(e.clientY - startYRef.current);
      if (dx > 5 || dy > 5) {
        if (dx >= dy) {
          isHorizontalIntentRef.current = true;
        } else {
          isHorizontalIntentRef.current = false;
          isDraggingRef.current = false;
          return;
        }
      }
    }

    if (isHorizontalIntentRef.current === false) return;

    const deltaX = e.clientX - startXRef.current;
    dragDistanceRef.current += Math.abs(e.clientX - lastPointerXRef.current);

    const now = performance.now();
    const dt = now - lastTimeRef.current;
    if (dt > 8) {
      velocityRef.current = ((e.clientX - lastPointerXRef.current) / dt) * 16.667;
      lastPointerXRef.current = e.clientX;
      lastTimeRef.current = now;
    }

    let newOffset = startOffsetRef.current + deltaX;
    const setWidth = setWidthRef.current;
    if (setWidth > 0) {
      while (newOffset >= 0) newOffset -= setWidth;
      while (newOffset < -2 * setWidth) newOffset += setWidth;
    }

    offsetRef.current = newOffset;
    if (trackRef.current) {
      trackRef.current.style.transform = `translate3d(${newOffset}px, 0, 0)`;
    }
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;

    if (trackRef.current) {
      try {
        trackRef.current.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore
      }
    }

    velocityRef.current = Math.max(-15, Math.min(15, velocityRef.current));
  };

  const handleCardClick = (item: CollageItem) => {
    if (dragDistanceRef.current > 6) return;
    setActiveModalItem(item);
  };

  // Lightbox navigation
  const handleModalNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!activeModalItem) return;
    const currentIndex = COLLAGE_ITEMS.findIndex((it) => it.id === activeModalItem.id);
    const nextIndex = (currentIndex + 1) % COLLAGE_ITEMS.length;
    setActiveModalItem(COLLAGE_ITEMS[nextIndex]);
  };

  const handleModalPrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!activeModalItem) return;
    const currentIndex = COLLAGE_ITEMS.findIndex((it) => it.id === activeModalItem.id);
    const prevIndex = (currentIndex - 1 + COLLAGE_ITEMS.length) % COLLAGE_ITEMS.length;
    setActiveModalItem(COLLAGE_ITEMS[prevIndex]);
  };

  // Keyboard navigation for modal
  useEffect(() => {
    if (!activeModalItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveModalItem(null);
      if (e.key === 'ArrowRight') {
        const idx = COLLAGE_ITEMS.findIndex((it) => it.id === activeModalItem.id);
        setActiveModalItem(COLLAGE_ITEMS[(idx + 1) % COLLAGE_ITEMS.length]);
      }
      if (e.key === 'ArrowLeft') {
        const idx = COLLAGE_ITEMS.findIndex((it) => it.id === activeModalItem.id);
        setActiveModalItem(COLLAGE_ITEMS[(idx - 1 + COLLAGE_ITEMS.length) % COLLAGE_ITEMS.length]);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalItem]);

  return (
    <>
      <div
        ref={containerRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className={`absolute inset-0 w-full h-full overflow-hidden pointer-events-auto select-none bg-[#45070E] ${className}`}
        style={{ touchAction: 'pan-y' }}
      >
        {/* ── COHESIVE DEEP ROYAL RED / WINE VELVET FOUNDATION UNDERTONE ── */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#38050B] via-[#5A0A14] to-[#38050B] opacity-95 z-0"
        />

        {/* ── SEAMLESS FLUSH CONTINUOUS ROTATING MURAL (ZERO SPACING HORIZONTALLY & VERTICALLY) ── */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="relative flex flex-row items-stretch h-full w-max cursor-grab active:cursor-grabbing will-change-transform p-0 m-0 gap-0 z-0"
          style={{
            transform: `translate3d(${offsetRef.current}px, 0, 0)`,
          }}
        >
          {repeatedItems.map((item, index) => (
            <div
              key={`${item.id}-${index}`}
              onClick={() => handleCardClick(item)}
              className="relative flex-shrink-0 h-full aspect-[2834/4000] overflow-hidden p-0 m-0 border-0 cursor-pointer bg-[#38050B]"
            >
              <img
                src={item.webSrc}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                draggable={false}
                onError={(e) => {
                  const img = e.currentTarget;
                  if (img.src !== item.src) {
                    img.src = item.src;
                  }
                }}
                className="w-full h-full object-cover block transition-opacity duration-500 ease-out filter sepia-[0.14] saturate-[1.15] contrast-[1.02] brightness-[1.02]"
                style={{
                  opacity: opacity,
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLImageElement).style.opacity = `${Math.min(0.85, opacity * 1.4)}`;
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLImageElement).style.opacity = `${opacity}`;
                }}
              />

              {/* Individual Royal Red Glaze Shimmer on each tile */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none bg-gradient-to-b from-[#4A070F]/30 via-[#700B18]/25 to-[#4A070F]/40 mix-blend-color"
              />
            </div>
          ))}
        </div>

        {/* ── WARM ROYAL RED / IMPERIAL VELVET AMBIENT VEIL ── */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#4A070F]/50 via-[#6E0C18]/30 to-[#4A070F]/50 mix-blend-color z-1"
        />

        {/* ── ATMOSPHERIC READABILITY SCRIM OVERLAY (RICH ROYAL RED BLEND) ── */}
        {/* 1. Center royal red radial scrim for typography contrast */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(88,10,20,0.68)_0%,rgba(65,7,15,0.72)_50%,rgba(40,4,9,0.85)_100%)] z-1"
        />

        {/* 2. Top fade with soft royal red transition */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-28 pointer-events-none bg-gradient-to-b from-[#38050B] via-[#38050B]/60 to-transparent z-1"
        />

        {/* 3. Bottom fade with soft royal red transition */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 pointer-events-none bg-gradient-to-t from-[#38050B] via-[#38050B]/60 to-transparent z-1"
        />
      </div>

      {/* ── HIGH RESOLUTION COLLAGE LIGHTBOX MODAL ── */}
      <AnimatePresence>
        {activeModalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveModalItem(null)}
            className="fixed inset-0 z-[99999] bg-[#16141D]/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 select-none"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 15 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full max-h-[92vh] flex flex-col items-center bg-[#FAF7F2] rounded-3xl border border-[#8E0E16]/40 shadow-[0_25px_60px_rgba(0,0,0,0.5)] overflow-hidden"
            >
              <div className="w-full px-5 py-3.5 bg-[#FFFDF9] border-b border-[#8E0E16]/20 flex items-center justify-between">
                <div>
                  <h3 className="font-editorial text-base sm:text-lg font-bold text-[#1F191B]">
                    {activeModalItem.alt}
                  </h3>
                </div>

                <button
                  onClick={() => setActiveModalItem(null)}
                  className="p-1.5 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors cursor-pointer"
                  title="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="relative w-full flex-1 min-h-[40vh] sm:min-h-[50vh] max-h-[72vh] flex items-center justify-center p-2.5 sm:p-5 bg-stone-900/5 overflow-hidden">
                <img
                  src={activeModalItem.src}
                  alt={activeModalItem.alt}
                  className="max-h-[68vh] w-auto max-w-full object-contain rounded-xl shadow-lg border border-[#8E0E16]/20"
                />

                <button
                  onClick={handleModalPrev}
                  className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-stone-800 shadow-xl border border-stone-200 transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                  title="Previous collage"
                >
                  <ChevronLeft className="w-5 h-5 text-[#8E0E16]" />
                </button>
                <button
                  onClick={handleModalNext}
                  className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-white/90 hover:bg-white text-stone-800 shadow-xl border border-stone-200 transition-transform hover:scale-110 active:scale-95 cursor-pointer"
                  title="Next collage"
                >
                  <ChevronRight className="w-5 h-5 text-[#8E0E16]" />
                </button>
              </div>

              <div className="w-full px-4 sm:px-5 py-2.5 bg-[#FFFDF9] border-t border-[#8E0E16]/20 flex items-center justify-between gap-2 text-xs text-stone-500 font-editorial">
                <span>✦ Anushka &amp; Yash Sacred Odyssey ✦</span>
                <span className="font-mono text-[10px] uppercase text-[#8E0E16] hidden sm:inline">
                  Press &larr; &rarr; to browse &middot; ESC to close
                </span>
                <span className="font-mono text-[10px] uppercase text-[#8E0E16] sm:hidden">
                  Tap outside to close
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
