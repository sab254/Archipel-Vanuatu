import { useMemo, useState } from 'react';
import type { CalendarCategory } from '../data/vanuatuData';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedCalendar } from '../i18n/localizedData';

interface CalendarSectionProps {
  compact?: boolean;
  onViewAllPage?: () => void;
}

export function CalendarSection({ compact = false, onViewAllPage }: CalendarSectionProps) {
  const { lang, t } = useLanguage();
  const events = useMemo(() => getLocalizedCalendar(lang), [lang]);

  const [selectedCategory, setSelectedCategory] = useState<'all' | CalendarCategory>('all');
  const [selectedMonth, setSelectedMonth] = useState<number | null>(null);

  const filterOptions: { id: 'all' | CalendarCategory; label: string }[] = [
    { id: 'all', label: t.calendar.filterAll },
    { id: 'ferie', label: t.calendar.filterHoliday },
    { id: 'nationale', label: t.calendar.filterNational },
    { id: 'tradition', label: t.calendar.filterTradition },
  ];

  const monthCounts = useMemo(() => {
    const counts = new Array(12).fill(0);
    for (const ev of events) {
      if (selectedCategory === 'all' || ev.category === selectedCategory) {
        counts[ev.month - 1] += 1;
      }
    }
    return counts;
  }, [events, selectedCategory]);

  const filteredEvents = useMemo(() => {
    return events.filter((ev) => {
      const catMatch = selectedCategory === 'all' || ev.category === selectedCategory;
      const monthMatch = selectedMonth === null || ev.month === selectedMonth;
      return catMatch && monthMatch;
    });
  }, [events, selectedCategory, selectedMonth]);

  const totalHolidays = useMemo(
    () => events.filter((e) => e.isPublicHoliday).length,
    [events]
  );

  return (
    <section
      id="calendrier-fetes"
      className={compact ? 'py-20 sm:py-24 border-t border-[#E5DFD5]' : 'py-12 sm:py-16'}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5DFD5]">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
              {t.calendar.kicker(totalHolidays)}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917] mt-2">
              {t.calendar.title}
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#57534E]">
              {t.calendar.subtitle}
            </p>
          </div>

          {onViewAllPage && (
            <button
              type="button"
              onClick={onViewAllPage}
              className="self-start lg:self-auto text-sm font-semibold text-[#0F5257] underline underline-offset-4 hover:text-[#0B3D41] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.calendar.openDedicatedPage}
            </button>
          )}
        </div>

        <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label={t.calendar.title}
            className="inline-flex flex-wrap items-center gap-1 p-1 bg-[#F2EFE9] rounded-sm self-start"
          >
            {filterOptions.map((opt) => {
              const active = selectedCategory === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(opt.id);
                    setSelectedMonth(null);
                  }}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#57534E] tabular-nums">
            {t.calendar.datesShown(filteredEvents.length)}{' '}
            {selectedMonth !== null
              ? t.calendar.inMonth(t.months[selectedMonth - 1])
              : t.calendar.fullYear}
            {selectedMonth !== null && (
              <>
                <span aria-hidden="true"> · </span>
                <button
                  type="button"
                  onClick={() => setSelectedMonth(null)}
                  className="text-[#0F5257] underline underline-offset-2 hover:text-[#0B3D41] cursor-pointer"
                >
                  {t.calendar.allYearBtn}
                </button>
              </>
            )}
          </p>
        </div>

        <div className="mt-6 grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-12 gap-1.5 pb-6 border-b border-[#E5DFD5]">
          {t.monthsShort.map((label, idx) => {
            const monthNum = idx + 1;
            const count = monthCounts[idx];
            const isSelected = selectedMonth === monthNum;
            return (
              <button
                key={label}
                type="button"
                disabled={count === 0}
                onClick={() =>
                  setSelectedMonth((prev) => (prev === monthNum ? null : monthNum))
                }
                aria-label={`${t.months[idx]} (${count})`}
                className={`py-2.5 px-2 text-center rounded-sm border transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                  isSelected
                    ? 'bg-[#0F5257] border-[#0F5257] text-[#FBF9F5]'
                    : 'bg-[#FBF9F5] border-[#E5DFD5] text-[#1C1917] hover:border-[#0F5257]/60'
                }`}
              >
                <span className="block text-xs font-semibold">{label}</span>
                <span
                  className={`block font-mono text-[10px] tabular-nums mt-0.5 ${
                    isSelected ? 'text-[#E6F0F0]' : 'text-[#57534E]'
                  }`}
                >
                  {count > 0 ? t.calendar.dateLabel(count) : '—'}
                </span>
              </button>
            );
          })}
        </div>

        {filteredEvents.length === 0 ? (
          <div className="py-12 text-center">
            <p className="font-serif text-lg text-[#1C1917]">{t.calendar.noEvents}</p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSelectedMonth(null);
              }}
              className="mt-3 text-sm font-semibold text-[#0F5257] underline underline-offset-4 cursor-pointer"
            >
              {t.calendar.resetFilters}
            </button>
          </div>
        ) : (
          <div className="divide-y divide-[#E5DFD5]">
            {filteredEvents.map((ev) => (
              <article
                key={ev.id}
                className="py-6 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
              >
                <div className="md:col-span-3">
                  <p className="font-mono text-sm font-medium text-[#1C1917] tabular-nums">
                    {ev.dateDisplay}
                  </p>
                  <p className="text-xs text-[#57534E] mt-1">
                    {ev.categoryLabel}
                    <span aria-hidden="true"> · </span>
                    {ev.isPublicHoliday
                      ? t.calendar.publicHolidayStatus
                      : t.calendar.customaryStatus}
                  </p>
                </div>

                <div className="md:col-span-6">
                  <h3 className="font-serif text-xl font-semibold text-[#1C1917]">
                    {ev.title}
                  </h3>
                  <p className="text-xs text-[#57534E] mt-1">
                    {ev.englishOrBislama && (
                      <>
                        <span>{ev.englishOrBislama}</span>
                        <span aria-hidden="true"> · </span>
                      </>
                    )}
                    <span>{ev.scope}</span>
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#44403C]">
                    {ev.description}
                  </p>
                </div>

                <div className="md:col-span-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#57534E]">
                    {t.calendar.travelTipLabel}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                    {ev.travelTip}
                  </p>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
