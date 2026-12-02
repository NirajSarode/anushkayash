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
    dressCodeTitle: 'Bottle Green, Navy Blue, Magenta Pink, Yellowish Orange, Red & Violet (Punjabi Vibes)',
    dressCodeSuggestions: [],
    swatches: ['#0B4F30', '#142B59', '#C2186B', '#F49D1A', '#C41E2A', '#6A2C91'],
    swatchNames: ['Bottle Green', 'Navy Blue', 'Magenta Pink', 'Yellowish Orange', 'Festive Red', 'Royal Violet'],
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
    dressCodeTitle: 'Shades of Pink & Golden (Blush, Rose, Rani Pink & Rich Gold Hues)',
    dressCodeSuggestions: [],
    swatches: ['#F6C1CC', '#E75A8C', '#C4326B', '#FCE28B', '#E2B03B', '#B8860B'],
    swatchNames: ['Blush Pink', 'Rose Pink', 'Rani Pink', 'Sunlit Pale Gold', 'Marigold Gold', 'Antique Temple Gold'],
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
    dressCodeTitle: 'Shades of Pink & Golden · Traditional Rajasthani & Punjabi Elegance',
    dressCodeSuggestions: [],
    swatches: ['#F6C1CC', '#E75A8C', '#C4326B', '#FCE28B', '#E2B03B', '#B8860B'],
    swatchNames: ['Blush Pink', 'Rose Pink', 'Rani Pink', 'Sunlit Pale Gold', 'Marigold Gold', 'Antique Temple Gold'],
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
    swatches: ['#E6D3A3', '#D4AF37', '#C8CED6', '#D8A48F', '#8E7AB5', '#232733'],
    swatchNames: ['Champagne Shimmer', 'Blingy Gold', 'Silver Sequin', 'Rose Gold Shimmer', 'Amethyst Sparkle', 'Midnight Sequin'],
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
    swatches: ['#F4C9D2', '#FAD7B8', '#CBE2CC', '#CFE2F3', '#E3D5EE', '#FAF3DC'],
    swatchNames: ['Pastel Rose Blush', 'Powder Peach', 'Mint Sage', 'Powder Sky Blue', 'Soft Lavender', 'Buttercream Ivory'],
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
    dressCodeTitle: 'Regal Pastels, Sunset Florals & Effortless Festive Silks',
    dressCodeSuggestions: [],
    swatches: ['#E8B4BE', '#F7C9B6', '#F3DFC1', '#D6E2D0', '#D9CEE8', '#F6EAE2'],
    swatchNames: ['Dusty Rose Pastel', 'Sunset Peach', 'Champagne Sand', 'Sage Mist', 'Lilac Dusk', 'Blush Ivory'],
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
    dressCodeTitle: 'Regal Dark Hues · Deep Maroon, Emerald, Midnight Navy & Plum',
    dressCodeSuggestions: [],
    swatches: ['#5A0A14', '#0F3D2E', '#141E3C', '#3E1C42', '#4A2511', '#1C191A'],
    swatchNames: ['Deep Wine Maroon', 'Dark Emerald', 'Midnight Navy', 'Royal Plum', 'Espresso Bronze', 'Charcoal Obsidian'],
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
    dressCodeTitle: 'Serene Whites, Light Creams & Soft Hues (Mandatory Head Coverings)',
    dressCodeSuggestions: [],
    swatches: ['#FFFFFF', '#FBF6EE', '#F6DCE4', '#F9E6D4', '#E5EFE8', '#E6EEF6'],
    swatchNames: ['Pure Serene White', 'Warm Ivory Cream', 'Soft Rose Milk', 'Pale Peach', 'Dewy Mint', 'Morning Sky'],
    image: '/images/real_event_lavaan.jpg',
    musicVibe: 'Gurbani Kirtan, soul-stirring live harmonium & serene classical tabla recitals',
    accentColor: '#E5C37A',
  },
];
