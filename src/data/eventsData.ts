export interface WeddingEvent {
  id: string;
  day: 'jan31' | 'feb1' | 'feb2' | 'feb3';
  dayLabel: string;
  timeOfDay: string;
  title: string;
  subTitle: string;
  date: string;
  time: string;
  location: string;
  description: string;
  dressCodeTitle: string;
  dressCodeSuggestions: string[];
  swatches: string[];
  swatchNames?: string[];
  image: string;
  musicVibe: string;
  accentColor: string;
}

export const WEDDING_EVENTS: WeddingEvent[] = [
  // ── DAY 1: 31 JAN, NIGHT ──
  {
    id: 'mehendi',
    day: 'jan31',
    dayLabel: 'Day 1 · Jan 31',
    timeOfDay: 'Night',
    title: 'Mehendi - Dhol Dhamaka',
    subTitle: 'मेहंदी · An Evening of Art, Melodies & Punjabi Energy',
    date: 'Sunday, Jan 31, 2027',
    time: '07:30 PM onwards',
    location: 'The Meadow Courtyard, Bhavali Lake View',
    description: 'Bring your Punjabi side out! Dress in your swankiest Punjabi outfits and get ready for a night of music, masti and balle balle!',
    dressCodeTitle: 'Deep Green, Mehendi Motifs & Punjabi Phulkari (Punjabi Vibes)',
    dressCodeSuggestions: [],
    swatches: ['#0D4722', '#4A6B32', '#E5A93C', '#BA1E54'],
    swatchNames: ['Deep Forest Green', 'Mehndi Olive', 'Phulkari Gold', 'Phulkari Magenta'],
    image: '/images/real_event_mehendi.jpg',
    musicVibe: 'Bhangra folk beats, live dholak, acoustic sufi & Punjabi wedding tappe',
    accentColor: '#0D4722',
  },

  // ── DAY 2: 1 FEB, MORNING ──
  {
    id: 'haldi',
    day: 'feb1',
    dayLabel: 'Day 2 · Feb 1',
    timeOfDay: 'Morning',
    title: 'Haldi - Poolside Phulwari',
    subTitle: 'हल्दी · Floral Poolside Haldi & Turmeric Shower',
    date: 'Monday, Feb 1, 2027',
    time: '11:00 AM onwards',
    location: 'Sunshine Poolside Courtyard, Touchwood Bliss',
    description: 'A floral celebration in shades of pink and gold! Think fresh blooms, sunshine, golden hues and your prettiest festive outfits. Come dressed to bloom and ready for some haldi masti!',
    dressCodeTitle: 'Shades of Pink & Golden',
    dressCodeSuggestions: [],
    swatches: ['#F4C2C2', '#E86A92', '#D4AF37', '#F5D576'],
    swatchNames: ['Blush Pink', 'Rose Pink', 'Temple Gold', 'Champagne Gold'],
    image: '/images/real_event_haldi.jpg',
    musicVibe: 'Upbeat Haldi folk tracks, breezy acoustic poolside melodies & dhol rhythms',
    accentColor: '#E86A92',
  },

  // ── DAY 2: 1 FEB, AFTERNOON (MAYRA & GHADOLI) ──
  {
    id: 'mayera',
    day: 'feb1',
    dayLabel: 'Day 2 · Feb 1',
    timeOfDay: 'Afternoon',
    title: 'Mayra/Ghadoli - Shagun & Stories',
    subTitle: "मायरा भात व घड़ोली · Groom's Side Mayra & Bride's Side Ghadoli",
    date: 'Monday, Feb 1, 2027',
    time: '03:00 PM onwards',
    location: 'Pine Orchard Banquet & Courtyard, Touchwood Bliss',
    description: "A heartwarming afternoon of maternal blessings uniting both families—celebrating the traditional Mayra Bhat for the groom's side with ceremonial thalis and ancestral gifts alongside the joyous Punjabi Ghadoli ritual for the bride's side with sacred waters, folk melodies, and family love.",
    dressCodeTitle: 'Traditional Rajasthani, Punjabi & Festive Auspicious Elegance',
    dressCodeSuggestions: [],
    swatches: ['#A62B32', '#E28735', '#C59A46', '#FAF5EE'],
    swatchNames: ['Kumkum Crimson', 'Bandhani Saffron', 'Pure Zari Gold', 'Raw Silk Ivory'],
    image: '/images/real_event_mayra_ghadoli.jpg',
    musicVibe: 'Traditional Mayra & Ghadoli folk songs, auspicious shehnai recitals & celebratory dholak',
    accentColor: '#A62B32',
  },

  // ── DAY 2: 1 FEB, EVENING ──
  {
    id: 'sangeet',
    day: 'feb1',
    dayLabel: 'Day 2 · Feb 1',
    timeOfDay: 'Evening',
    title: 'Sangeet - Sparkle Under the Stars',
    subTitle: 'सगाई व संगीत · Engagement & High-Voltage Sangeet Gala',
    date: 'Monday, Feb 1, 2027',
    time: '07:30 PM onwards',
    location: 'Grand Amphitheatre Lawn, Touchwood Bliss',
    description: 'Dress in your finest festive glam, bring out the shimmer and sparkle, and get ready for a magical night under the stars!',
    dressCodeTitle: 'Shimmery & Blingy Clothes · Glitter, Glam & Starry Sparkles',
    dressCodeSuggestions: [],
    swatches: ['#E6D3A3', '#D4AF37', '#C8CED6', '#D8A48F'],
    swatchNames: ['Champagne Shimmer', 'Blingy Gold', 'Silver Sequin', 'Rose Gold Shimmer'],
    image: '/images/real_event_sangeet.jpg',
    musicVibe: 'Bollywood dance anthems, high-octane Punjabi beats, electronic dhol & late-night DJ sets',
    accentColor: '#D4AF37',
  },

  // ── DAY 3: 2 FEB, MORNING ──
  {
    id: 'baraat',
    day: 'feb2',
    dayLabel: 'Day 3 · Feb 2',
    timeOfDay: 'Morning',
    title: 'Nikasi - Band Baaja Baraat',
    subTitle: 'बारात व निकासी · The Royal Groom\'s Procession',
    date: 'Tuesday, Feb 2, 2027',
    time: '11:00 AM onwards',
    location: 'Grand Mountain Avenue to Mist Deck, Touchwood Bliss',
    description: 'The spirited arrival of Yash and the groom\'s royal procession with thunderous Nashik dhol tasha, vibrant traditional safas, and high-energy family dancing winding up the Sahyadri mountain avenue.',
    dressCodeTitle: 'Grand Traditionals & Sophisticated Pastels with Safas / Phetas',
    dressCodeSuggestions: [],
    swatches: ['#E8C5C8', '#F5D6BA', '#C2D6C4', '#FFFDF9'],
    swatchNames: ['Pastel Rose Blush', 'Powder Peach', 'Mint Sage', 'Royal Ivory'],
    image: '/images/real_event_baraat.jpg',
    musicVibe: 'Live Nashik Dhol Tasha, brass procession orchestra & high-spirited street wedding beats',
    accentColor: '#8E0E16',
  },

  // ── DAY 3: 2 FEB, AFTERNOON ──
  {
    id: 'varmala',
    day: 'feb2',
    dayLabel: 'Day 3 · Feb 2',
    timeOfDay: 'Afternoon',
    title: 'Varmala - A Sunset of Forever',
    subTitle: 'वरमाला · The Sacred Floral Garland Exchange',
    date: 'Tuesday, Feb 2, 2027',
    time: '04:00 PM onwards',
    location: 'The Celestial Panorama Deck, Touchwood Bliss',
    description: 'Bring out your festive best! Think breezy silhouettes, sunset colours and effortless desi style as we celebrate love with the setting sun.',
    dressCodeTitle: 'Regal Pastels, Royal Florals & Festive Silks',
    dressCodeSuggestions: [],
    swatches: ['#CE8996', '#D4AF37', '#FAF7F2', '#EFA88A'],
    swatchNames: ['Dusty Rose', 'Ceremonial Gold', 'Soft Cream', 'Peach Blossom'],
    image: '/images/real_event_varmala.jpg',
    musicVibe: 'Celestial sitar recitals, classical bansuri flute & sacred vocal mangalashtak',
    accentColor: '#CE8996',
  },

  // ── DAY 3: 2 FEB, NIGHT ──
  {
    id: 'phere',
    day: 'feb2',
    dayLabel: 'Day 3 · Feb 2',
    timeOfDay: 'Night',
    title: 'Phere - Saat Janam, Ek Safar',
    subTitle: 'पावन फेरे · The Seven Sacred Vows Around the Holy Fire',
    date: 'Tuesday, Feb 2, 2027',
    time: '07:30 PM onwards',
    location: 'Royal Sunset Mandap, Bhavali Slopes',
    description: 'In the divine warmth of the sacred havan agni, Anushka & Yash take their seven eternal steps and sacred promises, uniting Delhi and Maharashtra under the starlit mountain sky.',
    dressCodeTitle: 'Sacred Ivory, Pure Zari Gold & Sacred Fire Motifs',
    dressCodeSuggestions: [],
    swatches: ['#FAF7F2', '#D4AF37', '#B22222', '#E0C097'],
    swatchNames: ['Sacred Ivory', 'Pure Zari Gold', 'Agni Vermilion', 'Sandalwood Gold'],
    image: '/images/real_event_phere.jpg',
    musicVibe: 'Live shehnai, unbroken Vedic mantra chanting & soulful classical sitar hymns',
    accentColor: '#B22222',
  },

  // ── DAY 4: 3 FEB, MORNING ──
  {
    id: 'lavaan',
    day: 'feb3',
    dayLabel: 'Day 4 · Feb 3',
    timeOfDay: 'Morning',
    title: 'Lavaan Phere - Rab Di Meher',
    subTitle: 'आनंद कारज · Gurudwara Lavaan & Sacred Divine Union',
    date: 'Wednesday, Feb 3, 2027',
    time: '07:00 AM onwards',
    location: 'Gurudwara Hall & Sacred Sanctuary, Igatpuri',
    description: 'In divine peace and serene reverence, the Anand Karaj ceremony takes place with the Four Sacred Lavaan recited from the Sri Guru Granth Sahib Ji, formalizing the holy spiritual union of Anushka and Yash.',
    dressCodeTitle: 'Serene Whites, Gentle Pastels & Mandatory Head Coverings',
    dressCodeSuggestions: [],
    swatches: ['#FFFFFF', '#E8C5D0', '#F8E2CF', '#E5C37A'],
    swatchNames: ['Serene White', 'Rose Quartz', 'Celestial Peach', 'Anand Karaj Gold'],
    image: '/images/real_event_lavaan.jpg',
    musicVibe: 'Gurbani Kirtan, soul-stirring live harmonium & serene classical tabla recitals',
    accentColor: '#E5C37A',
  },
];
