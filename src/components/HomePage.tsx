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
    titleZh: '機理診斷案例與直操儀器清單',
    titleEn: 'Diagnostic Cases & Hardware Matrix',
    descZh: '檢視 Problem → Method → Output 診斷案例，以及本室自有與應化系內 2 層直操硬體規格。',
    descEn: 'Review Problem → Method → Output cases and our two-tier direct-access instrument list.',
    href: '#/capabilities',
    ctaZh: '前往儀器能力',
    ctaEn: 'View Capabilities',
    secondaryHref: '#/research',
    secondaryZh: '診斷案例',
    secondaryEn: 'Cases',
  },
  {
    id: 'decision-maker',
    badgeZh: '企業主管 / PM / 採購法務',
    badgeEn: 'Managers / Procurement / Legal',
    titleZh: '合作邊界、簽約流程與合規條款',
    titleEn: 'Scope, Contracting & Compliance',
    descZh: '確認受理與不受理邊界、校方委託與國科會產學路徑、研發處 4 步簽約流程與強制合規聲明。',
    descEn: 'Verify In-Scope vs Out-of-Scope boundaries, PU contracting paths, and mandatory compliance notices.',
    href: '#/collaborate',
    ctaZh: '前往產學合作專頁',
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
                ? 'Cross-Modal Root-Cause Diagnostics for Early-Stage Energy Storage Materials'
                : '早期探索型儲能材料跨表徵根因診斷夥伴'}
            </h1>
            {isBilingual && (
              <p className="mt-2 text-lg font-medium text-slate-600 dark:text-slate-300">
                Cross-Modal Root-Cause Diagnostics for Early-Stage Energy Storage Materials
              </p>
            )}
            <p className="mt-5 text-base leading-relaxed text-slate-700 sm:text-lg dark:text-slate-300">
              {isEn
                ? `${compliance.piDirectFactEn} Focus areas: material structural analysis and electrochemical mechanism diagnosis.`
                : `聚焦材料結構分析與電化學機理診斷；${compliance.piDirectFactZh}`}
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#/collaborate"
                onClick={(e) => handleNav(e, '#/collaborate')}
                className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <span>{isEn ? 'Collaboration & Contracting' : '產學合作與簽約流程'}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#/capabilities"
                onClick={(e) => handleNav(e, '#/capabilities')}
                className="inline-flex items-center gap-2 rounded-md border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <span>{isEn ? 'Direct-Access Instruments' : '查看直操儀器清單'}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* In-Scope 3 Core Problem Categories */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
              {isEn ? 'Three In-Scope Diagnostic Problems' : '核心受理的 3 類診斷問題'}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">
              {isEn
                ? 'No public unit prices. All engagements are formally quoted and reviewed via PU Office of R&D.'
                : compliance.pricingPolicyZh}
            </p>
          </div>
          <a
            href="#/research"
            onClick={(e) => handleNav(e, '#/research')}
            className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline dark:text-cyan-400"
          >
            <span>{isEn ? 'Read diagnostic cases' : '閱讀診斷案例'}</span>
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
                IN-SCOPE 0{idx + 1}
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

      {/* 4 Audience Routing Entry Cards */}
      <section className="border-y border-slate-200 bg-slate-50/70 py-14 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            {isEn ? 'Navigate by Role' : '依訪客身分快速分流'}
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

      {/* Evergreen DM Preview & Download */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-xl border border-slate-200 bg-slate-900 p-8 text-white md:flex-row md:items-center dark:border-slate-700 dark:bg-slate-900">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-cyan-300">
              <FileText className="h-4 w-4" aria-hidden="true" />
              <span>EVERGREEN DM · 2-PAGE A4 PDF</span>
            </div>
            <h2 className="mt-2 text-2xl font-bold tracking-tight">
              {isEn ? 'JA431 Collaboration Overview (2-Page A4 PDF)' : 'JA431 產學合作與材料診斷簡章（2 頁 A4 PDF）'}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {isEn
                ? 'Contains In-Scope/Out-of-Scope matrix, 2-tier direct-access instruments, PU contracting workflow, and full compliance disclaimers. Direct download, no sign-up required.'
                : '彙整受理邊界、2 層直操硬體清單、兩條合法合作路徑、研發處 4 步簽約流程與完整合規免責聲明。免登入、免留資直接預覽或下載轉呈主管與採購單位。'}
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
              <span>{isEn ? 'Preview PDF' : '線上預覽（新分頁開啟 PDF）'}</span>
            </a>
            <a
              href={dmUrl}
              download={compliance.dmFileName}
              className="inline-flex items-center gap-2 rounded-md bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
            >
              <FileDown className="h-4 w-4" aria-hidden="true" />
              <span>{isEn ? 'Download 2-Page A4 PDF' : '下載 2 頁 A4 合作簡章（PDF）'}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
