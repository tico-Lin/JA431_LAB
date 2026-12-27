import type { SearchResult, SiteData } from './contentParser';

export type RoutePath =
  | '/'
  | '/research'
  | '/capabilities'
  | '/publications'
  | '/collaborate'
  | '/join';

export const VALID_ROUTES: readonly RoutePath[] = [
  '/',
  '/research',
  '/capabilities',
  '/publications',
  '/collaborate',
  '/join',
];

export interface ParsedHashRoute {
  path: RoutePath;
  query: URLSearchParams;
}

export interface BilingualItem {
  zh: string;
  en: string;
}

export interface ResearchFocusPillar {
  id: string;
  titleZh: string;
  titleEn: string;
  descriptionZh: string;
  descriptionEn: string;
  tagsZh: string[];
  tagsEn: string[];
}

export interface LabCapabilityModule {
  id: string;
  titleZh: string;
  titleEn: string;
  descriptionZh: string;
  descriptionEn: string;
  methods: string[];
}

export interface MaterialDirection {
  id: string;
  titleZh: string;
  titleEn: string;
  descriptionZh: string;
  descriptionEn: string;
  href: string;
}

export interface AcademicOutputItem {
  id: string;
  titleZh: string;
  titleEn: string;
  metaZh: string;
  metaEn: string;
  year: string;
  href: string;
}

export interface ExternalReferenceLink {
  titleZh: string;
  titleEn: string;
  href: string;
}

export interface SkillCategory {
  id: string;
  nameZh: string;
  nameEn: string;
  descriptionZh: string;
  descriptionEn: string;
  color: string;
}

export interface SkillEntry {
  id: string;
  nameZh: string;
  nameEn: string;
  descriptionZh: string;
  descriptionEn: string;
  belongsTo: string[];
  piLevel: number;
}

export interface HardwareItem {
  id: string;
  nameZh: string;
  nameEn: string;
  specZh: string;
  specEn: string;
  purposeZh: string;
  purposeEn: string;
  image?: string;
}

export interface HardwareTier {
  id: string;
  tier: number;
  nameZh: string;
  nameEn: string;
  descriptionZh: string;
  descriptionEn: string;
  items: HardwareItem[];
}

export interface FusedJa431Data {
  labCode: string;
  institutionZh: string;
  institutionEn: string;
  fullPhone: string;
  departmentUrl: string;
  piProfileUrl: string;
  piPublicationsUrl: string;
  researchFocus: ResearchFocusPillar[];
  capabilities: LabCapabilityModule[];
  materialDirections: MaterialDirection[];
  collaborations: BilingualItem[];
  externalLinks: ExternalReferenceLink[];
  outputs: {
    publications: AcademicOutputItem[];
    projects: AcademicOutputItem[];
    conferences: AcademicOutputItem[];
    patents: AcademicOutputItem[];
  };
  skillCategories: SkillCategory[];
  skills: SkillEntry[];
  hardwareTiers: HardwareTier[];
}

export interface CollaborationInquiry {
  companyAndContact: string;
  emailAndPhone: string;
  collaborationPath: string;
  materialAndSampleForm: string;
  diagnosticObjective: string;
}

export interface StudentInquiry {
  nameAndDepartment: string;
  programLevel: string;
  interests: string;
}

function extractYear(text: string): string {
  const m = text.match(/(20\d{2}|19\d{2})/);
  return m ? m[1] : '';
}

export function parseHashRoute(hash: string): ParsedHashRoute {
  const cleaned = (hash || '').replace(/^#/, '').trim();
  if (!cleaned) {
    return { path: '/', query: new URLSearchParams() };
  }

  const [rawPath, rawQuery = ''] = cleaned.split('?');
  const normalized = (rawPath.startsWith('/') ? rawPath : `/${rawPath}`).replace(/\/+$/, '') || '/';
  const query = new URLSearchParams(rawQuery);

  if (VALID_ROUTES.includes(normalized as RoutePath)) {
    return { path: normalized as RoutePath, query };
  }

  return { path: '/', query };
}

export function buildCollaborationMailto(
  inquiry: CollaborationInquiry,
  recipient = 'hsu0625@pu.edu.tw',
): string {
  const companyLabel = inquiry.companyAndContact.trim() || '貴單位';
  const subject = `[JA431 產學合作洽詢] ${companyLabel}`;
  const bodyLines = [
    '許峰豪教授 您好，',
    '',
    '謹提供本單位合作與材料診斷初談資訊如下：',
    '',
    `1. 公司／單位與聯絡人：${inquiry.companyAndContact.trim() || '（請填寫）'}`,
    `2. 聯絡 Email／電話：${inquiry.emailAndPhone.trim() || '（請填寫）'}`,
    `3. 擬洽談合作路徑：${inquiry.collaborationPath.trim() || '（靜宜大學校方委託專案 / 國科會一般型產學合作 / 尚未確定）'}`,
    `4. 材料體系與樣品型態：${inquiry.materialAndSampleForm.trim() || '（例如：電極極片／粉體／漿料，數量與保存條件）'}`,
    `5. 核心診斷問題與目標：${inquiry.diagnosticObjective.trim() || '（請簡述欲釐清之結構、介面或電化學失效現象）'}`,
    '',
    '備註：已知悉所有案件均須經靜宜大學研究發展處審查正式報價與簽約用印，且本室非 TAF（ISO/IEC 17025）認證實驗室。',
    '',
    '謝謝您，期待與您初談。',
  ];

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });

  // Use %20 instead of '+' for maximum mailto client compatibility
  return `mailto:${recipient}?${params.toString().replace(/\+/g, '%20')}`;
}

