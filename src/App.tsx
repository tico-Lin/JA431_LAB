import { useCallback, useEffect, useState } from 'react';
import { ja431Data, siteData } from './lib/siteData';
import type { LanguageMode, SelectedPublication } from './lib/contentParser';
import { parseHashRoute, type RoutePath } from './lib/ja431Logic';
import { Navbar } from './components/Navbar';
import { HomePage } from './components/HomePage';
import { ResearchPage } from './components/ResearchPage';
import { CapabilitiesPage } from './components/CapabilitiesPage';
import { PublicationsPage } from './components/PublicationsPage';
import { CollaboratePage } from './components/CollaboratePage';
import { JoinPage } from './components/JoinPage';
import { CitationModal } from './components/CitationModal';
import { SearchModal } from './components/SearchModal';
import { Footer } from './components/Footer';
import compliance from './data/compliance.json';

function getInitialDarkMode(): boolean {
  if (typeof window === 'undefined') return false;
  const saved = window.localStorage.getItem('lab-theme');
  if (saved === 'dark') return true;
  if (saved === 'light') return false;
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
}

const ROUTE_TITLES: Record<RoutePath, { zh: string; en: string }> = {
  '/': {
    zh: 'JA431 有機-無機儲能材料研究室｜靜宜大學應用化學系',
    en: 'JA431 Organic-Inorganic Energy Storage Materials Lab | Providence University',
  },
  '/research': {
    zh: '代表性研究與分析實例｜JA431 儲能材料研究室',
    en: 'Selected Research & Analysis Cases | JA431 Lab',
  },
  '/capabilities': {
    zh: '可使用之儀器｜JA431 儲能材料研究室',
    en: 'Available Instruments & Analytical Capabilities | JA431 Lab',
  },
  '/publications': {
    zh: '著作、專利與 PI 履歷｜JA431 儲能材料研究室',
    en: 'Publications & PI Profile | JA431 Lab',
  },
  '/collaborate': {
    zh: '產學合作與委託研究｜JA431 儲能材料研究室',
    en: 'Industry-Academia Collaboration & Sponsored Research | JA431 Lab',
  },
  '/join': {
    zh: '加入實驗室｜JA431 儲能材料研究室',
    en: 'Join Us | JA431 Lab',
  },
};

export function App() {
  const [route, setRoute] = useState(() =>
    typeof window !== 'undefined' ? parseHashRoute(window.location.hash) : parseHashRoute('#/'),
  );
  const [language, setLanguage] = useState<LanguageMode>('zh');
  const [isDark, setIsDark] = useState<boolean>(getInitialDarkMode);
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [citingPub, setCitingPub] = useState<SelectedPublication | null>(null);

  const dmUrl = `${import.meta.env.BASE_URL}dm/${compliance.dmFileName}`;

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
      window.localStorage.setItem('lab-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
      window.localStorage.setItem('lab-theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.lang = language === 'en' ? 'en' : 'zh-Hant';
    const titles = ROUTE_TITLES[route.path];
    document.title = language === 'en' ? titles.en : titles.zh;
  }, [route.path, language]);

  useEffect(() => {
    const syncRoute = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', syncRoute);
    return () => window.removeEventListener('hashchange', syncRoute);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleNavigate = useCallback((href: string) => {
    const normalizedHash = href.startsWith('#')
      ? href
      : href.startsWith('/')
        ? `#${href}`
        : `#/${href}`;
    if (window.location.hash !== normalizedHash) {
      window.location.hash = normalizedHash;
    } else {
      setRoute(parseHashRoute(normalizedHash));
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const pubTabParam = route.query.get('tab');
  const initialPubTab =
    pubTabParam === 'projects' || pubTabParam === 'conferences' || pubTabParam === 'patents'
      ? pubTabParam
      : 'publications';

  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900 transition-colors dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        currentPath={route.path}
        language={language}
        onLanguageChange={setLanguage}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        onOpenSearch={() => setSearchOpen(true)}
        onNavigate={handleNavigate}
      />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {route.path === '/research' ? (
          <ResearchPage language={language} onNavigate={handleNavigate} />
        ) : route.path === '/capabilities' ? (
          <CapabilitiesPage ja431={ja431Data} language={language} onNavigate={handleNavigate} />
        ) : route.path === '/publications' ? (
          <PublicationsPage
            title={siteData.publicationsTitle}
            summary={siteData.publicationsSummary}
            profile={siteData.profile}
            publications={siteData.publications}
            projectsAndPatents={siteData.projectsAndPatents}
            ja431={ja431Data}
            initialTab={initialPubTab}
            language={language}
            onCite={setCitingPub}
          />
        ) : route.path === '/collaborate' ? (
          <CollaboratePage language={language} dmUrl={dmUrl} />
        ) : route.path === '/join' ? (
          <JoinPage language={language} />
        ) : (
          <HomePage language={language} onNavigate={handleNavigate} dmUrl={dmUrl} />
        )}
      </main>

      <Footer
        ja431={ja431Data}
        language={language}
        onLanguageChange={setLanguage}
        dmUrl={dmUrl}
      />

      <SearchModal
        open={searchOpen}
        data={siteData}
        ja431={ja431Data}
        onClose={() => setSearchOpen(false)}
        onNavigate={handleNavigate}
      />

      <CitationModal publication={citingPub} onClose={() => setCitingPub(null)} />
    </div>
  );
}

export default App;
