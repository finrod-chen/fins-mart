import catalog from './data/catalog.json';
import { categories, productCategory } from './data/categories.js';
import { giftGroups, lunarNewYearPageSlug } from './data/coupang-theme.js';
import { budgetBands, exchangeGiftPageSlug } from './data/exchange-gifts.js';
import { pickPages } from './data/pick-pages.js';
import { dealsPageSlug, dealsPath, fetchDeals, renderDealsPage } from './lib/coupang-deals.js';
import { cycleIndex, dailyItems, dailyPickPlacement } from './lib/daily-picks.js';
import { siteOrigin } from './lib/site.js';

const allowedTopics = new Set(categories.map(category => `topics/${category.id}`));
const visibleOffers = new Set(
  catalog.offers.filter(offer => offer.availability !== 'unavailable')
    .map(offer => `${offer.product_id}:${offer.platform}`),
);
const catalogProducts = new Map(catalog.products.map(product => [product.product_id, product]));

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === dealsPath && request.method === 'GET') {
      const page = await env.ASSETS.fetch(new Request(url));
      if (!page.ok) return page;
      const deals = await fetchDeals();
      const now = Date.now();
      const cycleStart = cycleIndex(now) * 86_400_000 - 3_600_000;
      return renderDealsPage(page, dailyItems(deals, catalog, now), deals?.products.length ? deals.updatedAt : cycleStart);
    }
    if (url.pathname !== '/api/outbound') {
      return env.ASSETS.fetch(request);
    }
    if (request.method !== 'POST') {
      return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    }
    if (url.origin !== siteOrigin || request.headers.get('Origin') !== siteOrigin) {
      return new Response(null, { status: 403 });
    }

    const page = url.searchParams.get('page');
    const id = url.searchParams.get('product');
    const platform = url.searchParams.get('platform');
    const placement = url.searchParams.get('placement');
    const product = catalogProducts.get(id);
    const fitsCategory = product && allowedTopics.has(page) && page === `topics/${productCategory(product)}`;
    const fitsDesk = product && page === 'topics/desk-organization' &&
      (!product.category || product.topic === 'desk-organization');
    const isCatalogClick = (fitsCategory || fitsDesk) && visibleOffers.has(`${id}:${platform}`) && placement === 'product_card';
    const isDealClick = page === dealsPageSlug && placement === 'deal_card' && platform === 'coupang' &&
      (await fetchDeals())?.products.some(product => product.id === id);
    const isGiftClick = (page === dealsPageSlug || page === lunarNewYearPageSlug) && platform === 'coupang' && visibleOffers.has(`${id}:${platform}`) &&
      giftGroups.some(group => group.placement === placement && group.picks.some(pick => pick.id === id));
    const isDailyPick = page === dealsPageSlug && placement === dailyPickPlacement && platform === 'coupang' &&
      visibleOffers.has(`${id}:${platform}`);
    const isBudgetClick = page === exchangeGiftPageSlug && platform === 'coupang' && visibleOffers.has(`${id}:${platform}`) &&
      budgetBands.some(band => band.placement === placement && band.picks.some(pick => pick.id === id));
    const isPickClick = platform === 'coupang' && visibleOffers.has(`${id}:${platform}`) &&
      pickPages.some(pickPage => pickPage.pageSlug === page &&
        pickPage.groups.some(group => group.placement === placement && group.picks.some(pick => pick.id === id)));
    if (!isCatalogClick && !isDealClick && !isGiftClick && !isBudgetClick && !isDailyPick && !isPickClick) {
      return new Response(null, { status: 400 });
    }
    const eventType = request.headers.get('X-BWW-Test') === '1' ? 'qa' : 'outbound';
    env.OUTBOUND_EVENTS.writeDataPoint({
      indexes: [id],
      blobs: [page, id, platform, placement, eventType],
      doubles: [1],
    });
    return new Response(null, { status: 204 });
  },
};
