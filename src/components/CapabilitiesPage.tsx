import { ArrowRight } from 'lucide-react';
import type { LanguageMode } from '../lib/contentParser';
import type { FusedJa431Data } from '../lib/ja431Logic';
import compliance from '../data/compliance.json';

interface CapabilitiesPageProps {
  ja431: FusedJa431Data;
  language: LanguageMode;
  onNavigate: (href: string) => void;
}

export function CapabilitiesPage({ ja431, language, onNavigate }: CapabilitiesPageProps) {
  const isEn = language === 'en';
  const isBilingual = language === 'bilingual';

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold text-blue-700 uppercase dark:text-cyan-400">
            {isEn ? 'Two-Tier Direct-Access Hardware' : '2 層直操硬體清單'}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            {isEn ? 'Instrumentation & Analytical Capabilities' : '直操儀器設備與分析能力'}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {isEn
              ? 'All listed instruments are directly operated within JA431 Lab or Providence University Department of Applied Chemistry. No public unit prices are posted; all projects are quoted via PU Office of R&D.'
              : `${compliance.pricingPolicyZh} ${compliance.piDirectFactZh}`}
          </p>
        </div>

        <a
          href="#/collaborate"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#/collaborate');
          }}
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-md bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600"
        >
          <span>{isEn ? 'Collaboration & Quotation Process' : '了解簽約與專案報價流程'}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </header>

      {/* Strict 2-Tier Direct-Access Hardware Tables */}
      <div className="mt-10 space-y-10">
        {ja431.hardwareTiers.map((tier) => (
          <section key={tier.id} className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
            <div className="flex flex-col gap-1 border-b border-slate-100 pb-4 sm:flex-row sm:items-baseline sm:justify-between dark:border-slate-800">
              <div>
                <span className="font-mono text-xs font-semibold text-blue-700 uppercase dark:text-cyan-400">
                  TIER {tier.tier}
                </span>
                <h2 className="mt-1 text-xl font-bold text-slate-950 dark:text-white">
                  {isEn ? tier.nameEn : tier.nameZh}
                </h2>
                {isBilingual && (
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {tier.nameEn}
                  </p>
                )}
              </div>
              <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                {tier.items.length} {isEn ? 'instruments' : '項設備'}
              </span>
            </div>

            <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
              {isEn ? tier.descriptionEn : tier.descriptionZh}
            </p>

            <div
              tabIndex={0}
              role="region"
              aria-labelledby={`caption-${tier.id}`}
              className="table-wrapper mt-5"
            >
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <caption id={`caption-${tier.id}`} className="sr-only">
                  {isEn ? tier.nameEn : tier.nameZh}
                </caption>
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                    <th scope="col" className="px-4 py-3">
                      {isEn ? 'Instrument / Model' : '儀器名稱與型號'}
                    </th>
                    <th scope="col" className="px-4 py-3">
                      {isEn ? 'Key Configuration / Modes' : '核心規格與量測模式'}
                    </th>
                    <th scope="col" className="px-4 py-3">
                      {isEn ? 'Diagnostic Purpose' : '對應診斷用途'}
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                  {tier.items.map((hw) => (
                    <tr key={hw.id} className="align-top hover:bg-slate-50/70 dark:hover:bg-slate-800/40">
                      <th scope="row" className="px-4 py-3.5 font-semibold text-slate-900 dark:text-white">
                        <div>{isEn ? hw.nameEn : hw.nameZh}</div>
                        {isBilingual && (
                          <div className="mt-0.5 text-xs font-normal text-slate-500 dark:text-slate-400">
                            {hw.nameEn}
                          </div>
                        )}
                      </th>
                      <td className="px-4 py-3.5 text-slate-600 dark:text-slate-300">
                        {isEn ? hw.specEn : hw.specZh}
                      </td>
                      <td className="px-4 py-3.5 text-slate-600 dark:text-slate-300">
                        {isEn ? hw.purposeEn : hw.purposeZh}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ))}
      </div>

      {/* Pricing policy bar */}
      <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
        <strong className="font-semibold text-slate-900 dark:text-white">
          {isEn ? 'Quotation Policy: ' : '報價原則：'}
        </strong>
        {isEn
          ? 'No public unit prices are announced. Formal quotes are reviewed and issued exclusively through the Office of Research and Development, Providence University.'
          : compliance.pricingPolicyZh}
      </div>

      {/* Single-line grey compliance footnote for external NSRRC / NSTC facilities (NO Tier 3 card) */}
      <p className="mt-10 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
        {isEn ? compliance.externalFacilityFootnoteEn : compliance.externalFacilityFootnoteZh}
      </p>
    </div>
  );
}
