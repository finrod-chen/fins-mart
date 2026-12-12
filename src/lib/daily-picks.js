// Fills the daily recommendations with the site's own reviewed products when the Goldbox feed
// has fewer than `size` on-topic deals. The rotation changes once per Goldbox day (07:00 Taiwan time).
import { productCategory } from '../data/categories.js';

const day = 86_400_000;
const hour = 3_600_000;
const order = ['food', 'tech', 'home', 'toys'];
export const dailyPickPlacement = 'daily_pick';

export function cycleIndex(now = Date.now()) {
  return Math.floor((now + hour) / day);
}

export function rotationPicks(catalog, count, now = Date.now(), exclude = new Set()) {
  const visible = new Set(catalog.offers.filter(offer => offer.availability !== 'unavailable').map(offer => offer.product_id));
  const pools = Object.fromEntries(order.map(id => [id, catalog.products
    .filter(product => productCategory(product) === id && visible.has(product.product_id))
    .sort((a, b) => a.product_id.localeCompare(b.product_id))]));
  const index = cycleIndex(now);
  const picks = [];
  const taken = new Set(exclude);
  for (let round = 0; picks.length < count && round < 40; round += 1) {
    const pool = pools[order[(index + round) % order.length]];
    if (!pool?.length) continue;
    for (let step = 0; step < pool.length; step += 1) {
      const product = pool[(index + Math.floor(round / order.length) * 7 + step) % pool.length];
      if (taken.has(product.product_id)) continue;
      taken.add(product.product_id);
      picks.push(product);
      break;
    }
  }
  return picks;
}

export function dailyItems(deals, catalog, now = Date.now(), size = 6) {
  const dealItems = (deals?.products ?? []).slice(0, size).map(product => ({ ...product, kind: 'deal' }));
  const offers = new Map(catalog.offers.filter(offer => offer.platform === 'coupang' && offer.availability !== 'unavailable')
    .map(offer => [offer.product_id, offer]));
  const fill = rotationPicks(catalog, size - dealItems.length, now, new Set(dealItems.map(item => item.id)))
    .filter(product => offers.has(product.product_id))
    .map(product => ({
      kind: 'pick',
      id: product.product_id,
      title: product.name,
      href: offers.get(product.product_id).affiliate_url,
      image: product.image_url ?? null,
      note: product.suitable_for,
      check: product.avoid_if,
    }));
  return [...dealItems, ...fill];
}
