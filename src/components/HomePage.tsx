import { ArrowRight, ExternalLink, FileDown, FileText } from 'lucide-react';
import type { LanguageMode } from '../lib/contentParser';
import compliance from '../data/compliance.json';

interface HomePageProps {
  language: LanguageMode;
  onNavigate: (href: string) => void;
  dmUrl: string;
}

const AUDIENCE_ROUTES = [
  {
    id: 'rd-team',
    badgeZh: '企業研發 / 工研院技術團隊',
    badgeEn: 'R&D / Technical Teams',
    titleZh: '代表性研究實例與可使用之儀器',
    titleEn: 'Research Cases & Available Instruments',
    descZh: '瀏覽代表性研究與分析實例，以及實驗室持有與化學系持有之儀器規格說明。',
    descEn: 'Explore selected research cases and instruments held by JA431 Lab and the Department of Applied Chemistry.',
    href: '#/capabilities',
    ctaZh: '查看可使用之儀器',
    ctaEn: 'Available Instruments',
    secondaryHref: '#/research',
    secondaryZh: '研究實例',
    secondaryEn: 'Cases',
  },
  {
    id: 'decision-maker',
    badgeZh: '企業主管 / 專案聯絡人 / 行政法務',
    badgeEn: 'Managers / Contacts / Legal',
    titleZh: '合作範疇、簽約流程與相關法規說明',
    titleEn: 'Scope, Contracting & Regulations',
    descZh: '了解研究與合作範疇、校方委託與國科會產學路徑、研發處簽約流程與相關法規說明。',
    descEn: 'Review collaboration areas, contracting pathways, university workflow, and applicable regulations.',
    href: '#/collaborate',
    ctaZh: '產學合作與委託研究',
    ctaEn: 'Collaborate',
  },
  {
    id: 'academic',
    badgeZh: '學術同行 / 審查委員',
    badgeEn: 'Academic Peers / Reviewers',
    titleZh: 'PI 學術履歷、論文與專利目錄',
    titleEn: 'PI Profile, Publications & Patents',
    descZh: '瀏覽許峰豪助理教授完整學經歷、代表性期刊論文（含 BibTeX 引用）、專利 I522416 與歷年計畫紀錄。',
    descEn: 'Explore Dr. Feng-Hao Hsu’s credentials, peer-reviewed publications, Taiwan Patent I522416, and grant archive.',
    href: '#/publications',
    ctaZh: '前往著作與履歷',
    ctaEn: 'View Publications',
  },
  {
    id: 'students',
    badgeZh: '準研究生 / 大學部專題生',
    badgeEn: 'Prospective Students',
    titleZh: '加入 JA431 研究團隊',
    titleEn: 'Join JA431 Lab',
    descZh: '了解實驗室研究取向、可習得的儀器操作與電化學分析技能樹、指導風格及面談預約方式。',
    descEn: 'Discover research topics, hands-on instrument training, advising style, and office hours.',
    href: '#/join',
    ctaZh: '前往加入實驗室',
    ctaEn: 'Join Us',
  },
];