export function buildStudentMailto(
  inquiry: StudentInquiry,
  recipient = 'hsu0625@pu.edu.tw',
): string {
  const studentLabel = inquiry.nameAndDepartment.trim() || '同學';
  const subject = `[JA431 實驗室面談申請] ${studentLabel}`;
  const bodyLines = [
    '許峰豪老師 您好，',
    '',
    '我想了解加入 JA431 有機-無機儲能材料研究室的相關資訊，簡述如下：',
    `1. 姓名與系級：${inquiry.nameAndDepartment.trim() || '（請填寫）'}`,
    `2. 擬申請類別：${inquiry.programLevel.trim() || '（大學部專題生 / 碩士班研究生 / 旁聽交流）'}`,
    `3. 有興趣的方向或儀器：${inquiry.interests.trim() || '（例如：電化學分析、高熵材料、鋁離子電池）'}`,
    '',
    '方便於老師辦公時間（週一 10:00–12:00 / 週三 10:00–12:00）預約討論嗎？謝謝老師！',
  ];

  const params = new URLSearchParams({
    subject,
    body: bodyLines.join('\n'),
  });

  return `mailto:${recipient}?${params.toString().replace(/\+/g, '%20')}`;
}

export function buildFusedJa431Data(raw: Record<string, any>): FusedJa431Data {
  const homeZh = raw.homeZh ?? {};
  const homeEn = raw.homeEn ?? {};
  const piZh = raw.piZh ?? {};
  const piEn = raw.piEn ?? {};
  const skillsRaw = raw.skills ?? {};
  const hardwareRaw = Array.isArray(raw.hardwareTiers) ? raw.hardwareTiers : [];

  const focusZh: any[] = Array.isArray(piZh.researchFocusItems) ? piZh.researchFocusItems : [];
  const focusEn: any[] = Array.isArray(piEn.researchFocusItems) ? piEn.researchFocusItems : [];
  const researchFocus: ResearchFocusPillar[] = focusZh.map((item, idx) => ({
    id: String(item.icon ?? `focus-${idx + 1}`),
    titleZh: String(item.title ?? ''),
    titleEn: String(focusEn[idx]?.title ?? item.title ?? ''),
    descriptionZh: String(item.description ?? ''),
    descriptionEn: String(focusEn[idx]?.description ?? item.description ?? ''),
    tagsZh: Array.isArray(item.tags) ? item.tags.map(String) : [],
    tagsEn: Array.isArray(focusEn[idx]?.tags) ? focusEn[idx].tags.map(String) : [],
  }));

  const featZh: any[] = Array.isArray(homeZh.features) ? homeZh.features : [];
  const featEn: any[] = Array.isArray(homeEn.features) ? homeEn.features : [];
  const capabilities: LabCapabilityModule[] = featZh.map((item, idx) => ({
    id: `cap-${idx + 1}`,
    titleZh: String(item.title ?? ''),
    titleEn: String(featEn[idx]?.title ?? item.title ?? ''),
    descriptionZh: String(item.description ?? ''),
    descriptionEn: String(featEn[idx]?.description ?? item.description ?? ''),
    methods: Array.isArray(item.methods) ? item.methods.map(String) : [],
  }));

  const dirZh: any[] = Array.isArray(homeZh.researchDirections) ? homeZh.researchDirections : [];
  const dirEn: any[] = Array.isArray(homeEn.researchDirections) ? homeEn.researchDirections : [];
  const materialDirections: MaterialDirection[] = dirZh.map((item, idx) => ({
    id: `mat-${idx + 1}`,
    titleZh: String(item.title ?? ''),
    titleEn: String(dirEn[idx]?.title ?? item.title ?? ''),
    descriptionZh: String(item.description ?? ''),
    descriptionEn: String(dirEn[idx]?.description ?? item.description ?? ''),
    href: String(item.href ?? ''),
  }));

  const collabZh: string[] = Array.isArray(piZh.collaborationsItems) ? piZh.collaborationsItems : [];
  const collabEn: string[] = Array.isArray(piEn.collaborationsItems) ? piEn.collaborationsItems : [];
  const collaborations: BilingualItem[] = collabZh.map((zh, idx) => ({
    zh: String(zh),
    en: String(collabEn[idx] ?? zh),
  }));

  const linksZh: any[] = Array.isArray(piZh.externalLinksItems) ? piZh.externalLinksItems : [];
  const linksEn: any[] = Array.isArray(piEn.externalLinksItems) ? piEn.externalLinksItems : [];
  const externalLinks: ExternalReferenceLink[] = linksZh.map((item, idx) => ({
    titleZh: String(item.title ?? ''),
    titleEn: String(linksEn[idx]?.title ?? item.title ?? ''),
    href: String(item.href ?? ''),
  }));

  const mapOutputs = (key: string): AcademicOutputItem[] => {
    const listZh: any[] = Array.isArray(piZh.outputsItems?.[key]) ? piZh.outputsItems[key] : [];
    const listEn: any[] = Array.isArray(piEn.outputsItems?.[key]) ? piEn.outputsItems[key] : [];
    return listZh.map((item, idx) => {
      const metaZh = String(item.meta ?? '');
      const metaEn = String(listEn[idx]?.meta ?? metaZh);
      return {
        id: `${key}-${idx + 1}`,
        titleZh: String(item.title ?? ''),
        titleEn: String(listEn[idx]?.title ?? item.title ?? ''),
        metaZh,
        metaEn,
        year: extractYear(metaZh) || extractYear(metaEn),
        href: String(item.href ?? ''),
      };
    });
  };

  const piMember = Array.isArray(skillsRaw.members) ? skillsRaw.members[0] : null;
  const piSkillsMap: Record<string, number> = {};
  if (Array.isArray(piMember?.skills)) {
    const levelMap: Record<string, number> = {
      beginner: 2,
      intermediate: 3,
      advanced: 4,
      expert: 5,
    };
    for (const entry of piMember.skills) {
      if (entry?.skillId) {
        piSkillsMap[String(entry.skillId)] = levelMap[String(entry.proficiency)] ?? 4;
      }
    }
  } else if (piMember?.skills && typeof piMember.skills === 'object') {
    for (const [k, v] of Object.entries(piMember.skills)) {
      piSkillsMap[k] = Number(v);
    }
  }

  const skillCategories: SkillCategory[] = (Array.isArray(skillsRaw.categories)
    ? skillsRaw.categories
    : []
  ).map((c: any) => ({
    id: String(c.id),
    nameZh: String(c.name ?? ''),
    nameEn: String(c.localizedNames?.en ?? c.name ?? ''),
    descriptionZh: String(c.description ?? ''),
    descriptionEn: String(c.localizedDescriptions?.en ?? c.description ?? ''),
    color: String(c.color ?? '#2563eb'),
  }));

  const skills: SkillEntry[] = (Array.isArray(skillsRaw.skills) ? skillsRaw.skills : []).map(
    (s: any) => ({
      id: String(s.id),
      nameZh: String(s.name ?? ''),
      nameEn: String(s.localizedNames?.en ?? s.name ?? ''),
      descriptionZh: String(s.description ?? ''),
      descriptionEn: String(s.localizedDescriptions?.en ?? s.description ?? ''),
      belongsTo: Array.isArray(s.belongsTo) ? s.belongsTo.map(String) : [],
      piLevel: Number(piSkillsMap[String(s.id)] ?? 4),
    }),
  );

  const hardwareTiers: HardwareTier[] = hardwareRaw.map((tier: any) => ({
    id: String(tier.id ?? ''),
    tier: Number(tier.tier ?? 1),
    nameZh: String(tier.nameZh ?? ''),
    nameEn: String(tier.nameEn ?? tier.nameZh ?? ''),
    descriptionZh: String(tier.descriptionZh ?? ''),
    descriptionEn: String(tier.descriptionEn ?? tier.descriptionZh ?? ''),
    items: (Array.isArray(tier.items) ? tier.items : []).map((item: any) => ({
      id: String(item.id ?? ''),
      nameZh: String(item.nameZh ?? ''),
      nameEn: String(item.nameEn ?? item.nameZh ?? ''),
      specZh: String(item.specZh ?? ''),
      specEn: String(item.specEn ?? item.specZh ?? ''),
      purposeZh: String(item.purposeZh ?? ''),
      purposeEn: String(item.purposeEn ?? item.purposeZh ?? ''),
      ...(item.image ? { image: String(item.image) } : {}),
    })),
  }));

  return {
    labCode: 'JA431',
    institutionZh: String(homeZh.lab?.institution ?? '靜宜大學應用化學系'),
    institutionEn: String(
      homeEn.lab?.institution ?? 'Department of Applied Chemistry, Providence University',
    ),
    fullPhone: String(piZh.phone ?? '(04) 2632-8001 分機 15205'),
    departmentUrl: String(
      homeZh.lab?.website ?? 'https://chem.pu.edu.tw/p/403-1108-30.php?Lang=zh-tw',
    ),
    piProfileUrl: String(
      piZh.profileUrl ?? 'https://chem.pu.edu.tw/p/404-1108-40133.php?Lang=zh-tw',
    ),
    piPublicationsUrl: String(
      homeZh.lab?.director?.publicationsUrl ??
        'https://alcat.pu.edu.tw/_research/search/t_research.php?MjAyMjAmMTA4MjEy',
    ),
    researchFocus,
    capabilities,
    materialDirections,
    collaborations,
    externalLinks,
    outputs: {
      publications: mapOutputs('publications'),
      projects: mapOutputs('projects'),
      conferences: mapOutputs('conferences'),
      patents: mapOutputs('patents'),
    },
    skillCategories,
    skills,
    hardwareTiers,
  };
}

