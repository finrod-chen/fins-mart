import catalog from '../data/catalog.json';
import { canIndex } from '../lib/indexing.js';
import { guideCategories as categories } from '../lib/guides.js';
import { productCategory } from '../data/categories.js';
import { exchangeGiftPath } from '../data/exchange-gifts.js';
import { pickPages } from '../data/pick-pages.js';

const day = value => value?.slice(0, 10);
const latest = values => values.filter(Boolean).sort().at(-1);
const guideDate = guide => day(guide.published_at ?? guide.checked);
const categoryDate = category => latest([
  ...catalog.products.filter(product => productCategory(product) === category.id).map(product => day(product.reviewed_at)),
  ...category.guides.map(guideDate),
]);
const allGuidesDate = latest(categories.flatMap(category => category.guides.map(guideDate)));

const entries = [
  ['/', latest(categories.map(categoryDate))],
  ...categories.map(category => [`/topics/${category.id}/`, categoryDate(category)]),
  ['/guides/', allGuidesDate],
  ...categories.flatMap(({ guides }) => guides.map(guide => [guide.href, guideDate(guide)])),
  [exchangeGiftPath, '2026-12-29'],
  ['/specials/lunar-new-year/', '2026-12-29'],
  ...pickPages.filter(page => page.seasonal).map(page => [page.path, page.published]),
  ['/topics/desk-organization/', latest(catalog.products.filter(product => !product.category || product.topic === 'desk-organization').map(product => day(product.reviewed_at)))],
  ['/specials/coupang/'],
  ['/about/'],
  ['/method/'],
  ['/disclosure/'],
  ['/privacy/'],
  ['/contact/'],
];

export function GET({ site }) {
  const rows = canIndex(site)
    ? entries.map(([path, lastmod]) => {
        const url = new URL(path, site).href.replaceAll('&', '&amp;');
        return `  <url><loc>${url}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`;
      })
    : [];

  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...rows,
    '</urlset>',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
