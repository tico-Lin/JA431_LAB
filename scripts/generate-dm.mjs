import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import QRCode from 'qrcode';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const compliance = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src/data/compliance.json'), 'utf-8'),
);
const ja431Raw = JSON.parse(
  fs.readFileSync(path.join(rootDir, 'src/data/ja431Raw.json'), 'utf-8'),
);

const outPdf = path.join(rootDir, 'public/dm', compliance.dmFileName);
const outHtml = path.join('/tmp', 'ja431-evergreen-dm.html');

const escapeHtml = (str) =>
  String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

const qrSvg = await QRCode.toString(compliance.qrTargetUrl, {
  type: 'svg',
  errorCorrectionLevel: 'M',
  margin: 1,
  width: 118,
  color: {
    dark: '#0f172a',
    light: '#ffffff',
  },
});

const tier1 = ja431Raw.hardwareTiers[0];
const tier2 = ja431Raw.hardwareTiers[1];

const renderTierRows = (tier) =>
  tier.items
    .map(
      (item) => `
      <tr>
        <td class="hw-name">${escapeHtml(item.nameZh)}</td>
        <td class="hw-spec">${escapeHtml(item.specZh)}</td>
        <td class="hw-purpose">${escapeHtml(item.purposeZh)}</td>
      </tr>`,
    )
    .join('');

const renderScopeRows = () =>
  compliance.scopeTable
    .map(
      (row) => `
      <tr>
        <td>
          <div class="cell-title in-title">✓ ${escapeHtml(row.inScopeZh)}</div>
          <div class="cell-desc">${escapeHtml(row.inDetailZh)}</div>
        </td>
        <td>
          <div class="cell-title out-title">✕ ${escapeHtml(row.outOfScopeZh)}</div>
          <div class="cell-desc">${escapeHtml(row.outDetailZh)}</div>
        </td>
      </tr>`,
    )
    .join('');

const renderPaths = () =>
  compliance.collaborationPaths
    .map(
      (p, idx) => `
      <div class="path-card">
        <div class="path-label">PATH 0${idx + 1}</div>
        <div class="path-title">${escapeHtml(p.titleZh)}</div>
        <div class="path-sub">${escapeHtml(p.subtitleZh)}</div>
        <ul class="path-list">
          ${p.itemsZh.map((item) => `<li>${escapeHtml(item)}</li>`).join('')}
        </ul>
      </div>`,
    )
    .join('');

const renderSteps = () =>
  compliance.contractSteps
    .map(
      (s, idx) => `
      <div class="step-box">
        <div class="step-num">STEP ${escapeHtml(s.step)}</div>
        <div class="step-title">${escapeHtml(s.titleZh)}</div>
        <div class="step-desc">${escapeHtml(s.descZh)}</div>
      </div>${idx < compliance.contractSteps.length - 1 ? '<div class="step-arrow">→</div>' : ''}`,
    )
    .join('');

const renderCompliance = () =>
  compliance.complianceClauses
    .map(
      (c) => `
      <li>
        <strong>${c.number}. ${escapeHtml(c.title)}：</strong>${escapeHtml(c.body)}${
          c.emphasis ? `<strong>${escapeHtml(c.emphasis)}</strong>` : ''
        }
      </li>`,
    )
    .join('');

