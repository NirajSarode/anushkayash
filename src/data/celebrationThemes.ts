export type CelebrationThemeId =
  | 'opt1-palace-cinematic'
  | 'opt2-twilight-terrace'
  | 'opt3-jharokha-colonnade'
  | 'opt4-velvet-gold'
  | 'opt5-twilight-water-palace'
  | 'opt6-twilight-courtyard';

export interface CelebrationThemeConfig {
  id: CelebrationThemeId;
  name: string;
  subtitle: string;
  bgSrc: string;
  hasCoupleOverlay?: boolean;
  hasGarlands?: boolean;
  isLight?: boolean;
  bgOpacity?: number;
  bgColor?: string;
  overlayGradient: string;
  textColorTheme: {
    kicker: string;
    hashtagHer: string;
    hashtagAccent: string;
    hashtagHim: string;
    details: string;
    dateHighlight: string;
    venueHighlight: string;
  };
}

export const CELEBRATION_THEMES: CelebrationThemeConfig[] = [
  {
    id: 'opt1-palace-cinematic',
    name: 'Palace Resort Cinematic Panorama',
    subtitle: 'Full-bleed photographic couple portrait at the palace resort with warm twilight amber scrims',
    bgSrc: '/images/rsvp_banner_couple.webp',
    hasCoupleOverlay: false,
    hasGarlands: true,
    overlayGradient:
      'linear-gradient(to bottom, rgba(20, 8, 11, 0.78) 0%, rgba(20, 8, 11, 0.22) 35%, rgba(20, 8, 11, 0.22) 65%, rgba(20, 8, 11, 0.88) 100%)',
    textColorTheme: {
      kicker: '#E5C378',
      hashtagHer: '#FFFDF9',
      hashtagAccent: '#E5C378',
      hashtagHim: '#FFFDF9',
      details: '#F5EFE6',
      dateHighlight: '#FDE047',
      venueHighlight: '#E5C378',
    },
  },
  {
    id: 'opt2-twilight-terrace',
    name: 'Twilight Palace Pavilion & Sahyadri Vista',
    subtitle: 'Ultra-wide 16:9 panoramic palace terrace with glowing lanterns, reflection pool & mountain sunset with subtle twilight black transparency',
    bgSrc: '/images/celebration_palace_twilight.jpg',
    hasCoupleOverlay: true,
    hasGarlands: true,
    isLight: false,
    bgOpacity: 0.48,
    bgColor: '#000000',
    overlayGradient:
      'linear-gradient(to bottom, rgba(0, 0, 0, 0.18) 0%, rgba(0, 0, 0, 0) 30%, rgba(0, 0, 0, 0) 65%, rgba(0, 0, 0, 0.22) 100%)',
    textColorTheme: {
      kicker: '#E5C378',
      hashtagHer: '#FFFDF9',
      hashtagAccent: '#E5C378',
      hashtagHim: '#FFFDF9',
      details: '#F5EFE6',
      dateHighlight: '#FDE047',
      venueHighlight: '#E5C378',
    },
  },
  {
    id: 'opt3-jharokha-colonnade',
    name: 'Rajputana Jharokha Colonnade',
    subtitle: 'Carved sandstone arches with festive marigold torans and warm royal burgundy ambience',
    bgSrc: '/images/rsvp_banner_couple.webp',
    hasCoupleOverlay: false,
    hasGarlands: true,
    overlayGradient:
      'linear-gradient(to bottom, rgba(247, 243, 238, 0.92) 0%, rgba(247, 243, 238, 0.25) 40%, rgba(247, 243, 238, 0.25) 60%, rgba(247, 243, 238, 0.95) 100%)',
    textColorTheme: {
      kicker: '#3D2C50',
      hashtagHer: '#941B26',
      hashtagAccent: '#D4AF37',
      hashtagHim: '#941B26',
      details: '#2B2136',
      dateHighlight: '#8E0E16',
      venueHighlight: '#9A6C20',
    },
  },
  {
    id: 'opt4-velvet-gold',
    name: 'Royal Crimson Velvet & Gold Monolith',
    subtitle: 'Haute couture deep wine velvet texture with radiant champagne backlight and minimalist elegance',
    bgSrc: '/images/rsvp_banner_couple.webp',
    hasCoupleOverlay: false,
    hasGarlands: false,
    overlayGradient:
      'linear-gradient(135deg, rgba(28, 11, 15, 0.88) 0%, rgba(46, 16, 22, 0.72) 50%, rgba(22, 8, 12, 0.92) 100%)',
    textColorTheme: {
      kicker: '#D4AF37',
      hashtagHer: '#FFFFFF',
      hashtagAccent: '#D4AF37',
      hashtagHim: '#FFFFFF',
      details: '#EFE8DD',
      dateHighlight: '#E5C378',
      venueHighlight: '#D4AF37',
    },
  },
  {
    id: 'opt5-twilight-water-palace',
    name: 'Twilight Lotus Lake & Water Palace',
    subtitle: 'Ultra-wide 16:9 palace reflection pool with floating lotus lamps, amber chandeliers & mist peaks in warm ivory tones',
    bgSrc: '/images/celebration_twilight_water_palace.jpg',
    hasCoupleOverlay: true,
    hasGarlands: true,
    isLight: true,
    overlayGradient:
      'linear-gradient(to bottom, rgba(250, 247, 242, 0.94) 0%, rgba(250, 247, 242, 0.38) 25%, rgba(250, 247, 242, 0.20) 50%, rgba(250, 247, 242, 0.45) 75%, rgba(250, 247, 242, 0.96) 100%)',
    textColorTheme: {
      kicker: '#8E0E16',
      hashtagHer: '#8E0E16',
      hashtagAccent: '#D4AF37',
      hashtagHim: '#8E0E16',
      details: '#2E1015',
      dateHighlight: '#8E0E16',
      venueHighlight: '#9A6C20',
    },
  },
  {
    id: 'opt6-twilight-courtyard',
    name: 'Rajputana Courtyard Terrace & Starlit Vista',
    subtitle: 'Sandstone jharokha arch framing reflection pool, brass urn flames & evening Sahyadri sky in warm ivory tones',
    bgSrc: '/images/celebration_twilight_courtyard.jpg',
    hasCoupleOverlay: true,
    hasGarlands: true,
    isLight: true,
    overlayGradient:
      'linear-gradient(to bottom, rgba(250, 247, 242, 0.94) 0%, rgba(250, 247, 242, 0.38) 25%, rgba(250, 247, 242, 0.20) 50%, rgba(250, 247, 242, 0.45) 75%, rgba(250, 247, 242, 0.96) 100%)',
    textColorTheme: {
      kicker: '#8E0E16',
      hashtagHer: '#8E0E16',
      hashtagAccent: '#D4AF37',
      hashtagHim: '#8E0E16',
      details: '#2E1015',
      dateHighlight: '#8E0E16',
      venueHighlight: '#9A6C20',
    },
  },
];

