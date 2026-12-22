import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe, Menu, X } from 'lucide-react';
import {
  ISLAND_ORDER,
  PROVINCES,
  type IslandId,
  type PageId,
} from '../data/vanuatuData';
import { useLanguage } from '../i18n/LanguageContext';
import { LANGUAGE_OPTIONS, type LangCode } from '../i18n/ui';
import { getLocalizedIslandsMap } from '../i18n/localizedData';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenDirectory: () => void;
}

export function Header({ currentPage, onNavigate, onOpenDirectory }: HeaderProps) {
  const { lang, setLang, t } = useLanguage();
  const islandsMap = getLocalizedIslandsMap(lang);

  const [mobileOpen, setMobileOpen] = useState(false);
  const [islandsMenuOpen, setIslandsMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [mobileIslandsOpen, setMobileIslandsOpen] = useState(true);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const langRef = useRef<HTMLDivElement>(null);

  const isIslandPage = ISLAND_ORDER.includes(currentPage as IslandId);
  const currentLangOption =
    LANGUAGE_OPTIONS.find((opt) => opt.code === lang) || LANGUAGE_OPTIONS[0];

  const handleNavClick = (id: PageId) => {
    onNavigate(id);
    setMobileOpen(false);
    setIslandsMenuOpen(false);
    setLangMenuOpen(false);
  };

  const handleSelectLang = (next: LangCode) => {
    setLang(next);
    setLangMenuOpen(false);
  };

  const handleViewAllIslands = () => {
    setIslandsMenuOpen(false);
    setMobileOpen(false);
    if (currentPage !== 'accueil') {
      onNavigate('accueil');
      window.setTimeout(() => {
        document.getElementById('les-iles')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    } else {
      document.getElementById('les-iles')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (!islandsMenuOpen && !langMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIslandsMenuOpen(false);
      }
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIslandsMenuOpen(false);
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [islandsMenuOpen, langMenuOpen]);

  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#E5DFD5]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('accueil')}
          className="font-serif text-lg sm:text-[21px] font-semibold tracking-tight text-[#1C1917] hover:text-[#0F5257] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5257] rounded-sm"
        >
          {t.brand}
        </button>

        {/* Zone 2: Clean nav links + Language selector inside nav */}
        <nav
          aria-label="Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          <button
            type="button"
            onClick={() => handleNavClick('accueil')}
            className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5257] rounded-sm ${
              currentPage === 'accueil'
                ? 'text-[#1C1917]'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            {t.nav.home}
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#0F5257] transition-opacity duration-200 ${
                currentPage === 'accueil' ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('calendrier')}
            className={`relative py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5257] rounded-sm ${
              currentPage === 'calendrier'
                ? 'text-[#1C1917]'
                : 'text-[#57534E] hover:text-[#1C1917]'
            }`}
          >
            {t.nav.calendar}
            <span
              aria-hidden="true"
              className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#0F5257] transition-opacity duration-200 ${
                currentPage === 'calendrier' ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </button>

          {/* Îles Mega-Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setLangMenuOpen(false);
                setIslandsMenuOpen((prev) => !prev);
              }}
              aria-expanded={islandsMenuOpen}
              aria-haspopup="menu"
              className={`relative py-1 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5257] rounded-sm ${
                isIslandPage || islandsMenuOpen
                  ? 'text-[#1C1917]'
                  : 'text-[#57534E] hover:text-[#1C1917]'
              }`}
            >
              <span>
                {t.nav.islands}
                {isIslandPage ? ` · ${islandsMap[currentPage as IslandId].shortName}` : ''}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  islandsMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#0F5257] transition-opacity duration-200 ${
                  isIslandPage ? 'opacity-100' : 'opacity-0'
                }`}
              />
            </button>

            {islandsMenuOpen && (
              <div
                role="menu"
                aria-label={t.nav.chooseIsland}
                className="absolute left-1/2 -translate-x-1/2 top-full mt-3 w-[640px] max-w-[calc(100vw-2rem)] bg-[#FBF9F5] border border-[#E5DFD5] shadow-xl rounded-sm p-5 z-50"
              >
                <div className="flex items-center justify-between gap-4 pb-3 mb-4 border-b border-[#E5DFD5]">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#57534E]">
                    {t.nav.allMajorIslands(ISLAND_ORDER.length)}
                  </p>
                  <button
                    type="button"
                    role="menuitem"
                    onClick={handleViewAllIslands}
                    className="text-xs font-semibold text-[#0F5257] hover:text-[#0B3D41] whitespace-nowrap cursor-pointer"
                  >
                    {t.nav.viewMapAndList}
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-x-6 gap-y-5">
                  {PROVINCES.map((prov) => {
                    const pLoc = t.provinces[prov.id];
                    const provIslands = ISLAND_ORDER.filter(
                      (id) => islandsMap[id].provinceId === prov.id
                    );
                    return (
                      <div key={prov.id}>
                        <p className="text-[11px] font-medium text-[#57534E] pb-1.5 mb-1.5 border-b border-[#F2EFE9]">
                          {pLoc.name} · <span className="font-normal">{pLoc.region}</span>
                        </p>
                        <ul className="space-y-0.5">
                          {provIslands.map((id) => {
                            const island = islandsMap[id];
                            const active = currentPage === id;
                            return (
                              <li key={id}>
                                <button
                                  type="button"
                                  role="menuitem"
                                  onClick={() => handleNavClick(id)}
                                  className={`w-full text-left px-2 py-1.5 rounded-sm transition-colors cursor-pointer ${
                                    active
                                      ? 'bg-[#E6F0F0] text-[#0F5257]'
                                      : 'text-[#1C1917] hover:bg-[#F2EFE9]'
                                  }`}
                                >
                                  <span className="block font-serif text-sm font-semibold leading-tight">
                                    {island.shortName}
                                  </span>
                                  <span className="block text-[11px] text-[#57534E] truncate">
                                    {island.mainHub.split('·')[0].trim()}
                                  </span>
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Language Dropdown */}
          <div ref={langRef} className="relative">
            <button
              type="button"
              onClick={() => {
                setIslandsMenuOpen(false);
                setLangMenuOpen((prev) => !prev);
              }}
              aria-expanded={langMenuOpen}
              aria-haspopup="menu"
              aria-label={t.nav.languageLabel}
              className="py-1 inline-flex items-center gap-1.5 text-sm font-medium text-[#57534E] hover:text-[#1C1917] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F5257] rounded-sm"
            >
              <Globe className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{currentLangOption.shortLabel}</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-200 ${
                  langMenuOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {langMenuOpen && (
              <div
                role="menu"
                aria-label={t.nav.languageLabel}
                className="absolute right-0 top-full mt-3 w-52 bg-[#FBF9F5] border border-[#E5DFD5] shadow-lg rounded-sm py-1.5 z-50"
              >
                <p className="px-3.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[#57534E]">
                  {t.nav.languageLabel}
                </p>
                {LANGUAGE_OPTIONS.map((opt) => {
                  const active = opt.code === lang;
                  return (
                    <button
                      key={opt.code}
                      type="button"
                      role="menuitem"
                      onClick={() => handleSelectLang(opt.code)}
                      className={`w-full text-left px-3.5 py-2 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#E6F0F0] text-[#0F5257]'
                          : 'text-[#1C1917] hover:bg-[#F2EFE9]'
                      }`}
                    >
                      <div>
                        <span className="block text-sm font-semibold leading-tight">
                          {opt.label}
                        </span>
                        <span className="block text-[11px] text-[#57534E]">
                          {opt.nativeNote}
                        </span>
                      </div>
                      {active && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenDirectory}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-semibold tracking-wide text-[#FBF9F5] bg-[#0F5257] hover:bg-[#0B3D41] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0F5257]"
          >
            {t.nav.accommodations}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#1C1917] hover:bg-[#F2EFE9] rounded-sm transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FBF9F5] border-t border-[#E5DFD5] px-5 py-4 max-h-[82vh] overflow-y-auto space-y-2">
          {/* Mobile Language Selector */}
          <div className="pb-3 mb-2 border-b border-[#E5DFD5]">
            <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[#57534E] mb-2">
              {t.nav.languageLabel}
            </p>
            <div className="grid grid-cols-3 gap-1.5">
              {LANGUAGE_OPTIONS.map((opt) => (
                <button
                  key={opt.code}
                  type="button"
                  onClick={() => handleSelectLang(opt.code)}
                  className={`py-2 px-2 text-xs font-semibold rounded-sm border transition-colors cursor-pointer ${
                    opt.code === lang
                      ? 'bg-[#0F5257] border-[#0F5257] text-[#FBF9F5]'
                      : 'bg-[#F2EFE9] border-[#E5DFD5] text-[#1C1917]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => handleNavClick('accueil')}
            className={`w-full text-left py-2.5 px-2 text-base font-medium rounded-sm transition-colors flex items-center justify-between cursor-pointer ${
              currentPage === 'accueil'
                ? 'bg-[#F2EFE9] text-[#0F5257]'
                : 'text-[#1C1917] hover:bg-[#F2EFE9]'
            }`}
          >
            <span>{t.nav.home}</span>
            {currentPage === 'accueil' && (
              <span className="text-xs font-sans text-[#0F5257]">{t.nav.active}</span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNavClick('calendrier')}
            className={`w-full text-left py-2.5 px-2 text-base font-medium rounded-sm transition-colors flex items-center justify-between cursor-pointer ${
              currentPage === 'calendrier'
                ? 'bg-[#F2EFE9] text-[#0F5257]'
                : 'text-[#1C1917] hover:bg-[#F2EFE9]'
            }`}
          >
            <span>{t.nav.calendar}</span>
            {currentPage === 'calendrier' && (
              <span className="text-xs font-sans text-[#0F5257]">{t.nav.active}</span>
            )}
          </button>

          <div>
            <button
              type="button"
              onClick={() => setMobileIslandsOpen((prev) => !prev)}
              aria-expanded={mobileIslandsOpen}
              className={`w-full text-left py-2.5 px-2 text-base font-medium rounded-sm transition-colors flex items-center justify-between cursor-pointer ${
                isIslandPage ? 'text-[#0F5257]' : 'text-[#1C1917] hover:bg-[#F2EFE9]'
              }`}
            >
              <span>
                {t.nav.islands} ({ISLAND_ORDER.length})
              </span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${
                  mobileIslandsOpen ? 'rotate-180' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            {mobileIslandsOpen && (
              <div className="mt-1 ml-3 pl-3 border-l border-[#E5DFD5] space-y-3 py-1">
                {PROVINCES.map((prov) => {
                  const pLoc = t.provinces[prov.id];
                  const provIslands = ISLAND_ORDER.filter(
                    (id) => islandsMap[id].provinceId === prov.id
                  );
                  return (
                    <div key={prov.id}>
                      <p className="px-2 text-[11px] font-semibold uppercase tracking-wider text-[#57534E]">
                        {pLoc.name}
                      </p>
                      <div className="mt-1 space-y-0.5">
                        {provIslands.map((id) => {
                          const island = islandsMap[id];
                          const active = currentPage === id;
                          return (
                            <button
                              key={id}
                              type="button"
                              onClick={() => handleNavClick(id)}
                              className={`w-full text-left py-1.5 px-2 text-sm rounded-sm transition-colors flex items-center justify-between cursor-pointer ${
                                active
                                  ? 'bg-[#F2EFE9] text-[#0F5257] font-semibold'
                                  : 'text-[#44403C] hover:bg-[#F2EFE9]'
                              }`}
                            >
                              <span>{island.name}</span>
                              {active && (
                                <span className="text-[11px] font-sans text-[#0F5257]">
                                  {t.nav.active}
                                </span>
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          <div className="pt-3 mt-2 border-t border-[#E5DFD5]">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenDirectory();
              }}
              className="w-full py-2.5 px-4 text-sm font-semibold text-[#FBF9F5] bg-[#0F5257] hover:bg-[#0B3D41] rounded-sm transition-colors cursor-pointer"
            >
              {t.nav.accommodationsDirectory}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
