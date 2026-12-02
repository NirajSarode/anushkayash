export interface StoryMilestone {
  id: string;
  layoutType:
    | 'first-meeting'   // Layout 0: Polaroid with washi tape on left, parchment note with calendar tear-off on right
    | 'inside-jokes'    // Layout 3: 4 Scattered polaroid cluster with washi tape & captions, centered title note
    | 'flight-path'     // Layout 10: Dual cities LDR with live clocks, animated flight path ✈, pinned paperclip note
    | 'postcard'        // Layout 1: Framed postcard with photo, quote, calendar badge, location, and sparkle ✨
    | 'boarding-pass'   // Layout 2: Boarding Pass ticket with perforated edge, barcode, flight details, gate, seat, and cloud ☁️
    | 'live-counter'    // Layout 6: Pushpinned photo with manila note & dynamic "Days & Counting" live counter
    | 'years-timeline'  // Layout 5: Milestone recap roadmap with connecting wavy dashed path and yearly cards
    | 'diary-notebook'; // Layout 4: Open spiral binder notebook page with hole punches, washi tape, and closing love letter

  date: string;
  dateBadge?: {
    month: string;
    year: string;
    day?: string;
  };
  title: string;
  quote?: string;
  description: string;
  location: string;
  stateBadge?: string;

  // Single primary image
  image?: string;

  // Multiple images (for inside-jokes cluster & dual cities)
  images?: string[];

  // Captions for the 4 polaroids in inside-jokes
  clusterCaptions?: string[];

  // Dual cities details for flight-path
  flightDetails?: {
    fromCity: string;
    fromLabel: string;
    fromTimezone: string;
    fromImage: string;
    toCity: string;
    toLabel: string;
    toTimezone: string;
    toImage: string;
    flightDurationNote?: string;
  };

  // Boarding pass specific details
  boardingPass?: {
    airlineTitle: string;
    passengerBadge: string;
    destination: string;
    gate: string;
    seat: string;
    admitLabel: string;
    date: string;
  };

  // Date anchor for live counter (e.g. "2022-06-22")
  startDateForCounter?: string;

  // Yearly timeline items for years-timeline layout
  yearlyMilestones?: {
    year: string;
    label: string;
    note: string;
    rotate: number;
    accent?: string;
  }[];

  // Washi tape accent color
  tapeColor?: 'pink' | 'amber' | 'blue' | 'yellow';
}

