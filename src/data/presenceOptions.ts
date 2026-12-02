export interface PresenceBackgroundOption {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  aesthetic: string;
  badge: string;
}

export const PRESENCE_BG_OPTIONS: PresenceBackgroundOption[] = [
  {
    id: 'mandala-gold',
    name: 'Sacred Gold Mandala & Sunburst Aura',
    subtitle: 'Royal Couture • Sacred Geometry Halo',
    description: 'An intricate, fine-line Vedic gold lotus mandala with concentric starlight rings and an ethereal amber-gold radial halo, eliminating clashing text watermarks for regal clarity.',
    aesthetic: 'Sabyasachi Royal Wedding Stationery & Rajput Couture Gold Foil',
    badge: 'Recommended • Royal Heritage',
  },
  {
    id: 'velvet-cream',
    name: 'Pure Archival Velvet Cream & Diamond Bindu',
    subtitle: 'Cartier / Minimalist Haute Horlogerie',
    description: '100% clean, pristine velvet cream canvas without any watermark behind the typography. Framed only by ultra-fine 0.5px gold diamond bindu markers above and below.',
    aesthetic: 'Quiet Luxury, Maximum Legibility & Modern Editorial Calm',
    badge: 'Ultra Clean • Zero Distraction',
  },
  {
    id: 'palace-arch',
    name: 'Royal Palace Scalloped Jharokha Arch',
    subtitle: 'Mewar & Udaipur Palace Entrance Gate',
    description: 'A silhouette of a traditional scalloped Indian palace entrance arch (Mehrab) framing the invitation, welcoming guests as if stepping into an imperial pavilion.',
    aesthetic: 'Historic Royal Farman & Archival Fort Architecture',
    badge: 'Imperial Architecture',
  },
  {
    id: 'sahyadri-ridge',
    name: 'Sahyadri Ridge Dawn Mist',
    subtitle: 'Igatpuri Mountain Sanctuary Horizon',
    description: 'A soft, low-contrast silhouette of the Sahyadri mountain massif illuminated by warm morning golden haze, harmonizing with the Igatpuri venue theme.',
    aesthetic: 'Atmospheric Mountain Luxury & Aman Sanctuary',
    badge: 'Igatpuri Destination Theme',
  },
  {
    id: 'shloka-ring',
    name: 'Sacred Vedic Gayatri Calligraphic Halo',
    subtitle: 'Traditional Vedic Blessings',
    description: 'A circular calligraphic Sanskrit ring inscribed with the sacred mantra ॥ सर्वमङ्गलमाङ्गल्ये शिवे सर्वार्थसाधिके ॥ softly encircling the central presence.',
    aesthetic: 'Authentic Traditional Hindu Wedding Patrika',
    badge: 'Traditional Shloka',
  },
];

