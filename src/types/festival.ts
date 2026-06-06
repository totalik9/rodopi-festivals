export interface Festival {
  name: { bg: string; en: string };
  date: {
    start: Date;
    end?: Date;
    isTentative?: boolean;
  };
  location: {
    name: { bg: string; en: string };
    village: string;
    municipality: string;
    region: 'Западни Родопи' | 'Централни Родопи' | 'Източни Родопи';
    coordinates: { lat: number; lng: number };
  };
  description: { bg: string };
  category: 'music' | 'folklore' | 'food' | 'religious' | 'sports' | 'ancient-history' | 'nature' | 'other';
  images?: {
    src: string;
    alt: { bg: string; en: string };
    isHero?: boolean;
    isGenerated?: boolean;
    source?: string;
    credit?: string;
    license?: string;
    licenseUrl?: string;
  }[];
  website?: string;
  year: number;
}

export type Category = Festival['category'];

export const CATEGORIES = ['music', 'folklore', 'food', 'religious', 'sports', 'ancient-history', 'nature', 'other'] as const;

export const CATEGORY_ICONS: Record<string, { bg: string; en: string }> = {
  music: { bg: '🎵 Музика', en: '🎵 Music' },
  folklore: { bg: '🎭 Фолклор', en: '🎭 Folklore' },
  food: { bg: '🍽️ Храна', en: '🍽️ Food' },
  religious: { bg: '⛪ Религия', en: '⛪ Religious' },
  sports: { bg: '🏃 Спорт', en: '🏃 Sports' },
  'ancient-history': { bg: '🏛️ Древна история', en: '🏛️ Ancient History' },
  nature: { bg: '🌿 Природа', en: '🌿 Nature' },
  other: { bg: '🎪 Други', en: '🎪 Other' },
};
