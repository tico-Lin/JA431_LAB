import { useEffect, useMemo, useState } from 'react';
import { ExternalLink, Mail, Phone, Quote, Search } from 'lucide-react';
import {
  formatBilingualLabel,
  type AdminProfile,
  type LanguageMode,
  type ProjectsAndPatents,
  type SelectedPublication,
} from '../lib/contentParser';
import type { FusedJa431Data } from '../lib/ja431Logic';
import compliance from '../data/compliance.json';

type OutputTab = 'publications' | 'projects' | 'conferences' | 'patents';

interface PublicationsPageProps {
  title: string;
  summary: string;
  profile: AdminProfile;
  publications: SelectedPublication[];
  projectsAndPatents: ProjectsAndPatents;
  ja431: FusedJa431Data;
  initialTab?: OutputTab;
  language: LanguageMode;
  onCite: (pub: SelectedPublication) => void;
}

export function PublicationsPage({
  title,
  summary,
  profile,
  publications,
  projectsAndPatents,
  ja431,
  initialTab = 'publications',
  language,
  onCite,
}: PublicationsPageProps) {
  const [activeTab, setActiveTab] = useState<OutputTab>(initialTab);
  const [filterText, setFilterText] = useState('');
  const [selectedYear, setSelectedYear] = useState<string>('all');

  useEffect(() => {
    setActiveTab(initialTab);
  }, [initialTab]);

  const showZh = language === 'bilingual' || language === 'zh';
  const showEn = language === 'bilingual' || language === 'en';

  const findOfficialLink = (pubTitle: string) => {
    const key = pubTitle.slice(0, 28).toLowerCase();
    return ja431.outputs.publications.find((p) => p.titleEn.toLowerCase().includes(key))?.href;
  };

  const tabItems: { id: OutputTab; zh: string; en: string; count: number }[] = [
    {
      id: 'publications',
      zh: '期刊與論文',
      en: 'Papers & Theses',
      count: ja431.outputs.publications.length,
    },
    {
      id: 'projects',
      zh: '歷年研究計畫',
      en: 'Project Archive',
      count: ja431.outputs.projects.length,
    },
    {
      id: 'conferences',
      zh: '國際研討會',
      en: 'Conferences',
      count: ja431.outputs.conferences.length,
    },
    {
      id: 'patents',
      zh: '發明專利',
      en: 'Patents',
      count: ja431.outputs.patents.length,
    },
  ];

  const allArchiveYears = useMemo(() => {
    const list = ja431.outputs[activeTab];
    return Array.from(new Set(list.map((i) => i.year).filter(Boolean))).sort(
      (a, b) => Number(b) - Number(a),
    );
  }, [ja431.outputs, activeTab]);

  const filteredHighlights = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return publications.filter((pub) => {
      if (selectedYear !== 'all' && pub.year !== selectedYear) return false;
      if (!q) return true;
      return [pub.title, pub.authors, pub.journal, pub.year, pub.highlightZh, pub.highlightEn]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [publications, filterText, selectedYear]);

  const filteredArchive = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    return ja431.outputs[activeTab].filter((item) => {
      if (selectedYear !== 'all' && item.year !== selectedYear) return false;
      if (!q) return true;
      return [item.titleZh, item.titleEn, item.metaZh, item.metaEn, item.year]
        .join(' ')
        .toLowerCase()
        .includes(q);
    });
  }, [ja431.outputs, activeTab, filterText, selectedYear]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Full PI Profile Section — exclusively on #/publications */}
      <section className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold text-blue-700 uppercase dark:text-cyan-400">
              {showEn && !showZh ? 'Principal Investigator Profile' : '主持人學術履歷 / PI Profile'}
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              {showEn && !showZh
                ? 'Dr. Feng-Hao Hsu — Assistant Professor'
                : '許峰豪 助理教授 / PI'}
            </h1>
            <p className="mt-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
              {showEn && !showZh
                ? 'Ph.D., Department of Materials Science and Engineering, National Chung Hsing University'
                : '國立中興大學材料科學與工程學系博士 · 靜宜大學應用化學系'}
            </p>
            <div className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {showZh && <p>{profile.bioZh}</p>}
              {showEn && <p>{profile.bioEn}</p>}
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {profile.skills.map((skill) => (
                <span
                  key={skill.en}
                  className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {language === 'en' ? skill.en.replace(/\s+/g, ' ') : skill.zh.replace(/\s+/g, ' ')}
                </span>
              ))}
            </div>
          </div>

          <aside className="w-full shrink-0 rounded-lg border border-slate-200 bg-slate-50 p-5 text-sm lg:w-80 dark:border-slate-800 dark:bg-slate-950/60">
            <h2 className="font-bold text-slate-900 dark:text-white">
              {showEn && !showZh ? 'Academic Contact & Links' : '聯絡與官方索引'}
            </h2>
            <ul className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-blue-700 dark:text-cyan-400" aria-hidden="true" />
                <a href={`mailto:${compliance.contactEmail}`} className="hover:underline">
                  {compliance.contactEmail}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-blue-700 dark:text-cyan-400" aria-hidden="true" />
                <span>{compliance.contactPhone}</span>
              </li>
              <li className="text-slate-500 dark:text-slate-400">
                {showEn && !showZh ? `Office Hours: ${compliance.officeHoursEn}` : `辦公時間：${compliance.officeHoursZh}`}
              </li>
            </ul>

            <div className="mt-4 flex flex-col gap-2 border-t border-slate-200 pt-4 dark:border-slate-800">
              <a
                href={ja431.piPublicationsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <span>{showEn && !showZh ? 'PU Official Publication Directory' : '靜宜大學完整著作目錄'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={ja431.piProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between rounded-md border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
              >
                <span>{showEn && !showZh ? 'PU Faculty Profile' : '靜宜大學系所教師專頁'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Outputs Header */}
      <div className="mt-12 border-b border-slate-200 pb-6 dark:border-slate-800">
        <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          {language === 'zh'
            ? '著作、專利與歷年計畫紀錄'
            : language === 'en'
              ? `${title}, Patents & Grant Archive`
              : `著作、專利與歷年計畫紀錄 / ${title}`}
        </h2>
        {summary && (
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {summary}
          </p>
        )}
      </div>

      {/* Output Category Tabs */}
      <div
        role="tablist"
        aria-label="Research output categories"
        className="mt-6 flex flex-wrap gap-2 border-b border-slate-200 pb-4 dark:border-slate-800"
      >
        {tabItems.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => {
                setActiveTab(tab.id);
                setSelectedYear('all');
              }}
              className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors ${
                isActive
                  ? 'bg-blue-700 text-white dark:bg-blue-600'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              <span>
                {language === 'zh' ? tab.zh : language === 'en' ? tab.en : `${tab.zh} ${tab.en}`}
              </span>
              <span
                className={`font-mono text-xs tabular-nums ${
                  isActive ? 'text-blue-100' : 'text-slate-400'
                }`}
              >
                {tab.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Filter bar */}
      <div className="mt-6 flex flex-col gap-3 rounded-lg border border-slate-200 bg-slate-50/80 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:bg-slate-900/60">
        <div className="relative flex-1">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <label htmlFor="pub-filter-input" className="sr-only">
            篩選研究紀錄
          </label>
          <input
            id="pub-filter-input"
            type="search"
            value={filterText}
            onChange={(e) => setFilterText(e.target.value)}
            placeholder="關鍵字篩選（如 MoO3、高熵、I522416、XAS）..."
            className="w-full rounded-md border border-slate-300 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter by year">
          <button
            type="button"
            onClick={() => setSelectedYear('all')}
            aria-pressed={selectedYear === 'all'}
            className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
              selectedYear === 'all'
                ? 'bg-blue-700 text-white dark:bg-blue-600'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
            }`}
          >
            All
          </button>
          {allArchiveYears.slice(0, 8).map((year) => (
            <button
              key={year}
              type="button"
              onClick={() => setSelectedYear(year)}
              aria-pressed={selectedYear === year}
              className={`rounded-md px-2.5 py-1.5 font-mono text-xs font-semibold tabular-nums ${
                selectedYear === year
                  ? 'bg-blue-700 text-white dark:bg-blue-600'
                  : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300'
              }`}
            >
              {year}
            </button>
          ))}
        </div>
      </div>

      {/* Tab Panel: Publications */}
      {activeTab === 'publications' && (
        <div className="mt-8 space-y-10">
          {filteredHighlights.length > 0 && (
            <section>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {formatBilingualLabel('代表性期刊論文 / Selected Publications', language)}
              </h3>
              <div className="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/60">
                {filteredHighlights.map((pub) => {
                  const officialUrl = findOfficialLink(pub.title);
                  return (
                    <article key={pub.id} className="p-6">
                      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                        <div className="min-w-0 flex-1">
                          <p className="flex flex-wrap items-center gap-x-2 text-xs text-slate-500 dark:text-slate-400">
                            <span className="font-mono font-semibold tabular-nums text-blue-700 dark:text-cyan-400">
                              {pub.year}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="italic text-slate-700 dark:text-slate-300">
                              {pub.journal}
                              {pub.volumePages ? `, ${pub.volumePages}` : ''}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{pub.authors}</span>
                          </p>
                          <h4 className="mt-2 text-base font-bold leading-snug text-slate-900 dark:text-white">
                            {pub.title}
                          </h4>
                          <div className="mt-2.5 space-y-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                            {showZh && pub.highlightZh && <p>{pub.highlightZh}</p>}
                            {showEn && pub.highlightEn && <p>{pub.highlightEn}</p>}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          {officialUrl && (
                            <a
                              href={officialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-400 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                            >
                              <span>Article</span>
                              <ExternalLink className="h-3 w-3" aria-hidden="true" />
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={() => onCite(pub)}
                            aria-label={`Cite ${pub.title}`}
                            className="inline-flex items-center gap-1.5 rounded-md border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
                          >
                            <Quote className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{formatBilingualLabel('引用 / Cite', language)}</span>
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          <section>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {formatBilingualLabel('完整期刊與學位論文目錄 / Complete Journal & Thesis Archive', language)}
              <span className="ml-2 font-mono text-sm font-normal tabular-nums text-slate-500">
                ({filteredArchive.length})
              </span>
            </h3>
            <div className="mt-4 divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/50">
              {filteredArchive.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                      {language === 'en' ? item.metaEn : item.metaZh}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {item.titleEn || item.titleZh}
                    </p>
                  </div>
                  {item.href && (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-blue-700 hover:underline dark:text-cyan-400"
                    >
                      <span>{language === 'en' ? 'View Paper' : '查看全文'}</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* Tab Panel: Projects, Conferences, Patents */}
      {activeTab !== 'publications' && (
        <div className="mt-8 space-y-6">
          {activeTab === 'projects' && (
            <p className="rounded-lg border border-slate-200 bg-slate-50 px-4 py-3 text-xs text-slate-600 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400">
              {showEn && !showZh
                ? 'Archive includes NSTC-funded projects and historical Providence University campus grants.'
                : '本列表包含國科會核定計畫與過往靜宜大學校內計畫歷史歸檔紀錄。'}
            </p>
          )}

          {activeTab === 'patents' && (
            <div className="rounded-lg border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <p className="font-mono text-xs font-semibold text-blue-700 tabular-nums dark:text-cyan-400">
                中華民國發明專利 I522416 · {projectsAndPatents.patent.periodZh}
              </p>
              {showZh && (
                <h3 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">
                  {projectsAndPatents.patent.nameZh}
                </h3>
              )}
              {showEn && (
                <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                  {projectsAndPatents.patent.nameEn}
                </p>
              )}
              <div className="mt-3 space-y-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {showZh && <p>{projectsAndPatents.patent.descriptionZh}</p>}
                {showEn && <p>{projectsAndPatents.patent.descriptionEn}</p>}
              </div>
            </div>
          )}

          <div className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900/50">
            {filteredArchive.map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-3 p-5 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 flex-1">
                  <p className="font-mono text-xs text-blue-700 tabular-nums dark:text-cyan-400">
                    {language === 'en' ? item.metaEn : item.metaZh}
                  </p>
                  {showZh && (
                    <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                      {item.titleZh}
                    </p>
                  )}
                  {showEn && item.titleEn !== item.titleZh && (
                    <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                      {item.titleEn}
                    </p>
                  )}
                </div>
                {item.href && (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-blue-700 hover:underline dark:text-cyan-400"
                  >
                    <span>{language === 'en' ? 'Reference' : '官方紀錄'}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
