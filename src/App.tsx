import { useCallback, useEffect, useState } from 'react';
import { ISLAND_ORDER, type IslandId, type PageId } from './data/vanuatuData';
import { LanguageProvider } from './i18n/LanguageContext';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { IslandPage } from './components/IslandPage';
import { CalendarPage } from './components/CalendarPage';
import { AccommodationsDrawer } from './components/AccommodationsDrawer';
import { Footer } from './components/Footer';

const VALID_PAGES: PageId[] = ['accueil', 'calendrier', ...ISLAND_ORDER];

function isIslandPageId(page: PageId): page is IslandId {
  return ISLAND_ORDER.includes(page as IslandId);
}

function parseHash(): PageId {
  if (typeof window === 'undefined') return 'accueil';
  const raw = window.location.hash.replace(/^#/, '').toLowerCase();
  if (VALID_PAGES.includes(raw as PageId)) {
    return raw as PageId;
  }
  return 'accueil';
}

function AppShell() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => parseHash());
  const [drawerOpen, setDrawerOpen] = useState(false);

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const selectIsland = useCallback(
    (id: IslandId) => {
      navigate(id);
    },
    [navigate]
  );

  useEffect(() => {
    const onHashOrPop = () => {
      const raw = window.location.hash.replace(/^#/, '').toLowerCase();
      if (raw === '' || VALID_PAGES.includes(raw as PageId)) {
        setCurrentPage(parseHash());
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('popstate', onHashOrPop);
    window.addEventListener('hashchange', onHashOrPop);
    return () => {
      window.removeEventListener('popstate', onHashOrPop);
      window.removeEventListener('hashchange', onHashOrPop);
    };
  }, []);

  const initialDrawerIsland: IslandId | 'all' = isIslandPageId(currentPage)
    ? currentPage
    : 'all';

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <Header
        currentPage={currentPage}
        onNavigate={navigate}
        onOpenDirectory={() => setDrawerOpen(true)}
      />

      <div className="flex-1">
        {currentPage === 'accueil' && (
          <HomePage onNavigate={navigate} onSelectIsland={selectIsland} />
        )}
        {isIslandPageId(currentPage) && (
          <IslandPage
            key={currentPage}
            islandId={currentPage}
            onNavigate={navigate}
            onSelectIsland={selectIsland}
          />
        )}
        {currentPage === 'calendrier' && (
          <CalendarPage onNavigate={navigate} onSelectIsland={selectIsland} />
        )}
      </div>

      <Footer
        onNavigate={navigate}
        onOpenDirectory={() => setDrawerOpen(true)}
      />

      <AccommodationsDrawer
        open={drawerOpen}
        initialIsland={initialDrawerIsland}
        onClose={() => setDrawerOpen(false)}
        onSelectIslandPage={selectIsland}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppShell />
    </LanguageProvider>
  );
}
