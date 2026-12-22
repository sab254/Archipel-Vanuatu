import { ArrowLeft } from 'lucide-react';
import type { IslandId, PageId } from '../data/vanuatuData';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedIslandsMap } from '../i18n/localizedData';
import { CalendarSection } from './CalendarSection';

interface CalendarPageProps {
  onNavigate: (page: PageId) => void;
  onSelectIsland: (id: IslandId) => void;
}

export function CalendarPage({ onNavigate, onSelectIsland }: CalendarPageProps) {
  const { lang, t } = useLanguage();
  const islandsMap = getLocalizedIslandsMap(lang);

  return (
    <main>
      <section className="bg-[#F2EFE9] border-b border-[#E5DFD5] py-14 sm:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <button
            type="button"
            onClick={() => onNavigate('accueil')}
            className="inline-flex items-center gap-2 text-xs font-medium text-[#57534E] hover:text-[#1C1917] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
            {t.calendar.backHome}
          </button>

          <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
            {t.calendar.pageKicker}
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-[#1C1917] mt-2 max-w-3xl">
            {t.calendar.pageTitle}
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#57534E] max-w-2xl">
            {t.calendar.pageSubtitle}
          </p>
        </div>
      </section>

      <CalendarSection />

      <section className="py-16 bg-[#F2EFE9] border-t border-[#E5DFD5]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
            {t.calendar.seasonsTitle}
          </h2>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8">
            <article className="bg-[#FBF9F5] border border-[#E5DFD5] p-6 sm:p-8">
              <p className="font-mono text-xs text-[#0F5257] uppercase tracking-wider">
                {t.calendar.dryPeriod}
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-2">
                {t.calendar.dryTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                {t.calendar.dryBodyBefore}
                <button
                  type="button"
                  onClick={() => onSelectIsland('santo')}
                  className="text-[#0F5257] font-medium underline underline-offset-2 cursor-pointer"
                >
                  {islandsMap.santo.name}
                </button>
                {t.calendar.dryBodyMid}
                <button
                  type="button"
                  onClick={() => onSelectIsland('port-vila')}
                  className="text-[#0F5257] font-medium underline underline-offset-2 cursor-pointer"
                >
                  {islandsMap['port-vila'].shortName}
                </button>
                {t.calendar.dryBodyAfter}
              </p>
            </article>

            <article className="bg-[#FBF9F5] border border-[#E5DFD5] p-6 sm:p-8">
              <p className="font-mono text-xs text-[#8C3B2B] uppercase tracking-wider">
                {t.calendar.wetPeriod}
              </p>
              <h3 className="font-serif text-2xl font-semibold text-[#1C1917] mt-2">
                {t.calendar.wetTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
                {t.calendar.wetBodyBefore}
                <button
                  type="button"
                  onClick={() => onSelectIsland('pentecote')}
                  className="text-[#0F5257] font-medium underline underline-offset-2 cursor-pointer"
                >
                  {`Nagol · ${islandsMap.pentecote.shortName}`}
                </button>
                {t.calendar.wetBodyAfter}
              </p>
            </article>
          </div>

          <p className="mt-8 text-xs text-[#57534E] max-w-3xl leading-relaxed">
            {t.calendar.movableNote}
          </p>
        </div>
      </section>
    </main>
  );
}
