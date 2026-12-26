import { useMemo, useState } from 'react';
import { Clock, FlaskConical, Mail, Phone, Sparkles } from 'lucide-react';
import type { LanguageMode } from '../lib/contentParser';
import { buildStudentMailto, type StudentInquiry } from '../lib/ja431Logic';
import compliance from '../data/compliance.json';

interface JoinPageProps {
  language: LanguageMode;
}

const SKILL_TREE = [
  {
    groupZh: '材料製備與熱處理',
    groupEn: 'Synthesis & Thermal Tuning',
    itemsZh: ['水熱合成、共沉澱與電化學沉積', '電極漿料混練與脫泡機操作', '真空烘箱除濕與高溫爐鍛燒／退火'],
    itemsEn: ['Hydrothermal, co-precipitation, and electrodeposition routes', 'Slurry mixing and degasser operation', 'Vacuum drying and air-atmosphere furnace calcination / annealing'],
  },
  {
    groupZh: '結構與形貌表徵',
    groupEn: 'Structural & Morphological Characterization',
    itemsZh: ['常規 Cu 靶粉末 X 光繞射儀（40 kV / 30 mA）', 'Hitachi TM4000 低真空掃描式電子顯微鏡（BSE 15 kV）', '粒徑分析儀、Raman、FTIR 與 TGA／DSC'],
    itemsEn: ['Routine Cu-target powder XRD (40 kV / 30 mA)', 'Hitachi TM4000 tabletop low-vacuum SEM (BSE 15 kV)', 'Particle size analyzer, Raman, FTIR, and TGA/DSC'],
  },
  {
    groupZh: '電化學測試與機理判讀',
    groupEn: 'Electrochemical Testing & Analysis',
    itemsZh: ['BioLogic SP-50e 電化學工作站實操', 'CV、GCD、EIS、LSV 與循環穩定性分析', '實驗設計、圖表繪製與國際研討會口頭／壁報發表'],
    itemsEn: ['Hands-on BioLogic SP-50e potentiostat operation', 'CV, GCD, EIS, LSV, and cycling stability analysis', 'Experimental design, scientific plotting, and conference presentations'],
  },
];

