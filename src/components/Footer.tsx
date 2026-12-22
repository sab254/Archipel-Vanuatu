import type { IslandId, PageId } from '../data/vanuatuData';
import { useLanguage } from '../i18n/LanguageContext';
import { getLocalizedIslandsMap } from '../i18n/localizedData';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenDirectory: () => void;
}

const NORTH_CENTRE: IslandId[] = ['banks', 'santo', 'ambae', 'maewo', 'pentecote', 'mallicolo'];
const CENTRE_SOUTH: IslandId[] = ['ambrym', 'epi', 'port-vila', 'erromango', 'tanna', 'anatom'];

export function Footer({ onNavigate, onOpenDirectory }: FooterProps) {
  const { lang, t } = useLanguage();
  const islandsMap = getLocalizedIslandsMap(lang);

  return (
    <footer className="bg-[#F2EFE9] border-t border-[#E5DFD5] text-[#1C1917]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E5DFD5]">
          <div className="md:col-span-4">
            <p className="font-serif text-2xl font-semibold tracking-tight text-[#1C1917]">
              {t.brand}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[#57534E] max-w-sm">
              {t.footer.tagline}
            </p>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-semibold tracking-wider text-[#57534E] uppercase mb-4">
              {t.footer.northCentre}
            </p>
            <ul className="space-y-2 text-sm">
              {NORTH_CENTRE.map((id) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="text-[#1C1917] hover:text-[#0F5257] transition-colors cursor-pointer"
                  >
                    {islandsMap[id].shortName}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <p className="text-xs font-semibold tracking-wider text-[#57534E] uppercase mb-4">
              {t.footer.centreSouth}
            </p>
            <ul className="space-y-2 text-sm">
              {CENTRE_SOUTH.map((id) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(id)}
                    className="text-[#1C1917] hover:text-[#0F5257] transition-colors cursor-pointer"
                  >
                    {islandsMap[id].shortName}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-xs font-semibold tracking-wider text-[#57534E] uppercase mb-4">
              {t.footer.practical}
            </p>
            <dl className="space-y-2 text-sm text-[#57534E]">
              <div className="flex justify-between gap-4 border-b border-[#E5DFD5] pb-1.5">
                <dt>{t.footer.currency}</dt>
                <dd className="text-[#1C1917] font-mono text-xs tabular-nums">
                  {t.footer.currencyVal}
                </dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#E5DFD5] pb-1.5">
                <dt>{t.footer.dialCode}</dt>
                <dd className="text-[#1C1917] font-mono text-xs tabular-nums">+678</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-[#E5DFD5] pb-1.5">
                <dt>{t.footer.calendar}</dt>
                <dd>
                  <button
                    type="button"
                    onClick={() => onNavigate('calendrier')}
                    className="text-[#1C1917] underline underline-offset-4 decoration-[#0F5257]/50 hover:text-[#0F5257] transition-colors cursor-pointer"
                  >
                    {t.footer.holidaysLink}
                  </button>
                </dd>
              </div>
              <div className="flex justify-between gap-4 pt-1">
                <dt>{t.footer.bookings}</dt>
                <dd className="text-right">
                  <button
                    type="button"
                    onClick={onOpenDirectory}
                    className="text-[#1C1917] underline underline-offset-4 decoration-[#0F5257]/50 hover:text-[#0F5257] transition-colors cursor-pointer"
                  >
                    {t.footer.phoneOnly}
                  </button>
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#57534E]">
          <p>{t.footer.disclaimer}</p>
          <p className="whitespace-nowrap">
            © {new Date().getFullYear()} {t.brand}
            <span className="text-[#78716C]"> · Lala Bree</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
