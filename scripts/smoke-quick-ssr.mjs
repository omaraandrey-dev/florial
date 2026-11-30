import assert from 'node:assert/strict'

const BASE_URL = String(process.env.BASE_URL || '').replace(/\/+$/, '')
const LOCALES = ['bg', 'ru', 'en']
assert.ok(BASE_URL, 'BASE_URL must point to the exact Cloudflare Pages Preview or Production deployment')

const cache = new Map()
let requestCount = 0

function localizedPath(path, language) {
  return language === 'bg' ? path : path + (path.includes('?') ? '&' : '?') + 'lang=' + language
}

async function request(path, label, expectedStatus = 200) {
  const key = path + '|' + expectedStatus
  if (cache.has(key)) return cache.get(key)
  let lastError
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const response = await fetch(new URL(path, BASE_URL), {
        headers: { accept: path.endsWith('.xml') ? 'application/xml,text/xml' : 'text/html,text/plain' },
        redirect: 'follow',
        signal: AbortSignal.timeout(15000),
      })
      const body = await response.text()
      requestCount += 1
      if (response.status === expectedStatus) {
        const result = { response, body }
        cache.set(key, result)
        return result
      }
      lastError = new Error(label + ': expected HTTP ' + expectedStatus + ', received ' + response.status)
      if (![429, 502, 503, 504].includes(response.status)) throw lastError
    } catch (error) {
      lastError = error
      if (error instanceof Error && /expected HTTP/.test(error.message) && !/429|502|503|504/.test(error.message)) throw error
    }
    if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, attempt * 1200))
  }
  throw lastError || new Error(label + ': request failed')
}

async function html(path, label, locale, marker, expectedStatus = 200) {
  const { response, body } = await request(path, label, expectedStatus)
  assert.match(response.headers.get('content-type') || '', /text\/html/i, label + ': content type')
  if (expectedStatus !== 200) return body
  assert.match(body, new RegExp('<html\\b[^>]*lang="' + locale + '"', 'i'), label + ': html lang')
  if (marker) assert.ok(body.includes(marker), label + ': expected SSR marker missing: ' + marker)
  assert.match(body, /<h1\b[^>]*>[\s\S]*?<\/h1>/i, label + ': H1 missing')
  assert.match(body, /<meta\b[^>]*name="description"[^>]*content="[^"]+"/i, label + ': meta description missing')
  assert.match(body, /<meta\b[^>]*name="robots"[^>]*content="index, follow"/i, label + ': indexability missing')
  assert.match(body, /<link\b[^>]*rel="canonical"[^>]*href="https:\/\/florial-bg\.com\//i, label + ': canonical missing')
  for (const language of LOCALES) {
    assert.match(body, new RegExp('hreflang="' + language + '"', 'i'), label + ': hreflang ' + language + ' missing')
  }
  assert.equal((body.match(/<h1\b/gi) || []).length, 1, label + ': expected exactly one H1')
  return body
}

function firstInternalPath(body, pattern, label) {
  const links = [...body.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/gi)]
  for (const match of links) {
    try {
      const url = new URL(match[1], BASE_URL)
      const segments = url.pathname.split('/').filter(Boolean)
      if (![new URL(BASE_URL).origin, 'https://florial-bg.com'].includes(url.origin) || !pattern.test(url.pathname)) continue
      if (segments.length !== 2) continue
      if (url.pathname === '/services/dostavka-poliv') continue
      return url.pathname
    } catch {
      // Ignore malformed and external links.
    }
  }
  throw new Error(label + ': no representative published route was found in the server-rendered index')
}

async function checkLocalizedGroup(path, label, marker, jsonLdMarker) {
  for (const locale of LOCALES) {
    const body = await html(localizedPath(path, locale), label + ' [' + locale + ']', locale, marker)
    if (jsonLdMarker) assert.ok(body.includes('data-florial-jsonld="' + jsonLdMarker + '"'), label + ' [' + locale + ']: JSON-LD ' + jsonLdMarker + ' missing')
  }
  console.log('PASS ' + label + ' — BG/RU/EN')
}

console.log('Florial quick SSR smoke target: ' + BASE_URL)

