export type StoryPaletteId =
  | 'ivory-parchment'
  | 'champagne-sandstone'
  | 'rosewater-blush'
  | 'ivory-crimson-ribbon'
  | 'velvet-heirloom';

export interface StoryPaletteConfig {
  id: StoryPaletteId;
  name: string;
  badge: string;
  vibe: string;
  description: string;
  isLight: boolean;
  // Canvas
  baseBg: string;
  radialOverlay: string;
  vignetteOverlay: string;
  dotColor: string;
  journeyLineColors: [string, string, string];
  journeyLineGlow: string;
  // Typography
  textPrimary: string;
  textMuted: string;
  accentColor: string;
  // Floating Header & Hint Pills
  pillBg: string;
  pillHoverBg: string;
  pillBorder: string;
  pillText: string;
  pillAccent: string;
  pillShadow: string;
  // Carousel Arrows
  arrowBg: string;
  arrowHoverBg: string;
  arrowBorder: string;
  arrowIcon: string;
  arrowShadow: string;
  // Bottom Timeline Scrubber
  scrubberFade: string;
  trackBg: string;
  trackBorder: string;
  progressGradient: string;
  avatarBg: string;
  avatarBorder: string;
  nodeInactiveBg: string;
  nodeInactiveBorder: string;
  dateBadgeBg: string;
  dateBadgeActiveBg: string;
  dateBadgeBorder: string;
  dateBadgeActiveText: string;
  dateBadgeInactiveText: string;
  // Scrapbook Stickers
  stickerBg: string;
  stickerBorder: string;
  stickerTitle: string;
  stickerSubtext: string;
  stickerAccent: string;
  // Swatches for Mockups Studio
  swatches: { hex: string; label: string }[];
}

