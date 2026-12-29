import { sanityClient, publicPlantsClient } from '../sanity'
import type { Product } from '../../types'

const SEARCH_PRODUCTS_CACHE_TTL_MS = 24 * 60 * 60 * 1000
let searchProductsCache: { expiresAt: number; promise: Promise<Product[]> } | null = null

export async function fetchSearchProducts(isCancelled: () => boolean = () => false): Promise<Product[]> {
  if (isCancelled()) return []
  if (searchProductsCache && searchProductsCache.expiresAt > Date.now()) {
    const cachedProducts = await searchProductsCache.promise
    return isCancelled() ? [] : cachedProducts
  }

  const promise = fetchSearchProductsUncached()
  const cacheEntry = { expiresAt: Date.now() + SEARCH_PRODUCTS_CACHE_TTL_MS, promise }
  searchProductsCache = cacheEntry
  try {
    const products = await promise
    if (searchProductsCache === cacheEntry && products.length === 0) searchProductsCache = null
    return isCancelled() ? [] : products
  } catch (error) {
    if (searchProductsCache === cacheEntry) searchProductsCache = null
    throw error
  }
}

async function fetchSearchProductsUncached(): Promise<Product[]> {
  const equipmentSearchQuery = `
        *[_type == "product" && isActive != false && defined(slug)] {
          _id, name,
          translations {
            bg { name, shortDescription, description },
            ru { name, shortDescription, description },
            en { name, shortDescription, description }
          },
          "productType": "equipment",
          "slug": { "current": coalesce(slug.current, slug) },
          sku, "brand": brand->name, priceEUR, oldPriceEUR, stockStatus,
          "imageUrl": coalesce(mainImage.asset->url, image.asset->url),
          "imageAlt": coalesce(mainImage.alt, translations.bg.name, name),
          "imageAltEn": coalesce(mainImage.altEn, translations.en.name, name),
          "imageAltRu": coalesce(mainImage.altRu, translations.ru.name, name),
          shortDescription, description, specifications,
          "category": category->name,
          "categoryTranslations": category->translations { bg { name }, ru { name }, en { name } },
          "categoryId": category->_id,
          "categorySlug": coalesce(category->slug.current, category->slug),
          "categories": categories[]->{_id, name, translations { bg { name }, ru { name }, en { name } }, "slug": {"current": coalesce(slug.current, slug)}}
        }
      `
  
      const plantSearchQuery = `
        *[_type == "product" && productType in ["plant", "tree", "shrub", "flower", "perennial", "indoor", "citrus", "palm", "conifer", "fruit", "succulent", "climber", "ornamentalGrass", "groundcover", "bulb", "herb", "aquatic", "other"] && isActive != false] {
          _id, name,
          translations {
            bg { name, shortDescription, description },
            ru { name, shortDescription, description },
            en { name, shortDescription, description }
          },
          productType,
          "slug": { "current": coalesce(slug.current, slug) },
          sku, priceEUR, oldPriceEUR, stockStatus,
          "imageUrl": coalesce(mainImage.asset->url, image.asset->url, category->image.asset->url, category->externalImageUrl, category->parent->image.asset->url, category->parent->externalImageUrl),
          "imageAlt": coalesce(mainImage.alt, name, translations.bg.name),
          "imageAltEn": coalesce(mainImage.altEn, translations.en.name, name),
          "imageAltRu": coalesce(mainImage.altRu, translations.ru.name, name),
          shortDescription, description, scientificName,
          "category": category->name,
          "categoryTranslations": category->translations { bg { name }, ru { name }, en { name } },
          "categoryId": category->_id,
          "categorySlug": coalesce(category->slug.current, category->slug),
          "categories": categories[]->{_id, name, translations { bg { name }, ru { name }, en { name } }, "slug": {"current": coalesce(slug.current, slug)}}
        }
      `

  const [equipmentResult, plantResult] = await Promise.allSettled([
    sanityClient.fetch(equipmentSearchQuery, {}, { tag: 'browser.search.equipment' }),
    publicPlantsClient.fetch(plantSearchQuery, {}, { tag: 'browser.search.plants' }),
  ])
  const equipment = equipmentResult.status === 'fulfilled' && Array.isArray(equipmentResult.value)
    ? equipmentResult.value
    : []
  const plants = plantResult.status === 'fulfilled' && Array.isArray(plantResult.value)
    ? plantResult.value
    : []

  if (equipmentResult.status === 'rejected') {
    console.error('Sanity: не удалось загрузить поиск оборудования:', equipmentResult.reason)
  }
  if (plantResult.status === 'rejected') {
    console.error('Sanity: не удалось загрузить поиск растений:', plantResult.reason)
  }

  return [...equipment, ...plants]
}
