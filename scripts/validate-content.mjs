import { existsSync, readFileSync, readdirSync } from 'node:fs';
import assert from 'node:assert/strict';
import { categories } from '../src/data/categories.js';
import { giftGroups } from '../src/data/coupang-theme.js';
import { budgetBands } from '../src/data/exchange-gifts.js';
import { pickPages } from '../src/data/pick-pages.js';
const {products,offers,content}=JSON.parse(readFileSync(new URL('../src/data/catalog.json',import.meta.url)));
const categoryIds = new Set(categories.map(category => category.id));
function unique(rows,key){const seen=new Set();for(const row of rows){const id=key(row);assert(id && !seen.has(id),'Missing or duplicate key: '+id);seen.add(id);}return seen;}
function required(row,keys){for(const k of keys)assert(typeof row[k]==='string' && row[k].trim(), 'Missing '+k);}
const ids=unique(products,p=>p.product_id);
for (const p of products) {
  if (p.image_url !== undefined) {
    const url = new URL(p.image_url);
    const isCdnImage = /^[a-z0-9-]+\.coupangcdn\.com$/.test(url.hostname) && url.pathname.startsWith('/image/');
    const isPartnerImage = url.hostname === 'ads-partners.tw.coupang.com' && /^\/image\d*\//.test(url.pathname);
    assert(p.source === 'coupang_search' && typeof p.image_url === 'string' && url.protocol === 'https:' &&
      !url.username && !url.password && !url.port && (isCdnImage || isPartnerImage), 'Invalid Coupang product image URL');
  }
  assert(p.category === undefined || categoryIds.has(p.category), 'Invalid product category');
  assert(p.topic === undefined || (p.topic === 'desk-organization' && p.category === 'home'), 'Invalid product topic');
  required(p, ['product_id', 'name', 'suitable_for', 'avoid_if', 'reviewed_at']);
  assert(/^[a-z0-9][a-z0-9-]{0,79}$/.test(p.product_id), 'Invalid product ID');
  assert(p.suitable_for.length <= 100 && p.avoid_if.length <= 100, 'Card copy is too long');
  assert(Number.isFinite(Date.parse(p.reviewed_at)), 'Invalid review date');
  if (p.source === 'coupang_search') {
    assert(/^coupang-\d{1,24}$/.test(p.product_id), 'Invalid Coupang product ID');
    assert(p.specs === undefined && p.spec_source_refs === undefined, 'Search cards cannot claim verified specifications');
    continue;
  }
  required(p, ['brand', 'model', 'variant']);
  assert(p.specs && !Array.isArray(p.specs) && typeof p.specs === 'object' && Object.keys(p.specs).length, 'Missing specifications');
  assert(Object.values(p.specs).every(v => typeof v === 'string' && v.trim()), 'Specifications must be nonempty text');
  assert(Array.isArray(p.spec_source_refs) && p.spec_source_refs.length && p.spec_source_refs.every(ref => {
    const url = new URL(ref);
    return url.protocol === 'https:' && !url.username && !url.password;
  }), 'Missing HTTPS specification sources');
}
unique(offers,o=>JSON.stringify([o.platform,o.merchant_item_id,o.variant_id]));
for (const o of offers) {
  required(o, ['platform', 'merchant_item_id', 'variant_id', 'product_id', 'affiliate_url', 'checked_at']);
  assert(ids.has(o.product_id), 'Offer references an unknown product');
  assert(['available', 'unavailable', 'unknown'].includes(o.availability), 'Invalid availability');
  assert(Number.isFinite(Date.parse(o.checked_at)), 'Invalid offer check date');
  const sourceProduct = products.find(p => p.product_id === o.product_id);
  const isSearchOffer = o.source === 'coupang_search' && sourceProduct?.source === 'coupang_search'
    && o.product_id === 'coupang-' + o.merchant_item_id && o.variant_id === 'unverified'
    && o.availability === 'unknown';
  assert(o.platform === 'coupang' && (isSearchOffer || o.affiliate_approved === true), 'Unverified Coupang offer source');
  const url = new URL(o.affiliate_url);
  assert(url.protocol === 'https:' && !url.username && !url.password && !url.port, 'Invalid affiliate URL');
  const target = url.hostname === 'coupang.onelink.me'
    ? new URL(url.searchParams.get('af_r') ?? '')
    : url;
  assert(target.origin === 'https://link.tw.coupang.com' && !target.username && !target.password &&
    target.searchParams.get('lptag')?.trim(), 'Unrecognized Coupang affiliate link');
}
unique(content,c=>c.slug);unique(content,c=>c.intent_key);
for(const c of content){required(c,['slug','intent_key','title','summary','reviewed_at','status']);assert(c.status==='published');assert(c.source_refs?.length);assert(Array.isArray(c.product_ids)&&c.product_ids.every(id=>ids.has(id)));}
console.log('Catalog validation passed.');

unique(giftGroups, group => group.id);
unique(giftGroups, group => group.placement);
const giftPicks = giftGroups.flatMap(group => group.picks);
unique(giftPicks, pick => pick.id);
for (const pick of giftPicks) {
  required(pick, ['id', 'note']);
  assert(ids.has(pick.id) && offers.some(offer => offer.product_id === pick.id && offer.platform === 'coupang'), `Unknown Coupang gift: ${pick.id}`);
}
for (const group of giftGroups) {
  for (const [, href] of group.guides) {
    const slug = href.slice(1, -1);
    assert(existsSync(new URL(`../src/pages/${slug}.astro`, import.meta.url)) ||
      existsSync(new URL(`../src/data/generated-guides/${slug.replace('guides/', '')}.json`, import.meta.url)), `Unknown theme guide: ${href}`);
  }
}