export const STORY_PALETTES: StoryPaletteConfig[] = [
  {
    id: 'ivory-parchment',
    name: '350 GSM Archival Ivory & Temple Gold',
    badge: 'Recommended · Exact Website Match',
    vibe: 'Seamless Luxury Wedding Stationery',
    description:
      'Matches the main website canvas 1:1 — warm 350 GSM ivory parchment (#FAF7F2), satin gold micro-dots, frosted cream carousel controls, and royal crimson & gold timeline accents.',
    isLight: true,
    baseBg: '#FAF7F2',
    radialOverlay:
      'radial-gradient(ellipse at 50% 42%, rgba(255, 253, 249, 0.96) 0%, rgba(250, 247, 242, 0.88) 58%, rgba(235, 224, 206, 0.72) 100%)',
    vignetteOverlay:
      'linear-gradient(to bottom, rgba(212, 175, 55, 0.08), transparent 24%, transparent 76%, rgba(184, 142, 62, 0.14))',
    dotColor: 'rgba(184, 142, 62, 0.28)',
    journeyLineColors: ['#D4AF37', '#941B26', '#B88E3E'],
    journeyLineGlow: 'rgba(212, 175, 55, 0.35)',
    textPrimary: '#1F191B',
    textMuted: '#705851',
    accentColor: '#8E0E16',
    pillBg: 'rgba(255, 253, 249, 0.94)',
    pillHoverBg: '#FFFFFF',
    pillBorder: 'rgba(212, 175, 55, 0.55)',
    pillText: '#1F191B',
    pillAccent: '#8E0E16',
    pillShadow: '0 8px 24px rgba(46, 16, 21, 0.09)',
    arrowBg: 'rgba(255, 253, 249, 0.95)',
    arrowHoverBg: '#8E0E16',
    arrowBorder: 'rgba(212, 175, 55, 0.65)',
    arrowIcon: '#8E0E16',
    arrowShadow: '0 8px 22px rgba(46, 16, 21, 0.12)',
    scrubberFade:
      'linear-gradient(to top, rgba(250, 247, 242, 0.98) 0%, rgba(250, 247, 242, 0.84) 55%, rgba(250, 247, 242, 0) 100%)',
    trackBg: 'rgba(231, 222, 206, 0.95)',
    trackBorder: 'rgba(212, 175, 55, 0.55)',
    progressGradient: 'linear-gradient(90deg, #8E0E16 0%, #C21D27 52%, #D4AF37 100%)',
    avatarBg: '#FFFDF9',
    avatarBorder: '#D4AF37',
    nodeInactiveBg: '#FFFDF9',
    nodeInactiveBorder: 'rgba(142, 14, 22, 0.45)',
    dateBadgeBg: 'rgba(255, 253, 249, 0.94)',
    dateBadgeActiveBg: '#8E0E16',
    dateBadgeBorder: 'rgba(212, 175, 55, 0.60)',
    dateBadgeActiveText: '#FAF7F2',
    dateBadgeInactiveText: '#5C4A4F',
    stickerBg: 'rgba(255, 253, 249, 0.94)',
    stickerBorder: 'rgba(212, 175, 55, 0.65)',
    stickerTitle: '#8E0E16',
    stickerSubtext: '#5C4A4F',
    stickerAccent: '#B88E3E',
    swatches: [
      { hex: '#FAF7F2', label: '350 GSM Ivory' },
      { hex: '#FFFDF9', label: 'Archival Card' },
      { hex: '#8E0E16', label: 'Royal Crimson' },
      { hex: '#D4AF37', label: 'Temple Gold' },
    ],
  },
  {
    id: 'champagne-sandstone',
    name: 'Sahyadri Champagne Linen & Antique Gold',
    badge: 'Warm Sunlit Heirloom',
    vibe: 'Golden-Hour Heritage Scrapbook',
    description:
      'Slightly deeper sunlit champagne and warm sandstone parchment inspired by the Sahyadri backdrop — lets crisp white polaroids pop with soft depth while staying bright and warm.',
    isLight: true,
    baseBg: '#F2E8D8',
    radialOverlay:
      'radial-gradient(ellipse at 50% 40%, rgba(251, 246, 236, 0.95) 0%, rgba(242, 232, 216, 0.90) 58%, rgba(224, 205, 178, 0.78) 100%)',
    vignetteOverlay:
      'linear-gradient(to bottom, rgba(154, 108, 32, 0.12), transparent 26%, transparent 74%, rgba(154, 108, 32, 0.18))',
    dotColor: 'rgba(154, 108, 32, 0.28)',
    journeyLineColors: ['#B88E3E', '#7A151C', '#9A6C20'],
    journeyLineGlow: 'rgba(184, 142, 62, 0.40)',
    textPrimary: '#2E1015',
    textMuted: '#634832',
    accentColor: '#7A151C',
    pillBg: 'rgba(251, 247, 240, 0.95)',
    pillHoverBg: '#FFFDF9',
    pillBorder: 'rgba(184, 142, 62, 0.65)',
    pillText: '#2E1015',
    pillAccent: '#9A6C20',
    pillShadow: '0 8px 24px rgba(99, 72, 50, 0.12)',
    arrowBg: 'rgba(251, 247, 240, 0.95)',
    arrowHoverBg: '#7A151C',
    arrowBorder: 'rgba(184, 142, 62, 0.75)',
    arrowIcon: '#7A151C',
    arrowShadow: '0 8px 22px rgba(99, 72, 50, 0.14)',
    scrubberFade:
      'linear-gradient(to top, rgba(242, 232, 216, 0.98) 0%, rgba(242, 232, 216, 0.86) 55%, rgba(242, 232, 216, 0) 100%)',
    trackBg: 'rgba(222, 204, 176, 0.95)',
    trackBorder: 'rgba(154, 108, 32, 0.50)',
    progressGradient: 'linear-gradient(90deg, #7A151C 0%, #B88E3E 55%, #D4AF37 100%)',
    avatarBg: '#FBF7F0',
    avatarBorder: '#B88E3E',
    nodeInactiveBg: '#FBF7F0',
    nodeInactiveBorder: 'rgba(154, 108, 32, 0.60)',
    dateBadgeBg: 'rgba(251, 247, 240, 0.94)',
    dateBadgeActiveBg: '#560309',
    dateBadgeBorder: 'rgba(184, 142, 62, 0.65)',
    dateBadgeActiveText: '#F3E5AB',
    dateBadgeInactiveText: '#634832',
    stickerBg: 'rgba(251, 247, 240, 0.95)',
    stickerBorder: 'rgba(184, 142, 62, 0.70)',
    stickerTitle: '#560309',
    stickerSubtext: '#634832',
    stickerAccent: '#9A6C20',
    swatches: [
      { hex: '#F2E8D8', label: 'Champagne Linen' },
      { hex: '#E0CDB2', label: 'Sandstone Edge' },
      { hex: '#B88E3E', label: 'Antique Gold' },
      { hex: '#560309', label: 'Heirloom Burgundy' },
    ],
  },
  {
    id: 'rosewater-blush',
    name: 'Rosewater Silk & Bridal Sindoor',
    badge: 'Romantic Bridal Pastel',
    vibe: 'Soft Vintage Heirloom Blush',
    description:
      'Luminous rosewater-ivory center framed by gentle antique-rose edges and sindoor crimson trim — romantic, airy, and deeply harmonious with the couple palette.',
    isLight: true,
    baseBg: '#F6E9E6',
    radialOverlay:
      'radial-gradient(ellipse at 50% 42%, rgba(254, 248, 247, 0.96) 0%, rgba(245, 228, 224, 0.90) 58%, rgba(226, 194, 190, 0.72) 100%)',
    vignetteOverlay:
      'linear-gradient(to bottom, rgba(148, 27, 38, 0.08), transparent 26%, transparent 74%, rgba(148, 27, 38, 0.14))',
    dotColor: 'rgba(148, 27, 38, 0.17)',
    journeyLineColors: ['#941B26', '#D4AF37', '#C21D27'],
    journeyLineGlow: 'rgba(148, 27, 38, 0.24)',
    textPrimary: '#2E1015',
    textMuted: '#6E3840',
    accentColor: '#941B26',
    pillBg: 'rgba(255, 250, 249, 0.94)',
    pillHoverBg: '#FFFFFF',
    pillBorder: 'rgba(148, 27, 38, 0.30)',
    pillText: '#2E1015',
    pillAccent: '#941B26',
    pillShadow: '0 8px 24px rgba(142, 14, 22, 0.09)',
    arrowBg: 'rgba(255, 250, 249, 0.95)',
    arrowHoverBg: '#941B26',
    arrowBorder: 'rgba(148, 27, 38, 0.38)',
    arrowIcon: '#941B26',
    arrowShadow: '0 8px 22px rgba(142, 14, 22, 0.11)',
    scrubberFade:
      'linear-gradient(to top, rgba(246, 233, 230, 0.98) 0%, rgba(246, 233, 230, 0.85) 55%, rgba(246, 233, 230, 0) 100%)',
    trackBg: 'rgba(232, 206, 202, 0.95)',
    trackBorder: 'rgba(148, 27, 38, 0.32)',
    progressGradient: 'linear-gradient(90deg, #941B26 0%, #C21D27 55%, #D4AF37 100%)',
    avatarBg: '#FFF9F8',
    avatarBorder: '#941B26',
    nodeInactiveBg: '#FFF9F8',
    nodeInactiveBorder: 'rgba(148, 27, 38, 0.45)',
    dateBadgeBg: 'rgba(255, 250, 249, 0.95)',
    dateBadgeActiveBg: '#941B26',
    dateBadgeBorder: 'rgba(148, 27, 38, 0.32)',
    dateBadgeActiveText: '#FFFDF9',
    dateBadgeInactiveText: '#6E3840',
    stickerBg: 'rgba(255, 250, 249, 0.95)',
    stickerBorder: 'rgba(148, 27, 38, 0.35)',
    stickerTitle: '#941B26',
    stickerSubtext: '#6E3840',
    stickerAccent: '#D4AF37',
    swatches: [
      { hex: '#FEF8F7', label: 'Pearl Rose' },
      { hex: '#F6E9E6', label: 'Rosewater Silk' },
      { hex: '#941B26', label: 'Bridal Sindoor' },
      { hex: '#D4AF37', label: 'Temple Gold' },
    ],
  },
  {
    id: 'ivory-crimson-ribbon',
    name: 'Ivory Atelier & Royal Crimson Chrome',
    badge: 'Signature Two-Tone Regalia',
    vibe: 'Crisp Parchment + Wax-Seal Red Controls',
    description:
      'Keeps the website’s airy #FAF7F2 ivory canvas so photos breathe, while dressing the carousel arrows, top bar, and timeline badges in signature Royal Crimson (#8E0E16) & Temple Gold.',
    isLight: true,
    baseBg: '#FAF7F2',
    radialOverlay:
      'radial-gradient(ellipse at 50% 42%, rgba(255, 253, 249, 0.95) 0%, rgba(248, 242, 232, 0.88) 62%, rgba(231, 218, 200, 0.72) 100%)',
    vignetteOverlay:
      'linear-gradient(to bottom, rgba(142, 14, 22, 0.06), transparent 22%, transparent 78%, rgba(142, 14, 22, 0.12))',
    dotColor: 'rgba(142, 14, 22, 0.18)',
    journeyLineColors: ['#8E0E16', '#D4AF37', '#8E0E16'],
    journeyLineGlow: 'rgba(142, 14, 22, 0.28)',
    textPrimary: '#1F191B',
    textMuted: '#8E0E16',
    accentColor: '#8E0E16',
    pillBg: 'rgba(142, 14, 22, 0.94)',
    pillHoverBg: '#6E0A11',
    pillBorder: 'rgba(212, 175, 55, 0.72)',
    pillText: '#FAF7F2',
    pillAccent: '#F3E5AB',
    pillShadow: '0 8px 24px rgba(142, 14, 22, 0.25)',
    arrowBg: '#8E0E16',
    arrowHoverBg: '#6E0A11',
    arrowBorder: 'rgba(212, 175, 55, 0.80)',
    arrowIcon: '#F3E5AB',
    arrowShadow: '0 10px 26px rgba(142, 14, 22, 0.30)',
    scrubberFade:
      'linear-gradient(to top, rgba(250, 247, 242, 0.98) 0%, rgba(250, 247, 242, 0.85) 55%, rgba(250, 247, 242, 0) 100%)',
    trackBg: 'rgba(142, 14, 22, 0.16)',
    trackBorder: 'rgba(142, 14, 22, 0.38)',
    progressGradient: 'linear-gradient(90deg, #560309 0%, #8E0E16 55%, #D4AF37 100%)',
    avatarBg: '#8E0E16',
    avatarBorder: '#D4AF37',
    nodeInactiveBg: '#FAF7F2',
    nodeInactiveBorder: '#8E0E16',
    dateBadgeBg: 'rgba(142, 14, 22, 0.92)',
    dateBadgeActiveBg: '#560309',
    dateBadgeBorder: 'rgba(212, 175, 55, 0.75)',
    dateBadgeActiveText: '#F3E5AB',
    dateBadgeInactiveText: '#FAF7F2',
    stickerBg: 'rgba(255, 253, 249, 0.96)',
    stickerBorder: 'rgba(142, 14, 22, 0.45)',
    stickerTitle: '#8E0E16',
    stickerSubtext: '#5C4A4F',
    stickerAccent: '#D4AF37',
    swatches: [
      { hex: '#FAF7F2', label: 'Ivory Canvas' },
      { hex: '#8E0E16', label: 'Crimson Chrome' },
      { hex: '#560309', label: 'Wax-Seal Deep' },
      { hex: '#D4AF37', label: 'Zari Gold' },
    ],
  },
  {
    id: 'velvet-heirloom',
    name: 'Banarasi Crimson & Ivory Cream (Evening)',
    badge: 'Refined Evening Edition',
    vibe: 'Royal Crimson Silk + Cream Stationery UI',
    description:
      'For a richer jewel-tone mood without pitch-black gloom — pairs the site’s deep Banarasi crimson (#5A0A14) with crisp #FAF7F2 ivory carousel controls & gold filigree so it still feels unmistakably unified.',
    isLight: false,
    baseBg: '#4A0812',
    radialOverlay:
      'radial-gradient(ellipse at 50% 42%, rgba(142, 14, 22, 0.78) 0%, rgba(92, 12, 22, 0.90) 58%, #4A0812 100%)',
    vignetteOverlay:
      'linear-gradient(to bottom, rgba(58, 6, 14, 0.45), transparent 28%, transparent 72%, rgba(58, 6, 14, 0.55))',
    dotColor: 'rgba(243, 229, 171, 0.24)',
    journeyLineColors: ['#D4AF37', '#F3E5AB', '#D4AF37'],
    journeyLineGlow: 'rgba(212, 175, 55, 0.55)',
    textPrimary: '#FAF7F2',
    textMuted: '#F3E5AB',
    accentColor: '#D4AF37',
    pillBg: 'rgba(250, 247, 242, 0.94)',
    pillHoverBg: '#FFFFFF',
    pillBorder: 'rgba(212, 175, 55, 0.75)',
    pillText: '#2E1015',
    pillAccent: '#8E0E16',
    pillShadow: '0 8px 24px rgba(30, 3, 7, 0.35)',
    arrowBg: 'rgba(250, 247, 242, 0.94)',
    arrowHoverBg: '#F3E5AB',
    arrowBorder: 'rgba(212, 175, 55, 0.80)',
    arrowIcon: '#8E0E16',
    arrowShadow: '0 8px 24px rgba(30, 3, 7, 0.42)',
    scrubberFade:
      'linear-gradient(to top, rgba(74, 8, 18, 0.96) 0%, rgba(74, 8, 18, 0.76) 55%, rgba(74, 8, 18, 0) 100%)',
    trackBg: 'rgba(250, 247, 242, 0.22)',
    trackBorder: 'rgba(212, 175, 55, 0.55)',
    progressGradient: 'linear-gradient(90deg, #D4AF37 0%, #F3E5AB 65%, #FFFDF9 100%)',
    avatarBg: '#FAF7F2',
    avatarBorder: '#D4AF37',
    nodeInactiveBg: '#5A0A14',
    nodeInactiveBorder: '#D4AF37',
    dateBadgeBg: 'rgba(250, 247, 242, 0.92)',
    dateBadgeActiveBg: '#F3E5AB',
    dateBadgeBorder: 'rgba(212, 175, 55, 0.75)',
    dateBadgeActiveText: '#560309',
    dateBadgeInactiveText: '#4A0812',
    stickerBg: 'rgba(250, 247, 242, 0.93)',
    stickerBorder: 'rgba(212, 175, 55, 0.75)',
    stickerTitle: '#8E0E16',
    stickerSubtext: '#5C4A4F',
    stickerAccent: '#B88E3E',
    swatches: [
      { hex: '#8E0E16', label: 'Banarasi Crimson' },
      { hex: '#4A0812', label: 'Velvet Maroon' },
      { hex: '#FAF7F2', label: 'Ivory Controls' },
      { hex: '#D4AF37', label: 'Temple Gold' },
    ],
  },
];

export const getStoredStoryPalette = (): StoryPaletteConfig => {
  if (typeof window !== 'undefined') {
    try {
      const saved = localStorage.getItem('story_bg_palette');
      const found = STORY_PALETTES.find((p) => p.id === saved);
      if (found) return found;
    } catch {}
  }
  return STORY_PALETTES[0];
};
