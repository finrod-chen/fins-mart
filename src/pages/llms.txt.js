import { guideCategories } from '../lib/guides.js';
import { contactEmail, siteName, siteSummary } from '../lib/seo.js';
import { exchangeGiftPath } from '../data/exchange-gifts.js';
import { pickPages } from '../data/pick-pages.js';

export function GET({ site }) {
  const abs = path => new URL(path, site).href;
  const lines = [
    `# ${siteName}`,
    '',
    `> ${siteSummary}`,
    '',
    '## 品類',
    ...guideCategories.map(category => `- [${category.name}選購](${abs(`/topics/${category.id}/`)}): ${category.description}`),
    '',
    '## 選購指南',
    ...guideCategories.flatMap(category => category.guides.map(guide => `- [${guide.title}](${abs(guide.href)}): ${guide.description}`)),
    `- [尾牙抽獎、交換禮物 300、500、1000 元怎麼挑](${abs(exchangeGiftPath)}): 依預算挑選交換禮物，下單前以賣場價格為準。`,
    `- [過年採購清單](${abs('/specials/lunar-new-year/')}): 年菜圍爐、新年禮盒、新年家飾的下單前提醒。`,
    ...pickPages.filter(page => page.seasonal).map(page => `- [${page.title}](${abs(page.path)}): ${page.description}`),
    '',
    '## 關於本站',
    `- [選品方法](${abs('/method/')})`,
    `- [聯盟揭露](${abs('/disclosure/')})`,
    `- 聯絡：${contactEmail}`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
