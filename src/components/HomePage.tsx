import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ISLAND_ORDER,
  PROVINCES,
  SITE_MEDIA,
  type IslandId,
  type PageId,
  type ProvinceId,
} from '../data/vanuatuData';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedIslandsMap } from '../i18n/localizedData';
import { ImageWithFallback } from './ImageWithFallback';
import { VanuatuMap } from './VanuatuMap';
import { CalendarSection } from './CalendarSection';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onSelectIsland: (id: IslandId) => void;
}

export function HomePage({ onNavigate, onSelectIsland }: HomePageProps) {
  const { lang, t } = useLanguage();
  const islandsMap = useMemo(() => getLocalizedIslandsMap(lang), [lang]);
  const [selectedProvince, setSelectedProvince] = useState<'all' | ProvinceId>('all');

  const visibleIslands = useMemo(() => {
    if (selectedProvince === 'all') return ISLAND_ORDER;
    return ISLAND_ORDER.filter((id) => islandsMap[id].provinceId === selectedProvince);
  }, [selectedProvince, islandsMap]);

  return (
    <main>
      {/* Hero Banner */}
      <section className="relative w-full min-h-[72vh] max-h-[820px] flex items-end overflow-hidden bg-[#1C1917]">
        <ImageWithFallback
          src={SITE_MEDIA.hero}
          alt={t.home.heroTitle}
          fallbackTitle={t.brand}
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/85 via-[#1C1917]/35 to-[#1C1917]/10"
        />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pb-14 sm:pb-20 pt-28">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium tracking-wider uppercase text-[#E6F0F0]">
              {t.home.heroKicker}
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#FBF9F5] leading-[1.08] mt-3">
              {t.home.heroTitle}
            </h1>
            <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#F2EFE9]/95 max-w-2xl">
              {t.home.heroSubtitle}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  document.getElementById('les-iles')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-semibold text-[#1C1917] bg-[#FBF9F5] hover:bg-[#E6F0F0] rounded-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FBF9F5]"
              >
                {t.home.exploreCta}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  document.getElementById('calendrier-fetes')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-sm font-medium text-[#FBF9F5] underline underline-offset-4 hover:text-[#E6F0F0] transition-colors whitespace-nowrap cursor-pointer"
              >
                {t.home.viewHolidaysCta}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Practical Strip */}
      <section className="bg-[#F2EFE9] border-b border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {t.facts.map((fact) => (
            <div key={fact.label} className="space-y-1">
              <p className="text-xs font-medium text-[#57534E]">{fact.label}</p>
              <p className="font-serif text-2xl font-semibold text-[#1C1917] tabular-nums">
                {fact.value}
              </p>
              <p className="text-xs text-[#57534E]">{fact.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Introduction + Interactive Archipelago Map */}
      <section className="py-20 sm:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center">
            <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
              {t.home.introKicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917] mt-2">
              {t.home.introTitle}
            </h2>
            <p className="drop-cap mt-6 text-[16px] leading-[1.78] text-[#44403C] max-w-2xl">
              {t.home.introP1}
            </p>
            <p className="mt-5 text-[15px] leading-[1.75] text-[#57534E] max-w-2xl">
              {t.home.introP2}
            </p>

            <div className="mt-8 pt-6 border-t border-[#E5DFD5] grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1C1917]">
                  {t.home.drySeasonTitle}
                </p>
                <p className="mt-1.5 text-sm text-[#57534E] leading-relaxed">
                  {t.home.drySeasonBody}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[#1C1917]">
                  {t.home.cultureHighlightsTitle}
                </p>
                <p className="mt-1.5 text-sm text-[#57534E] leading-relaxed">
                  {t.home.cultureHighlightsBody}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <VanuatuMap onSelectIsland={onSelectIsland} />
          </div>
        </div>
      </section>

      {/* The 6 Provinces Breakdown */}
      <section
        id="six-provinces"
        className="py-16 sm:py-20 bg-[#FBF9F5] border-t border-[#E5DFD5]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
              {t.provincesSection.kicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917] mt-2">
              {t.provincesSection.title}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.75] text-[#44403C]">
              {t.provincesSection.intro}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#E5DFD5]">
            {PROVINCES.map((prov, index) => {
              const pLoc = t.provinces[prov.id];
              const pInfo = t.provincesSection.items[prov.id];
              const provIslands = ISLAND_ORDER.filter(
                (id) => islandsMap[id].provinceId === prov.id
              );
              return (
                <article
                  key={prov.id}
                  className="p-6 sm:p-7 border-r border-b border-[#E5DFD5] bg-[#FBF9F5] flex flex-col justify-between gap-6"
                >
                  <div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="font-mono text-xs text-[#57534E] tabular-nums">
                        0{index + 1} · {pLoc.region}
                      </span>
                      <span className="text-xs text-[#57534E] text-right">
                        {t.provincesSection.capitalLabel} : {pInfo.capital}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl sm:text-[26px] font-semibold text-[#1C1917] mt-2.5">
                      {pLoc.name}
                    </h3>

                    <p className="mt-1 font-mono text-xs tracking-wide text-[#0F5257]">
                      {pInfo.acronym}
                    </p>

                    <div className="mt-4 pt-4 border-t border-[#F2EFE9]">
                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#57534E]">
                        {t.provincesSection.compositionLabel}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#44403C]">
                        {pInfo.islands}
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#F2EFE9] flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#0F5257]">
                      {provIslands.map((id) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => onSelectIsland(id)}
                          className="underline underline-offset-4 hover:text-[#0B3D41] cursor-pointer"
                        >
                          {islandsMap[id].shortName}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProvince(prov.id);
                        document
                          .getElementById('les-iles')
                          ?.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="text-xs font-semibold text-[#1C1917] hover:text-[#0F5257] inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
                    >
                      <span>{t.provincesSection.filterCta}</span>
                      <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* All 12 Islands Section with Province Filter */}
      <section
        id="les-iles"
        className="py-20 sm:py-24 bg-[#F2EFE9]/65 border-t border-[#E5DFD5]"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5DFD5]">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
                {t.home.gridKicker(visibleIslands.length)}
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917] mt-2">
                {t.home.gridTitle}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={t.home.gridTitle}
              className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#E5DFD5]/70 rounded-sm self-start lg:self-auto"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedProvince === 'all'}
                onClick={() => setSelectedProvince('all')}
                className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedProvince === 'all'
                    ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                    : 'text-[#57534E] hover:text-[#1C1917]'
                }`}
              >
                {t.home.allProvinces(ISLAND_ORDER.length)}
              </button>
              {PROVINCES.map((prov) => (
                <button
                  key={prov.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedProvince === prov.id}
                  onClick={() => setSelectedProvince(prov.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedProvince === prov.id
                      ? 'bg-[#FBF9F5] text-[#0F5257] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {t.provinces[prov.id].name}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {visibleIslands.map((id) => {
              const island = islandsMap[id];
              const freeCount = island.places.filter((p) => p.free).length;
              const paidCount = island.places.length - freeCount;
              return (
                <article
                  key={id}
                  className="group bg-[#FBF9F5] border border-[#E5DFD5] flex flex-col justify-between transition-colors hover:border-[#0F5257]"
                >
                  <div>
                    <div className="aspect-[16/10] overflow-hidden bg-[#E5DFD5]">
                      <ImageWithFallback
                        src={island.heroImage}
                        alt={island.heroAlt}
                        fallbackTitle={island.name}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-xs text-[#57534E]">
                        <span>{island.province}</span>
                        <span aria-hidden="true"> · </span>
                        <span>{island.bestSeason}</span>
                      </p>
                      <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-1.5">
                        {island.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                        {island.tagline}
                      </p>
                      <p className="mt-4 pt-4 border-t border-[#E5DFD5] text-xs text-[#57534E] tabular-nums">
                        {t.home.freeLabel(freeCount)}
                        <span aria-hidden="true"> · </span>
                        {t.home.paidLabel(paidCount)}
                        <span aria-hidden="true"> · </span>
                        {t.home.addressesLabel(island.accommodations.length)}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6">
                    <button
                      type="button"
                      onClick={() => onSelectIsland(id)}
                      className="w-full inline-flex items-center justify-between px-4 py-2.5 text-sm font-semibold text-[#FBF9F5] bg-[#0F5257] hover:bg-[#0B3D41] rounded-sm transition-colors cursor-pointer"
                    >
                      <span>{t.home.discoverCta(island.shortName)}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Public Holidays & Cultural Calendar */}
      <CalendarSection compact onViewAllPage={() => onNavigate('calendrier')} />

      {/* Editorial Feature Band on Kastom */}
      <section className="py-20 bg-[#F2EFE9] border-t border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] overflow-hidden bg-[#E5DFD5]">
              <ImageWithFallback
                src={SITE_MEDIA.kastomWeaving}
                alt={t.home.kastomCaption}
                fallbackTitle={t.home.kastomTitle}
                className="w-full h-full object-cover"
              />
            </div>
            <p className="text-xs font-serif italic text-[#57534E] mt-2.5">
              {t.home.kastomCaption}
            </p>
          </div>
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
              {t.home.kastomKicker}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#1C1917] mt-2">
              {t.home.kastomTitle}
            </h2>
            <p className="mt-4 text-[15px] leading-[1.8] text-[#44403C] max-w-2xl">
              {t.home.kastomBody}
            </p>
            <div className="mt-7 flex flex-wrap gap-6 text-sm font-medium text-[#0F5257]">
              <button
                type="button"
                onClick={() => onSelectIsland('mallicolo')}
                className="underline underline-offset-4 hover:text-[#0B3D41] cursor-pointer"
              >
                {t.home.linkMallicolo}
              </button>
              <button
                type="button"
                onClick={() => onSelectIsland('pentecote')}
                className="underline underline-offset-4 hover:text-[#0B3D41] cursor-pointer"
              >
                {t.home.linkPentecost}
              </button>
              <button
                type="button"
                onClick={() => onSelectIsland('tanna')}
                className="underline underline-offset-4 hover:text-[#0B3D41] cursor-pointer"
              >
                {t.home.linkTanna}
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
