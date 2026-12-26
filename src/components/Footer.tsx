import { ExternalLink, FileDown } from 'lucide-react';
import type { LanguageMode } from '../lib/contentParser';
import type { FusedJa431Data } from '../lib/ja431Logic';
import compliance from '../data/compliance.json';

interface FooterProps {
  ja431: FusedJa431Data;
  language: LanguageMode;
  onLanguageChange: (mode: LanguageMode) => void;
  dmUrl: string;
}

export function Footer({ ja431, language, onLanguageChange, dmUrl }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 bg-white py-10 dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-bold text-slate-900 dark:text-slate-100">
            {language === 'en'
              ? 'Organic-Inorganic Energy Storage Materials Lab (JA431)'
              : '靜宜大學應用化學系 JA431 有機-無機儲能材料研究室'}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            © {new Date().getFullYear()} Providence University · Department of Applied Chemistry ·{' '}
            {compliance.contactEmail} · {compliance.contactPhone}
          </p>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-slate-400">
            <a
              href={ja431.departmentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-blue-700 dark:hover:text-cyan-400"
            >
              <span>{language === 'en' ? 'PU Dept. of Applied Chemistry' : '靜宜大學應用化學系官網'}</span>
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={dmUrl}
              download={compliance.dmFileName}
              className="inline-flex items-center gap-1 hover:text-blue-700 dark:hover:text-cyan-400"
            >
              <FileDown className="h-3 w-3" aria-hidden="true" />
              <span>{language === 'en' ? 'Collaboration DM (A4 PDF)' : '下載合作簡章 (A4 PDF)'}</span>
            </a>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
          <span>Language:</span>
          {(['zh', 'en', 'bilingual'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => onLanguageChange(mode)}
              aria-pressed={language === mode}
              className={`rounded px-2.5 py-1 font-medium transition-colors ${
                language === mode
                  ? 'bg-blue-50 text-blue-700 dark:bg-cyan-950 dark:text-cyan-300'
                  : 'hover:bg-slate-100 hover:text-slate-900 dark:hover:bg-slate-800 dark:hover:text-white'
              }`}
            >
              {mode === 'zh' ? '繁中' : mode === 'en' ? 'EN' : '雙語'}
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