const robots = await request('/robots.txt', 'robots.txt')
assert.match(robots.response.headers.get('content-type') || '', /text\/plain/i, 'robots.txt content type')
assert.match(robots.body, /User-agent:\s*\*/i, 'robots.txt user-agent')
assert.match(robots.body, /Allow:\s*\//i, 'robots.txt crawl allowance')
assert.match(robots.body, /Sitemap:\s*https:\/\/florial-bg\.com\/sitemap\.xml/i, 'robots.txt sitemap')
const sitemap = await request('/sitemap.xml', 'sitemap.xml')
assert.match(sitemap.response.headers.get('content-type') || '', /xml/i, 'sitemap content type')
const urls = [...sitemap.body.matchAll(/<loc>([\s\S]*?)<\/loc>/gi)].map((match) => match[1].replace(/&amp;/g, '&').trim())
assert.ok(urls.length > 100, 'sitemap should contain the published catalogue and content routes')
assert.equal(new Set(urls).size, urls.length, 'sitemap URLs must be unique')
for (const required of ['/','/category/rastenia','/category/vsichko-za-polivane','/services','/blog','/contacts','/about']) {
  assert.ok(urls.some((value) => new URL(value).pathname === required), 'sitemap is missing ' + required)
}
console.log('PASS robots.txt and sitemap.xml — ' + urls.length + ' unique URLs')

const plantCategoryPath = '/category/rastenia'
const equipmentCategoryPath = '/category/vsichko-za-polivane'
const plantCategory = await html(plantCategoryPath, 'plant category [bg]', 'bg', 'data-florial-server-catalogue="plants"')
const equipmentCategory = await html(equipmentCategoryPath, 'equipment category [bg]', 'bg', 'data-florial-server-catalogue="equipment"')
const plantProductPath = firstInternalPath(plantCategory, /\/product\//, 'plant category')
const equipmentProductPath = firstInternalPath(equipmentCategory, /\/product\//, 'equipment category')
const servicesIndex = await html('/services', 'services index [bg]', 'bg', 'data-florial-services-directory="true"')
const servicePath = firstInternalPath(servicesIndex, /\/services\//, 'services index')
const blogIndex = await html('/blog', 'blog index [bg]', 'bg', 'data-florial-blog-index="v1"')
const articlePath = firstInternalPath(blogIndex, /\/blog\//, 'blog index')

await checkLocalizedGroup('/', 'homepage', 'data-florial-ssr-homepage="v1"', 'organization')
await checkLocalizedGroup(plantCategoryPath, 'plant category', 'data-florial-server-catalogue="plants"', 'collection-page')
await checkLocalizedGroup(equipmentCategoryPath, 'equipment category', 'data-florial-server-catalogue="equipment"', 'collection-page')
await checkLocalizedGroup(plantProductPath, 'plant product', 'data-florial-ssr="plant-product"', 'product')
await checkLocalizedGroup(equipmentProductPath, 'equipment product', 'data-florial-ssr="equipment-product-v1"', 'product')
await checkLocalizedGroup('/services', 'services directory', 'data-florial-services-directory="true"', 'collection-page')
await checkLocalizedGroup(servicePath, 'service detail', 'data-florial-service-detail="true"', 'service')
await checkLocalizedGroup('/blog', 'blog index', 'data-florial-blog-index="v1"', 'collection-page')
await checkLocalizedGroup(articlePath, 'blog article', 'data-florial-blog-article="v1"', 'blog-posting')
await checkLocalizedGroup('/contacts', 'contacts', 'data-florial-ssr="contacts"', null)
await checkLocalizedGroup('/about', 'About', 'data-florial-ssr="about"', 'about-page')

for (const path of ['/cart', '/search', '/withdrawal']) {
  for (const locale of LOCALES) {
    const { response, body } = await request(localizedPath(path, locale), path + ' [' + locale + ']')
    assert.match(response.headers.get('content-type') || '', /text\/html/i, path + ' [' + locale + ']: content type')
    assert.match(body, new RegExp('<html\\b[^>]*lang="' + locale + '"', 'i'), path + ' [' + locale + ']: html lang')
    assert.match(body, /<meta\b[^>]*name="robots"[^>]*content="noindex, nofollow"/i, path + ' [' + locale + ']: noindex, nofollow')
  }
  console.log('PASS ' + path + ' — noindex, nofollow BG/RU/EN')
}

console.log('PASS Florial quick SSR smoke — ' + requestCount + ' HTTP requests; representative route coverage BG/RU/EN; no direct Sanity inventory queries')
