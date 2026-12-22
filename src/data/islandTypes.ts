export type IslandId =
  | 'banks'
  | 'santo'
  | 'ambae'
  | 'maewo'
  | 'pentecote'
  | 'mallicolo'
  | 'ambrym'
  | 'epi'
  | 'port-vila'
  | 'erromango'
  | 'tanna'
  | 'anatom';

export type PageId = 'accueil' | 'calendrier' | IslandId;

export type ProvinceId = 'torba' | 'sanma' | 'penama' | 'malampa' | 'shefa' | 'tafea';

export type AccommodationType = 'Hôtel' | 'Bungalow' | 'Hostel';

export type CalendarCategory = 'ferie' | 'nationale' | 'tradition';

export interface TraditionItem {
  title: string;
  subtitle: string;
  description: string;
  period?: string;
}

export interface LandscapeItem {
  title: string;
  region: string;
  description: string;
}

export interface ActivityItem {
  title: string;
  duration: string;
  level: string;
  season: string;
  description: string;
}

export interface PlaceToVisit {
  id: string;
  name: string;
  category: string;
  free: boolean;
  priceVt: number;
  priceLabel: string;
  location: string;
  hours: string;
  description: string;
  note?: string;
}

export interface Accommodation {
  id: string;
  name: string;
  type: AccommodationType;
  islandId: IslandId;
  area: string;
  pricePerNightVt: string;
  pricePerNightEur: string;
  phone: string;
  receptionHours: string;
  description: string;
  highlights: string;
}

export interface IslandData {
  id: IslandId;
  provinceId: ProvinceId;
  name: string;
  shortName: string;
  province: string;
  tagline: string;
  leadParagraph: string;
  coordinates: string;
  mainHub: string;
  areaKm2: string;
  bestSeason: string;
  recommendedStay: string;
  access: string;
  heroImage: string;
  heroAlt: string;
  heroCaption: string;
  secondaryImage: string;
  secondaryAlt: string;
  secondaryCaption: string;
  pullQuote: {
    text: string;
    attribution: string;
  };
  traditions: TraditionItem[];
  landscapes: LandscapeItem[];
  activities: ActivityItem[];
  places: PlaceToVisit[];
  accommodations: Accommodation[];
  practicalNote: string;
}

export interface CalendarEvent {
  id: string;
  month: number;
  dateDisplay: string;
  title: string;
  englishOrBislama?: string;
  category: CalendarCategory;
  categoryLabel: string;
  isPublicHoliday: boolean;
  scope: string;
  description: string;
  travelTip: string;
}

export const SITE_MEDIA = {
  hero: '/src/assets/images/vanuatu_hero_archipelago_1797942970624.jpg',
  santoChampagne: '/src/assets/images/santo_champagne_beach_1797942970035.jpg',
  portVilaEfate: '/src/assets/images/port_vila_efate_1797942973260.jpg',
  pentecoteNagol: '/src/assets/images/pentecote_nagol_1797942972502.jpg',
  santoBlueHole: '/src/assets/images/santo_blue_hole_1797942971797.jpg',
  kastomWeaving: '/src/assets/images/vanuatu_kastom_weaving_1797942973713.jpg',
  tannaYasur: '/src/assets/images/tanna_mount_yasur_1797943666557.jpg',
  mallicoloMaskelynes: '/src/assets/images/mallicolo_maskelynes_lagoon_1797943667600.jpg',
  ambrymCoast: '/src/assets/images/ambrym_black_volcanic_coast_1797943667925.jpg',
  banksGaua: '/src/assets/images/banks_gaua_waterfall_1797943668713.jpg',
  epiLamen: '/src/assets/images/epi_lamen_bay_1797943669854.jpg',
  anatomMystery: '/src/assets/images/anatom_mystery_island_1797943669968.jpg',
};
