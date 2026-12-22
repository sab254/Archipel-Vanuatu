import { useEffect, useMemo, useState } from 'react';
import { X } from 'lucide-react';
import {
  ISLAND_ORDER,
  PROVINCES,
  type AccommodationType,
  type IslandId,
} from '../data/vanuatuData';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedIslandsMap } from '../i18n/localizedData';
import { PhoneAction } from './PhoneAction';

interface AccommodationsDrawerProps {
  open: boolean;
  initialIsland?: IslandId | 'all';
  onClose: () => void;
  onSelectIslandPage: (id: IslandId) => void;
}

const TYPE_OPTIONS: ('all' | AccommodationType)[] = ['all', 'Hôtel', 'Bungalow', 'Hostel'];

export function AccommodationsDrawer({
  open,
  initialIsland = 'all',
  onClose,
  onSelectIslandPage,
}: AccommodationsDrawerProps) {
  const { lang, t } = useLanguage();
  const islandsMap = useMemo(() => getLocalizedIslandsMap(lang), [lang]);
  const allAccommodations = useMemo(
    () => ISLAND_ORDER.flatMap((id) => islandsMap[id].accommodations),
    [islandsMap]
  );

  const [islandFilter, setIslandFilter] = useState<'all' | IslandId>(initialIsland);
  const [typeFilter, setTypeFilter] = useState<'all' | AccommodationType>('all');

  useEffect(() => {
    setIslandFilter(initialIsland);
  }, [initialIsland, open]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [open, onClose]);

  const filtered = useMemo(() => {
    return allAccommodations.filter((acc) => {
      const okIsland = islandFilter === 'all' || acc.islandId === islandFilter;
      const okType = typeFilter === 'all' || acc.type === typeFilter;
      return okIsland && okType;
    });
  }, [allAccommodations, islandFilter, typeFilter]);

  const translateType = (type: 'all' | AccommodationType) => {
    if (type === 'all') return t.drawer.allTypes;
    if (type === 'Hôtel') return t.island.types.hotel;
    if (type === 'Bungalow') return t.island.types.bungalow;
    return t.island.types.hostel;
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1C1917]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-hebergements-title"
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-2xl bg-[#FBF9F5] h-full flex flex-col border-l border-[#E5DFD5] shadow-2xl">
        <div className="px-6 py-5 border-b border-[#E5DFD5] flex items-start justify-between gap-4 shrink-0">
          <div>
            <p className="text-xs font-medium tracking-wider uppercase text-[#57534E]">
              {t.drawer.kicker}
            </p>
            <h2
              id="drawer-hebergements-title"
              className="font-serif text-2xl font-semibold text-[#1C1917] mt-1"
            >
              {t.drawer.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.drawer.closeAria}
            className="w-10 h-10 inline-flex items-center justify-center rounded-sm text-[#1C1917] hover:bg-[#F2EFE9] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-4 bg-[#F2EFE9] border-b border-[#E5DFD5] space-y-3 shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <label
              htmlFor="drawer-island-filter"
              className="text-xs font-semibold text-[#57534E] whitespace-nowrap shrink-0"
            >
              {t.drawer.islandLabel}
            </label>
            <select
              id="drawer-island-filter"
              value={islandFilter}
              onChange={(e) => setIslandFilter(e.target.value as 'all' | IslandId)}
              className="flex-1 bg-[#FBF9F5] border border-[#D6CFC2] rounded-sm px-3 py-2 text-sm font-medium text-[#1C1917] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5257] cursor-pointer"
            >
              <option value="all">{t.drawer.allIslands(ISLAND_ORDER.length)}</option>
              {PROVINCES.map((prov) => {
                const pLoc = t.provinces[prov.id];
                return (
                  <optgroup key={prov.id} label={`${pLoc.name} (${pLoc.region})`}>
                    {ISLAND_ORDER.filter((id) => islandsMap[id].provinceId === prov.id).map(
                      (id) => (
                        <option key={id} value={id}>
                          {islandsMap[id].name}
                        </option>
                      )
                    )}
                  </optgroup>
                );
              })}
            </select>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {TYPE_OPTIONS.map((typeKey) => (
                <button
                  key={typeKey}
                  type="button"
                  onClick={() => setTypeFilter(typeKey)}
                  className={`px-3 py-1 text-xs font-medium rounded-sm border transition-colors cursor-pointer ${
                    typeFilter === typeKey
                      ? 'border-[#1C1917] bg-[#1C1917] text-[#FBF9F5]'
                      : 'border-[#D6CFC2] bg-transparent text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {translateType(typeKey)}
                </button>
              ))}
            </div>
            <span className="text-xs text-[#57534E] tabular-nums">
              {t.drawer.addressesCount(filtered.length)}
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#E5DFD5]">
          {filtered.length === 0 ? (
            <p className="py-12 text-center text-sm text-[#57534E]">{t.drawer.empty}</p>
          ) : (
            filtered.map((acc) => (
              <article key={acc.id} className="py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="text-xs text-[#57534E]">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectIslandPage(acc.islandId);
                        }}
                        className="font-medium text-[#0F5257] hover:underline cursor-pointer"
                      >
                        {islandsMap[acc.islandId].shortName}
                      </button>
                      <span aria-hidden="true"> · </span>
                      <span>{translateType(acc.type)}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{acc.area}</span>
                    </p>
                    <h3 className="font-serif text-xl font-semibold text-[#1C1917] mt-1">
                      {acc.name}
                    </h3>
                  </div>

                  <div className="text-left sm:text-right shrink-0">
                    <p className="font-mono text-sm font-medium text-[#1C1917] tabular-nums">
                      {acc.pricePerNightVt}
                    </p>
                    <p className="text-xs text-[#57534E] tabular-nums">
                      ≈ {acc.pricePerNightEur} / {t.island.perNight}
                    </p>
                  </div>
                </div>

                <p className="mt-2.5 text-sm leading-relaxed text-[#44403C]">
                  {acc.description}
                </p>

                <PhoneAction
                  phone={acc.phone}
                  hotelName={acc.name}
                  receptionHours={acc.receptionHours}
                />
              </article>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
