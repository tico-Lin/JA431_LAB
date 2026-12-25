import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  formatBilingualLabel,
  parseAdminProfile,
  parseSelectedPublications,
  parseSiteConfig,
  parseSupercapacitorProject,
  searchSiteContent,
  type SiteData,
} from './contentParser';

const root = process.cwd();
const readRepoFile = (relPath: string) => fs.readFileSync(path.join(root, relPath), 'utf-8');

const paramsRaw = readRepoFile('config/_default/params.yaml');
const menusRaw = readRepoFile('config/_default/menus.yaml');
const homeRaw = readRepoFile('content/_index.md');
const adminRaw = readRepoFile('content/authors/admin/_index.md');
const projectRaw = readRepoFile('content/projects/industry-supercapacitor/index.md');
const pubIndexRaw = readRepoFile('content/publications/_index.md');

const siteData: SiteData = {
  config: parseSiteConfig(paramsRaw, menusRaw),
  profile: parseAdminProfile(adminRaw, homeRaw),
  projectsAndPatents: parseSupercapacitorProject(projectRaw),
  ...(() => {
    const parsed = parseSelectedPublications(pubIndexRaw);
    return {
      publicationsTitle: parsed.title,
      publicationsSummary: parsed.summary,
      publications: parsed.publications,
    };
  })(),
};

test('parseSiteConfig extracts lab identity and ordered menu links', () => {
  assert.match(siteData.config.name, /先進電化學與材料實驗室/);
  assert.match(siteData.config.name, /Advanced Electrochemistry & Materials Lab/);
  assert.equal(siteData.config.menu.length, 4);
  assert.equal(siteData.config.menu[0].url, '/#about');
  assert.equal(siteData.config.menu[2].url, 'publications/');
  assert.equal(siteData.config.menu[3].url, '/#contact');
});

test('parseAdminProfile extracts bilingual bio, 4 core skills, CV URL, and contact details', () => {
  assert.match(siteData.profile.bioZh, /許峰豪助理教授/);
  assert.match(siteData.profile.bioEn, /Dr\. Feng-Hao Hsu/);
  assert.equal(siteData.profile.cvUrl, '/uploads/resume.pdf');
  assert.equal(siteData.profile.contact.email, 'hsu0625@pu.edu.tw');
  assert.match(siteData.profile.contact.phoneEn, /15205/);
  assert.equal(siteData.profile.skills.length, 4);
  assert.equal(siteData.profile.skills[1].en, 'Solid-State Batteries');
});

test('parseSupercapacitorProject extracts both research projects and invention patent', () => {
  assert.equal(siteData.projectsAndPatents.projects.length, 2);
  assert.equal(siteData.projectsAndPatents.projects[0].period, '2025–2026');
  assert.equal(siteData.projectsAndPatents.projects[1].period, '2024–2025');
  assert.match(siteData.projectsAndPatents.patent.nameZh, /超級電容/);
  assert.match(siteData.projectsAndPatents.patent.nameEn, /supercapacitor/i);
  assert.match(siteData.projectsAndPatents.patent.periodZh, /2016\/02/);
});

test('parseSelectedPublications parses all 4 publications with BibTeX and bilingual highlights', () => {
  assert.equal(siteData.publications.length, 4);
  assert.equal(siteData.publications[0].year, '2026');
  assert.equal(siteData.publications[0].journal, 'Journal of Energy Storage');
  assert.match(siteData.publications[0].highlightZh, /同步輻射光譜技術/);
  assert.match(siteData.publications[0].bibtex, /^@article\{hsu2026/);
  assert.equal(siteData.publications[3].year, '2021');
  assert.equal(siteData.publications[3].journal, 'Nanomaterials');
});

test('formatBilingualLabel handles bilingual, zh, and en modes', () => {
  assert.equal(formatBilingualLabel('發表文獻 / Publications', 'bilingual'), '發表文獻 / Publications');
  assert.equal(formatBilingualLabel('發表文獻 / Publications', 'zh'), '發表文獻');
  assert.equal(formatBilingualLabel('發表文獻 / Publications', 'en'), 'Publications');
});

test('searchSiteContent finds Chinese and English matches across content types', () => {
  const moo3Results = searchSiteContent('MoO3', siteData);
  assert.ok(moo3Results.length >= 2);
  assert.equal(moo3Results[0].category, 'publication');

  const zhPatentResults = searchSiteContent('超級電容', siteData);
  assert.ok(zhPatentResults.some((r) => r.category === 'patent'));

  const emptyResults = searchSiteContent('   ', siteData);
  assert.equal(emptyResults.length, 0);
});