export function searchFusedContent(
  query: string,
  baseData: SiteData,
  ja431: FusedJa431Data,
  baseSearch: (q: string, d: SiteData) => SearchResult[],
): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: SearchResult[] = baseSearch(query, baseData).map((item) => ({
    ...item,
    href: item.href.startsWith('/projects')
      ? '#/publications?tab=projects'
      : item.href.startsWith('/publications')
        ? '#/publications'
        : item.href.startsWith('/#')
          ? '#/'
          : item.href.startsWith('#/')
            ? item.href
            : `#${item.href.startsWith('/') ? '' : '/'}${item.href}`,
  }));

  const seenTitles = new Set(results.map((r) => r.title.toLowerCase()));

  for (const tier of ja431.hardwareTiers) {
    for (const hw of tier.items) {
      const hay = `${hw.nameZh} ${hw.nameEn} ${hw.specZh} ${hw.specEn} ${hw.purposeZh}`.toLowerCase();
      if (hay.includes(q)) {
        results.push({
          id: `ja431-${hw.id}`,
          category: 'expertise',
          title: `${hw.nameZh}`,
          snippet: `${tier.nameZh} · ${hw.specZh}`,
          href: '#/capabilities',
        });
      }
    }
  }

  for (const pub of ja431.outputs.publications) {
    const hay = `${pub.titleZh} ${pub.titleEn} ${pub.metaZh} ${pub.metaEn}`.toLowerCase();
    if (hay.includes(q) && !seenTitles.has(pub.titleEn.toLowerCase())) {
      results.push({
        id: `ja431-${pub.id}`,
        category: 'publication',
        title: pub.titleEn || pub.titleZh,
        snippet: `${pub.metaZh} · ${pub.metaEn}`,
        href: '#/publications',
      });
    }
  }

  for (const proj of ja431.outputs.projects) {
    const hay = `${proj.titleZh} ${proj.titleEn} ${proj.metaZh} ${proj.metaEn}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({
        id: `ja431-${proj.id}`,
        category: 'project',
        title: proj.titleZh,
        snippet: `${proj.metaZh} — ${proj.titleEn}`,
        href: '#/publications?tab=projects',
      });
    }
  }

  for (const pat of ja431.outputs.patents) {
    const hay = `${pat.titleZh} ${pat.titleEn} ${pat.metaZh} ${pat.metaEn}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({
        id: `ja431-${pat.id}`,
        category: 'patent',
        title: pat.titleZh,
        snippet: pat.metaZh,
        href: '#/publications?tab=patents',
      });
    }
  }

  for (const skill of ja431.skills) {
    const hay = `${skill.nameZh} ${skill.nameEn} ${skill.descriptionZh} ${skill.descriptionEn}`.toLowerCase();
    if (hay.includes(q)) {
      results.push({
        id: `ja431-skill-${skill.id}`,
        category: 'expertise',
        title: `${skill.nameZh} / ${skill.nameEn}`,
        snippet: skill.descriptionZh,
        href: '#/capabilities',
      });
    }
  }

  return results.slice(0, 18);
}
