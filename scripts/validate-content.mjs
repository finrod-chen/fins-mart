import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const {products,offers,content}=JSON.parse(readFileSync(new URL('../src/data/catalog.json',import.meta.url)));
function unique(rows,key){const seen=new Set();for(const row of rows){const id=key(row);assert(id && !seen.has(id),'Missing or duplicate key: '+id);seen.add(id);}return seen;}
function required(row,keys){for(const k of keys)assert(typeof row[k]==='string' && row[k].trim(), 'Missing '+k);}
const ids=unique(products,p=>p.product_id);
for(const p of products){required(p,['product_id','brand','model','variant']);assert(p.specs && Object.keys(p.specs).length);assert(p.spec_source_refs?.length);}
unique(offers,o=>JSON.stringify([o.platform,o.merchant_item_id,o.variant_id]));
for(const o of offers){required(o,['platform','merchant_item_id','variant_id','product_id','affiliate_url','checked_at']);assert(ids.has(o.product_id));assert(['available','unavailable','unknown'].includes(o.availability));assert(false,'Offer publishing disabled until authorized affiliate domains are verified');}
unique(content,c=>c.slug);unique(content,c=>c.intent_key);
for(const c of content){required(c,['slug','intent_key','title','summary','reviewed_at','status']);assert(c.status==='published');assert(c.source_refs?.length);assert(Array.isArray(c.product_ids)&&c.product_ids.every(id=>ids.has(id)));}
console.log('Catalog validation passed (affiliate publishing disabled).');