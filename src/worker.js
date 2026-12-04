import catalog from './data/catalog.json';
import { categories, productCategory } from './data/categories.js';
import { dealsPageSlug, dealsPath, fetchDeals, renderDealsPage } from './lib/coupang-deals.js';

const productionHost = 'buywithwhy.finrod.xyz';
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
      const feedChecks = [];
      const deals = await fetchDeals(result => feedChecks.push(result));
      const result = renderDealsPage(page, deals);
      if (url.hostname.endsWith('.workers.dev')) result.headers.set('X-Deal-Feed', feedChecks.join(','));
      return result;
    }
    if (url.pathname !== '/api/outbound') {
      return env.ASSETS.fetch(request);
    }
    if (request.method !== 'POST') {
      return new Response(null, { status: 405, headers: { Allow: 'POST' } });
    }
    if (url.hostname !== productionHost || request.headers.get('Origin') !== url.origin) {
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
    if (!isCatalogClick && !isDealClick) {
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
