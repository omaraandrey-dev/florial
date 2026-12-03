/**
 * Produce a predictable, crawler- and social-preview-friendly Sanity image URL.
 * Existing query strings and non-Sanity URLs are intentionally left untouched.
 */
export function resizeSanityImageUrl(imageUrl, width = 1200, quality = 75, format = 'jpg') {
  if (typeof imageUrl !== 'string' || !imageUrl.trim()) return imageUrl || ''
  try {
    const url = new URL(imageUrl)
    if (
      url.protocol !== 'https:' ||
      url.hostname !== 'cdn.sanity.io' ||
      !/^\/images\/[^/]+\/[^/]+\//.test(url.pathname) ||
      url.search
    ) return imageUrl

    const requestedWidth = Math.max(1, Math.round(Number(width) || 1200))
    const dimensions = url.pathname.match(/-(\d+)x(\d+)\.[a-z0-9]+$/i)
    const sourceWidth = dimensions ? Number(dimensions[1]) : undefined
    const safeWidth = sourceWidth ? Math.min(requestedWidth, sourceWidth) : requestedWidth
    const safeQuality = Math.min(100, Math.max(1, Math.round(Number(quality) || 75)))
    url.searchParams.set('w', String(safeWidth))
    url.searchParams.set('fit', 'max')
    url.searchParams.set('q', String(safeQuality))
    if (format) url.searchParams.set('fm', String(format))
    return url.toString()
  } catch {
    return imageUrl
  }
}

/**
 * Resize ordinary page imagery while retaining Sanity's automatic format negotiation.
 * This is separate from the fixed-JPG URL used for social previews and JSON-LD.
 */
export function resizeSanityImageForDisplay(imageUrl, width = 1200, quality = 75) {
  if (typeof imageUrl !== 'string' || !imageUrl.trim()) return imageUrl || ''
  try {
    const url = new URL(imageUrl)
    if (
      url.protocol !== 'https:' ||
      url.hostname !== 'cdn.sanity.io' ||
      !/^\/images\/[^/]+\/[^/]+\//.test(url.pathname) ||
      url.search
    ) return imageUrl

    const requestedWidth = Math.max(1, Math.round(Number(width) || 1200))
    const dimensions = url.pathname.match(/-(\d+)x(\d+)\.[a-z0-9]+$/i)
    const sourceWidth = dimensions ? Number(dimensions[1]) : undefined
    const safeWidth = sourceWidth ? Math.min(requestedWidth, sourceWidth) : requestedWidth
    const safeQuality = Math.min(100, Math.max(1, Math.round(Number(quality) || 75)))
    url.searchParams.set('w', String(safeWidth))
    url.searchParams.set('fit', 'max')
    url.searchParams.set('auto', 'format')
    url.searchParams.set('q', String(safeQuality))
    return url.toString()
  } catch {
    return imageUrl
  }
}

/**
 * Return only dimensions that can be derived from the original Sanity filename.
 * Width is taken from an existing w parameter when present, otherwise from the source asset.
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
