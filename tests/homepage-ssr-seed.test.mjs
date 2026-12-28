import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
const read = (path) => readFile(new URL(path, import.meta.url), 'utf8')

test('homepage SSR serializes its content without querying the site name or logo', async () => {
 const middleware = await read('../functions/_middleware.ts')
 assert.ok(middleware.includes('async function fetchHomepageHtml(language: string)'))
 assert.ok(middleware.includes('homepage/production-combined-v2'))
 assert.ok(middleware.includes('homepage/plants-combined-v2'))
 assert.ok(middleware.includes('productionHomepageQuery'))
 assert.ok(middleware.includes('plantsHomepageQuery'))
 assert.ok(!middleware.includes('headerSettingsQuery') && !middleware.includes('headerSiteSettings'))
 for (const field of ['equipmentCategories', 'plantCategories', 'featuredPlants', 'featuredEquipment', 'services', 'pinnedPosts', 'latestPosts']) assert.ok(middleware.includes(field), 'homepage SSR payload is missing ' + field)
 assert.ok(middleware.includes('florial-homepage-ssr-data'))
 assert.ok(middleware.includes('serializeInlineJson(normalizeHomepageSeedPayload(homepage.payload))'))
})

test('homepage client accepts its locale seed and only requests fallback services on the homepage', async () => {
 const app = await read('../src/App.tsx')
 assert.ok(app.includes('function readHomepageSeed(language: string): HomepageSeed | null'))
 assert.ok(app.includes('payload.language !== language'))
 assert.ok(app.includes('const [homepageSeed] = useState(() => readHomepageSeed(language))'))
 assert.ok(app.includes('const categoriesLoaded = useRef(Boolean(homepageSeed || initialCategoryIndexSeed))'))
 assert.ok(app.includes('if (homepageSeed || !isHomepageRoute)'))
 assert.ok(app.includes('homepageSeed.featuredPlants'))
 assert.ok(app.includes('homepageSeed.featuredEquipment'))
 assert.ok(!app.includes('homepageSeed?.headerSiteSettings'))
})

test('homepage BlogSection reuses its SSR blog cards instead of fetching them again', async () => {
 const blog = await read('../src/components/BlogSection.tsx')
 const home = await read('../src/pages/HomePage.tsx')
 const initialPosts = blog.indexOf('if (initialPosts) {')
 const setPosts = blog.indexOf('setPosts(initialPosts)', initialPosts)
 const readiness = blog.indexOf('onReadinessChange?.(true)', setPosts)
 const earlyReturn = blog.indexOf('return', readiness)
 assert.ok(initialPosts >= 0 && setPosts > initialPosts && readiness > setPosts && earlyReturn > readiness)
 assert.ok(home.includes('<BlogSection initialPosts={initialBlogPosts}'))
})

test('homepage SSR makes exactly one combined query per Sanity dataset', async () => {
 const middleware = await read('../functions/_middleware.ts')
 const start = middleware.indexOf('async function fetchHomepageHtml')
 const end = middleware.indexOf('function staticPageMetadata', start)
 const home = middleware.slice(start, end)
 const calls = home.split('querySanityData<any>(').length - 1
 assert.equal(calls, 2)
 assert.ok(home.includes("querySanityData<any>('production', productionHomepageQuery"))
 assert.ok(home.includes("querySanityData<any>('plants', plantsHomepageQuery"))
})
