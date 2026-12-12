export const dealsPath = '/specials/coupang/';
export const dealsPageSlug = 'specials/coupang';
const feedUrl = 'https://raw.githubusercontent.com/finrod-chen/fins-profolio/main/src/data/recommends.json';
const day = 86_400_000;
const feedCacheKey = 'https://buywithwhy.com/__cache/goldbox-feed';
const feedCacheSeconds = 600;

// Goldbox mixes in health supplements, which sit outside the site's four categories.
const offTopic = /益生菌|乳酸菌|乳清|高蛋白|蛋白粉|肌酸|膠囊|維他命|維生素|魚油|葉黃素|膠原蛋白|酵素|保健|營養補充|葡萄糖胺|B群|薑黃|褪黑|甘胺酸鎂|鈣片|鋅錠/;
const hour = 3_600_000;

// A Goldbox day begins at 07:00 Taiwan time (23:00 UTC).
export function normalizeDeals(feed, now = Date.now()) {
  const updatedAt = Date.parse(feed?.updatedAt);
  const cycleStart = Math.floor((now + hour) / day) * day - hour;
  if (!Number.isFinite(updatedAt) || updatedAt < cycleStart || updatedAt > now + 60_000) return null;
  if (!Array.isArray(feed.slots)) return null;
  const source = feed.slots.find(slot => slot?.slot === 'goldbox')?.products;
  if (!Array.isArray(source)) return null;

  const seen = new Set();
  const products = [];
  let filtered = 0;
  for (const product of source) {
    const id = String(product?.id ?? '');
    const title = typeof product?.title === 'string' ? product.title.trim() : '';
    if (!/^\d{1,24}$/.test(id) || !title || title.length > 250 || seen.has(id)) continue;
    if (offTopic.test(title)) { filtered += 1; continue; }
    const link = parseUrl(product.url);
    if (link?.origin !== 'https://link.tw.coupang.com' || link.searchParams.get('lptag') !== 'AF5690718' ||
        (link.searchParams.get('pageKey') && link.searchParams.get('pageKey') !== id)) continue;

    const image = parseUrl(product.image);
    const hasImage = image?.protocol === 'https:' && !image.port &&
      ((/^[a-z0-9-]+\.coupangcdn\.com$/.test(image.hostname) && image.pathname.startsWith('/image/')) ||
        (image.hostname === 'ads-partners.tw.coupang.com' && /^\/image\d*\//.test(image.pathname)));
    seen.add(id);
    products.push({ id: `coupang-${id}`, title, href: product.url, image: hasImage ? product.image : null });
    if (products.length === 6) break;
  }
  return { updatedAt: new Date(updatedAt).toISOString(), products, filtered };
}

function parseUrl(value) {
  if (typeof value !== 'string' || value !== value.trim()) return null;
  try {
    const url = new URL(value);
    return url.username || url.password ? null : url;
  } catch {
    return null;
  }
}

async function loadFeed() {
  const cache = globalThis.caches?.default;
  const key = new Request(feedCacheKey);
  const cached = cache ? await cache.match(key).catch(() => undefined) : undefined;
  if (cached) return cached.json();

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);
  try {
    const response = await fetch(feedUrl, {
      headers: { Accept: 'application/json' },
      redirect: 'manual',
      signal: controller.signal,
    });
    if (!response.ok) return null;
    const body = await response.text();
    if (cache) {
      await cache.put(key, new Response(body, {
        headers: { 'Content-Type': 'application/json', 'Cache-Control': `max-age=${feedCacheSeconds}` },
      })).catch(() => {});
    }
    return JSON.parse(body);
  } finally {
    clearTimeout(timeout);
  }
}

export async function fetchDeals() {
  try {
    const feed = await loadFeed();
    return feed ? normalizeDeals(feed) : null;
  } catch {
    return null;
  }
}

const timestamp = new Intl.DateTimeFormat('zh-TW', {
  timeZone: 'Asia/Taipei', dateStyle: 'medium', timeStyle: 'short',
});

function html(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

export function renderDealsPage(page, items, updatedAt) {
  const headers = new Headers(page.headers);
  headers.set('Cache-Control', 'no-store');
  headers.delete('ETag');
  headers.delete('Last-Modified');
  const response = new Response(page.body, { status: page.status, headers });
  if (!items?.length) return response;

  const cards = items.map(item => (
    `<article class="deal-card">
      <p class="deal-kind">${item.kind === 'deal' ? '酷澎今日特價' : '本站精選'}</p>
      ${item.image ? `<img src="${html(item.image)}" alt="${html(item.title)}" width="400" height="240" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ''}
      <h3>${html(item.title)}</h3>
      ${item.note ? `<p>${html(item.note)}</p>` : ''}
      ${item.check ? `<p class="deal-check"><strong>下單前確認</strong> ${html(item.check)}</p>` : ''}
      <a class="button-link" href="${html(item.href)}" target="_blank" rel="sponsored noopener noreferrer" data-fins-outbound data-page-slug="${dealsPageSlug}" data-product-id="${html(item.id)}" data-platform="coupang" data-placement="${item.kind === 'deal' ? 'deal_card' : 'daily_pick'}" data-test="false">去看看</a>
    </article>`
  )).join('');
  return new HTMLRewriter()
    .on('#deal-status', { element: element => element.setInnerContent(`更新時間：${timestamp.format(new Date(updatedAt))}（台灣時間）`) })
    .on('#deal-list', { element: element => element.setInnerContent(cards, { html: true }) })
    .transform(response);
}