export function JoinPage({ language }: JoinPageProps) {
  const isEn = language === 'en';
  const [studentForm, setStudentForm] = useState<StudentInquiry>({
    nameAndDepartment: '',
    programLevel: '大學部專題生',
    interests: '',
  });

  const mailtoHref = useMemo(() => buildStudentMailto(studentForm), [studentForm]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      {/* Header — Pure Student Recruitment */}
      <header className="max-w-3xl border-b border-slate-200 pb-8 dark:border-slate-800">
        <p className="font-mono text-xs font-semibold text-blue-700 uppercase dark:text-cyan-400">
          {isEn ? 'Prospective Graduate & Undergraduate Students' : '歡迎準研究生與大學部專題生'}
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
          {isEn ? 'Join JA431 Energy Materials Lab' : '加入 JA431 有機-無機儲能材料研究室'}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          {isEn
            ? 'We welcome curious undergraduate and graduate students interested in hands-on materials characterization, electrochemistry, high-entropy materials, and aluminum-ion batteries.'
            : '歡迎對材料結構分析、電化學機理、高熵儲能材料與鋁離子電池有興趣的學弟妹加入！從基礎合成到儀器操作與數據判讀，老師皆會親自帶領討論。'}
        </p>
      </header>

      {/* Research Direction & Advising Style */}
      <section className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center gap-2 text-blue-700 dark:text-cyan-400">
            <FlaskConical className="h-5 w-5" aria-hidden="true" />
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">
              {isEn ? 'Core Research Directions' : '實驗室研究取向'}
            </h2>
          </div>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <li>
              {isEn
                ? 'High-entropy oxides and layered double hydroxides (HE-LDH) for energy storage'
                : '高熵氧化物與層狀雙氫氧化物（HE-LDH）電極材料設計與性能探討'}
            </li>
            <li>
              {isEn
                ? '2D MoO3 nanocomposites for aqueous aluminum-ion batteries and supercapacitors'
                : '二維 MoO3 碳基奈米複合材料於水系鋁離子電池與超級電容之應用'}
            </li>
            <li>
              {isEn
                ? 'Cross-modal structural characterization and electrochemical reaction mechanism analysis'
                : '材料結構分析與電化學反應機理整合解析（XRD、SEM、Raman、FTIR、SP-50e）'}
            </li>
          </ul>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900/70">
          <div className="flex items-center gap-2 text-blue-700 dark:text-cyan-400">
            <Sparkles className="h-5 w-5" aria-hidden="true" />
            <h2 className="text-lg font-bold text-slate-950 dark:text-white">
              {isEn ? 'Advising Style & Growth' : '指導風格與學習收穫'}
            </h2>
          </div>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <li>
              {isEn
                ? 'Direct PI mentorship on experimental design, data plotting, and scientific troubleshooting'
                : '許峰豪老師親自帶領實驗設計、圖譜判讀與問題排查，重視紮實的動手能力'}
            </li>
            <li>
              {isEn
                ? 'Opportunities to apply for NSTC undergraduate research grants'
                : '鼓勵並指導大學部同學申請國科會大專生研究計畫，累積研究履歷'}
            </li>
            <li>
              {isEn
                ? 'Support for domestic and international conference presentations'
                : '表現優異者有機會參與國內外材料與電化學研討會發表成果'}
            </li>
          </ul>
        </article>
      </section>

      {/* Skill Tree */}
      <section className="mt-12">
        <h2 className="text-2xl font-bold tracking-tight text-slate-950 dark:text-white">
          {isEn ? 'Hands-On Instruments & Skills You Will Learn' : '可習得的儀器與分析技能樹'}
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
          {SKILL_TREE.map((col, idx) => (
            <article
              key={col.groupEn}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-6 dark:border-slate-800 dark:bg-slate-900/50"
            >
              <p className="font-mono text-xs font-semibold text-blue-700 dark:text-cyan-400">
                TRACK 0{idx + 1}
              </p>
              <h3 className="mt-1.5 text-base font-bold text-slate-950 dark:text-white">
                {isEn ? col.groupEn : col.groupZh}
              </h3>
              <ul className="mt-3 list-disc space-y-1.5 pl-4 text-sm text-slate-700 dark:text-slate-300">
                {(isEn ? col.itemsEn : col.itemsZh).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Contact & Appointment */}
      <section className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-5 dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-xl font-bold text-slate-950 dark:text-white">
            {isEn ? 'Contact the Lab' : '聯絡與預約聊天'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {isEn
              ? 'Feel free to email Dr. Hsu or drop by during office hours to see the lab and discuss potential topics.'
              : '歡迎先寄信或於辦公時間直接來找許峰豪老師聊聊，了解實驗室環境與研究方向！'}
          </p>
          <ul className="mt-5 space-y-3 text-sm text-slate-700 dark:text-slate-200">
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 shrink-0 text-blue-700 dark:text-cyan-400" aria-hidden="true" />
              <a href={`mailto:${compliance.contactEmail}`} className="font-medium hover:underline">
                {compliance.contactEmail}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="h-4 w-4 shrink-0 text-blue-700 dark:text-cyan-400" aria-hidden="true" />
              <span>{compliance.contactPhone}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock className="h-4 w-4 shrink-0 text-blue-700 dark:text-cyan-400" aria-hidden="true" />
              <span>{isEn ? compliance.officeHoursEn : compliance.officeHoursZh}</span>
            </li>
          </ul>
          <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
            靜宜大學應用化學系 JA431 有機-無機儲能材料研究室
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6 lg:col-span-7 dark:border-slate-800 dark:bg-slate-900/70">
          <h2 className="text-xl font-bold text-slate-950 dark:text-white">
            {isEn ? 'Quick Lab Visit Email' : '快速產生面談信件'}
          </h2>
          <form
            className="mt-4 space-y-4"
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href = mailtoHref;
            }}
          >
            <div>
              <label
                htmlFor="student-name"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                {isEn ? 'Name & Department / Year' : '姓名與系級'}
              </label>
              <input
                id="student-name"
                type="text"
                autoComplete="name"
                value={studentForm.nameAndDepartment}
                onChange={(e) =>
                  setStudentForm((prev) => ({ ...prev, nameAndDepartment: e.target.value }))
                }
                placeholder="例：應化二 林同學"
                className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400"
              />
            </div>

            <div>
              <label
                htmlFor="student-level"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                {isEn ? 'Program Level' : '申請類別'}
              </label>
              <select
                id="student-level"
                value={studentForm.programLevel}
                onChange={(e) =>
                  setStudentForm((prev) => ({ ...prev, programLevel: e.target.value }))
                }
                className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
              >
                <option
                  value="大學部專題生"
                  className="bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100"
                >
                  大學部專題生
                </option>
                <option
                  value="碩士班研究生"
                  className="bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100"
                >
                  碩士班研究生
                </option>
                <option
                  value="先認識環境與旁聽"
                  className="bg-white text-slate-900 dark:bg-slate-800 dark:text-slate-100"
                >
                  先認識環境與旁聽
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="student-interests"
                className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
              >
                {isEn ? 'Research Interests or Instruments' : '有興趣的主題或儀器'}
              </label>
              <textarea
                id="student-interests"
                rows={3}
                value={studentForm.interests}
                onChange={(e) =>
                  setStudentForm((prev) => ({ ...prev, interests: e.target.value }))
                }
                placeholder="例：想學習電化學工作站操作、鋁離子電池或高熵材料..."
                className="mt-1.5 w-full rounded-md border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400"
              />
            </div>

            <a
              href={mailtoHref}
              className="inline-flex items-center gap-2 rounded-md bg-blue-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              <span>{isEn ? 'Open Email Draft' : '開啟郵件軟體預約面談'}</span>
            </a>
          </form>
        </div>
      </section>
    </div>
  );
}
