import { useEffect, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import type { SelectedPublication } from '../lib/contentParser';

interface CitationModalProps {
  publication: SelectedPublication | null;
  onClose: () => void;
}

export function CitationModal({ publication, onClose }: CitationModalProps) {
  const [format, setFormat] = useState<'bibtex' | 'apa'>('bibtex');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!publication) return;
    setFormat('bibtex');
    setCopied(false);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [publication, onClose]);

  if (!publication) return null;

  const activeText = format === 'bibtex' ? publication.bibtex : publication.citationApa;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  const handleDownloadBib = () => {
    const blob = new Blob([publication.bibtex + '\n'], { type: 'application/x-bibtex;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${publication.id}.bib`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cite-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl rounded-md border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <h2
              id="cite-modal-title"
              className="font-serif text-lg font-bold text-slate-900 dark:text-white"
            >
              Cite Publication / 引用文獻
            </h2>
            <p className="mt-1 line-clamp-1 text-xs text-slate-500 dark:text-slate-400">
              {publication.title}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close citation modal"
            className="rounded-md p-1.5 text-slate-500 hover:bg-slate-100 hover:text-slate-900 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-5">
          <div role="tablist" aria-label="Citation format" className="mb-4 flex gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={format === 'bibtex'}
              onClick={() => {
                setFormat('bibtex');
                setCopied(false);
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                format === 'bibtex'
                  ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              BibTeX
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={format === 'apa'}
              onClick={() => {
                setFormat('apa');
                setCopied(false);
              }}
              className={`rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                format === 'apa'
                  ? 'bg-indigo-600 text-white dark:bg-indigo-500'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              APA
            </button>
          </div>

          <pre className="overflow-x-auto whitespace-pre-wrap rounded-md border border-slate-200 bg-slate-50 p-4 font-mono text-xs leading-relaxed text-slate-800 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200">
            <code>{activeText}</code>
          </pre>

          <div className="mt-5 flex flex-wrap items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={handleDownloadBib}
              className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Download .bib</span>
            </button>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-md bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copy Citation</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