export const STORY_MILESTONES: StoryMilestone[] = [
  // ==============================================================
  // CHAPTER 1: Met for the first time — Office Treasure Hunt
  // ==============================================================
  {
    id: 'treasure-hunt',
    layoutType: 'first-meeting',
    date: 'June 22, 2022',
    dateBadge: {
      month: 'JUN',
      year: '2022',
      day: '22',
    },
    title: 'The Office Treasure Hunt',
    quote: "We were looking for clues, but ended up finding the greatest treasure of all.",
    description:
      'On 22nd June, 2022, our paths crossed for the very first time during an office treasure hunt event. Amidst the friendly chaos of solving riddles, running across office corridors, and competing in teams, a spark ignited. We didn’t win the team prize that afternoon, but we walked away with the real treasure: each other.',
    location: 'Office Event',
    stateBadge: 'Clue #1: Destiny',
    image: '/images/delhi_side.webp',
    tapeColor: 'pink',
  },

  // ==============================================================
  // CHAPTER 2: December 2022 — Acquaintances to Friends
  // ==============================================================
  {
    id: 'acquaintances-to-friends',
    layoutType: 'postcard',
    date: 'December 2022',
    dateBadge: {
      month: 'DEC',
      year: '2022',
    },
    title: 'From Acquaintances to Friends',
    quote: "The warmest friendships begin in the quietest, most unexpected moments.",
    description:
      'By December 2022, casual hallway hellos and polite smiles began turning into genuine conversations. What started as being office colleagues steadily evolved into a real, effortless bond — marking the start of a friendship that would forever change our lives.',
    location: 'Office Corridors',
    image: '/images/couple_hero.webp',
    tapeColor: 'amber',
  },

  // ==============================================================
  // CHAPTER 3: 2023 — Growing as Friends (Chai, Man Utd, Messi, Charger)
  // ==============================================================
  {
    id: 'chai-football-chargers',
    layoutType: 'inside-jokes',
    date: '2023',
    title: 'Chai Breaks, Man Utd & Borrowed Chargers',
    quote: "Nobody will ever understand our inside jokes. That's the whole point.",
    description:
      '2023 was the year our friendship truly blossomed. Our evenings in the office became synonymous with 5 PM tea and coffee breaks, passionate debates about Manchester United, mutual worship of Lionel Messi, and the eternal daily desk question: "Do you have a charger I can borrow?"',
    location: 'Office Evenings & Cafeteria',
    images: [
      '/images/delhi_side.webp',
      '/images/couple_hero.webp',
      '/images/hero_mountain.webp',
      '/images/maharashtra_side.webp',
    ],
    clusterCaptions: [
      'Evening Chai Breaks ☕',
      'Manchester United Loyalists ⚽',
      'Lionel Messi · The GOAT 🔟',
      'The Missing Charger Saga 🔌',
    ],
    tapeColor: 'blue',
  },

  // ==============================================================
  // CHAPTER 4: August 2024 — Started Dating
  // ==============================================================
  {
    id: 'started-dating',
    layoutType: 'first-meeting',
    date: 'August 2024',
    dateBadge: {
      month: 'AUG',
      year: '2024',
    },
    title: 'From Best Friends to Falling in Love',
    quote: "Sometimes what you're looking for was right beside you all along.",
    description:
      'After two full years of growing as confidants, sharing laughter, and being each other\'s favorite part of the workday, friendship blossomed into something deeper. In August 2024, we took the leap and started dating — the most natural and beautiful transition in the world.',
    location: 'A New Chapter',
    stateBadge: 'Official · August 2024',
    image: '/images/couple_animated.webp',
    tapeColor: 'pink',
  },

  // ==============================================================
  // CHAPTER 5: 2025 — Travels Together (Kerala, Pondicherry, Mumbai)
  // ==============================================================
  {
    id: 'travels-together',
    layoutType: 'inside-jokes',
    date: '2025',
    title: 'Wanderlust: Kerala, Pondicherry & Mumbai',
    quote: "We traveled together to see the world, but the best view was always beside me.",
    description:
      '2025 became our grand year of adventures across incredible destinations: cruising the tranquil backwaters and palms of Kerala in January, walking through French colonial streets and seaside cafes in Pondicherry in March, and catching golden hour sea breeze in Mumbai.',
    location: 'Kerala · Pondicherry · Mumbai',
    images: [
      '/images/hero_mountain.webp',
      '/images/delhi_side.webp',
      '/images/maharashtra_side.webp',
      '/images/couple_hero.webp',
    ],
    clusterCaptions: [
      'Kerala Backwaters (Jan 2025) 🌴',
      'Pondicherry Promenade (Mar 2025) 🌊',
      'Mumbai Skyline & Sea Breeze 🏙️',
      'Adventures On The Road 🚗',
    ],
    tapeColor: 'yellow',
  },

  // ==============================================================
  // CHAPTER 6: 2025 — Japan Expedition (Boarding Pass)
  // ==============================================================
  {
    id: 'japan-boarding-pass',
    layoutType: 'boarding-pass',
    date: '2025',
    title: 'First Class to Tokyo & Mount Fuji',
    description:
      'Exploring Tokyo together: riding the lightning-fast Shinkansen, steaming bowls of hot ramen, breathtaking views of Mount Fuji in the mist, and walking beneath vibrant cherry blossoms. Japan wasn’t just a dream trip — it proved we are the ultimate lifelong travel partners.',
    location: 'Tokyo & Mount Fuji, Japan',
    boardingPass: {
      airlineTitle: 'Stamp Collective · Forever Airways',
      passengerBadge: 'LIFELONG TRAVEL PARTNERS',
      destination: 'Tokyo & Mount Fuji, Japan 🇯🇵',
      gate: 'A4',
      seat: '1A & 1B',
      admitLabel: 'Admit Two Explorers',
      date: '2025',
    },
    image: '/images/hero_mountain.webp',
    tapeColor: 'pink',
  },

  // ==============================================================
  // CHAPTER 7: September 2026 — The Roka Ceremony
  // ==============================================================
  {
    id: 'the-roka',
    layoutType: 'postcard',
    date: 'September 2026',
    dateBadge: {
      month: 'SEP',
      year: '2026',
    },
    title: 'The Roka: Sealed With Blessings',
    quote: "Two families, two hearts, and a lifelong promise made official.",
    description:
      'In September 2026, surrounded by the unconditional love of our parents, families, and closest companions, we celebrated our Roka ceremony. With sweets, marigolds, blessings, and joyful tears, we sealed our promise to walk hand-in-hand forever.',
    location: 'The Roka Celebration',
    image: '/images/couple_hero.webp',
    tapeColor: 'amber',
  },

  // ==============================================================
  // CHAPTER 8: Present Day — Live Counter from June 22, 2022
  // ==============================================================
  {
    id: 'today-and-counting',
    layoutType: 'live-counter',
    date: 'Present Day',
    title: 'Our Story Continues',
    quote: "We have more road ahead than behind. Looking forward to all the tomorrows.",
    description:
      'From the office treasure hunt on 22nd June, 2022 to the Roka in September 2026 — every evening chai break, football celebration, borrowed charger, flight ticket, and shared smile has built this wonderful story.',
    location: 'Everywhere Together',
    startDateForCounter: '2022-06-22', // June 22, 2022!
    image: '/images/couple_animated.webp',
    tapeColor: 'yellow',
  },

  // ==============================================================
  // CHAPTER 9: Years of Us Roadmap (2022 – 2027)
  // ==============================================================
  {
    id: 'years-of-us',
    layoutType: 'years-timeline',
    date: '2022 – 2027 & Beyond',
    title: 'Years of Us',
    quote: "To every season of friendship, love, travel, laughter, and forever.",
    description:
      'A chapter-by-chapter roadmap of how an office riddle game turned into the ultimate love story.',
    location: 'The Journey So Far',
    yearlyMilestones: [
      {
        year: '2022',
        label: 'Treasure Hunt 🗺️',
        note: 'Met June 22 · Friends by Dec',
        rotate: -4,
        accent: '#8E0E16',
      },
      {
        year: '2023',
        label: 'Chai & Messi ⚽',
        note: 'Office breaks & charger thefts',
        rotate: 3,
        accent: '#B0542C',
      },
      {
        year: '2024',
        label: 'Started Dating ❤️',
        note: 'August 2024 · Best friends in love',
        rotate: -2,
        accent: '#C58F64',
      },
      {
        year: '2025',
        label: 'Travel Year ✈️',
        note: 'Kerala, Pondy, Mumbai & Japan',
        rotate: 4,
        accent: '#8E0E16',
      },
      {
        year: '2026',
        label: 'The Roka 💍',
        note: 'September 2026 · Officially sealed',
        rotate: -3,
        accent: '#D4AF37',
      },
      {
        year: '2027',
        label: 'Forever After 👑',
        note: 'The Royal Wedding in Igatpuri',
        rotate: 2,
        accent: '#8E0E16',
      },
    ],
    tapeColor: 'blue',
  },

  // ==============================================================
  // CHAPTER 10: Planning Our Forever After
  // ==============================================================
  {
    id: 'planning-forever-after',
    layoutType: 'diary-notebook',
    date: 'Currently Planning Our Forever After',
    title: 'The Unwritten Chapter',
    quote: "The most beautiful pages of our story haven’t even been written yet. We’re just getting started.",
    description:
      'Currently, we are joyfully planning our forever after. From the sunset hues of Kerala and the cherry blossoms of Japan to our Roka in September 2026, every single step has led us here. Turn the page with us as we step up to the mandap and begin our greatest adventure yet.',
    location: 'The Mountain Mandap, Igatpuri',
    image: '/images/couple_transparent.webp',
    tapeColor: 'pink',
  },
];
