import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  ISLAND_ORDER,
  PROVINCES,
  type AccommodationType,
  type IslandId,
  type PageId,
} from '../data/vanuatuData';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedIsland, getLocalizedIslandsMap } from '../i18n/localizedData';
import { ImageWithFallback } from './ImageWithFallback';
import { PhoneAction } from './PhoneAction';

interface IslandPageProps {
  islandId: IslandId;
  onNavigate: (page: PageId) => void;
  onSelectIsland: (id: IslandId) => void;
}

export function IslandPage({ islandId, onNavigate, onSelectIsland }: IslandPageProps) {
  const { lang, t } = useLanguage();
  const island = useMemo(() => getLocalizedIsland(islandId, lang), [islandId, lang]);
  const islandsMap = useMemo(() => getLocalizedIslandsMap(lang), [lang]);

  const [placeFilter, setPlaceFilter] = useState<'all' | 'free' | 'paid'>('all');
  const [accFilter, setAccFilter] = useState<'all' | AccommodationType>('all');

  const filteredPlaces = useMemo(() => {
    if (placeFilter === 'free') return island.places.filter((p) => p.free);
    if (placeFilter === 'paid') return island.places.filter((p) => !p.free);
    return island.places;
  }, [island.places, placeFilter]);

  const filteredAccommodations = useMemo(() => {
    if (accFilter === 'all') return island.accommodations;
    return island.accommodations.filter((a) => a.type === accFilter);
  }, [island.accommodations, accFilter]);

  const freeCount = island.places.filter((p) => p.free).length;
  const paidCount = island.places.length - freeCount;

  const currentIndex = ISLAND_ORDER.indexOf(islandId);
  const prevIsland =
    islandsMap[ISLAND_ORDER[(currentIndex - 1 + ISLAND_ORDER.length) % ISLAND_ORDER.length]];
  const nextIsland = islandsMap[ISLAND_ORDER[(currentIndex + 1) % ISLAND_ORDER.length]];
  const otherIslands = [prevIsland, nextIsland];

  const translateType = (type: AccommodationType) => {
    if (type === 'Hôtel') return t.island.types.hotel;
    if (type === 'Bungalow') return t.island.types.bungalow;
    return t.island.types.hostel;
  };

  return (
    <main>
      {/* Island Hero */}
      <section className="relative w-full min-h-[54vh] max-h-[600px] flex items-end overflow-hidden bg-[#1C1917]">
        <ImageWithFallback
          src={island.heroImage}
          alt={island.heroAlt}
          fallbackTitle={island.name}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/88 via-[#1C1917]/40 to-[#1C1917]/15"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pb-12 pt-24">
          <button
            type="button"
            onClick={() => onNavigate('accueil')}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#E6F0F0] hover:text-[#FBF9F5] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            {t.island.backToArchipelago}
          </button>

          <p className="text-xs font-medium tracking-wider uppercase text-[#E6F0F0]">
            {island.province} · {island.coordinates}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#FBF9F5] mt-2">
            {island.name}
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#F2EFE9]/95 max-w-2xl">
            {island.tagline}
          </p>
        </div>
      </section>

      {/* Quick Operational Ribbon */}
      <section className="bg-[#F2EFE9] border-b border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
          <div>
            <p className="text-xs text-[#57534E]">{t.island.mainHub}</p>
            <p className="font-medium text-[#1C1917] mt-0.5">{island.mainHub}</p>
          </div>
          <div>
            <p className="text-xs text-[#57534E]">{t.island.bestSeason}</p>
            <p className="font-medium text-[#1C1917] mt-0.5">{island.bestSeason}</p>
          </div>
          <div>
            <p className="text-xs text-[#57534E]">{t.island.recommendedStay}</p>
            <p className="font-medium text-[#1C1917] mt-0.5">{island.recommendedStay}</p>
          </div>
          <div>
            <p className="text-xs text-[#57534E]">{t.island.area}</p>
            <p className="font-mono text-sm text-[#1C1917] tabular-nums mt-0.5">{island.areaKm2}</p>
          </div>
        </div>
      </section>

      {/* In-Page Chapter Navigation + Island Switcher */}
      <nav
        aria-label={island.name}
        className="bg-[#FBF9F5] border-b border-[#E5DFD5]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-6 overflow-x-auto text-xs font-semibold text-[#57534E]">
            {[
              { id: 'traditions', label: t.island.ch1 },
              { id: 'paysages', label: t.island.ch2 },
              { id: 'activites', label: t.island.ch3 },
              { id: 'visites', label: t.island.ch4 },
              { id: 'hebergements', label: t.island.ch5 },
            ].map((sec) => (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  document.getElementById(sec.id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="hover:text-[#0F5257] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
              >
                {sec.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
            <label
              htmlFor="island-switcher-select"
              className="text-[11px] font-medium text-[#57534E] whitespace-nowrap"
            >
              {t.island.switchIslandLabel}
            </label>
            <select
              id="island-switcher-select"
              value={islandId}
              onChange={(e) => onSelectIsland(e.target.value as IslandId)}
              className="bg-[#F2EFE9] border border-[#D6CFC2] rounded-sm px-3 py-1.5 text-xs font-semibold text-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5257] cursor-pointer"
            >
              {PROVINCES.map((prov) => (
                <optgroup key={prov.id} label={t.island.provincePrefix(t.provinces[prov.id].name)}>
                  {ISLAND_ORDER.filter((id) => islandsMap[id].provinceId === prov.id).map((id) => (
                    <option key={id} value={id}>
                      {islandsMap[id].name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
        </div>
      </nav>

      {/* Editorial Lead & Access Note */}
      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-7">
            <p className="drop-cap text-base sm:text-[17px] leading-[1.82] text-[#292524] max-w-2xl">
              {island.leadParagraph}
            </p>
            <p className="mt-4 text-xs font-serif italic text-[#57534E]">
              {island.heroCaption}
            </p>
          </div>
          <aside className="lg:col-span-5 bg-[#F2EFE9] border border-[#E5DFD5] p-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#57534E]">
              {t.island.accessTitle}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-[#1C1917] font-medium">
              {island.access}
            </p>
            <p className="mt-4 pt-4 border-t border-[#E5DFD5] text-sm leading-relaxed text-[#57534E]">
              {island.practicalNote}
            </p>
          </aside>
        </div>
      </section>

      {/* 01. Traditions */}
      <section id="traditions" className="py-16 sm:py-20 border-t border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
                {t.island.traditionsKicker}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] mt-2">
                {t.island.traditionsTitle}
              </h2>

              <div className="mt-8 divide-y divide-[#E5DFD5]">
                {island.traditions.map((item) => (
                  <article key={item.title} className="py-6 first:pt-0">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#1C1917]">
                        {item.title}
                      </h3>
                      {item.period && (
                        <span className="text-xs font-mono text-[#0F5257]">
                          {item.period}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#57534E] mt-1">{item.subtitle}</p>
                    <p className="mt-3 text-[15px] leading-[1.75] text-[#44403C]">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-8">
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#E5DFD5]">
                  <ImageWithFallback
                    src={island.secondaryImage}
                    alt={island.secondaryAlt}
                    fallbackTitle={island.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <p className="text-xs font-serif italic text-[#57534E] mt-2.5">
                  {island.secondaryCaption}
                </p>
              </div>

              <blockquote className="py-6 border-y border-[#E5DFD5]">
                <p className="font-serif italic text-xl leading-relaxed text-[#1C1917]">
                  « {island.pullQuote.text} »
                </p>
                <footer className="mt-3 text-xs text-[#57534E]">
                  {island.pullQuote.attribution}
                </footer>
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* 02. Landscapes */}
      <section id="paysages" className="py-16 sm:py-20 bg-[#F2EFE9]/65 border-t border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
              {t.island.landscapesKicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] mt-2">
              {t.island.landscapesTitle(island.shortName)}
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
            {island.landscapes.map((land, idx) => (
              <article
                key={land.title}
                className="border-t border-[#1C1917]/25 pt-5 flex flex-col"
              >
                <p className="text-xs text-[#57534E]">
                  <span className="font-mono tabular-nums">0{idx + 1}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{land.region}</span>
                </p>
                <h3 className="font-serif text-xl font-semibold text-[#1C1917] mt-2">
                  {land.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                  {land.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 03. Activities */}
      <section id="activites" className="py-16 sm:py-20 border-t border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-2xl pb-8 border-b border-[#E5DFD5]">
            <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
              {t.island.activitiesKicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] mt-2">
              {t.island.activitiesTitle}
            </h2>
          </div>

          <div className="divide-y divide-[#E5DFD5]">
            {island.activities.map((act) => (
              <article
                key={act.title}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-4">
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                    {act.title}
                  </h3>
                </div>
                <div className="md:col-span-5">
                  <p className="text-sm leading-relaxed text-[#44403C]">
                    {act.description}
                  </p>
                </div>
                <div className="md:col-span-3 text-xs text-[#57534E] space-y-1">
                  <p>
                    <span className="font-semibold text-[#1C1917]">{t.island.duration}:</span>{' '}
                    {act.duration}
                  </p>
                  <p>
                    <span className="font-semibold text-[#1C1917]">{t.island.level}:</span>{' '}
                    {act.level}
                  </p>
                  <p>
                    <span className="font-semibold text-[#1C1917]">{t.island.season}:</span>{' '}
                    {act.season}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 04. Free & Paid Places */}
      <section id="visites" className="py-16 sm:py-20 bg-[#F2EFE9]/55 border-t border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5DFD5]">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
                {t.island.placesKicker}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] mt-2">
                {t.island.placesTitle}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                {t.island.placesSubtitle}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={t.island.placesTitle}
              className="inline-flex items-center gap-1 p-1 bg-[#E5DFD5]/70 rounded-sm self-start md:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={placeFilter === 'all'}
                onClick={() => setPlaceFilter('all')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  placeFilter === 'all'
                    ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {t.island.filterAll(island.places.length)}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={placeFilter === 'free'}
                onClick={() => setPlaceFilter('free')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  placeFilter === 'free'
                    ? 'bg-[#FBF9F5] text-[#0F5257] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {t.island.filterFree(freeCount)}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={placeFilter === 'paid'}
                onClick={() => setPlaceFilter('paid')}
                className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  placeFilter === 'paid'
                    ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {t.island.filterPaid(paidCount)}
              </button>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredPlaces.map((place) => (
              <article
                key={place.id}
                className="bg-[#FBF9F5] border border-[#E5DFD5] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <p className="text-xs text-[#57534E]">
                      <span
                        className={`font-semibold ${
                          place.free ? 'text-[#0F5257]' : 'text-[#8C3B2B]'
                        }`}
                      >
                        {place.free ? t.island.freeEntry : t.island.paidEntry}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span>{place.category}</span>
                    </p>
                    <p className="font-mono text-xs font-medium text-[#1C1917] tabular-nums text-right shrink-0">
                      {place.priceLabel}
                    </p>
                  </div>

                  <h3 className="font-serif text-xl font-semibold text-[#1C1917] mt-2">
                    {place.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#44403C]">
                    {place.description}
                  </p>
                  {place.note && (
                    <p className="mt-2.5 text-xs italic text-[#57534E]">
                      {t.island.notePrefix}: {place.note}
                    </p>
                  )}
                </div>

                <dl className="mt-5 pt-4 border-t border-[#E5DFD5] flex flex-wrap justify-between gap-x-6 gap-y-1 text-xs text-[#57534E]">
                  <div>
                    <dt className="inline font-medium text-[#1C1917]">{t.island.locationLabel}: </dt>
                    <dd className="inline">{place.location}</dd>
                  </div>
                  <div>
                    <dt className="inline font-medium text-[#1C1917]">{t.island.hoursLabel}: </dt>
                    <dd className="inline">{place.hours}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 05. Accommodations — Telephone ONLY */}
      <section id="hebergements" className="py-16 sm:py-20 border-t border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E5DFD5]">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
                {t.island.accKicker}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] mt-2">
                {t.island.accTitle(island.shortName)}
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                {t.island.accSubtitle}
              </p>
            </div>

            <div
              role="tablist"
              aria-label={t.island.accTitle(island.shortName)}
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2EFE9] rounded-sm self-start md:self-auto"
            >
              {(
                [
                  ['all', t.island.accAll],
                  ['Hôtel', t.island.accHotels],
                  ['Bungalow', t.island.accBungalows],
                  ['Hostel', t.island.accHostels],
                ] as const
              ).map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={accFilter === key}
                  onClick={() => setAccFilter(key)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    accFilter === key
                      ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredAccommodations.map((acc) => (
              <article
                key={acc.id}
                className="bg-[#FBF9F5] border border-[#E5DFD5] p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-xs text-[#57534E]">
                      <span className="font-semibold text-[#1C1917]">
                        {translateType(acc.type)}
                      </span>
                      <span aria-hidden="true"> · </span>
                      <span>{acc.area}</span>
                    </p>
                    <p className="font-mono text-sm font-medium text-[#1C1917] tabular-nums">
                      {acc.pricePerNightVt}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-baseline justify-between gap-2 mt-1">
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                      {acc.name}
                    </h3>
                    <p className="text-xs text-[#57534E] tabular-nums">
                      ≈ {acc.pricePerNightEur} / {t.island.perNight}
                    </p>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                    {acc.description}
                  </p>
                  <p className="mt-2.5 text-xs text-[#57534E]">{acc.highlights}</p>
                </div>

                <PhoneAction
                  phone={acc.phone}
                  hotelName={acc.name}
                  receptionHours={acc.receptionHours}
                />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Neighboring Islands */}
      <section className="py-16 bg-[#F2EFE9] border-t border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
                {t.island.continueKicker}
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917] mt-1">
                {t.island.otherIslandsTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('calendrier')}
              className="text-sm font-semibold text-[#0F5257] underline underline-offset-4 hover:text-[#0B3D41] cursor-pointer"
            >
              {t.island.viewHolidaysLink}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {otherIslands.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => onSelectIsland(other.id)}
                className="group text-left bg-[#FBF9F5] border border-[#E5DFD5] hover:border-[#0F5257] transition-colors grid grid-cols-1 sm:grid-cols-12 overflow-hidden cursor-pointer"
              >
                <div className="sm:col-span-5 aspect-[16/10] sm:aspect-auto overflow-hidden bg-[#E5DFD5]">
                  <ImageWithFallback
                    src={other.heroImage}
                    alt={other.heroAlt}
                    fallbackTitle={other.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="sm:col-span-7 p-6 flex flex-col justify-center">
                  <p className="text-xs text-[#57534E]">{other.province}</p>
                  <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1 group-hover:text-[#0F5257] transition-colors">
                    {other.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#57534E] line-clamp-2">
                    {other.tagline}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#0F5257]">
                    {t.island.exploreIsland}
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
