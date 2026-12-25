import { ArrowRight } from 'lucide-react';
import type { LanguageMode } from '../lib/contentParser';
import compliance from '../data/compliance.json';

interface ResearchPageProps {
  language: LanguageMode;
  onNavigate: (href: string) => void;
}

export function ResearchPage({ language, onNavigate }: ResearchPageProps) {
  const isEn = language === 'en';
  const isBilingual = language === 'bilingual';

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl border-b border-slate-200 pb-8 dark:border-slate-800">
        <p className="font-mono text-xs font-semibold text-blue-700 uppercase dark:text-cyan-400">
          {isEn ? 'Diagnostic Case Studies' : '材料結構分析與電化學機理診斷'}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          {isEn ? 'Problem → Method → Output Cases' : '機理診斷案例（Problem → Method → Output）'}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {isEn
            ? 'Representative diagnostic workflows designed for corporate R&D, ITRI teams, and research peers evaluating early-stage energy storage materials.'
            : '面向企業研發、工研院與學術同行，呈現早期探索型儲能材料在結構演化、介面阻抗與製程耦合異常上的跨表徵診斷路徑。'}
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {compliance.diagnosticCases.map((c) => (
          <article
            key={c.id}
            className="flex flex-col rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70"
          >
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <span className="font-mono text-xs font-semibold text-blue-700 dark:text-cyan-400">
                  {c.code}
                </span>
                <h2 className="mt-1 text-xl font-bold text-slate-950 dark:text-white">
                  {isEn ? c.domainEn : c.domainZh}
                </h2>
                {isBilingual && (
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {c.domainEn}
                  </p>
                )}
              </div>
            </div>

            <dl className="mt-5 space-y-4 text-sm leading-relaxed">
              <div>
                <dt className="font-mono text-xs font-semibold tracking-wide text-slate-500 uppercase dark:text-slate-400">
                  Problem · 問題情境
                </dt>
                <dd className="mt-1 text-slate-700 dark:text-slate-200">
                  {isEn ? c.problemEn : c.problemZh}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs font-semibold tracking-wide text-blue-700 uppercase dark:text-cyan-400">
                  Method · 跨表徵診斷方法
                </dt>
                <dd className="mt-1 text-slate-700 dark:text-slate-200">
                  {isEn ? c.methodEn : c.methodZh}
                </dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-3.5 dark:bg-slate-950/70">
                <dt className="font-mono text-xs font-semibold tracking-wide text-emerald-700 uppercase dark:text-emerald-400">
                  Output · 交付診斷成果
                </dt>
                <dd className="mt-1 text-slate-700 dark:text-slate-200">
                  {isEn ? c.outputEn : c.outputZh}
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>

      <section className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center dark:border-slate-800 dark:bg-slate-900/50">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            {isEn ? 'Have a material anomaly to diagnose?' : '有類似的材料或電極失效問題需要釐清？'}
          </h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            {isEn ? compliance.piDirectFactEn : compliance.piDirectFactZh}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <a
            href="#/capabilities"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/capabilities');
            }}
            className="inline-flex items-center rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            {isEn ? 'View Instruments' : '查看直操儀器清單'}
          </a>
          <a
            href="#/collaborate"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('#/collaborate');
            }}
            className="inline-flex items-center gap-1.5 rounded-md bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800 dark:bg-blue-600"
          >
            <span>{isEn ? 'Start Inquiry' : '洽談合作流程'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
