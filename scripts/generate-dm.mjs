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
const outHtml = path.join('/tmp', 'ja431-collaboration-brochure.html');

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

const labGroup = ja431Raw.hardwareTiers[0];
const deptGroup = ja431Raw.hardwareTiers[1];

const renderInstrumentRows = (group) =>
  group.items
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
          <div class="cell-title out-title">— ${escapeHtml(row.outOfScopeZh)}</div>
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
        <div class="path-label">途徑 0${idx + 1}</div>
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
        <div class="step-num">步驟 ${escapeHtml(s.step)}</div>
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
<title>JA431 有機-無機儲能材料研究室 產學合作簡章</title>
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
    padding: 11mm 15mm 10mm 15mm;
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
    padding: 12px 17px;
    border-left: 5px solid #2563eb;
  }
  .hero-eyebrow {
    font-size: 8.5pt;
    letter-spacing: 0.04em;
    color: #93c5fd;
    font-weight: 700;
  }
  .hero-title {
    margin-top: 3px;
    font-size: 16pt;
    font-weight: 800;
    line-height: 1.25;
  }
  .hero-positioning {
    margin-top: 5px;
    font-size: 9.8pt;
    font-weight: 600;
    color: #f8fafc;
  }
  .hero-sub {
    margin-top: 3px;
    font-size: 8.3pt;
    color: #cbd5e1;
    line-height: 1.44;
  }

  .section {
    margin-top: 9px;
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
    background: #f8fafc;
    color: #334155;
    font-size: 8.5pt;
    font-weight: 700;
  }
  .cell-title {
    font-weight: 700;
    font-size: 8.6pt;
    margin-bottom: 2px;
  }
  .in-title { color: #065f46; }
  .out-title { color: #475569; }
  .cell-desc { color: #334155; font-size: 7.8pt; }

  /* Instrument tables */
  .group-header {
    margin-top: 7px;
    background: #f1f5f9;
    border-left: 3.5px solid #2563eb;
    padding: 3.5px 8px;
    font-size: 8.4pt;
    font-weight: 700;
    color: #0f172a;
    display: flex;
    justify-content: space-between;
  }
  .group-header span.group-en {
    font-size: 7.2pt;
    color: #475569;
    font-weight: 500;
  }
  .hw-table {
    margin-top: 0;
    font-size: 7.8pt;
  }
  .hw-table th {
    background: #f8fafc;
    color: #334155;
    font-weight: 700;
    padding: 3.5px 7px;
  }
  .hw-table td {
    padding: 3.8px 7px;
  }
  .hw-name { width: 34%; font-weight: 700; color: #0f172a; }
  .hw-spec { width: 33%; color: #334155; }
  .hw-purpose { width: 33%; color: #334155; }

  .policy-bar {
    margin-top: 8px;
    background: #eff6ff;
    border: 0.8px solid #bfdbfe;
    border-radius: 5px;
    padding: 6px 10px;
    font-size: 8.1pt;
    color: #1e3a8a;
    line-height: 1.42;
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
    font-size: 6.9pt;
    font-weight: 800;
    color: #2563eb;
    letter-spacing: 0.04em;
  }
  .step-title {
    margin-top: 2px;
    font-size: 8.6pt;
    font-weight: 800;
    color: #0f172a;
    white-space: nowrap;
  }
  .step-desc {
    margin-top: 3px;
    font-size: 7.2pt;
    line-height: 1.42;
    color: #475569;
  }

  /* Regulations Box */
  .compliance-box {
    margin-top: 12px;
    border: 1px solid #cbd5e1;
    border-left: 4px solid #1e3a8a;
    background: #f8fafc;
    border-radius: 5px;
    padding: 10px 13px;
  }
  .compliance-title {
    font-size: 9.8pt;
    font-weight: 800;
    color: #0f172a;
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
    border-top: 0.5px dashed #cbd5e1;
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
    font-size: 9.8pt;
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
        <div class="hero-eyebrow">靜宜大學應用化學系 · 有機-無機儲能材料研究室（JA431）｜產學合作簡章</div>
        <h1 class="hero-title">儲能材料結構分析與電化學機理研究</h1>
        <div class="hero-positioning">結合材料表徵與電化學分析，協助儲能材料研發與失效機制探討</div>
        <div class="hero-sub">${escapeHtml(compliance.piDirectFactZh)}${escapeHtml(compliance.pricingPolicyZh)}</div>
      </header>

      <div class="section">
        <div class="section-title">
          <span>一、研究與合作範疇</span>
          <span class="section-tag">供合作洽談前參考</span>
        </div>
        <table class="scope-table">
          <thead>
            <tr>
              <th class="in-head">主要合作方向</th>
              <th class="out-head">非屬本室服務範疇</th>
            </tr>
          </thead>
          <tbody>
            ${renderScopeRows()}
          </tbody>
        </table>
      </div>

      <div class="section">
        <div class="section-title">
          <span>二、可使用之儀器</span>
          <span class="section-tag">JA431 研究室與靜宜大學應用化學系</span>
        </div>

        <div class="group-header">
          <span>${escapeHtml(labGroup.nameZh)}</span>
          <span class="group-en">${escapeHtml(labGroup.nameEn)}</span>
        </div>
        <table class="hw-table">
          <thead>
            <tr>
              <th>儀器名稱與型號</th>
              <th>主要規格與量測模式</th>
              <th>主要研究用途</th>
            </tr>
          </thead>
          <tbody>
            ${renderInstrumentRows(labGroup)}
          </tbody>
        </table>

        <div class="group-header">
          <span>${escapeHtml(deptGroup.nameZh)}</span>
          <span class="group-en">${escapeHtml(deptGroup.nameEn)}</span>
        </div>
        <table class="hw-table">
          <thead>
            <tr>
              <th>儀器名稱與型號</th>
              <th>主要規格與量測模式</th>
              <th>主要研究用途</th>
            </tr>
          </thead>
          <tbody>
            ${renderInstrumentRows(deptGroup)}
          </tbody>
        </table>
      </div>

      <div class="policy-bar">
        <strong>費用說明：</strong>${escapeHtml(compliance.pricingPolicyZh)} 所有產學合作與委託分析案皆須由靜宜大學與合作單位正式簽約辦理。
      </div>
    </div>

    <div>
      <p class="footnote">${escapeHtml(compliance.externalFacilityFootnoteZh)}</p>
      <div class="page-foot">
        <span>靜宜大學應用化學系 JA431 有機-無機儲能材料研究室</span>
        <span>產學合作簡章 · Page 1 / 2</span>
      </div>
    </div>
  </section>

  <!-- PAGE 2 -->
  <section class="page">
    <div>
      <header class="p2-header">
        <div class="p2-header-title">合作路徑、簽約流程與相關法規說明</div>
        <div class="p2-header-meta">JA431 Lab · Providence University</div>
      </header>

      <div class="section">
        <div class="section-title">
          <span>三、合作路徑</span>
          <span class="section-tag">依研究內容與合作期程選擇</span>
        </div>
        <div class="paths-grid">
          ${renderPaths()}
        </div>
      </div>

      <div class="section">
        <div class="section-title">
          <span>四、靜宜大學研發處簽約流程</span>
          <span class="section-tag">正式校方簽約程序</span>
        </div>
        <div class="steps-row">
          ${renderSteps()}
        </div>
      </div>

      <div class="compliance-box">
        <div class="compliance-title">五、合作規範與相關法規說明（繁體中文為唯一正本）</div>
        <ul class="compliance-list">
          ${renderCompliance()}
        </ul>
      </div>

      <p class="legal-note">${escapeHtml(compliance.englishLegalNotice)}</p>
    </div>

    <div>
      <div class="contact-qr">
        <div class="contact-info">
          <div class="contact-heading">技術初談與合作洽詢（可直接線上閱覽或下載 PDF 簡章）</div>
          <div><strong>聯絡窗口：</strong>許峰豪 助理教授 / 計畫主持人（國立中興大學材料科學與工程學系博士）</div>
          <div><strong>所屬單位：</strong>靜宜大學應用化學系 JA431 有機-無機儲能材料研究室</div>
          <div><strong>Email：</strong>${escapeHtml(compliance.contactEmail)} ｜ <strong>電話：</strong>${escapeHtml(compliance.contactPhone)}</div>
          <div><strong>國科會時程：</strong>${escapeHtml(compliance.nstcScheduleZh)}</div>
          <div class="url-mono">掃碼前往合作網頁：${escapeHtml(compliance.qrTargetUrl)}</div>
        </div>
        <div class="qr-wrap">
          ${qrSvg}
          <div class="qr-caption">掃描前往 #/collaborate</div>
        </div>
      </div>

      <div class="page-foot">
        <span>靜宜大學應用化學系 JA431 有機-無機儲能材料研究室 · hsu0625@pu.edu.tw</span>
        <span>產學合作簡章 · Page 2 / 2</span>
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
