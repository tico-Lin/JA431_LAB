import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import {
  buildCollaborationMailto,
  buildFusedJa431Data,
  buildStudentMailto,
  parseHashRoute,
  searchFusedContent,
} from './ja431Logic';
import {
  parseAdminProfile,
  parseSelectedPublications,
  parseSiteConfig,
  parseSupercapacitorProject,
  searchSiteContent,
  type SiteData,
} from './contentParser';

const root = process.cwd();
const rawText = fs.readFileSync(path.join(root, 'src/data/ja431Raw.json'), 'utf-8');
const rawJa431 = JSON.parse(rawText);
const ja431 = buildFusedJa431Data(rawJa431);

test('buildFusedJa431Data loads cleaned instrument inventory and outputs with zero toxic strings', () => {
  assert.equal(ja431.labCode, 'JA431');
  assert.equal(ja431.hardwareTiers.length, 2);
  assert.equal(ja431.hardwareTiers[0].items.length, 5);
  assert.ok(ja431.hardwareTiers[0].items.every((item) => item.image?.startsWith('images/instruments/')));
  assert.equal(ja431.hardwareTiers[1].items.length, 6);
  assert.equal(ja431.researchFocus.length, 3);
  assert.equal(ja431.outputs.publications.length, 14);
  assert.equal(ja431.outputs.projects.length, 7);
  assert.equal(ja431.outputs.conferences.length, 9);
  assert.equal(ja431.outputs.patents.length, 1);
  const banned = new RegExp(
    [
      ['SU', '8010'].join(''),
      ['Smart', 'Lab'].join(''),
      ['NT', '\\$600'].join(''),
      ['NT', '\\$1,500'].join(''),
      ['base', 'Price'].join(''),
      ['2027-01', '-21'].join(''),
      ['certi', 'fied'].join(''),
      ['quick ', 'turnaround'].join(''),
      ['commercial ', 'testing'].join(''),
    ].join('|'),
    'i',
  );
  assert.doesNotMatch(rawText, banned);
  assert.match(rawText, /Hitachi TM4000/);
  assert.match(rawText, /40 kV \/ 30 mA/);
});

test('parseHashRoute handles root, 6 valid routes, UTM params, tab query, and fallback', () => {
  assert.equal(parseHashRoute('').path, '/');
  assert.equal(parseHashRoute('#').path, '/');
  assert.equal(parseHashRoute('#/').path, '/');
  assert.equal(parseHashRoute('#/research').path, '/research');
  assert.equal(parseHashRoute('#/capabilities').path, '/capabilities');
  assert.equal(parseHashRoute('#/join').path, '/join');

  const collab = parseHashRoute('#/collaborate?utm_source=dm&utm_medium=pdf');
  assert.equal(collab.path, '/collaborate');
  assert.equal(collab.query.get('utm_source'), 'dm');
  assert.equal(collab.query.get('utm_medium'), 'pdf');

  const pubs = parseHashRoute('#/publications?tab=projects');
  assert.equal(pubs.path, '/publications');
  assert.equal(pubs.query.get('tab'), 'projects');

  assert.equal(parseHashRoute('#/unknown-route').path, '/');
});

test('buildCollaborationMailto generates valid prefilled mailto URI with all 5 fields', () => {
  const url = buildCollaborationMailto({
    companyAndContact: '測試材料股份有限公司 / 林研發',
    emailAndPhone: 'lin@example.com / 0912-345-678',
    collaborationPath: '靜宜大學校方委託專案',
    materialAndSampleForm: 'W-doped MoO3 電極極片 3 片',
    diagnosticObjective: '高倍率循環後阻抗增加之根因診斷',
  });

  assert.ok(url.startsWith('mailto:hsu0625@pu.edu.tw?'));
  const parsed = new URL(url);
  assert.equal(parsed.searchParams.get('subject'), '[JA431 產學合作洽詢] 測試材料股份有限公司 / 林研發');
  const body = parsed.searchParams.get('body') ?? '';
  assert.match(body, /測試材料股份有限公司 \/ 林研發/);
  assert.match(body, /lin@example\.com \/ 0912-345-678/);
  assert.match(body, /靜宜大學校方委託專案/);
  assert.match(body, /W-doped MoO3 電極極片 3 片/);
  assert.match(body, /高倍率循環後阻抗增加之根因診斷/);
  assert.doesNotMatch(body, /NT\$|TWD|預估總金額/);
});

test('buildStudentMailto generates clean student inquiry URI without administrative/tax terms', () => {
  const url = buildStudentMailto({
    nameAndDepartment: '應化三 王同學',
    programLevel: '大學部專題生',
    interests: '電化學分析與高熵材料',
  });
  const parsed = new URL(url);
  const body = parsed.searchParams.get('body') ?? '';
  assert.match(body, /應化三 王同學/);
  assert.doesNotMatch(body, /營業稅|行政管理費|TAF|產創條例/);
});

test('searchFusedContent returns new hash routes and excludes pricing snippets', () => {
  const read = (p: string) => fs.readFileSync(path.join(root, p), 'utf-8');
  const pubs = parseSelectedPublications(read('content/publications/_index.md'));
  const baseData: SiteData = {
    config: parseSiteConfig(read('config/_default/params.yaml'), read('config/_default/menus.yaml')),
    profile: parseAdminProfile(read('content/authors/admin/_index.md'), read('content/_index.md')),
    projectsAndPatents: parseSupercapacitorProject(
      read('content/projects/industry-supercapacitor/index.md'),
    ),
    publicationsTitle: pubs.title,
    publicationsSummary: pubs.summary,
    publications: pubs.publications,
  };

  const results = searchFusedContent('TM4000', baseData, ja431, searchSiteContent);
  assert.ok(results.length >= 1);
  assert.ok(results.every((r) => r.href.startsWith('#/')));
  assert.ok(results.some((r) => r.href === '#/capabilities'));
  assert.ok(results.every((r) => !/TWD|NT\$/i.test(r.snippet)));
});
