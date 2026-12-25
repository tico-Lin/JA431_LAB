import { load as loadYaml } from 'js-yaml';

export type LanguageMode = 'bilingual' | 'zh' | 'en';

export interface MenuItem {
  name: string;
  url: string;
  weight: number;
}

export interface SiteConfig {
  name: string;
  organization: string;
  tagline: string;
  description: string;
  footerText: string;
  copyrightNotice: string;
  header: {
    sticky: boolean;
    search: boolean;
    themeToggle: boolean;
    languageSwitcher: boolean;
  };
  menu: MenuItem[];
}

export interface CoreSkill {
  id: string;
  zh: string;
  en: string;
  detailZh?: string;
  detailEn?: string;
}

export interface ContactInfo {
  phoneZh: string;
  phoneEn: string;
  email: string;
  hoursZh: string;
  hoursEn: string;
}

export interface AdminProfile {
  title: string;
  summary: string;
  piNameZh: string;
  piNameEn: string;
  roleZh: string;
  roleEn: string;
  affiliationZh: string;
  affiliationEn: string;
  bioZh: string;
  bioEn: string;
  shortBioZh: string;
  shortBioEn: string;
  cvButtonText: string;
  cvUrl: string;
  contactButtonText: string;
  contactUrl: string;
  aboutHeading: string;
  skillsTitle: string;
  skillsSummary: string;
  skills: CoreSkill[];
  contact: ContactInfo;
}

export interface ResearchProjectItem {
  id: string;
  zh: string;
  en: string;
  period: string;
}

export interface PatentInfo {
  nameZh: string;
  nameEn: string;
  periodZh: string;
  periodEn: string;
  descriptionZh: string;
  descriptionEn: string;
}

export interface ProjectsAndPatents {
  slug: string;
  title: string;
  summary: string;
  featured: boolean;
  projectsOverviewZh: string;
  projectsOverviewEn: string;
  projects: ResearchProjectItem[];
  patent: PatentInfo;
}

export interface SelectedPublication {
  id: string;
  authors: string;
  year: string;
  title: string;
  journal: string;
  volumePages: string;
  highlightZh: string;
  highlightEn: string;
  citationApa: string;
  bibtex: string;
}

export interface SiteData {
  config: SiteConfig;
  profile: AdminProfile;
  projectsAndPatents: ProjectsAndPatents;
  publicationsTitle: string;
  publicationsSummary: string;
  publications: SelectedPublication[];
}

export interface SearchResult {
  id: string;
  category: 'publication' | 'project' | 'patent' | 'expertise' | 'profile';
  title: string;
  snippet: string;
  href: string;
}

export function parseFrontmatter<T extends Record<string, unknown>>(raw: string): {
  data: T;
  content: string;
} {
  const normalized = raw.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return { data: {} as T, content: normalized.trim() };
  }
  const parsed = (loadYaml(match[1]) as T | undefined) ?? ({} as T);
  return {
    data: parsed,
    content: match[2].trim(),
  };
}

export function formatBilingualLabel(raw: string, mode: LanguageMode): string {
  const trimmed = raw.trim();
  const parts = trimmed.split(/\s*\/\s*/);
  if (parts.length < 2) {
    return trimmed;
  }
  const zhPart = parts[0].trim();
  const enPart = parts.slice(1).join(' / ').trim();
  if (mode === 'zh') return zhPart;
  if (mode === 'en') return enPart;
  return `${zhPart} / ${enPart}`;
}

