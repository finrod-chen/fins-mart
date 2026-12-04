export const dealsPath = '/specials/coupang/';
export const dealsPageSlug = 'specials/coupang';
const feedUrl = 'https://raw.githubusercontent.com/finrod-chen/fins-profolio/main/src/data/recommends.json';
const contentsUrl = 'https://api.github.com/repos/finrod-chen/fins-profolio/contents/src/data/recommends.json?ref=main';
const day = 86_400_000;
const hour = 3_600_000;

// A Goldbox day begins at 07:00 Taiwan time (23:00 UTC).
export function normalizeDeals(feed, now = Date.now()) {
  const updatedAt = Date.parse(feed?.updatedAt);
  const cycleStart = Math.floor((now + hour) / day) * day - hour;
  if (!Number.isFinite(updatedAt) || updatedAt < cycleStart || updatedAt > now + 60_000) return null;
  const source = feed.slots?.find(slot => slot.slot === 'goldbox')?.products;
  if (!Array.isArray(source)) return null;

  const seen = new Set();
  const products = [];
  for (const product of source) {
    const id = String(product?.id ?? '');
    const title = typeof product?.title === 'string' ? product.title.trim() : '';
    if (!/^\d{1,24}$/.test(id) || !title || title.length > 250 || seen.has(id)) continue;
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
  return { updatedAt: new Date(updatedAt).toISOString(), products };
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

export async function fetchDeals(observe = () => {}) {
  const primary = await readDeals(feedUrl, 'application/json', observe);
  return primary ?? readDeals(contentsUrl, 'application/vnd.github.raw+json', observe);
}

async function readDeals(url, accept, observe) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 3500);
  try {
    const response = await fetch(url, {
      headers: { Accept: accept, 'User-Agent': 'BuyWithWhy-Campaigns' },
      redirect: 'manual',
      signal: controller.signal,
    });
    observe(String(response.status));
    if (!response.ok) return null;
    const feed = await response.json();
    const deals = normalizeDeals(feed);
    observe(`items${deals?.products.length ?? 0}.feed${Number.isFinite(Date.parse(feed?.updatedAt)) ? Date.parse(feed.updatedAt) : 0}.now${Date.now()}`);
    return deals;
  } catch (error) {
    observe(encodeURIComponent(String(error?.message ?? error).slice(0, 180)));
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

const timestamp = new Intl.DateTimeFormat('zh-TW', {
  timeZone: 'Asia/Taipei', dateStyle: 'medium', timeStyle: 'short',
});

function html(value) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

export function renderDealsPage(page, deals) {
  const headers = new Headers(page.headers);
  headers.set('Cache-Control', 'no-store');
  headers.delete('ETag');
  headers.delete('Last-Modified');
  const response = new Response(page.body, { status: page.status, headers });
  if (!deals?.products.length) return response;

  const cards = deals.products.map(product => (
    `<article class="deal-card">
      ${product.image ? `<img src="${html(product.image)}" alt="" width="400" height="240" loading="lazy" decoding="async" referrerpolicy="no-referrer">` : ''}
      <h3>${html(product.title)}</h3>
      <a class="button-link" href="${html(product.href)}" target="_blank" rel="sponsored noopener noreferrer" data-fins-outbound data-page-slug="${dealsPageSlug}" data-product-id="${product.id}" data-platform="coupang" data-placement="deal_card" data-test="false">去看看</a>
    </article>`
  )).join('');
  return new HTMLRewriter()
    .on('#deal-status', { element: element => element.setInnerContent(`更新時間：${timestamp.format(new Date(deals.updatedAt))}（台灣時間）`) })
    .on('#deal-list', { element: element => element.setInnerContent(cards, { html: true }) })
    .on('#deal-disclosure', { element: element => element.removeAttribute('hidden') })
    .transform(response);
}
