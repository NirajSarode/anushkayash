export type NavbarThemeId =
  | 'opt1-floating-capsule'
  | 'opt2-imperial-silk'
  | 'opt3-vogue-ledger'
  | 'opt4-crimson-ribbon';

export interface NavbarThemeConfig {
  id: NavbarThemeId;
  name: string;
  subtitle: string;
  styleDescription: string;
  vibe: string;
}

export const NAVBAR_THEMES: NavbarThemeConfig[] = [
  {
    id: 'opt1-floating-capsule',
    name: 'Floating Glass Jewel Capsule',
    subtitle: 'Modern frosted glass capsule bar with subtle gold hairline border and sliding hover pill',
    styleDescription: 'Floating rounded capsule with backdrop-blur-2xl, centered pill navigation, and brand on left.',
    vibe: 'Modern Luxury & Clean Elegance',
  },
  {
    id: 'opt2-imperial-silk',
    name: 'Imperial Sabyasachi Raw Silk Topbar',
    subtitle: 'Full-width raw silk bar with antique gold filigree borders and centered AnushKaYash royal crest',
    styleDescription: 'Full-bleed header spanning 100vw with symmetrical split navigation (Home, Story, Events | AnushKaYash | Venue, Blessings, Mockups).',
    vibe: 'Traditional Rajputana Royal Grandeur',
  },
  {
    id: 'opt3-vogue-ledger',
    name: 'Archival Vogue Editorial Ledger',
    subtitle: 'Ultra-clean borderless typography floating at top with wide letterspacing and gold bullet accents',
    styleDescription: 'Zero containers, zero borders. Pure high-fashion typography in warm bronze and rich crimson.',
    vibe: 'High-Fashion Vogue Wedding Issue',
  },
  {
    id: 'opt4-crimson-ribbon',
    name: 'Royal Crimson Velvet & Gold Ribbon',
    subtitle: 'Deep wine velvet ribbon with scalloped gold trim, auspicious Devanagari kicker, and glowing jewels',
    styleDescription: 'Floating velvet ribbon with gold scalloped bottom trim and high-contrast gold leaf text.',
    vibe: 'Majestic Ceremonial Splendor',
  },
];

export type HeroHeaderThemeId =
  | 'hero1-mountain-watermark'
  | 'hero2-archival-cameo'
  | 'hero3-jharokha-crest'
  | 'hero4-astrolabe-meridian';

export interface HeroHeaderThemeConfig {
  id: HeroHeaderThemeId;
  name: string;
  subtitle: string;
  description: string;
  vibe: string;
}

export const HERO_HEADER_THEMES: HeroHeaderThemeConfig[] = [
  {
    id: 'hero1-mountain-watermark',
    name: 'Yumisani Mountain Watermark & Symmetrical Filigree',
    subtitle: 'High-key Sahyadri mountain watermark behind horizontal AnushKaYash with Sanskrit shloka divider',
    description: 'Delicate antique gold mountain watermark floating behind royal crimson & gold typography.',
    vibe: 'Luminous Editorial Luxury',
  },
  {
    id: 'hero2-archival-cameo',
    name: 'Archival Cameo Medallion & Shirorekha Calligraphy',
    subtitle: 'Continuous unbroken Devanagari calligraphy watermark with couple cameo portrait oval',
    description: 'Gold-leaf filigree oval cameo medallion with unbroken Shirorekha calligraphy behind the title.',
    vibe: 'Heritage Royal Farman',
  },
  {
    id: 'hero3-jharokha-crest',
    name: 'Rajputana Jharokha Arch Crest & Muhurat Ribbon',
    subtitle: 'Architectural sandstone jharokha silhouette framing AnushKaYash with Muhurat kicker badge',
    description: 'Carved palace archway silhouette flanking the royal hashtag with bronze destination ribbons.',
    vibe: 'Palace Colonnade Grandeur',
  },
  {
    id: 'hero4-astrolabe-meridian',
    name: 'Astrolabe Meridian & Floating Celestial Monolith',
    subtitle: 'Concentric rotating celestial meridian rings with card-less caliper monolith countdown',
    description: 'Sacred planetary astrolabe orbit rings glowing softly in champagne gold behind the monolith.',
    vibe: 'Cosmic Vedic Muhurat',
  },
];

