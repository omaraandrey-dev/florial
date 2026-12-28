import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8')

test('sitemap reads published documents through Sanity API CDN and edge-caches the generated XML', async () => {
  const source = await read('../functions/sitemap.xml.ts')
  assert.match(source, /\.apicdn\.sanity\.io/)
  assert.match(source, /searchParams\.set\('perspective', 'published'\)/)
  assert.match(source, /edgeCache\.match\(cacheKey\)/)
  assert.match(source, /edgeCache\.put\(cacheKey, response\.clone\(\)\)/)
  assert.match(source, /s-maxage=86400, stale-while-revalidate=600/)
  assert.doesNotMatch(source, /\.api\.sanity\.io/)
})

test('services RSS reads published documents through Sanity API CDN and edge-caches the generated XML', async () => {
  const source = await read('../functions/feeds/services-bg.xml.ts')
  assert.match(source, /\.apicdn\.sanity\.io/)
  assert.match(source, /searchParams\.set\('perspective', 'published'\)/)
  assert.match(source, /edgeCache\.match\(cacheKey\)/)
  assert.match(source, /edgeCache\.put\(cacheKey, response\.clone\(\)\)/)
  assert.match(source, /s-maxage=86400, stale-while-revalidate=600/)
  assert.doesNotMatch(source, /\.api\.sanity\.io/)
})


test('public SSR category and blog document lookups use the published API CDN and a 24-hour positive cache', async () => {
  const source = await read('../functions/_middleware.ts')
  const helperStart = source.indexOf('async function querySanityData')
  const documentStart = source.indexOf('async function queryDocument(')
  const documentEnd = source.indexOf('\ntype PlantProductDocument', documentStart)
  assert.ok(helperStart >= 0 && documentStart > helperStart && documentEnd > documentStart)

  const helper = source.slice(helperStart, documentStart)
  const documentLookup = source.slice(documentStart, documentEnd)

  assert.match(helper, /\.apicdn\.sanity\.io/)
  assert.match(helper, /searchParams\.set\('perspective', 'published'\)/)
  assert.match(helper, /const PUBLIC_SANITY_CACHE_TTL_SECONDS = 24 \* 60 \* 60/)
  assert.match(helper, /const SANITY_NEGATIVE_CACHE_TTL_SECONDS = 60/)
  assert.match(helper, /typeof ttlSeconds === 'function' \? ttlSeconds\(body\.result as T\) : ttlSeconds/)
  assert.match(documentLookup, /querySanityData<SeoDocument \| null>\(/)
  assert.match(documentLookup, /\(document\) => document \? PUBLIC_SANITY_CACHE_TTL_SECONDS : SANITY_NEGATIVE_CACHE_TTL_SECONDS/)
  assert.match(documentLookup, /category-document-v2/)
  assert.doesNotMatch(documentLookup, /\.api\.sanity\.io|new URL\(|fetch\(/)

  const categoryFetchStart = source.indexOf('async function fetchCategoryProducts')
  const categoryFetchEnd = source.indexOf('async function fetchPlantCategoryProducts', categoryFetchStart)
  const categoryFetch = source.slice(categoryFetchStart, categoryFetchEnd)
  assert.ok(categoryFetchStart >= 0 && categoryFetchEnd > categoryFetchStart)
  assert.match(categoryFetch, /category-products-v2[\s\S]*?PUBLIC_SANITY_CACHE_TTL_SECONDS/)

  for (const cachePath of [
    'sanity/production/category-tree-v6',
    'sanity/plants/category-tree-v6',
    'sanity/production/contacts-location-photos-v1',
    'sanity/production/about-combined-v2',
    'sanity/plants/about-plant-category-v1',
    'homepage/production-combined-v2',
    'homepage/plants-combined-v2',
    'blog/index-v1/',
    'blog/article-related-v1/',
    'services/directory-combined-v2',
  ]) {
    const index = source.indexOf(cachePath)
    assert.ok(index >= 0, 'missing public Sanity cache path: ' + cachePath)
    assert.ok(source.slice(index, index + 300).includes('PUBLIC_SANITY_CACHE_TTL_SECONDS'), 'cache path does not use the 24-hour TTL: ' + cachePath)
  }
  assert.match(source, /plant-product-detail-v1[\s\S]*?document\) => document \? PUBLIC_SANITY_CACHE_TTL_SECONDS : SANITY_NEGATIVE_CACHE_TTL_SECONDS/)
  assert.match(source, /equipment-product-detail-v1[\s\S]*?document\) => document \? PUBLIC_SANITY_CACHE_TTL_SECONDS : SANITY_NEGATIVE_CACHE_TTL_SECONDS/)
  assert.match(source, /services\/detail-v1[\s\S]*?service\) => service \? PUBLIC_SANITY_CACHE_TTL_SECONDS : SANITY_NEGATIVE_CACHE_TTL_SECONDS/)
  assert.match(source, /blog\/article-v1[\s\S]*?documents\) => Array\.isArray\(documents\) && documents\.length > 0 \? PUBLIC_SANITY_CACHE_TTL_SECONDS : SANITY_NEGATIVE_CACHE_TTL_SECONDS/)
})


test('checkout continues to validate current product prices and plant variant availability through the Live API', async () => {
  const source = await read('../functions/api/orders.ts')
  assert.match(source, /https:\/\/\$\{sanityProjectId\}\.api\.sanity\.io\/v2024-01-01\/data\/query/)
  assert.match(source, /florial\.checkout\.order-validation/)
  assert.match(source, /Math\.abs\(price - requested\.expectedPrice\) > 0\.009/)
  assert.match(source, /variant\.stockStatus === 'outOfStock'/)
  assert.doesNotMatch(source, /apicdn\.sanity\.io|querySanityData/)
})