unique(budgetBands, band => band.placement);
for (const band of budgetBands) {
  for (const pick of band.picks) {
    required(pick, ['id', 'note', 'checked']);
    assert(/^\d{4}-\d{2}-\d{2}$/.test(pick.checked), `Invalid budget pick date: ${pick.id}`);
    assert(ids.has(pick.id) && offers.some(offer => offer.product_id === pick.id && offer.platform === 'coupang'), `Unknown Coupang budget pick: ${pick.id}`);
  }
}

unique(pickPages, page => page.path);
unique(pickPages, page => page.pageSlug);
const pickGroups = pickPages.flatMap(page => page.groups);
unique(pickGroups, group => group.placement);
for (const page of pickPages) {
  assert(page.path === `/${page.pageSlug}/` && existsSync(new URL(`../src/pages/${page.pageSlug}.astro`, import.meta.url)), `Missing pick page: ${page.path}`);
  assert(Array.isArray(page.faq) && page.faq.length > 0, `Missing FAQ: ${page.path}`);
  unique(page.groups, group => group.id);
  for (const group of page.groups) {
    required(group, ['id', 'title', 'placement', 'tip']);
    for (const pick of group.picks) {
      required(pick, ['id', 'note', 'checked']);
      assert(/^\d{4}-\d{2}-\d{2}$/.test(pick.checked), `Invalid pick date: ${pick.id}`);
      assert(ids.has(pick.id) && offers.some(offer => offer.product_id === pick.id && offer.platform === 'coupang'), `Unknown Coupang pick: ${pick.id}`);
    }
  }
}

const briefs = JSON.parse(readFileSync(new URL('../src/data/guide-briefs.json', import.meta.url)));
const briefSlugs = unique(briefs, brief => brief.slug);
const manualGuidePaths = new Set(categories.flatMap(category => category.guides.map(guide => guide.href)));
const linkableGuidePaths = new Set([...manualGuidePaths, ...briefs.map(brief => `/guides/${brief.slug}/`)]);
for (const brief of briefs) {
  required(brief, ['slug', 'title', 'description']);
  assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(brief.slug) && brief.slug.length <= 70, 'Invalid guide slug');
  assert(!manualGuidePaths.has(`/guides/${brief.slug}/`), `Guide already exists: ${brief.slug}`);
  assert(categoryIds.has(brief.category), 'Unknown guide category');
  assert(Array.isArray(brief.facts) && brief.facts.length >= 2 && brief.facts.every(fact => typeof fact === 'string' && fact.trim()), 'Missing guide facts');
  assert(Array.isArray(brief.sources) && brief.sources.length > 0, 'Missing guide sources');
  for (const source of brief.sources) {
    required(source, ['title', 'url']);
    const url = new URL(source.url);
    assert(url.protocol === 'https:' && !url.username && !url.password && !url.port, 'Invalid guide source URL');
  }
  if (brief.related !== undefined) {
    assert(Array.isArray(brief.related) && brief.related.length <= 4, `Invalid related guides: ${brief.slug}`);
    unique(brief.related, href => href);
    for (const href of brief.related) {
      assert(linkableGuidePaths.has(href) && href !== `/guides/${brief.slug}/`, `Unknown related guide: ${href}`);
    }
  }
}

const generated = new URL('../src/data/generated-guides/', import.meta.url);
const isPlainText = (value, min, max) => typeof value === 'string' && value === value.trim() &&
  value.length >= min && value.length <= max && !/[<>\r\n]|https?:\/\/|\p{Cc}/iu.test(value);
for (const file of existsSync(generated) ? readdirSync(generated) : []) {
  assert(file.endsWith('.json') && briefSlugs.has(file.slice(0, -5)), `Unknown generated guide: ${file}`);
  const article = JSON.parse(readFileSync(new URL(file, generated)));
  const keys = Object.keys(article).sort();
  assert(['intro,published_at,sections', 'faq,intro,published_at,sections'].includes(keys.join(',')), `Unexpected generated guide fields: ${file}`);
  if (article.faq !== undefined) {
    assert(Array.isArray(article.faq) && article.faq.length >= 2 && article.faq.length <= 4, `Invalid FAQ: ${file}`);
    for (const item of article.faq) {
      assert.deepEqual(Object.keys(item).sort(), ['answer', 'question']);
      assert(isPlainText(item.question, 6, 60) && /[？?]$/.test(item.question), `Invalid FAQ question: ${file}`);
      assert(isPlainText(item.answer, 20, 300), `Invalid FAQ answer: ${file}`);
    }
  }
  const { intro, published_at: date, sections } = article;
  assert(/^\d{4}-\d{2}-\d{2}$/.test(date) && new Date(date).toISOString().startsWith(date), `Invalid publication date: ${file}`);
  assert(isPlainText(intro, 35, 250), `Invalid introduction: ${file}`);
  assert(Array.isArray(sections) && sections.length >= 2 && sections.length <= 4, `Invalid sections: ${file}`);
  for (const section of sections) {
    assert.deepEqual(Object.keys(section).sort(), ['heading', 'paragraphs']);
    assert(isPlainText(section.heading, 4, 42), `Invalid heading: ${file}`);
    assert(Array.isArray(section.paragraphs) && section.paragraphs.length >= 1 && section.paragraphs.length <= 3, `Invalid paragraphs: ${file}`);
    assert(section.paragraphs.every(text => isPlainText(text, 40, 420)), `Invalid paragraph: ${file}`);
  }
}
console.log('Guide validation passed.');
