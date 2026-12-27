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
            {isEn ? 'Available Instruments' : '可使用之儀器'}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            {isEn ? 'Available Instruments & Analytical Capabilities' : '研究儀器與分析能力'}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {isEn
              ? `${compliance.pricingPolicyEn} ${compliance.piDirectFactEn}`
              : `${compliance.pricingPolicyZh}${compliance.piDirectFactZh}`}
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
          <span>{isEn ? 'Collaboration & Quotation Process' : '了解合作與研發處簽約流程'}</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </header>

      {/* Instrument Inventory Groups */}
      <div className="mt-10 space-y-10">
        {ja431.hardwareTiers.map((group) => {
          const hasImages = group.items.some((hw) => Boolean(hw.image));

          return (
            <section key={group.id} className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
              <div className="flex flex-col gap-1 border-b border-slate-100 pb-4 sm:flex-row sm:items-baseline sm:justify-between dark:border-slate-800">
                <div>
                  <h2 className="text-xl font-bold text-slate-950 dark:text-white">
                    {isEn ? group.nameEn : group.nameZh}
                  </h2>
                  {isBilingual && (
                    <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                      {group.nameEn}
                    </p>
                  )}
                </div>
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  {group.items.length} {isEn ? 'instruments' : '項儀器'}
                </span>
              </div>

              <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
                {isEn ? group.descriptionEn : group.descriptionZh}
              </p>

              {hasImages ? (
                <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {group.items.map((hw) => (
                    <article
                      key={hw.id}
                      className="flex flex-col rounded-xl border border-slate-200/90 bg-white p-4 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900/90 dark:hover:border-slate-700"
                    >
                      {hw.image && (
                        <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-slate-200/80 bg-[#F8FAFC] dark:border-slate-700/60">
                          <img
                            src={`${import.meta.env.BASE_URL}${hw.image}`}
                            alt={`${hw.nameZh} / ${hw.nameEn}`}
                            loading="lazy"
                            className="h-full w-full object-contain"
                          />
                        </div>
                      )}
                      <div className="mt-4 flex flex-1 flex-col">
                        <h3 className="text-base font-bold leading-snug text-slate-900 dark:text-white">
                          {isEn ? hw.nameEn : hw.nameZh}
                        </h3>
                        {isBilingual && (
                          <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                            {hw.nameEn}
                          </p>
                        )}
                        <dl className="mt-3 space-y-2 border-t border-slate-100 pt-3 text-sm dark:border-slate-800">
                          <div>
                            <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                              {isEn ? 'Configuration / Modes' : '主要規格與量測模式'}
                            </dt>
                            <dd className="mt-0.5 leading-relaxed text-slate-700 dark:text-slate-300">
                              {isEn ? hw.specEn : hw.specZh}
                            </dd>
                          </div>
                          <div>
                            <dt className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                              {isEn ? 'Research Application' : '主要研究用途'}
                            </dt>
                            <dd className="mt-0.5 leading-relaxed text-slate-600 dark:text-slate-300">
                              {isEn ? hw.purposeEn : hw.purposeZh}
                            </dd>
                          </div>
                        </dl>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div
                  tabIndex={0}
                  role="region"
                  aria-labelledby={`caption-${group.id}`}
                  className="table-wrapper mt-5"
                >
                  <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                    <caption id={`caption-${group.id}`} className="sr-only">
                      {isEn ? group.nameEn : group.nameZh}
                    </caption>
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
                        <th scope="col" className="px-4 py-3">
                          {isEn ? 'Instrument / Model' : '儀器名稱與型號'}
                        </th>
                        <th scope="col" className="px-4 py-3">
                          {isEn ? 'Key Configuration / Modes' : '主要規格與量測模式'}
                        </th>
                        <th scope="col" className="px-4 py-3">
                          {isEn ? 'Research Application' : '主要研究用途'}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                      {group.items.map((hw) => (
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
              )}
            </section>
          );
        })}
      </div>

      {/* Fee policy bar */}
      <div className="mt-8 rounded-lg border border-slate-200 bg-slate-50 px-5 py-4 text-sm text-slate-700 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300">
        <strong className="font-semibold text-slate-900 dark:text-white">
          {isEn ? 'Fee Policy: ' : '費用說明：'}
        </strong>
        {isEn ? compliance.pricingPolicyEn : compliance.pricingPolicyZh}
      </div>

      {/* External facility compliance footnote */}
      <p className="mt-10 border-t border-slate-200 pt-4 text-xs leading-relaxed text-slate-500 dark:border-slate-800 dark:text-slate-400">
        {isEn ? compliance.externalFacilityFootnoteEn : compliance.externalFacilityFootnoteZh}
      </p>
    </div>
  );
}