export function HomePage({ language, onNavigate, dmUrl }: HomePageProps) {
  const isEn = language === 'en';
  const isBilingual = language === 'bilingual';

  const handleNav = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    onNavigate(href);
  };

  return (
    <div className="bg-white dark:bg-slate-950">
      {/* Hero */}
      <section className="border-b border-slate-200 bg-slate-50/70 py-14 sm:py-20 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-wide text-blue-700 uppercase dark:text-cyan-400">
              Providence University · Dept. of Applied Chemistry · JA431
            </p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-5xl sm:leading-tight dark:text-white">
              {isEn
                ? 'Structural Characterization & Electrochemical Mechanism Research'
                : '儲能材料結構分析與電化學機理研究'}
            </h1>
            {isBilingual && (
              <p className="mt-2 text-lg font-medium text-slate-600 dark:text-slate-300">
                Structural Characterization &amp; Electrochemical Mechanism Research
              </p>
            )}
            <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
              {isEn
                ? `Integrating material characterization and electrochemical analysis to support energy storage research and failure mechanism studies. ${compliance.piDirectFactEn}`
                : `結合材料表徵與電化學分析，協助儲能材料研發與失效機制探討。${compliance.piDirectFactZh}`}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#/collaborate"
                onClick={(e) => handleNav(e, '#/collaborate')}
                className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <span>{isEn ? 'Collaboration & Sponsored Research' : '產學合作與委託研究'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#/capabilities"
                onClick={(e) => handleNav(e, '#/capabilities')}
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <span>{isEn ? 'Available Instruments' : '查看可使用之儀器'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Primary Research & Collaboration Areas */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              {isEn ? 'Research & Collaboration Areas' : '研究與合作範疇'}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              {isEn ? compliance.pricingPolicyEn : compliance.pricingPolicyZh}
            </p>
          </div>
          <a
            href="#/research"
            onClick={(e) => handleNav(e, '#/research')}
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline dark:text-cyan-400"
          >
            <span>{isEn ? 'View selected cases' : '瀏覽代表性研究實例'}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {compliance.scopeTable.map((row, idx) => (
            <article
              key={row.inScopeEn}
              className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <p className="font-mono text-xs font-semibold text-blue-700 dark:text-cyan-400">
                {isEn ? `AREA 0${idx + 1}` : `主要方向 0${idx + 1}`}
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
                {isEn ? row.inScopeEn : row.inScopeZh}
              </h3>
              {isBilingual && (
                <p className="mt-0.5 text-xs font-medium text-slate-500 dark:text-slate-400">
                  {row.inScopeEn}
                </p>
              )}
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {row.inDetailZh}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Audience Navigation Cards */}
      <section className="border-y border-slate-200 bg-slate-50/70 py-14 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            {isEn ? 'Navigate by Role' : '訪客導覽'}
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {AUDIENCE_ROUTES.map((card) => (
              <article
                key={card.id}
                className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <span className="inline-block rounded bg-slate-100 px-2 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                    {isEn ? card.badgeEn : card.badgeZh}
                  </span>
                  <h3 className="mt-3 text-base font-bold text-slate-900 dark:text-white">
                    {isEn ? card.titleEn : card.titleZh}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {isEn ? card.descEn : card.descZh}
                  </p>
                </div>
                <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                  <a
                    href={card.href}
                    onClick={(e) => handleNav(e, card.href)}
                    className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline dark:text-cyan-400"
                  >
                    <span>{isEn ? card.ctaEn : card.ctaZh}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  {card.secondaryHref && (
                    <a
                      href={card.secondaryHref}
                      onClick={(e) => handleNav(e, card.secondaryHref!)}
                      className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                    >
                      {isEn ? card.secondaryEn : card.secondaryZh}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Collaboration Brochure Preview & Download */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-slate-200 bg-slate-900 p-8 text-white md:flex-row md:items-center dark:border-slate-700 dark:bg-slate-900">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-cyan-300">
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>COLLABORATION BROCHURE · A4 PDF</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight">
              {isEn ? 'Collaboration Brochure (2-Page A4 PDF)' : 'JA431 產學合作簡章（2 頁 A4 PDF）'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {isEn
                ? 'Summarizes research and collaboration areas, available instruments, contracting workflow, and applicable regulations. Available to view online or download as PDF.'
                : '彙整研究與合作範疇、可使用之儀器、合作路徑、研發處簽約流程與相關法規說明，可直接線上閱覽或下載 PDF 簡章。'}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap gap-3">
            <a
              href={dmUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-slate-500 bg-transparent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
              <span>{isEn ? 'View Online (PDF)' : '線上閱覽（PDF）'}</span>
            </a>
            <a
              href={dmUrl}
              download={compliance.dmFileName}
              className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>{isEn ? 'Download PDF Brochure' : '下載產學合作簡章（PDF）'}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
