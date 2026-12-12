import { siteOrigin } from './site.js';

export const siteName = '敗有理 Buy With Why';
export const contactEmail = 'contact@buywithwhy.com';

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
