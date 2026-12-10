import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8')

test('category SSR embeds the exact successful product query result as a locale-scoped seed', async () => {
  const middleware = await read('../functions/_middleware.ts')
  assert.match(middleware, /if \(type === 'category' && categoryProducts !== null\)/)
  assert.match(middleware, /florial-category-products-ssr-data/)
  assert.match(middleware, /categoryId: doc\._id/)
  assert.match(middleware, /categorySlug: doc\.slugValue \|\| slug/)
  assert.match(middleware, /categoryIds: collectDescendantCategoryIds\(doc\._id, categoryTree\)/)
  assert.match(middleware, /products: resizeCategoryProductImages\(categoryProducts\)/)
  assert.match(middleware, /serializeInlineJson\(categorySeed\)/)
  assert.match(middleware, /serializeInlineJson[\s\S]*replace\(\/</)
})

test('category seed carries the client card projection without changing the 20-card SSR limit', async () => {
  const middleware = await read('../functions/_middleware.ts')
  const helper = await read('../functions/_lib/plantCategoryHtml.mjs')
  const app = await read('../src/App.tsx')
  const categoryPage = await read('../src/pages/CategoryPage.tsx')
  assert.match(middleware, /"productType": \$\{productTypeProjection\}/)
  assert.match(middleware, /"categoryId": category->_id/)
  assert.match(middleware, /"categories": categories\[\]->\{ _id \}/)
  assert.match(middleware, /"imageAltEn": coalesce\(mainImage\.altEn/)
  assert.ok(middleware.includes('plantCare { minWinterTempC }'))
  assert.match(middleware, /"galleryImageUrls": gallery\[\]\.asset->url/)
  assert.ok(app.includes('galleryImages: Array.isArray(product.galleryImageUrls)'))
  assert.match(helper, /const PAGE_SIZE = 20/)
  assert.match(categoryPage, /const pageSize = 20/)
})

test('category hydration seeds contain transformed URLs for every category and plant image field', async () => {
  const middleware = await read('../functions/_middleware.ts')
  assert.match(middleware, /function resizeCategoryImages\(categories: SeoCategoryNode\[\]\)/)
  assert.match(middleware, /equipmentCategories: resizeCategoryImages\(production\.equipmentCategories\)/)
  assert.match(middleware, /plantCategories: resizeCategoryImages\(plants\)/)
  assert.match(middleware, /function resizeCategoryProductImages\(products: SeoPlantProduct\[\]\)/)
  assert.match(middleware, /imageUrl: resizeSanityImageForDisplay\(product\.imageUrl, 640, 75\)/)
  assert.match(middleware, /mainImageUrl: resizeSanityImageForDisplay\(product\.mainImageUrl, 640, 75\)/)
  assert.match(middleware, /galleryImageUrls: product\.galleryImageUrls\.map\(\(url\) => resizeSanityImageForDisplay\(url, 640, 75\)\)/)
  assert.match(middleware, /products: resizeCategoryProductImages\(categoryProducts\)/)
})

test('valid SSR category seed prevents the initial browser catalogue request', async () => {
  const app = await read('../src/App.tsx')
  const seedReader = app.indexOf('function readCategoryProductsSeed')
  const seedState = app.indexOf('const [initialCategoryProductsSeed]')
  const productsState = app.indexOf('const [products, setProducts]')
  const scopesState = app.indexOf('const [loadedCategoryScopes, setLoadedCategoryScopes]')
  const effectStart = app.indexOf('// Reuse the current category\'s SSR products')
  const coverageCheck = app.indexOf('const scopeAlreadyLoaded', effectStart)
  const browserFetch = app.indexOf("publicPlantsClient.fetch(plantProductQuery", effectStart)
  const equipmentFetch = app.indexOf("sanityClient.fetch(productQuery", effectStart)

  assert.ok(seedReader >= 0 && seedState > seedReader)
  assert.ok(productsState > seedState)
  assert.ok(scopesState > productsState)
  assert.ok(effectStart > scopesState)
  assert.ok(coverageCheck > effectStart)
  assert.ok(browserFetch > coverageCheck && equipmentFetch > coverageCheck)
  assert.match(app, /initialCategoryProductsSeed\?\.products \|\| \[\]/)
  assert.match(app, /initialCategoryProductsSeed\.categoryIds/)
  assert.match(app, /scope\.dataset === dataset && categoryIds\.every/)
  assert.doesNotMatch(app, /loadedCatalogueTypes/)
})

test('category navigation fetches only uncovered category scopes and keeps catalogue datasets isolated', async () => {
  const app = await read('../src/App.tsx')
  assert.match(app, /getCategoryScopeIds\(routeCategory\._id, categories\)/)
  assert.match(app, /references\(\$categoryIds\)/)
  assert.match(app, /tag: 'browser\.catalog\.plants'/)
  assert.match(app, /tag: 'browser\.catalog\.equipment'/)
  assert.match(app, /setLoadedCategoryScopes/)
  assert.match(app, /categoryIds\.every\(\(id\) => scope\.categoryIds\.includes\(id\)\)/)
})

test('category seed does not replace independent search or cart data paths', async () => {
  const app = await read('../src/App.tsx')
  const search = await read('../src/lib/routeData/search.ts')
  assert.match(app, /const \[searchProducts, setSearchProducts\]/)
  assert.match(search, /browser\.search\.equipment/)
  assert.match(search, /browser\.search\.plants/)
  assert.match(app, /loadCart\(\)/)
  assert.match(app, /browser\.cart\.weight/)
})


test('category SSR, equipment breadcrumbs and JSON injection share one request-scoped v5 category index', async () => {
  const middleware = await read('../functions/_middleware.ts')
  assert.match(middleware, /const categoryIndexSeedByRequest = new WeakMap<Request, Promise<CategoryIndexSeed>>\(\)/)
  assert.match(middleware, /function getCategoryIndexSeedForRequest\(request: Request, language:/)
  assert.match(middleware, /const existing = categoryIndexSeedByRequest\.get\(request\)/)
  assert.match(middleware, /categoryIndexSeedByRequest\.set\(request, pending\)/)
  assert.match(middleware, /getCategoryIndexSeedForRequest\(context\.request, language\)/)
  assert.match(middleware, /fetchPlantCategoryProducts\(doc\._id, categoryIndexSeed\.plantCategories/)
  assert.match(middleware, /fetchCategoryProducts\('production', doc\._id, categoryIndexSeed\.equipmentCategories/)
  assert.match(middleware, /equipmentProductCategories = \(await getCategoryIndexSeedForRequest\(context\.request, language\)\)\.equipmentCategories/)
  assert.match(middleware, /const seed = await getCategoryIndexSeedForRequest\(context\.request, language\)/)
  assert.match(middleware, /"slugValue": coalesce\(slug\.current, slug\)/)
  assert.doesNotMatch(middleware, /category-tree-v4|product-category-tree-v1/)
})
