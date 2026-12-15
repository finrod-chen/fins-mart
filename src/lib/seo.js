import { siteOrigin } from './site.js';

export const siteName = '敗有理 Buy With Why';
export const contactEmail = 'contact@buywithwhy.com';
// One canonical sentence about the site, reused in meta descriptions, llms.txt, the footer and structured data.
export const siteSummary = '敗有理 Buy With Why 是台灣的個人選購筆記站，由小編一人整理食品、3C、家居和玩具下單前該確認的規格、成分與尺寸，以原廠或主管機關公開資料為準，未實測不宣稱實測；部分連結為酷澎聯盟連結。';

const abs = path => new URL(path, siteOrigin).href;

export function jsonLdScript(data) {
  // Prevent "</script>" or HTML comment sequences inside strings from ending the tag.
  return JSON.stringify(data).replaceAll('<', '\\u003c').replaceAll('>', '\\u003e').replaceAll('&', '\\u0026');
}

export function organization() {
  return {
    '@type': 'Organization',
    '@id': abs('/#organization'),
    name: siteName,
    alternateName: ['敗有理', 'Buy With Why'],
    description: siteSummary,
    url: abs('/'),
    logo: abs('/brand/buy-with-why-mark.svg'),
    email: contactEmail,
  };
}

export function website() {
  return {
    '@type': 'WebSite',
    '@id': abs('/#website'),
    name: siteName,
    alternateName: ['敗有理', 'Buy With Why'],
    url: abs('/'),
    inLanguage: 'zh-Hant-TW',
    publisher: { '@id': abs('/#organization') },
  };
}

export function breadcrumbs(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map(([name, path], index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name,
      item: abs(path),
    })),
  };
}

export function article({ title, description, path, published, modified }) {
  return {
    '@type': 'Article',
    headline: title,
    description,
    url: abs(path),
    mainEntityOfPage: abs(path),
    inLanguage: 'zh-Hant-TW',
    datePublished: published,
    dateModified: modified ?? published,
    image: abs('/brand/og-image.jpg'),
    author: { '@type': 'Organization', name: `${siteName} 小編`, url: abs('/about/') },
    publisher: { '@id': abs('/#organization') },
  };
}

export function faq(pairs) {
  return {
    '@type': 'FAQPage',
    mainEntity: pairs.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}

export function itemList(name, items) {
  return {
    '@type': 'ItemList',
    name,
    itemListElement: items.map(({ name: itemName, url }, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: itemName,
      ...(url ? { url: url.startsWith('http') ? url : abs(url) } : {}),
    })),
  };
}
