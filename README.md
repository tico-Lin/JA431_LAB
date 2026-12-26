# JA431 有機-無機儲能材料研究室官網

靜宜大學應用化學系 JA431 有機-無機儲能材料研究室（主持人：許峰豪助理教授）官方靜態網站。

## 研究定位
- **儲能材料結構分析與電化學機理研究**
- **說明**：結合材料表徵與電化學分析，協助儲能材料研發與失效機制探討；由計畫主持人直接參與實驗規劃與數據判讀。
- **架構**：純靜態公開 SPA（Vite + React 19 + Tailwind CSS v4 + TypeScript），採用 Hash Routing 部署於 GitHub Pages（`base: '/JA431_LAB/'`）。

## 網站頁面架構
| 路由 | 內容 | 主要對象 |
| :--- | :--- | :--- |
| `#/` | 研究定位、研究與合作範疇、訪客導覽、產學合作簡章（A4 PDF） | 全體訪客 |
| `#/research` | 代表性研究與分析實例 | 企業研發、工研院、學術同行 |
| `#/capabilities` | 可使用之儀器（實驗室持有 ＋ 化學系持有） | 企業研發、工研院、學術同行 |
| `#/publications` | PI 完整學術履歷、期刊論文（BibTeX）、專利 I522416、歷年計畫紀錄 | 學術同行、審查委員 |
| `#/collaborate` | 研究與合作範疇、合作路徑、研發處簽約流程、合作規範與相關法規說明、`mailto:` 洽詢 | 企業主管、專案聯絡人、行政法務 |
| `#/join` | 研究取向、可習得儀器與技能樹、指導風格與預約聯絡 | 準研究生、大學部專題生 |

## 常用指令
```bash
npm ci              # 安裝相依套件
npm run dev         # 啟動本地開發伺服器
npm run lint        # TypeScript 型別檢查
npm test            # 執行單元測試
npm run build       # 正式環境建置（輸出至 dist/）
npm run generate:dm # 重新產生產學合作簡章 HTML（搭配 scripts/generate-dm.mjs）
```

## 產學合作簡章（PDF）
`public/dm/JA431_Collaboration_DM_A4.pdf`（2 頁 A4 PDF，可直接線上閱覽或下載）。
QR Code 指向：`https://tico-lin.github.io/JA431_LAB/#/collaborate?utm_source=dm&utm_medium=pdf`。
