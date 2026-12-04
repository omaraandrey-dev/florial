import { resizeSanityImageForDisplay } from './sanityImageUrl.mjs'

/**
 * Build responsive, format-negotiated URLs through the shared Sanity URL builder.
 * Non-Sanity URLs are returned unchanged.
 */
type SanityImageProps = { src: string; srcSet?: string; sizes?: string; width?: number; height?: number }

export function getSanityImageProps(imageUrl: string, sizes: string, preferredWidth = 640, quality = 75): SanityImageProps {
  const fallback: SanityImageProps = { src: imageUrl }

  try {
    const source = new URL(imageUrl)
    if (
      source.protocol !== 'https:' ||
      source.hostname !== 'cdn.sanity.io' ||
      !/^\/images\/[^/]+\/[^/]+\//.test(source.pathname)
    ) return fallback

    const dimensions = source.pathname.match(/-(\d+)x(\d+)\.[a-z0-9]+$/i)
    const sourceWidth = dimensions ? Number(dimensions[1]) : undefined
    const sourceHeight = dimensions ? Number(dimensions[2]) : undefined
    const buildUrl = (width: number) => resizeSanityImageForDisplay(imageUrl, width, quality)

    const candidates = [160, 240, 320, 480, 640, 720, 800, 960, 1200, 1600]
      .map((width) => sourceWidth ? Math.min(width, sourceWidth) : width)
      .filter((width, index, all) => width > 0 && all.indexOf(width) === index)
      .sort((a, b) => a - b)
    const fallbackWidth = sourceWidth ? Math.min(preferredWidth, sourceWidth) : preferredWidth

    return {
      src: buildUrl(fallbackWidth),
      srcSet: candidates.map((width) => buildUrl(width) + ' ' + width + 'w').join(', '),
      sizes,
      ...(sourceWidth && sourceHeight ? { width: sourceWidth, height: sourceHeight } : {}),
    }
  } catch {
    return fallback
  }
}
