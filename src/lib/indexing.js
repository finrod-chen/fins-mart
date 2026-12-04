export function canIndex(site, draft = false) {
  return import.meta.env.PROD
    && import.meta.env.PUBLIC_ENABLE_INDEXING === 'true'
    && Boolean(site)
    && !draft
    && import.meta.env.PUBLIC_RELEASE_BRANCH === 'main';
}
