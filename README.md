# Fins Mart
Astro 靜態站 Phase 1 原型。Node 22；npm ci；npm run dev；npm run build。
Cloudflare Workers Builds 跟隨 main，使用 `npm run build` 並部署 `dist/`。目前全站預設 noindex，兩篇選購文維持草稿。`/preview/` 使用測試商品及測試出站連結。

## 商品發布

1. 在 n8n 的 `fins_mart_product_reviews` 建立覆核列，沿用採集表的 `product_key`、`merchant_item_id` 和原始 `affiliate_url`。補齊商品名稱、品牌、型號、變體與 `variant_id`。`specs_json` 填字串規格物件，`spec_sources_json` 填可查證的 HTTPS 來源網址陣列。
2. 核對商品及推廣資格後，填 `reviewed_at`、`affiliate_approved=true` 及 `review_status=approved`。
3. 手動執行 [Fins Mart｜Agnes AI 商品發布](https://n8n.finrod.xyz/workflow/xesdhaXZQ39STlcC)。每次處理一筆。Agnes AI 只生成適合情境和選購限制，商品規格及連結由覆核資料提供。
4. GitHub PR 開立後，覆核列會標為 `submitted`。合併前確認 CI、文案、規格與分潤網址。合併後由 Cloudflare 部署更新。
