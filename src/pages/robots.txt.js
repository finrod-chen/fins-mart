import { canIndex } from '../lib/indexing.js';

export function GET({ site }) {
  const lines = ['User-agent: *', 'Allow: /'];
  if (canIndex(site)) lines.push(`Sitemap: ${new URL('/sitemap.xml', site)}`);
  return new Response(lines.join('\n') + '\n', {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
