import { siteOrigin } from '../lib/site.js';

document.addEventListener('click', recordOutbound);
document.addEventListener('auxclick', recordOutbound);

function recordOutbound(event) {
  if (event.defaultPrevented || event.button !== (event.type === 'auxclick' ? 1 : 0)) return;
  const target = event.target instanceof Element
    ? event.target.closest('a[data-fins-outbound]')
    : null;
  if (!target) return;

  const { pageSlug, productId, platform, placement, test } = target.dataset;
  document.dispatchEvent(new CustomEvent('fins:outbound-click', {
    detail: {
      page_slug: pageSlug,
      product_id: productId,
      platform,
      placement,
      test: test === 'true',
    },
  }));
  if (test !== 'true' && pageSlug && productId && platform && placement &&
      location.origin === siteOrigin) {
    const params = new URLSearchParams({ page: pageSlug, product: productId, platform, placement });
    const endpoint = `/api/outbound?${params}`;
    if (!navigator.sendBeacon(endpoint)) {
      void fetch(endpoint, { method: 'POST', keepalive: true }).catch(() => {});
    }
  }
}
