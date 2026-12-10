/**
 * Single URL builder for every Sanity image rendered by the Florial website.
 * Keeps non-Sanity URLs unchanged, but normalizes existing Sanity query strings
 * so an earlier width/format parameter can never bypass the current policy.
 * The same builder is shared by client components, Pages Functions, email, and PDF outputs.
 */
export function buildSanityImageUrl(imageUrl, width = 640, _quality = 75) {
  if (typeof imageUrl !== 'string' || !imageUrl.trim()) return imageUrl || ''
  try {
    const url = new URL(imageUrl)
    if (
      url.protocol !== 'https:' ||
      url.hostname !== 'cdn.sanity.io' ||
      !/^\/images\/[^/]+\/[^/]+\//.test(url.pathname)
    ) return imageUrl

    const requestedWidth = Math.max(1, Math.round(Number(width) || 640))
    const dimensions = url.pathname.match(/-(\d+)x(\d+)\.[a-z0-9]+$/i)
    const sourceWidth = dimensions ? Number(dimensions[1]) : undefined
    const safeWidth = Math.min(requestedWidth, sourceWidth || requestedWidth, 1600)
    const safeQuality = 75

    url.searchParams.set('w', String(safeWidth))
    url.searchParams.set('fit', 'max')
    url.searchParams.set('auto', 'format')
    url.searchParams.set('q', String(safeQuality))
    url.searchParams.delete('fm')
    url.searchParams.delete('h')
    return url.toString()
  } catch {
    return imageUrl
  }
}

/** SEO/social/JSON-LD image: 1200px maximum width, quality 75. */
export function resizeSanityImageUrl(imageUrl, width = 1200, quality = 75) {
  return buildSanityImageUrl(imageUrl, width, quality)
}

/** Page imagery: caller selects a width appropriate to its rendered slot. */
export function resizeSanityImageForDisplay(imageUrl, width = 1200, quality = 75) {
  return buildSanityImageUrl(imageUrl, width, quality)
}

/**
 * Responsive candidates are limited to 2x the rendered slot's preferred width
 * for high-density displays, while respecting the source dimensions and the
 * shared 1600px delivery ceiling.
 */
export function getSanityImageCandidateWidths(sourceWidth, preferredWidth = 640) {
  const preferred = Number.isFinite(Number(preferredWidth)) && Number(preferredWidth) > 0
    ? Math.round(Number(preferredWidth))
    : 640
  const maximum = Math.min(1600, Math.max(160, preferred * 2))
  const source = Number(sourceWidth)
  const sourceLimit = Number.isFinite(source) && source > 0 ? source : maximum

  return [160, 240, 320, 480, 640, 720, 800, 960, 1200, 1280, 1600]
    .map((width) => Math.min(width, sourceLimit))
    .filter((width, index, all) => width > 0 && width <= maximum && all.indexOf(width) === index)
    .sort((a, b) => a - b)
}

/**
 * Return dimensions derivable from the original Sanity filename and current
 * transformation parameters. Never invent dimensions for dimensionless assets.
 */
export function getSanitySeoImageDimensions(imageUrl, targetWidth = 1200) {
  if (typeof imageUrl !== 'string' || !imageUrl.trim()) return undefined
  try {
    const url = new URL(imageUrl)
    if (
      url.protocol !== 'https:' ||
      url.hostname !== 'cdn.sanity.io' ||
      !/^\/images\/[^/]+\/[^/]+\//.test(url.pathname)
    ) return undefined
    const match = url.pathname.match(/-(\d+)x(\d+)\.[a-z0-9]+$/i)
    if (!match) return undefined
    const sourceWidth = Number(match[1])
    const sourceHeight = Number(match[2])
    if (!sourceWidth || !sourceHeight) return undefined
    const requestedWidth = Number(url.searchParams.get('w'))
    const requestedHeight = Number(url.searchParams.get('h'))
    const hasWidth = Number.isFinite(requestedWidth) && requestedWidth > 0
    const hasHeight = Number.isFinite(requestedHeight) && requestedHeight > 0
    const fit = url.searchParams.get('fit')
    if (url.searchParams.has('rect') || (fit === 'crop' && !(hasWidth && hasHeight))) return undefined
    if (hasWidth && hasHeight) {
      return { width: Math.round(requestedWidth), height: Math.round(requestedHeight) }
    }
    if (hasWidth) {
      const width = Math.round(requestedWidth)
      return { width, height: Math.max(1, Math.round(sourceHeight * width / sourceWidth)) }
    }
    if (hasHeight) {
      const height = Math.round(requestedHeight)
      return { width: Math.max(1, Math.round(sourceWidth * height / sourceHeight)), height }
    }
    const width = Math.min(Math.max(1, Math.round(Number(targetWidth) || 1200)), sourceWidth)
    return { width, height: Math.max(1, Math.round(sourceHeight * width / sourceWidth)) }
  } catch {
    return undefined
  }
}
