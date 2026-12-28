import { resizeSanityImageForDisplay } from '../../src/lib/sanityImageUrl.mjs'

function resizeImageUrl(value, width = 640) {
  return typeof value === 'string'
    ? resizeSanityImageForDisplay(value, width, 75)
    : value
}

function mapImageUrlRecords(records, width = 640) {
  if (!Array.isArray(records)) return records
  return records.map((record) => record && typeof record === 'object'
    ? { ...record, ...(typeof record.imageUrl === 'string' ? { imageUrl: resizeImageUrl(record.imageUrl, width) } : {}) }
    : record)
}

function mapCover(post, width = 640) {
  if (!post || typeof post !== 'object' || !post.cover || typeof post.cover !== 'object') return post
  const asset = post.cover.asset && typeof post.cover.asset === 'object'
    ? { ...post.cover.asset, ...(typeof post.cover.asset.url === 'string' ? { url: resizeImageUrl(post.cover.asset.url, width) } : {}) }
    : post.cover.asset
  return { ...post, cover: { ...post.cover, ...(asset !== undefined ? { asset } : {}) } }
}

export function normalizeBlogIndexPosts(posts, width = 640) {
  return Array.isArray(posts) ? posts.map((post) => mapCover(post, width)) : posts
}

export function normalizeBlogArticlePayload(post, relatedPosts, width = 640) {
  if (!post || typeof post !== 'object') {
    return { post, relatedPosts: normalizeBlogIndexPosts(relatedPosts, width) }
  }

  const withCover = mapCover(post, width)
  const gallery = Array.isArray(post.gallery)
    ? post.gallery.map((image) => {
        if (!image || typeof image !== 'object' || !image.asset || typeof image.asset !== 'object') return image
        return {
          ...image,
          asset: {
            ...image.asset,
            ...(typeof image.asset.url === 'string' ? { url: resizeImageUrl(image.asset.url, width) } : {}),
          },
        }
      })
    : post.gallery

  const translations = post.translations && typeof post.translations === 'object'
    ? Object.fromEntries(Object.entries(post.translations).map(([language, translation]) => {
        if (!translation || typeof translation !== 'object' || !Array.isArray(translation.body)) return [language, translation]
        return [language, {
          ...translation,
          body: translation.body.map((block) => block && block._type === 'image' && typeof block.assetUrl === 'string'
            ? { ...block, assetUrl: resizeImageUrl(block.assetUrl, width) }
            : block),
        }]
      }))
    : post.translations

  return {
    post: {
      ...withCover,
      ...(Array.isArray(gallery) ? { gallery } : {}),
      ...(translations ? { translations } : {}),
    },
    relatedPosts: normalizeBlogIndexPosts(relatedPosts, width),
  }
}

export function normalizeHomepageSeedPayload(payload) {
  if (!payload || typeof payload !== 'object') return payload
  return {
    ...payload,
    equipmentCategories: mapImageUrlRecords(payload.equipmentCategories, 640),
    plantCategories: mapImageUrlRecords(payload.plantCategories, 640),
    featuredPlants: mapImageUrlRecords(payload.featuredPlants, 640),
    featuredEquipment: mapImageUrlRecords(payload.featuredEquipment, 640),
    services: mapImageUrlRecords(payload.services, 640),
    heroImageUrl: resizeImageUrl(payload.heroImageUrl, 1600),
    pinnedPosts: normalizeBlogIndexPosts(payload.pinnedPosts, 640),
    latestPosts: normalizeBlogIndexPosts(payload.latestPosts, 640),
  }
}

export function normalizeContactsSeedImages(images) {
  if (!images || typeof images !== 'object' || Array.isArray(images)) return images
  return Object.fromEntries(Object.entries(images).map(([key, value]) => [key, resizeImageUrl(value, 960)]))
}

export function normalizeAboutRolePhotos(rolePhotos) {
  return mapImageUrlRecords(rolePhotos, 480)
}

export function normalizeServicesDirectorySeed(services, rolePhotos) {
  return {
    services: mapImageUrlRecords(services, 640),
    rolePhotos: mapImageUrlRecords(rolePhotos, 480),
  }
}

export function normalizeServiceDetailSeed(service) {
  if (!service || typeof service !== 'object') return service
  return {
    ...service,
    ...(typeof service.imageUrl === 'string' ? { imageUrl: resizeImageUrl(service.imageUrl, 960) } : {}),
    ...(service.hero && typeof service.hero === 'object'
      ? { hero: { ...service.hero, ...(typeof service.hero.imageUrl === 'string' ? { imageUrl: resizeImageUrl(service.hero.imageUrl, 960) } : {}) } }
      : {}),
    ...(Array.isArray(service.galleryImages)
      ? { galleryImages: service.galleryImages.map((image) => image && typeof image === 'object' && typeof image.url === 'string'
          ? { ...image, url: resizeImageUrl(image.url, 960) }
          : image) }
      : {}),
    ...(Array.isArray(service.contentBlocks)
      ? { contentBlocks: service.contentBlocks.map((block) => block && typeof block === 'object' && typeof block.imageUrl === 'string'
          ? { ...block, imageUrl: resizeImageUrl(block.imageUrl, 960) }
          : block) }
      : {}),
    ...(Array.isArray(service.relatedContent)
      ? { relatedContent: mapImageUrlRecords(service.relatedContent, 640) }
      : {}),
  }
}
