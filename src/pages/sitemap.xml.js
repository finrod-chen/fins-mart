import { canIndex } from '../lib/indexing.js';
import { guideCategories as categories } from '../lib/guides.js';

const paths = [
  '/',
  ...categories.map(category => `/topics/${category.id}/`),
  '/guides/',
  ...categories.flatMap(({ guides }) => guides.map(guide => guide.href)),
  '/topics/desk-organization/',
  '/specials/coupang/',
  '/about/',
  '/method/',
  '/disclosure/',
  '/privacy/',
  '/contact/',
];

export function GET({ site }) {
  const entries = canIndex(site)
    ? paths.map(path => {
        const url = new URL(path, site).href.replaceAll('&', '&amp;');
        return `  <url><loc>${url}</loc></url>`;
      })
    : [];

  return new Response([
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...entries,
    '</urlset>',
  ].join('\n'), { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
