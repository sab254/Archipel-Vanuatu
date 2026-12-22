import {
  CALENDAR_EVENTS,
  ISLANDS,
  ISLAND_ORDER,
  type CalendarEvent,
  type IslandData,
  type IslandId,
} from '../data/vanuatuData';
import type { LangCode } from './ui';
import { CALENDAR_TRANSLATIONS } from './calendarTranslations';
import { ISLANDS_EN } from './islandsEn';
import { ISLANDS_BI } from './islandsBi';

export function getLocalizedIsland(id: IslandId, lang: LangCode): IslandData {
  const base = ISLANDS[id];
  if (lang === 'fr') return base;

  const tr = lang === 'en' ? ISLANDS_EN[id] : ISLANDS_BI[id];
  if (!tr) return base;

  return {
    ...base,
    name: tr.name,
    shortName: tr.shortName,
    province: tr.province,
    tagline: tr.tagline,
    leadParagraph: tr.leadParagraph,
    bestSeason: tr.bestSeason,
    recommendedStay: tr.recommendedStay,
    access: tr.access,
    heroAlt: tr.heroAlt,
    heroCaption: tr.heroCaption,
    secondaryAlt: tr.secondaryAlt,
    secondaryCaption: tr.secondaryCaption,
    pullQuote: tr.pullQuote,
    practicalNote: tr.practicalNote,
    traditions: tr.traditions.map((item, idx) => ({
      ...base.traditions[idx],
      ...item,
    })),
    landscapes: tr.landscapes.map((item, idx) => ({
      ...base.landscapes[idx],
      ...item,
    })),
    activities: tr.activities.map((item, idx) => ({
      ...base.activities[idx],
      ...item,
    })),
    places: base.places.map((p) => {
      const tp = tr.places[p.id];
      return tp ? { ...p, ...tp } : p;
    }),
    accommodations: base.accommodations.map((a) => {
      const ta = tr.accommodations[a.id];
      return ta ? { ...a, ...ta } : a;
    }),
  };
}

export function getLocalizedIslandsMap(lang: LangCode): Record<IslandId, IslandData> {
  const out = {} as Record<IslandId, IslandData>;
  for (const id of ISLAND_ORDER) {
    out[id] = getLocalizedIsland(id, lang);
  }
  return out;
}

export function getLocalizedCalendar(lang: LangCode): CalendarEvent[] {
  if (lang === 'fr') return CALENDAR_EVENTS;
  const dict = CALENDAR_TRANSLATIONS[lang];
  return CALENDAR_EVENTS.map((ev) => {
    const tEv = dict[ev.id];
    if (!tEv) return ev;
    return {
      ...ev,
      dateDisplay: tEv.dateDisplay,
      title: tEv.title,
      categoryLabel: tEv.categoryLabel,
      scope: tEv.scope,
      description: tEv.description,
      travelTip: tEv.travelTip,
    };
  });
}
