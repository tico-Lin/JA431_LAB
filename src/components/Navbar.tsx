import { useState } from 'react';
import { ChevronDown, Globe, Menu, Moon, Search, Sun, X } from 'lucide-react';
import type { LanguageMode } from '../lib/contentParser';
import type { RoutePath } from '../lib/ja431Logic';

interface NavbarProps {
  currentPath: RoutePath;
  language: LanguageMode;
  onLanguageChange: (mode: LanguageMode) => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onNavigate: (href: string) => void;
}

const LANGUAGE_OPTIONS: { value: LanguageMode; label: string }[] = [
  { value: 'zh', label: '繁體中文' },
  { value: 'en', label: 'English' },
  { value: 'bilingual', label: '雙語 / Both' },
];

interface NavItem {
  path: RoutePath;
  zh: string;
  en: string;
}

const NAV_ITEMS: NavItem[] = [
  { path: '/', zh: '首頁', en: 'Home' },
  { path: '/research', zh: '機理診斷', en: 'Research' },
  { path: '/capabilities', zh: '儀器能力', en: 'Capabilities' },
  { path: '/publications', zh: '著作與履歷', en: 'Publications' },
  { path: '/collaborate', zh: '產學合作', en: 'Collaborate' },
  { path: '/join', zh: '加入實驗室', en: 'Join Us' },
];

export function Navbar({
  currentPath,
  language,
  onLanguageChange,
  isDark,
  onToggleTheme,
  onOpenSearch,
  onNavigate,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: RoutePath) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(`#${path}`);
  };

  const handleSkipToContent = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('main-content');
    target?.focus();
    target?.scrollIntoView({ behavior: 'auto', block: 'start' });
  };

  const brandLabel =
    language === 'en' ? 'JA431 Energy Materials Lab' : 'JA431 有機-無機儲能材料研究室';

  const formatNavLabel = (item: NavItem) => {
    if (language === 'zh') return item.zh;
    if (language === 'en') return item.en;
    return `${item.zh} ${item.en}`;
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95">
      <a
        href="#main-content"
        onClick={handleSkipToContent}
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-blue-700 focus:px-3 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        {language === 'en' ? 'Skip to main content' : '跳至主要內容'}
      </a>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="flex min-w-0 items-center gap-2.5 rounded-md xl:shrink-0"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-slate-900 font-mono text-[11px] font-semibold tracking-tight text-white dark:bg-blue-500"
          >
            431
          </span>
          <span className="truncate whitespace-nowrap text-sm font-bold tracking-tight text-slate-900 sm:text-[15px] dark:text-slate-100">
            {brandLabel}
          </span>
        </a>

        {/* Primary Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex">
          {NAV_ITEMS.map((item) => {
            const active = currentPath === item.path;
            return (
              <a
                key={item.path}
                href={`#${item.path}`}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, item.path)}
                className={`whitespace-nowrap shrink-0 border-b-2 py-1 text-[13px] font-semibold transition-colors ${
                  active
                    ? 'border-blue-600 text-blue-700 dark:border-cyan-400 dark:text-cyan-300'
                    : 'border-transparent text-slate-600 hover:border-slate-300 hover:text-slate-950 dark:text-slate-300 dark:hover:border-slate-700 dark:hover:text-white'
                }`}
              >
                {formatNavLabel(item)}
              </a>
            );
          })}
        </nav>

        {/* Utility controls */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label={language === 'en' ? 'Search site' : '搜尋全站'}
            className="inline-flex h-9 items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 text-xs font-medium text-slate-600 transition-colors hover:border-slate-300 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:border-slate-600 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <Search className="h-3.5 w-3.5" aria-hidden="true" />
            <kbd className="hidden rounded border border-slate-300 bg-white px-1 py-0.5 font-mono text-[10px] text-slate-500 xl:inline dark:border-slate-600 dark:bg-slate-950 dark:text-slate-300">
              ⌘K
            </kbd>
          </button>

          <div className="relative hidden items-center sm:flex">
            <Globe
              className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-slate-500 dark:text-slate-300"
              aria-hidden="true"
            />
            <label htmlFor="header-language-select" className="sr-only">
              Display language
            </label>
            <select
              id="header-language-select"
              value={language}
              onChange={(e) => onLanguageChange(e.target.value as LanguageMode)}
              className="h-9 cursor-pointer appearance-none rounded-md border border-slate-300 bg-white pl-7 pr-7 text-xs font-medium text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-700"
            >
              {LANGUAGE_OPTIONS.map((opt) => (
                <option
                  key={opt.value}
                  value={opt.value}
                  className="bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100"
                >
                  {opt.label}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-2 h-3.5 w-3.5 text-slate-500 dark:text-slate-300"
              aria-hidden="true"
            />
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            {isDark ? (
              <Sun className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Moon className="h-4 w-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? '關閉選單' : '開啟選單'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-panel"
            className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 lg:hidden dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile"
          className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden dark:border-slate-800 dark:bg-slate-950"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={`#${item.path}`}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, item.path)}
                  className={`rounded-md px-3 py-2.5 text-sm font-semibold ${
                    active
                      ? 'bg-blue-50 text-blue-700 dark:bg-cyan-950/50 dark:text-cyan-300'
                      : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                  }`}
                >
                  {language === 'en' ? item.en : language === 'zh' ? item.zh : `${item.zh} / ${item.en}`}
                </a>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-200 pt-3 sm:hidden dark:border-slate-800">
            <span className="text-xs font-medium text-slate-500 dark:text-slate-400">語言：</span>
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => onLanguageChange(opt.value)}
                aria-pressed={language === opt.value}
                className={`rounded-md px-2.5 py-1 text-xs font-medium ${
                  language === opt.value
                    ? 'bg-blue-600 text-white dark:bg-blue-500'
                    : 'border border-slate-300 bg-slate-50 text-slate-700 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
