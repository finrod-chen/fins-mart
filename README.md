# 敗有理 Buy With Why
Astro 靜態站 Phase 1 原型。Node 22；npm ci；npm run dev；npm run build。
Cloudflare Workers Builds 跟隨 `main`，使用 `npm run build` 並部署 `dist/`。正式建置以 `PUBLIC_ENABLE_INDEXING=true` 和 `PUBLIC_RELEASE_BRANCH=main` 啟用搜尋索引，並在 `robots.txt` 公告 sitemap。未啟用索引的建置及使用測試商品的 `/preview/` 頁面皆為 `noindex`。

## 商品發布

1. 商品採集流程把 Jev 的主題分類寫入 `fins_mart_coupang_candidates`。判定為 `review` 且有酷澎 API 原始追蹤連結的候選可送件。
2. [Fins Mart｜Agnes AI 商品發布](https://n8n.finrod.xyz/workflow/xesdhaXZQ39STlcC) 每次處理一筆。Agnes AI 依商品標題提供使用情境和選購提醒。商品卡保留原始連結，未知規格、變體、價格和庫存不公開。
3. GitHub PR 開立後，候選列會標為 `submitted`。合併後由 Cloudflare 部署更新。
