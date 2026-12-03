// Confirmed legacy product URL mappings. Keep destinations aligned with published Sanity slugs.
const PRODUCT_SLUG_REDIRECTS = Object.freeze({
  // GSC reported the old URL as noindex/404; the active large Washingtonia product
  // is published under this slug in the plants dataset.
  washingtonia: 'ventlieva-palyma-vashintoniya',
})

export function getProductSlugRedirectPath(pathname) {
  if (typeof pathname !== 'string') return null

  let normalizedPath = pathname
  while (normalizedPath.length > 1 && normalizedPath.endsWith('/')) {
    normalizedPath = normalizedPath.slice(0, -1)
  }

  const match = normalizedPath.match(/^\/(?:product|products)\/([^/]+)$/)
  if (!match) return null

  let slug
  try {
    slug = decodeURIComponent(match[1])
  } catch {
    return null
  }

  if (!slug || slug.includes('/')) return null

  const currentSlug = PRODUCT_SLUG_REDIRECTS[slug]
  return currentSlug ? `/product/${encodeURIComponent(currentSlug)}` : null
}
