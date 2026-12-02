import React from 'react';

export type BotanicalPlacement =
  | 'top-right'
  | 'top-left'
  | 'bottom-right'
  | 'bottom-left'
  | 'left-center'
  | 'right-center';

export interface BotanicalWeavingProps {
  placement?: BotanicalPlacement;
  opacity?: number;
  flipX?: boolean;
  flipY?: boolean;
  rotate?: number;
  width?: string;
  className?: string;
  style?: React.CSSProperties;
}

export const BotanicalWeaving: React.FC<BotanicalWeavingProps> = ({
  placement = 'top-right',
  opacity = 0.32,
  flipX = false,
  flipY = false,
  rotate = 0,
  width = 'clamp(8rem, 24vw, 15rem)',
  className = '',
  style = {},
}) => {
  // Determine placement presets
  const placementStyles: Record<BotanicalPlacement, React.CSSProperties> = {
    'top-right': {
      top: '0rem',
      right: '-0.5rem',
    },
    'top-left': {
      top: '0rem',
      left: '-0.5rem',
    },
    'bottom-right': {
      bottom: '0rem',
      right: '-0.5rem',
    },
    'bottom-left': {
      bottom: '0rem',
      left: '-0.5rem',
    },
    'left-center': {
      top: '50%',
      left: '-1rem',
      transform: 'translateY(-50%)',
    },
    'right-center': {
      top: '50%',
      right: '-1rem',
      transform: 'translateY(-50%)',
    },
  };

  // Base mirroring based on placement or explicit props
  const shouldFlipX = flipX || placement === 'top-left' || placement === 'bottom-left' || placement === 'left-center';
  const shouldFlipY = flipY || placement === 'bottom-right' || placement === 'bottom-left';

  const transformParts: string[] = [];
  if (placementStyles[placement].transform) {
    transformParts.push(placementStyles[placement].transform as string);
  }
  if (shouldFlipX) transformParts.push('scaleX(-1)');
  if (shouldFlipY) transformParts.push('scaleY(-1)');
  if (rotate !== 0) transformParts.push(`rotate(${rotate}deg)`);

  const combinedTransform = transformParts.length > 0 ? transformParts.join(' ') : undefined;

  return (
    <div
      aria-hidden="true"
      className={`absolute pointer-events-none select-none transition-opacity duration-700 overflow-hidden ${className}`}
      style={{
        zIndex: 1,
        width,
        mixBlendMode: 'multiply',
        opacity,
        ...placementStyles[placement],
        ...(combinedTransform ? { transform: combinedTransform } : {}),
        ...style,
      }}
    >
      <img
        src="/images/yumisani_botanical.png"
        alt=""
        decoding="async"
        loading="lazy"
        className="w-full h-auto object-contain select-none pointer-events-none"
        style={{
          filter: 'sepia(0.25) saturate(0.9)',
        }}
      />
    </div>
  );
};

