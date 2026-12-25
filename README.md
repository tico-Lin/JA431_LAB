# JA431 有機-無機儲能材料研究室官網

靜宜大學應用化學系 JA431 有機-無機儲能材料研究室（主持人：許峰豪助理教授）官方靜態網站。

## 核心定位
- **早期探索型儲能材料跨表徵根因診斷夥伴**
- **主線**：材料結構分析與電化學機理診斷
- **架構**：純靜態公開 SPA（Vite + React 19 + Tailwind CSS v4 + TypeScript），採用 Hash Routing 部署於 GitHub Pages（`base: '/JA431_LAB/'`）。

## 6 頁 Sitemap
| 路由 | 內容 | 主受眾 |
| :--- | :--- | :--- |
| `#/` | 定位摘要、3 類受理問題、4 受眾分流、Evergreen DM 預覽／下載 | 全體訪客 |
| `#/research` | 4 個 Problem → Method → Output 機理診斷案例 | 企業研發、工研院、學術同行 |
| `#/capabilities` | 2 層直操硬體清單（JA431 自有 ＋ 靜宜應化系內直操） | 企業研發、工研院、學術同行 |
| `#/publications` | PI 完整學術履歷、期刊論文（BibTeX）、專利 I522416、歷年計畫紀錄 | 學術同行、審查委員 |
| `#/collaborate` | B2B 受理邊界、兩條合法合作路徑、研發處 4 步流程、5 條強制合規聲明、`mailto:` 洽詢 | 企業主管、PM、採購法務 |
| `#/join` | 研究取向、可習得儀器與技能樹、指導風格與預約聯絡 | 準研究生、大學部專題生 |

## 常用指令
```bash
npm ci              # 安裝相依套件
npm run dev         # 啟動本地開發伺服器
npm run lint        # TypeScript 型別檢查
npm test            # 執行單元測試
npm run build       # 正式環境建置（輸出至 dist/）
npm run generate:dm # 重新產生 Evergreen DM HTML（搭配 scripts/generate-dm.mjs）
```

## Evergreen DM
`public/dm/JA431_Collaboration_DM_A4.pdf`（2 頁 A4 PDF，免登入直接預覽／下載）。
QR Code 指向：`https://tico-lin.github.io/JA431_LAB/#/collaborate?utm_source=dm&utm_medium=pdf`。
