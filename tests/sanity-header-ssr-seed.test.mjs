import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
const read = (path) => readFile(new URL(path, import.meta.url), 'utf8')

test('category-index SSR seed is restricted to pages that consume the category tree', async () => {
 const middleware = await read('../functions/_middleware.ts')
 const app = await read('../src/App.tsx')
 assert.ok(middleware.includes('async function fetchCategoryIndexSeed('))
 assert.ok(middleware.includes("const needsCategoryIndexSeed = path === '/about' || path.startsWith('/category/') || path.startsWith('/product/') || path.startsWith('/products/')"))
 assert.ok(middleware.includes('florial-category-index-ssr-data'))
 assert.ok(middleware.includes('sanity/production/category-tree-v6'))
 assert.ok(middleware.includes('sanity/plants/category-tree-v6'))
 assert.ok(!middleware.includes('fetchHeaderSeed') && !middleware.includes('florial-header-ssr-data'))
 assert.ok(app.includes('function readCategoryIndexSeed(language: string)'))
 assert.ok(app.includes('florial-category-index-ssr-data'))
 assert.ok(app.includes("const needsCategoryIndex = isHomepageRoute || normalizedRoutePath === '/about' || Boolean(activeCategorySlug) || Boolean(activeProductSlug)"))
})

test('category-index SSR payload contains only category data', async () => {
 const middleware = await read('../functions/_middleware.ts')
 const start = middleware.indexOf('async function fetchCategoryIndexSeed(')
 const end = middleware.indexOf('async function querySanityData<T>(', start)
 assert.ok(start >= 0 && end > start)
 const seed = middleware.slice(start, end)
 assert.ok(seed.includes('"equipmentCategories": *[_type == "category"]'))
 assert.ok(seed.includes('*[_type == "category" && defined(coalesce(slug.current, slug))]'))
 assert.ok(seed.includes('"productCount": count('))
 assert.ok(seed.includes('"isPlantCategory": true'))
 assert.doesNotMatch(seed, /_type == "service"|siteSettings|"logo"|logoUrl/)
 assert.ok(seed.includes('equipmentCategories: resizeCategoryImages(production.equipmentCategories)'))
 assert.ok(seed.includes('plantCategories: resizeCategoryImages(plants)'))
 assert.doesNotMatch(seed, /services:|siteSettings:/)
})

test('unrelated routes do not request category data and homepage fallback requests only page services', async () => {
 const app = await read('../src/App.tsx')
 const start = app.indexOf('// Homepage service cards have a narrow fallback')
 const end = app.indexOf('// The six homepage plant cards', start)
 assert.ok(start >= 0 && end > start)
 const fallback = app.slice(start, end)
 assert.ok(fallback.includes('if (homepageSeed || !isHomepageRoute)'))
 assert.ok(fallback.includes('sanityClient.fetch(shellServiceQuery)'))
 assert.doesNotMatch(fallback, /headerSettingsQuery|headerLogoQuery|siteSettings|logoUrl/)
 assert.ok(app.includes('if (!needsCategoryIndex)'))
})

test('Header brand identity is static and independent from Sanity', async () => {
 const header = await read('../src/components/Header.tsx')
 const app = await read('../src/App.tsx')
 const middleware = await read('../functions/_middleware.ts')
 assert.ok(header.includes('const FLORIAL_BRAND = {'))
 assert.ok(header.includes('logoUrl: \'https://cdn.sanity.io/images/bxvcy0qs/production/70904998847fbf96afd2f2994203b4ddc45a75f2-841x289.png\''))
 assert.doesNotMatch(header, /SiteSettings|siteSettings|sanityClient|siteName/)
 assert.doesNotMatch(app, /headerSiteSettings|SiteSettings|siteSettings=\{/)
 assert.doesNotMatch(middleware, /headerSettingsQuery|headerSiteSettings|"logo": \*\[_type == "photo"/)
})
