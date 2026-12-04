import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import { categories } from '../src/data/categories.js';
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
