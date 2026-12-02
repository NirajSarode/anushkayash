export type MountainOptionId = 'opt1-realistic-sahyadri-massif';

export interface MountainOptionConfig {
  id: MountainOptionId;
  name: string;
  subtitle: string;
  artSrc: string;
  botanicalSrc?: string;
  isRealistic: boolean;
}

export const MOUNTAIN_OPTIONS: MountainOptionConfig[] = [
  {
    id: 'opt1-realistic-sahyadri-massif',
    name: 'Realistic Sahyadri Massif',
    subtitle: 'Photorealistic Western Ghats Basalt Massif in Exact Yumisani Antique Gold Palette',
    artSrc: '/images/realistic_sahyadri_gold_cutout.png',
    botanicalSrc: '/images/yumisani_botanical.png',
    isRealistic: true,
  },
];
