import { useMemo, useState } from 'react';
import { Check, Copy, ExternalLink, FileDown, Mail, ShieldAlert } from 'lucide-react';
import type { LanguageMode } from '../lib/contentParser';
import { buildCollaborationMailto, type CollaborationInquiry } from '../lib/ja431Logic';
import compliance from '../data/compliance.json';

interface CollaboratePageProps {
  language: LanguageMode;
  dmUrl: string;
}

export function CollaboratePage({ language, dmUrl }: CollaboratePageProps) {
  const isEn = language === 'en';
  const [copied, setCopied] = useState(false);
  const [inquiry, setInquiry] = useState<CollaborationInquiry>({
    companyAndContact: '',
    emailAndPhone: '',
    collaborationPath: '靜宜大學校方委託專案',
    materialAndSampleForm: '',
    diagnosticObjective: '',
  });

  const mailtoHref = useMemo(() => buildCollaborationMailto(inquiry), [inquiry]);

  const handleCopyInquiry = async () => {
    const parsed = new URL(mailtoHref);
    const plain = `收件人：${compliance.contactEmail}\n主旨：${parsed.searchParams.get('subject') ?? ''}\n\n${parsed.searchParams.get('body') ?? ''}`;
    try {
      await navigator.clipboard.writeText(plain);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header */}
      <header className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end dark:border-slate-800">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold text-blue-700 uppercase dark:text-cyan-400">
            {isEn ? 'Industry-Academia Collaboration & Contracting' : 'B2B 簽約與合作專頁'}
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
            {isEn ? 'Collaborate & Contracting Workflow' : '產學合作路徑與簽約規範'}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {compliance.pricingPolicyZh} {compliance.piDirectFactZh}
          </p>
          {(language === 'en' || language === 'bilingual') && (
            <p className="mt-3 text-sm italic text-amber-800 dark:text-amber-300">
              {compliance.englishLegalNotice}
            </p>
          )}
        </div>

        <div className="flex shrink-0 flex-wrap gap-2.5">
          <a
            href={dmUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            <span>{isEn ? 'Preview DM (PDF)' : '線上預覽 PDF'}</span>
          </a>
          <a
            href={dmUrl}
            download={compliance.dmFileName}
            className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <FileDown className="h-4 w-4" aria-hidden="true" />
            <span>{isEn ? 'Download 2-Page A4 PDF' : '下載 2 頁 A4 合作簡章（PDF）'}</span>
          </a>
        </div>
      </header>

      {/* Section 1: In-Scope × Out-of-Scope Boundary Table (Traditional Chinese authoritative) */}
      <section lang="zh-Hant" className="mt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          1. 受理與不受理邊界（In-Scope × Out-of-Scope）
        </h2>
        <div
          tabIndex={0}
          role="region"
          aria-labelledby="scope-boundary-caption"
          className="table-wrapper mt-4 rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900/70"
        >
          <table className="responsive-scope-table w-full border-collapse text-left text-sm">
            <caption id="scope-boundary-caption" className="sr-only">
              JA431 受理與不受理範圍對照表
            </caption>
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
                <th scope="col" className="w-1/2 px-5 py-3.5 text-emerald-800 dark:text-emerald-300">
                  受理範圍（In-Scope）
                </th>
                <th scope="col" className="w-1/2 border-l border-slate-200 px-5 py-3.5 text-rose-800 dark:border-slate-700 dark:text-rose-300">
                  不受理範圍（Out-of-Scope）
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
              {compliance.scopeTable.map((row) => (
                <tr key={row.inScopeZh} className="align-top">
                  <td className="px-5 py-4" data-label="受理範圍（In-Scope）">
                    <p className="font-bold text-slate-900 dark:text-white">{row.inScopeZh}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {row.inDetailZh}
                    </p>
                  </td>
                  <td className="px-5 py-4 sm:border-l sm:border-slate-200 sm:dark:border-slate-800" data-label="不受理範圍（Out-of-Scope）">
                    <p className="font-bold text-rose-700 dark:text-rose-300">{row.outOfScopeZh}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                      {row.outDetailZh}
                    </p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Two Legal Collaboration Paths */}
      <section lang="zh-Hant" className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          2. 兩條合法合作路徑
        </h2>
        <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2">
          {compliance.collaborationPaths.map((path, idx) => (
            <article
              key={path.id}
              className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70"
            >
              <p className="font-mono text-xs font-semibold text-blue-700 dark:text-cyan-400">
                PATH 0{idx + 1}
              </p>
              <h3 className="mt-1.5 text-xl font-bold text-slate-950 dark:text-white">
                {path.titleZh}
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-400">{path.subtitleZh}</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {path.itemsZh.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Section 3: 4-Step PU Office of R&D Contracting Workflow */}
      <section lang="zh-Hant" className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          3. 研發處 4 步簽約流程
        </h2>
        <ol className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {compliance.contractSteps.map((s) => (
            <li
              key={s.step}
              className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900/60"
            >
              <p className="font-mono text-xs font-semibold text-blue-700 dark:text-cyan-400">
                STEP {s.step}
              </p>
              <h3 className="mt-1.5 text-base font-bold text-slate-950 dark:text-white">
                {s.titleZh}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                {s.descZh}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Section 4: Verbatim Mandatory Compliance & Tax Disclaimers */}
      <section
        lang="zh-Hant"
        className="mt-12 rounded-xl border border-amber-300 bg-amber-50/70 p-6 sm:p-8 dark:border-amber-800/70 dark:bg-amber-950/25"
      >
        <div className="flex items-center gap-2 text-amber-900 dark:text-amber-200">
          <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
          <h2 className="text-xl font-bold tracking-tight">
            4. 強制合規聲明與稅務免責
          </h2>
        </div>
        <ol className="mt-5 space-y-4 text-sm leading-relaxed text-slate-800 dark:text-slate-200">
          {compliance.complianceClauses.map((clause) => (
            <li key={clause.id}>
              <strong className="font-bold text-slate-950 dark:text-white">
                {clause.number}. {clause.title}：
              </strong>
              <span>{clause.body}</span>
              {'emphasis' in clause && clause.emphasis && (
                <strong className="font-bold text-slate-950 dark:text-white">
                  {clause.emphasis}
                </strong>
              )}
            </li>
          ))}
        </ol>
      </section>

      {/* Section 5: Structured 5-Field mailto Inquiry + Evergreen DM */}
      <section id="inquiry" className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 lg:col-span-8 dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
            5. 技術初談結構化洽詢（{compliance.contactEmail}）
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            填妥以下 5 項基本資訊後，點擊按鈕將自動開啟您的郵件軟體並預填主旨與內容（不會在本網站儲存資料，亦無價格試算功能）。
          </p>

          <form
            className="mt-6 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = mailtoHref;
            }}
          >
            <div>
              <label
                htmlFor="collab-company"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                1. 公司／單位與聯絡人
              </label>
              <input
                id="collab-company"
                type="text"
                autoComplete="organization"
                value={inquiry.companyAndContact}
                onChange={(e) =>
                  setInquiry((prev) => ({ ...prev, companyAndContact: e.target.value }))
                }
                placeholder="例：某某科技股份有限公司 / 王經理"
                className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label
                htmlFor="collab-contact"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                2. 聯絡 Email／電話
              </label>
              <input
                id="collab-contact"
                type="text"
                autoComplete="email"
                value={inquiry.emailAndPhone}
                onChange={(e) =>
                  setInquiry((prev) => ({ ...prev, emailAndPhone: e.target.value }))
                }
                placeholder="例：name@company.com / 04-1234-5678"
                className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label
                htmlFor="collab-path"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                3. 擬洽談合作路徑
              </label>
              <select
                id="collab-path"
                value={inquiry.collaborationPath}
                onChange={(e) =>
                  setInquiry((prev) => ({ ...prev, collaborationPath: e.target.value }))
                }
                className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              >
                <option value="靜宜大學校方委託專案">靜宜大學校方委託專案</option>
                <option value="國科會一般型產學合作研究計畫">
                  國科會一般型產學合作研究計畫（滾動受理）
                </option>
                <option value="尚未確定，盼技術初談評估">尚未確定，盼技術初談評估</option>
              </select>
            </div>

            <div>
              <label
                htmlFor="collab-material"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                4. 材料體系與樣品型態
              </label>
              <input
                id="collab-material"
                type="text"
                value={inquiry.materialAndSampleForm}
                onChange={(e) =>
                  setInquiry((prev) => ({ ...prev, materialAndSampleForm: e.target.value }))
                }
                placeholder="例：高熵氧化物粉體／塗佈極片／電解液系統與大致數量"
                className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div>
              <label
                htmlFor="collab-objective"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                5. 核心診斷問題與目標
              </label>
              <textarea
                id="collab-objective"
                rows={4}
                value={inquiry.diagnosticObjective}
                onChange={(e) =>
                  setInquiry((prev) => ({ ...prev, diagnosticObjective: e.target.value }))
                }
                placeholder="請簡述欲釐清之結構演化、介面阻抗、漿料分散或失效現象..."
                className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={mailtoHref}
                className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>開啟郵件軟體寄送初談需求</span>
              </a>
              <button
                type="button"
                onClick={handleCopyInquiry}
                className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
                    <span>已複製信件文字</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>複製信件內文</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <aside className="flex flex-col justify-between gap-6 rounded-xl border border-slate-200 bg-slate-50 p-6 lg:col-span-4 dark:border-slate-800 dark:bg-slate-900/50">
          <div>
            <p className="font-mono text-xs font-semibold text-blue-700 uppercase dark:text-cyan-400">
              Evergreen DM
            </p>
            <h3 className="mt-2 text-lg font-bold text-slate-950 dark:text-white">
              下載 2 頁 A4 合作簡章
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              方便直接轉呈主管、研發處、採購與法務單位內部簽核；免登入、免留資直接取得最新 PDF。
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <a
                href={dmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>線上預覽（新分頁開啟 PDF）</span>
              </a>
              <a
                href={dmUrl}
                download={compliance.dmFileName}
                className="inline-flex items-center justify-center gap-2 rounded-md bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500"
              >
                <FileDown className="h-4 w-4" aria-hidden="true" />
                <span>下載 2 頁 A4 合作簡章（PDF）</span>
              </a>
            </div>
          </div>

          <div className="border-t border-slate-200 pt-5 text-xs leading-relaxed text-slate-600 dark:border-slate-800 dark:text-slate-400">
            <p className="font-semibold text-slate-900 dark:text-slate-200">聯絡窗口</p>
            <p className="mt-1">許峰豪 助理教授 / PI</p>
            <p>靜宜大學應用化學系 JA431</p>
            <p className="mt-1">Email：{compliance.contactEmail}</p>
            <p>電話：{compliance.contactPhone}</p>
          </div>
        </aside>
      </section>
    </div>
  );
}
