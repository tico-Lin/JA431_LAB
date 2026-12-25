import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { searchSiteContent, type SearchResult, type SiteData } from '../lib/contentParser';
import { searchFusedContent, type FusedJa431Data } from '../lib/ja431Logic';

interface SearchModalProps {
  open: boolean;
  data: SiteData;
  ja431: FusedJa431Data;
  onClose: () => void;
  onNavigate: (href: string) => void;
}

const SUGGESTED_QUERIES = ['SP-50e', 'TM4000', 'XRD', 'MoO3', '高熵', 'EIS'];

const CATEGORY_LABELS: Record<SearchResult['category'], string> = {
  publication: '著作與論文 / Publication',
  project: '研究計畫 / Project',
  patent: '發明專利 / Patent',
  expertise: '儀器與技術 / Capability',
  profile: '簡介 / Profile',
};

export function SearchModal({ open, data, ja431, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const results = useMemo(
    () => searchFusedContent(query, data, ja431, searchSiteContent),
    [query, data, ja431],
  );

  if (!open) return null;

  const handleSelect = (href: string) => {
    onClose();
    setQuery('');
    onNavigate(href);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="搜尋 JA431 網站"
      className="fixed inset-0 z-50 flex items-start justify-center bg-slate-950/60 p-4 pt-16 backdrop-blur-xs sm:pt-24"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center gap-3 border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
          <Search className="h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
          <label htmlFor="site-search-input" className="sr-only">
            搜尋儀器、研究論文、計畫與專利
          </label>
          <input
            ref={inputRef}
            id="site-search-input"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜尋儀器型號、論文、計畫或專利（如 SP-50e、TM4000、MoO3）..."
            className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-slate-100"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉搜尋"
            className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-4">
          {!query.trim() ? (
            <div>
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                推薦關鍵字 / Suggested Topics
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {SUGGESTED_QUERIES.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-cyan-500 dark:hover:bg-cyan-950/50"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length === 0 ? (
            <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
              找不到符合「{query}」的內容。 / No matching results.
            </p>
          ) : (
            <ul className="space-y-1.5" aria-label="Search results">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.href)}
                    className="group flex w-full items-start justify-between gap-4 rounded-md border border-transparent p-3 text-left transition-colors hover:border-slate-200 hover:bg-slate-50 dark:hover:border-slate-800 dark:hover:bg-slate-800/70"
                  >
                    <div className="min-w-0">
                      <span className="text-[11px] font-semibold text-blue-700 dark:text-cyan-400">
                        {CATEGORY_LABELS[item.category]}
                      </span>
                      <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                        {item.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                        {item.snippet}
                      </p>
                    </div>
                    <ArrowRight
                      className="mt-1 h-4 w-4 shrink-0 text-slate-400 group-hover:text-blue-600 dark:group-hover:text-cyan-400"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
