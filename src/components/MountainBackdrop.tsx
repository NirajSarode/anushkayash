import React from 'react';
import { MOUNTAIN_OPTIONS, type MountainOptionId } from '../data/mountainOptions';

export interface MountainBackdropProps {
  currentOption?: MountainOptionId;
  onOptionChange?: (opt: MountainOptionId) => void;
  showSelector?: boolean;
}

export const MountainBackdrop: React.FC<MountainBackdropProps> = () => {
  const activeConfig = MOUNTAIN_OPTIONS[0];

  return (
    <>
      {/* ── YUMISANI EXACT CONTAINER ARCHITECTURE ── */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 overflow-hidden w-full h-full"
        style={{ zIndex: 0 }}
      >
        {/* 1. Exact Watercolor Sky Washes from Yumisani .destination-editorial__intro */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `
              radial-gradient(ellipse at -7% 4%, rgba(142, 190, 218, 0.28) 0%, rgba(174, 208, 226, 0.16) 17%, transparent 35%),
              radial-gradient(ellipse at 4% 17%, rgba(151, 198, 221, 0.11) 0%, transparent 24%),
              radial-gradient(ellipse at 106% 5%, rgba(237, 177, 145, 0.22) 0%, rgba(242, 200, 174, 0.10) 18%, transparent 35%),
              radial-gradient(circle at 82% 86%, rgba(224, 192, 130, 0.08) 0%, transparent 26%),
              radial-gradient(ellipse at 50% 20%, rgba(212, 175, 55, 0.06) 0%, transparent 60%),
              transparent
            `,
          }}
        />

        {/* 2. Exact Paper Micro-Texture Dots from Yumisani :before */}
        <div
          className="absolute inset-0 pointer-events-none opacity-35"
          style={{
            backgroundImage: `
              repeating-radial-gradient(circle at 20% 30%, rgba(94, 72, 45, 0.10) 0 0.45px, transparent 0.65px 3.8px),
              repeating-linear-gradient(101deg, rgba(126, 96, 58, 0.03) 0 1px, transparent 1px 6px)
            `,
            mixBlendMode: 'multiply',
          }}
        />

        {/* 3. Exact Corner Atmosphere Glow from Yumisani :after */}
        <div
          className="absolute -top-16 -left-20 w-64 h-64 rounded-full pointer-events-none opacity-20 blur-md"
          style={{
            background: 'radial-gradient(circle at 62% 54%, rgba(105, 171, 207, 0.45), transparent 54%)',
            transform: 'rotate(-9deg)',
          }}
        />

        {/* 4. PHOTOREALISTIC SAHYADRI MASSIF & HORIZON PLACEMENT (TRANSPARENT WATERCOLOR MIST) */}
        {/* Radiant Golden Sunrise Backlight Aureole behind the mountain peaks */}
        <div
          className="absolute pointer-events-none select-none transition-all duration-700"
          style={{
            top: 'clamp(12rem, 24vh, 18rem)',
            left: '50%',
            transform: 'translate(-50%, 0%)',
            width: 'min(64rem, 160vw)',
            height: '22rem',
            background: 'radial-gradient(ellipse at 50% 65%, rgba(245, 195, 75, 0.22) 0%, rgba(224, 170, 50, 0.12) 42%, rgba(250, 247, 242, 0) 74%)',
            filter: 'blur(28px)',
            zIndex: 1,
          }}
        />

        <div
          className="absolute pointer-events-none select-none transition-all duration-700"
          style={{
            top: 'clamp(15rem, 28vh, 22rem)',
            left: '50%',
            transform: 'translate(-50%, 6%) scale(1.18)',
            width: 'min(68rem, 182vw)',
            zIndex: 1,
            mixBlendMode: 'multiply',
            opacity: 0.28,
            filter: 'contrast(1.08) saturate(1.20) brightness(1.12) sepia(0.24)',
            WebkitMaskImage: 'linear-gradient(to bottom, #000 0%, #000 50%, rgba(0,0,0,0.85) 66%, rgba(0,0,0,0.3) 80%, transparent 92%)',
            maskImage: 'linear-gradient(to bottom, #000 0%, #000 50%, rgba(0,0,0,0.85) 66%, rgba(0,0,0,0.3) 80%, transparent 92%)',
          }}
        >
          <img
            key={activeConfig.artSrc}
            src={activeConfig.artSrc}
            alt="Photorealistic Golden Sahyadri Massif"
            decoding="async"
            loading="eager"
            className="w-full h-auto object-contain select-none pointer-events-none"
          />
        </div>

        {/* 5. EXACT YUMISANI TOP-RIGHT CORNER BOTANICAL FLOURISH */}
        {activeConfig.botanicalSrc && (
          <div
            className="absolute pointer-events-none select-none transition-opacity duration-700"
            style={{
              top: '1.2rem',
              right: '-0.5rem',
              zIndex: 1,
              width: 'clamp(10rem, 38vw, 15rem)',
              mixBlendMode: 'multiply',
              opacity: 0.36,
            }}
          >
            <img
              src={activeConfig.botanicalSrc}
              alt=""
              decoding="async"
              loading="lazy"
              className="w-full h-auto object-contain object-right-top select-none pointer-events-none"
              style={{
                filter: 'sepia(0.25) saturate(0.9)',
              }}
            />
          </div>
        )}

        {/* 6. SYMMETRICAL TOP-LEFT CORNER BOTANICAL FLOURISH & TRANSPARENT BACKDROP */}
        <div
          className="absolute -top-10 -left-10 w-72 h-72 rounded-full pointer-events-none opacity-25 blur-xl"
          style={{
            background: 'radial-gradient(circle at 40% 40%, rgba(237, 177, 145, 0.35) 0%, rgba(242, 200, 174, 0.18) 40%, transparent 70%)',
          }}
        />
        {activeConfig.botanicalSrc && (
          <div
            className="absolute pointer-events-none select-none transition-opacity duration-700"
            style={{
              top: '1.2rem',
              left: '-0.5rem',
              zIndex: 1,
              width: 'clamp(10rem, 38vw, 15rem)',
              mixBlendMode: 'multiply',
              opacity: 0.36,
              transform: 'scaleX(-1)',
            }}
          >
            <img
              src={activeConfig.botanicalSrc}
              alt=""
              decoding="async"
              loading="lazy"
              className="w-full h-auto object-contain object-right-top select-none pointer-events-none"
              style={{
                filter: 'sepia(0.25) saturate(0.9)',
              }}
            />
          </div>
        )}
      </div>
    </>
  );
};

export default MountainBackdrop;