export function stripMarkdownFormatting(text: string): string {
  return text
    .replace(/^>\s?/gm, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/\*(.*?)\*/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

export function parseSiteConfig(paramsYamlRaw: string, menusYamlRaw: string): SiteConfig {
  const paramsDoc = (loadYaml(paramsYamlRaw) as Record<string, any>) ?? {};
  const hb = paramsDoc.hugoblox ?? {};
  const identity = hb.identity ?? {};
  const header = hb.header ?? {};
  const footer = hb.footer ?? {};
  const copyright = hb.copyright ?? {};

  const menusDoc = (loadYaml(menusYamlRaw) as Record<string, any>) ?? {};
  const mainMenu: MenuItem[] = Array.isArray(menusDoc.main)
    ? menusDoc.main
        .map((item: Record<string, any>) => ({
          name: String(item.name ?? ''),
          url: String(item.url ?? '/'),
          weight: Number(item.weight ?? 0),
        }))
        .sort((a, b) => a.weight - b.weight)
    : [];

  return {
    name: String(identity.name ?? 'Advanced Electrochemistry & Materials Lab'),
    organization: String(identity.organization ?? identity.name ?? ''),
    tagline: String(identity.tagline ?? ''),
    description: String(identity.description ?? ''),
    footerText: String(footer.text ?? identity.name ?? ''),
    copyrightNotice: String(copyright.notice ?? ''),
    header: {
      sticky: header.sticky !== false,
      search: header.search !== false,
      themeToggle: header.theme_toggle !== false,
      languageSwitcher: header.language_switcher !== false,
    },
    menu: mainMenu,
  };
}

function splitSkillDetail(raw: string): { main: string; detail?: string } {
  const lines = raw
    .trim()
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  if (lines.length >= 2) {
    return {
      main: lines[0],
      detail: lines.slice(1).join(' ').replace(/^[（(]|[）)]$/g, ''),
    };
  }
  return { main: lines[0] ?? '' };
}

export function parseAdminProfile(adminMdRaw: string, homeMdRaw: string): AdminProfile {
  const adminFm = parseFrontmatter<Record<string, any>>(adminMdRaw).data;
  const homeFm = parseFrontmatter<Record<string, any>>(homeMdRaw).data;

  const adminSections: any[] = Array.isArray(adminFm.sections) ? adminFm.sections : [];
  const homeSections: any[] = Array.isArray(homeFm.sections) ? homeFm.sections : [];

  const homeBioSection = homeSections.find((s) => s.block === 'resume-biography-3');
  const adminBioSection = adminSections.find((s) => s.block === 'resume-biography-3');
  const skillsSection = adminSections.find((s) => s.block === 'resume-skills');
  const markdownSection = adminSections.find((s) => s.block === 'markdown');

  const bioLines = String(adminBioSection?.content?.text ?? '')
    .split('\n')
    .map((line) => line.replace(/^>\s?/, '').trim())
    .filter((line) => line.length > 0 && !line.startsWith('**關於助理教授'));

  const bioZh = stripMarkdownFormatting(bioLines[0] ?? '');
  const bioEn = stripMarkdownFormatting(bioLines[1] ?? '');

  const mdLines = String(markdownSection?.content?.text ?? '')
    .split('\n')
    .map((line) => line.replace(/^>\s?/, '').trim())
    .filter(Boolean);

  const shortBioZh = stripMarkdownFormatting(
    mdLines.find((l) => l.startsWith('許峰豪助理教授')) ?? bioZh,
  );
  const shortBioEn = stripMarkdownFormatting(
    mdLines.find((l) => l.includes('Dr. Feng-Hao Hsu earned his Ph.D.')) ?? bioEn,
  );

  const phoneLine = mdLines.find((l) => l.includes('辦公室電話')) ?? '';
  const emailLine = mdLines.find((l) => l.includes('電子郵件')) ?? '';
  const hoursLine = mdLines.find((l) => l.includes('辦公時間')) ?? '';

  const phoneMatch = phoneLine.match(/辦公室電話：([^/]+)\/\s*Office Phone:\s*(.+)$/);
  const emailMatch = emailLine.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
  const hoursMatch = hoursLine.match(/辦公時間：([^/]+)\/\s*Office Hours:\s*(.+)$/);

  const rawSkills: any[] = Array.isArray(skillsSection?.content?.skills)
    ? skillsSection.content.skills
    : [];

  const skills: CoreSkill[] = rawSkills.map((s, index) => {
    const zhParts = splitSkillDetail(String(s.name ?? ''));
    const enParts = splitSkillDetail(String(s.name_en ?? ''));
    return {
      id: `skill-${index + 1}`,
      zh: zhParts.main,
      en: enParts.main,
      detailZh: zhParts.detail,
      detailEn: enParts.detail,
    };
  });

  const rawCvUrl = String(homeBioSection?.content?.button?.url ?? 'uploads/resume.pdf');
  const cvUrl = rawCvUrl.startsWith('/') ? rawCvUrl : `/${rawCvUrl}`;

  return {
    title: String(adminFm.title ?? 'About and PI Profile'),
    summary: String(adminFm.summary ?? ''),
    piNameZh: '許峰豪 助理教授',
    piNameEn: 'Dr. Feng-Hao Hsu',
    roleZh: '助理教授・實驗室主持人',
    roleEn: 'Assistant Professor & Principal Investigator',
    affiliationZh: '國立中興大學 材料科學與工程學系 博士',
    affiliationEn: 'Ph.D., Materials Science & Engineering, National Chung Hsing University',
    bioZh,
    bioEn,
    shortBioZh,
    shortBioEn,
    cvButtonText: String(homeBioSection?.content?.button?.text ?? 'Download CV'),
    cvUrl,
    contactButtonText: String(adminBioSection?.content?.button?.text ?? 'Contact'),
    contactUrl: String(adminBioSection?.content?.button?.url ?? 'mailto:hsu0625@pu.edu.tw'),
    aboutHeading: String(homeBioSection?.content?.headings?.about ?? '關於 / About'),
    skillsTitle: String(skillsSection?.content?.title ?? '核心專長 / Core Expertise'),
    skillsSummary: String(skillsSection?.content?.text ?? ''),
    skills,
    contact: {
      phoneZh: phoneMatch ? phoneMatch[1].trim() : '分機 15205',
      phoneEn: phoneMatch ? phoneMatch[2].trim() : 'Ext. 15205',
      email: emailMatch ? emailMatch[1].trim() : 'hsu0625@pu.edu.tw',
      hoursZh: hoursMatch ? hoursMatch[1].trim() : '週一 10:00-12:00，週三 10:00-12:00',
      hoursEn: hoursMatch ? hoursMatch[2].trim() : 'Monday 10:00-12:00, Wednesday 10:00-12:00',
    },
  };
}

export function parseSupercapacitorProject(projectMdRaw: string): ProjectsAndPatents {
  const { data, content } = parseFrontmatter<Record<string, any>>(projectMdRaw);
  const cleaned = content
    .split('\n')
    .map((line) => line.replace(/^>\s?/, '').trim());

  const dividerIndex = cleaned.findIndex((l) => l === '---');
  const projectLines = (dividerIndex >= 0 ? cleaned.slice(0, dividerIndex) : cleaned).filter(
    Boolean,
  );
  const patentLines = (dividerIndex >= 0 ? cleaned.slice(dividerIndex + 1) : []).filter(Boolean);

  const zhProjectItems = projectLines
    .filter((l) => /^\d+\.\s+/.test(l))
    .map((l) => l.replace(/^\d+\.\s+/, '').trim());
  const enProjectItems = projectLines
    .filter((l) => /^\*\*\d+\.\s+/.test(l))
    .map((l) => stripMarkdownFormatting(l).replace(/^\d+\.\s+/, '').trim());

  const projects: ResearchProjectItem[] = zhProjectItems.map((zhText, idx) => {
    const enText = enProjectItems[idx] ?? '';
    const periodMatch = (enText || zhText).match(/(\d{4}[–-]\d{4})/);
    return {
      id: `project-${idx + 1}`,
      zh: zhText,
      en: enText,
      period: periodMatch ? periodMatch[1] : '',
    };
  });

  const projectsOverviewZh = stripMarkdownFormatting(
    projectLines.find((l) => l.startsWith('本實驗室專長於')) ?? '',
  );
  const projectsOverviewEn = stripMarkdownFormatting(
    projectLines.find((l) => l.startsWith('Our laboratory specializes')) ?? '',
  );

  const patentNameLine = patentLines.find((l) => l.includes('專利名稱：')) ?? '';
  const patentNameEnLine = patentLines.find((l) => l.includes('Patent Name:')) ?? '';
  const patentPeriodLine = patentLines.find((l) => l.includes('專利期限：')) ?? '';
  const patentPeriodEnLine = patentLines.find((l) => l.includes('Patent Period:')) ?? '';
  const patentDescZh = stripMarkdownFormatting(
    patentLines.find((l) => l.startsWith('本專利技術展現')) ?? '',
  );
  const patentDescEn = stripMarkdownFormatting(
    patentLines.find((l) => l.startsWith('This patent reflects')) ?? '',
  );

  return {
    slug: 'industry-supercapacitor',
    title: String(data.title ?? 'Research Projects & Patents'),
    summary: String(data.summary ?? ''),
    featured: Boolean(data.featured ?? true),
    projectsOverviewZh,
    projectsOverviewEn,
    projects,
    patent: {
      nameZh: stripMarkdownFormatting(
        patentNameLine.replace(/^-\s*專利名稱：/, '').replace(/[（(][^）)]+[）)]。?$/, ''),
      ),
      nameEn: stripMarkdownFormatting(patentNameEnLine.replace(/^\*\*Patent Name:\s*/, '')).replace(
        /\.$/,
        '',
      ),
      periodZh: stripMarkdownFormatting(patentPeriodLine.replace(/^-\s*專利期限：/, '')).replace(
        /。$/,
        '',
      ),
      periodEn: stripMarkdownFormatting(
        patentPeriodEnLine.replace(/^\*\*Patent Period:\s*/, ''),
      ).replace(/\.$/, ''),
      descriptionZh: patentDescZh,
      descriptionEn: patentDescEn,
    },
  };
}

export function generateBibTeX(pub: Omit<SelectedPublication, 'bibtex'>): string {
  const firstAuthorLast = (pub.authors.split(',')[0] ?? 'hsu')
    .toLowerCase()
    .replace(/[^a-z]/g, '');
  const firstWord = (pub.title.split(/\s+/).find((w) => w.length > 3) ?? 'paper')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
  const citeKey = `${firstAuthorLast}${pub.year}${firstWord}`;

  const volPages = pub.volumePages.trim();
  const [volPart, pagesPart] = volPages.split(',').map((s) => s.trim());

  const fields: string[] = [
    `  author = {${pub.authors.replace(/\.$/, '')}}`,
    `  title = {${pub.title.replace(/\.$/, '')}}`,
    `  journal = {${pub.journal}}`,
    `  year = {${pub.year}}`,
  ];
  if (volPart) {
    fields.push(`  volume = {${volPart}}`);
  }
  if (pagesPart) {
    fields.push(`  pages = {${pagesPart.replace(/-/g, '--')}}`);
  }

  return `@article{${citeKey},\n${fields.join(',\n')}\n}`;
}

export function parseSelectedPublications(pubIndexMdRaw: string): {
  title: string;
  summary: string;
  publications: SelectedPublication[];
} {
  const { data, content } = parseFrontmatter<Record<string, any>>(pubIndexMdRaw);
  const blocks = content
    .split(/\n>\s*---\s*\n|\n---\n/)
    .map((b) =>
      b
        .split('\n')
        .map((line) => line.replace(/^>\s?/, '').trim())
        .filter(Boolean),
    )
    .filter((lines) => lines.length > 0);

  const publications: SelectedPublication[] = blocks.map((lines, idx) => {
    const citationLine = lines[0] ?? '';
    const highlightZh = stripMarkdownFormatting(lines[1] ?? '');
    const highlightEn = stripMarkdownFormatting(lines[2] ?? '');

    const citationMatch = citationLine.match(
      /^\*\*(.+?)\s+\((\d{4})\)\.\*\*\s+(.+?)\.\s+\*(.+?)\*(?:,\s*(.+?))?\.?$/,
    );

    const authors = citationMatch ? citationMatch[1].trim() : 'Hsu, F.-H., et al.';
    const year = citationMatch ? citationMatch[2].trim() : '2026';
    const title = citationMatch ? citationMatch[3].trim() : stripMarkdownFormatting(citationLine);
    const journal = citationMatch ? citationMatch[4].trim() : '';
    const volumePages = citationMatch?.[5] ? citationMatch[5].replace(/\.$/, '').trim() : '';

    const citationApa = `${authors} (${year}). ${title}. ${journal}${volumePages ? `, ${volumePages}` : ''}.`;

    const basePub = {
      id: `pub-${year}-${idx + 1}`,
      authors,
      year,
      title,
      journal,
      volumePages,
      highlightZh,
      highlightEn,
      citationApa,
    };

    return {
      ...basePub,
      bibtex: generateBibTeX(basePub),
    };
  });

  return {
    title: String(data.title ?? 'Selected Publications'),
    summary: String(data.summary ?? ''),
    publications,
  };
}

export function searchSiteContent(query: string, data: SiteData): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const results: SearchResult[] = [];

  for (const pub of data.publications) {
    const haystack = [
      pub.title,
      pub.authors,
      pub.journal,
      pub.year,
      pub.highlightZh,
      pub.highlightEn,
    ]
      .join(' ')
      .toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: pub.id,
        category: 'publication',
        title: `${pub.title} (${pub.year})`,
        snippet: `${pub.journal}${pub.volumePages ? `, ${pub.volumePages}` : ''} — ${pub.highlightEn}`,
        href: `/publications#${pub.id}`,
      });
    }
  }

  for (const proj of data.projectsAndPatents.projects) {
    const haystack = `${proj.zh} ${proj.en} ${proj.period}`.toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: proj.id,
        category: 'project',
        title: proj.en || proj.zh,
        snippet: proj.zh,
        href: `/projects/${data.projectsAndPatents.slug}`,
      });
    }
  }

  const pat = data.projectsAndPatents.patent;
  const patHaystack = [
    pat.nameZh,
    pat.nameEn,
    pat.periodZh,
    pat.periodEn,
    pat.descriptionZh,
    pat.descriptionEn,
  ]
    .join(' ')
    .toLowerCase();
  if (patHaystack.includes(q)) {
    results.push({
      id: 'patent-supercapacitor',
      category: 'patent',
      title: `${pat.nameZh} / ${pat.nameEn}`,
      snippet: `${pat.periodZh} — ${pat.descriptionEn}`,
      href: `/projects/${data.projectsAndPatents.slug}#patent`,
    });
  }

  for (const skill of data.profile.skills) {
    const haystack = `${skill.zh} ${skill.en} ${skill.detailZh ?? ''} ${skill.detailEn ?? ''}`.toLowerCase();
    if (haystack.includes(q)) {
      results.push({
        id: skill.id,
        category: 'expertise',
        title: `${skill.zh} / ${skill.en}`,
        snippet: skill.detailEn || skill.detailZh || data.profile.skillsTitle,
        href: '/#expertise',
      });
    }
  }

  const bioHaystack = [
    data.profile.piNameZh,
    data.profile.piNameEn,
    data.profile.bioZh,
    data.profile.bioEn,
    data.profile.contact.email,
    data.profile.contact.phoneZh,
  ]
    .join(' ')
    .toLowerCase();
  if (bioHaystack.includes(q)) {
    results.push({
      id: 'pi-profile',
      category: 'profile',
      title: `${data.profile.piNameZh} / ${data.profile.piNameEn}`,
      snippet: data.profile.bioEn,
      href: '/#about',
    });
  }

  return results;
}