const html = `<!doctype html>
<html lang="zh-Hant">
<head>
<meta charset="utf-8" />
<title>JA431 有機-無機儲能材料研究室 產學合作簡章 (Evergreen DM)</title>
<style>
  @page {
    size: A4;
    margin: 0;
  }
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }
  html, body {
    width: 210mm;
    background: #ffffff;
    color: #0f172a;
    font-family: "Noto Sans CJK TC", "Noto Sans TC", "WenQuanYi Zen Hei", sans-serif;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }
  .page {
    width: 210mm;
    height: 297mm;
    padding: 13mm 15mm 12mm 15mm;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    overflow: hidden;
    page-break-after: always;
    break-after: page;
    background: #ffffff;
    position: relative;
  }
  .page:last-child {
    page-break-after: auto;
    break-after: auto;
  }

  /* Header */
  .hero {
    background: #0f172a;
    color: #ffffff;
    border-radius: 6px;
    padding: 15px 18px;
    border-left: 5px solid #2563eb;
  }
  .hero-eyebrow {
    font-size: 8.5pt;
    letter-spacing: 0.04em;
    color: #93c5fd;
    font-weight: 700;
  }
  .hero-title {
    margin-top: 4px;
    font-size: 16.5pt;
    font-weight: 800;
    line-height: 1.25;
  }
  .hero-positioning {
    margin-top: 7px;
    font-size: 10.5pt;
    font-weight: 700;
    color: #f8fafc;
  }
  .hero-sub {
    margin-top: 4px;
    font-size: 8.8pt;
    color: #cbd5e1;
    line-height: 1.45;
  }

  .section {
    margin-top: 12px;
  }
  .section-title {
    font-size: 10.5pt;
    font-weight: 800;
    color: #0f172a;
    padding-bottom: 4px;
    border-bottom: 1.8px solid #1e3a8a;
    display: flex;
    justify-content: space-between;
    align-items: baseline;
  }
  .section-tag {
    font-size: 7.5pt;
    color: #475569;
    font-weight: 600;
  }

  /* Scope table */
  table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 7px;
    font-size: 8.2pt;
    line-height: 1.38;
  }
  th, td {
    border: 0.7px solid #cbd5e1;
    padding: 6px 8px;
    vertical-align: top;
    text-align: left;
  }
  .scope-table th.in-head {
    width: 50%;
    background: #ecfdf5;
    color: #065f46;
    font-size: 8.5pt;
    font-weight: 700;
  }
  .scope-table th.out-head {
    width: 50%;
    background: #fff1f2;
    color: #9f1239;
    font-size: 8.5pt;
    font-weight: 700;
  }
  .cell-title {
    font-weight: 700;
    font-size: 8.6pt;
    margin-bottom: 2px;
  }
  .in-title { color: #065f46; }
  .out-title { color: #9f1239; }
  .cell-desc { color: #334155; font-size: 7.8pt; }

  /* Hardware tables */
  .tier-header {
    margin-top: 9px;
    background: #f1f5f9;
    border-left: 3.5px solid #2563eb;
    padding: 4px 8px;
    font-size: 8.5pt;
    font-weight: 700;
    color: #0f172a;
    display: flex;
    justify-content: space-between;
  }
  .tier-header span.tier-en {
    font-size: 7.2pt;
    color: #475569;
    font-weight: 500;
  }
  .hw-table {
    margin-top: 0;
    font-size: 7.9pt;
  }
  .hw-table th {
    background: #f8fafc;
    color: #334155;
    font-weight: 700;
    padding: 4px 7px;
  }
  .hw-table td {
    padding: 4.5px 7px;
  }
  .hw-name { width: 34%; font-weight: 700; color: #0f172a; }
  .hw-spec { width: 33%; color: #334155; }
  .hw-purpose { width: 33%; color: #334155; }

  .policy-bar {
    margin-top: 10px;
    background: #eff6ff;
    border: 0.8px solid #bfdbfe;
    border-radius: 5px;
    padding: 7px 10px;
    font-size: 8.2pt;
    color: #1e3a8a;
    line-height: 1.45;
  }

  .footnote {
    font-size: 7.1pt;
    color: #64748b;
    border-top: 0.6px solid #cbd5e1;
    padding-top: 5px;
    line-height: 1.4;
  }

  /* Page 2 */
  .p2-header {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    border-bottom: 2px solid #0f172a;
    padding-bottom: 6px;
  }
  .p2-header-title {
    font-size: 13pt;
    font-weight: 800;
    color: #0f172a;
  }
  .p2-header-meta {
    font-size: 8pt;
    color: #475569;
    font-weight: 600;
  }

  .paths-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
    margin-top: 8px;
  }
  .path-card {
    border: 0.9px solid #cbd5e1;
    border-top: 3px solid #2563eb;
    border-radius: 5px;
    padding: 10px 11px;
    background: #f8fafc;
  }
  .path-label {
    font-size: 7.2pt;
    font-weight: 800;
    color: #2563eb;
    letter-spacing: 0.05em;
  }
  .path-title {
    margin-top: 2px;
    font-size: 10pt;
    font-weight: 800;
    color: #0f172a;
  }
  .path-sub {
    margin-top: 3px;
    font-size: 7.6pt;
    color: #475569;
    line-height: 1.35;
  }
  .path-list {
    margin-top: 7px;
    padding-left: 14px;
    font-size: 7.8pt;
    line-height: 1.45;
    color: #1e293b;
  }
  .path-list li + li {
    margin-top: 3px;
  }

  /* 4-step workflow */
  .steps-row {
    display: flex;
    align-items: stretch;
    gap: 4px;
    margin-top: 8px;
  }
  .step-box {
    flex: 1;
    border: 0.8px solid #cbd5e1;
    border-radius: 5px;
    padding: 8px 8px;
    background: #ffffff;
  }
  .step-arrow {
    display: flex;
    align-items: center;
    font-size: 12pt;
    font-weight: 700;
    color: #2563eb;
  }
  .step-num {
    font-size: 6.8pt;
    font-weight: 800;
    color: #2563eb;
    letter-spacing: 0.04em;
  }
  .step-title {
    margin-top: 2px;
    font-size: 8.6pt;
    font-weight: 800;
    color: #0f172a;
  }
  .step-desc {
    margin-top: 3px;
    font-size: 7.2pt;
    line-height: 1.4;
    color: #475569;
  }

  /* Verbatim Compliance Box */
  .compliance-box {
    margin-top: 12px;
    border: 1.1px solid #d97706;
    border-left: 4px solid #b45309;
    background: #fffbeb;
    border-radius: 5px;
    padding: 10px 13px;
  }
  .compliance-title {
    font-size: 9.8pt;
    font-weight: 800;
    color: #78350f;
    margin-bottom: 6px;
  }
  .compliance-list {
    list-style: none;
    padding-left: 0;
    font-size: 7.65pt;
    line-height: 1.5;
    color: #1e293b;
  }
  .compliance-list li + li {
    margin-top: 5px;
    padding-top: 5px;
    border-top: 0.5px dashed #fcd34d;
  }
  .compliance-list strong {
    color: #0f172a;
  }

  /* Contact & QR Footer Card */
  .contact-qr {
    margin-top: 12px;
    border: 1px solid #0f172a;
    border-radius: 6px;
    padding: 12px 14px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 14px;
    background: #f8fafc;
  }
  .contact-info {
    flex: 1;
    font-size: 8.2pt;
    line-height: 1.55;
    color: #1e293b;
  }
  .contact-heading {
    font-size: 10.2pt;
    font-weight: 800;
    color: #0f172a;
    margin-bottom: 3px;
  }
  .url-mono {
    margin-top: 5px;
    font-family: "Noto Sans Mono CJK TC", monospace;
    font-size: 7.2pt;
    color: #1e40af;
    word-break: break-all;
  }
  .qr-wrap {
    flex-shrink: 0;
    background: #ffffff;
    border: 0.8px solid #cbd5e1;
    border-radius: 5px;
    padding: 5px;
    text-align: center;
  }
  .qr-wrap svg {
    display: block;
    width: 108px;
    height: 108px;
  }
  .qr-caption {
    margin-top: 2px;
    font-size: 6.6pt;
    font-weight: 700;
    color: #334155;
  }
  .page-foot {
    margin-top: 6px;
    display: flex;
    justify-content: space-between;
    font-size: 6.9pt;
    color: #64748b;
  }
  .legal-note {
    margin-top: 6px;
    font-size: 6.9pt;
    font-style: italic;
    color: #64748b;
  }
</style>
</head>
<body>
  <!-- PAGE 1 -->
  <section class="page">
    <div>
      <header class="hero">
        <div class="hero-eyebrow">靜宜大學應用化學系 · 有機-無機儲能材料研究室（JA431）｜EVERGREEN 產學合作簡章</div>
        <h1 class="hero-title">早期探索型儲能材料跨表徵根因診斷夥伴</h1>
        <div class="hero-positioning">核心主線：材料結構分析與電化學機理診斷</div>
        <div class="hero-sub">${escapeHtml(compliance.piDirectFactZh)} 聚焦儲能電極材料結構演化、介面阻抗與複合材料熱行為診斷；不公告單價，一律經靜宜大學研究發展處審查專案報價。</div>
      </header>

      <div class="section">
        <div class="section-title">
          <span>一、受理與不受理邊界（In-Scope × Out-of-Scope）</span>
          <span class="section-tag">請於初談前確認需求是否落於受理範圍</span>
        </div>
        <table class="scope-table">
          <thead>
            <tr>
              <th class="in-head">受理範圍（In-Scope）</th>
              <th class="out-head">不受理範圍（Out-of-Scope）</th>
            </tr>
          </thead>
          <tbody>
            ${renderScopeRows()}
          </tbody>
        </table>
      </div>

      <div class="section">
        <div class="section-title">
          <span>二、2 層直操硬體清單</span>
          <span class="section-tag">JA431 本室自有 ＋ 靜宜應化系內直操</span>
        </div>

        <div class="tier-header">
          <span>Tier 1 · ${escapeHtml(tier1.nameZh)}</span>
          <span class="tier-en">${escapeHtml(tier1.nameEn)}</span>
        </div>
        <table class="hw-table">
          <thead>
            <tr>
              <th>儀器名稱與型號</th>
              <th>核心規格與模式</th>
              <th>對應診斷用途</th>
            </tr>
          </thead>
          <tbody>
            ${renderTierRows(tier1)}
          </tbody>
        </table>

        <div class="tier-header">
          <span>Tier 2 · ${escapeHtml(tier2.nameZh)}</span>
          <span class="tier-en">${escapeHtml(tier2.nameEn)}</span>
        </div>
        <table class="hw-table">
          <thead>
            <tr>
              <th>儀器名稱與型號</th>
              <th>核心規格與模式</th>
              <th>對應診斷用途</th>
            </tr>
          </thead>
          <tbody>
            ${renderTierRows(tier2)}
          </tbody>
        </table>
      </div>

      <div class="policy-bar">
        <strong>報價與受理原則：</strong>${escapeHtml(compliance.pricingPolicyZh)} 所有產學合作與委託分析案均須由靜宜大學與合作單位正式簽約用印，不提供公開單價表或線上估價試算。
      </div>
    </div>

    <div>
      <p class="footnote">${escapeHtml(compliance.externalFacilityFootnoteZh)}</p>
      <div class="page-foot">
        <span>靜宜大學應用化學系 JA431 有機-無機儲能材料研究室</span>
        <span>Evergreen Edition · Page 1 / 2</span>
      </div>
    </div>
  </section>

  <!-- PAGE 2 -->
  <section class="page">
    <div>
      <header class="p2-header">
        <div class="p2-header-title">合作路徑、簽約流程與強制合規聲明</div>
        <div class="p2-header-meta">JA431 Lab · Providence University</div>
      </header>

      <div class="section">
        <div class="section-title">
          <span>三、兩條合法合作路徑</span>
          <span class="section-tag">依合作深度與期程選擇</span>
        </div>
        <div class="paths-grid">
          ${renderPaths()}
        </div>
      </div>

      <div class="section">
        <div class="section-title">
          <span>四、靜宜大學研發處 4 步簽約流程</span>
          <span class="section-tag">校方用印簽約 · 行政透明可追溯</span>
        </div>
        <div class="steps-row">
          ${renderSteps()}
        </div>
      </div>

      <div class="compliance-box">
        <div class="compliance-title">五、強制合規聲明與稅務免責（繁體中文為唯一正本）</div>
        <ul class="compliance-list">
          ${renderCompliance()}
        </ul>
      </div>

      <p class="legal-note">${escapeHtml(compliance.englishLegalNotice)}</p>
    </div>

    <div>
      <div class="contact-qr">
        <div class="contact-info">
          <div class="contact-heading">技術初談與合作洽詢（免費免登入下載最新版簡章）</div>
          <div><strong>聯絡窗口：</strong>許峰豪 助理教授 / PI（國立中興大學材料科學與工程學系博士）</div>
          <div><strong>所屬單位：</strong>靜宜大學應用化學系 JA431 有機-無機儲能材料研究室</div>
          <div><strong>Email：</strong>${escapeHtml(compliance.contactEmail)} ｜ <strong>電話：</strong>${escapeHtml(compliance.contactPhone)}</div>
          <div><strong>國科會時程：</strong>${escapeHtml(compliance.nstcScheduleZh)}</div>
          <div class="url-mono">掃碼直達合作專頁：${escapeHtml(compliance.qrTargetUrl)}</div>
        </div>
        <div class="qr-wrap">
          ${qrSvg}
          <div class="qr-caption">掃描前往 #/collaborate</div>
        </div>
      </div>

      <div class="page-foot">
        <span>靜宜大學應用化學系 JA431 有機-無機儲能材料研究室 · hsu0625@pu.edu.tw</span>
        <span>Evergreen Edition · Page 2 / 2</span>
      </div>
    </div>
  </section>
</body>
</html>
`;

fs.mkdirSync(path.dirname(outPdf), { recursive: true });
fs.writeFileSync(outHtml, html, 'utf-8');
console.log('Generated HTML:', outHtml);
console.log('Target PDF:', outPdf);
