import assert from 'node:assert/strict'

let baseUrl = String(process.env.BASE_URL || process.env.PREVIEW_URL || '')
while (baseUrl.endsWith('/')) baseUrl = baseUrl.slice(0, -1)
if (!baseUrl) throw new Error('BASE_URL or PREVIEW_URL must point to the exact Florial Preview or Production deployment')

const locales = [{ code: 'bg', query: '' }, { code: 'ru', query: '?lang=ru' }, { code: 'en', query: '?lang=en' }]
const seedMarker = '<script id="florial-category-index-ssr-data" type="application/json">'
const requestCache = new Map()
let requestCount = 0

function localizedPath(path, locale) {
 return path + (locale.query || '')
}

async function getHtml(path, label) {
 const key = path
 if (requestCache.has(key)) return requestCache.get(key)
 const url = baseUrl + path
 const response = await fetch(url, {
  headers: { Accept: 'text/html' },
  redirect: 'follow',
  signal: AbortSignal.timeout(15000),
 })
 const html = await response.text()
 requestCount += 1
 if (!response.ok) throw new Error(label + ' failed (' + response.status + '): ' + url)
 if (!/text\/html/i.test(response.headers.get('content-type') || '')) throw new Error(label + ' did not return HTML: ' + url)
 requestCache.set(key, html)
 return html
}

function assertCategorySeed(html, label, locale) {
 const seedStart = html.indexOf(seedMarker)
 const seedEnd = html.indexOf('</script>', seedStart)
 if (seedStart < 0 || seedEnd < 0) throw new Error(label + ': missing category-index SSR payload')
 let payload
 try { payload = JSON.parse(html.slice(seedStart + seedMarker.length, seedEnd)) }
 catch (error) { throw new Error(label + ': invalid category-index JSON: ' + String(error)) }
 if (payload.language !== locale) throw new Error(label + ': wrong category-index locale ' + payload.language)
 for (const field of ['equipmentCategories', 'plantCategories']) {
  if (!Array.isArray(payload[field])) throw new Error(label + ': missing category array ' + field)
  if (payload[field].length && typeof payload[field][0].productCount !== 'number') {
   throw new Error(label + ': missing productCount in ' + field)
  }
 }
 for (const field of ['services', 'siteSettings', 'logo']) {
  if (Object.hasOwn(payload, field)) throw new Error(label + ': unrelated field in category seed: ' + field)
 }
}

function assertNoCategorySeed(html, label) {
 if (html.includes(seedMarker)) throw new Error(label + ': unrelated route received category-index seed')
}

function discoverProductPath(html) {
 for (const match of html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/gi)) {
  try {
   const url = new URL(match[1], baseUrl)
   if (![new URL(baseUrl).origin, 'https://florial-bg.com'].includes(url.origin)) continue
   const segments = url.pathname.split('/').filter(Boolean)
   if (/^\/(product|products)\//.test(url.pathname) && segments.length === 2) return url.pathname
  } catch {
   // Ignore malformed and external links.
  }
 }
 throw new Error('Plant category HTML contains no representative product route')
}

console.log('Focused category-index SSR smoke target: ' + baseUrl)
const plantCategoryPath = '/category/rastenia'
const categoryHtml = await getHtml(plantCategoryPath, 'BG plant category')
const productPath = discoverProductPath(categoryHtml)

for (const locale of locales) {
 const suffix = locale.query
 const label = '[' + locale.code + ']'

 const category = await getHtml(plantCategoryPath + suffix, label + ' plant category')
 assertCategorySeed(category, label + ' plant category', locale.code)

 const product = await getHtml(productPath + suffix, label + ' product route')
 assertCategorySeed(product, label + ' product route', locale.code)

 const about = await getHtml('/about' + suffix, label + ' About page')
 assertCategorySeed(about, label + ' About page', locale.code)

 const homepage = await getHtml('/' + suffix, label + ' homepage')
 if (!homepage.includes('id="florial-homepage-ssr-data"')) throw new Error(label + ' homepage SSR payload missing')
 assertNoCategorySeed(homepage, label + ' homepage')

 const services = await getHtml('/services' + suffix, label + ' services directory')
 if (!services.includes('id="florial-services-ssr-data"')) throw new Error(label + ' services directory SSR payload missing')
 assertNoCategorySeed(services, label + ' services directory')

 const blog = await getHtml('/blog' + suffix, label + ' blog index')
 if (!blog.includes('id="florial-blog-ssr-data"')) throw new Error(label + ' blog index SSR payload missing')
 assertNoCategorySeed(blog, label + ' blog index')

 const contacts = await getHtml('/contacts' + suffix, label + ' contacts page')
 if (!contacts.includes('id="florial-contacts-ssr-data"')) throw new Error(label + ' contacts SSR payload missing')
 assertNoCategorySeed(contacts, label + ' contacts page')

 console.log('PASS ' + locale.code + ': category/product/About receive category index; homepage/services/blog/contacts do not')
}

console.log('PASS focused category-index SSR smoke — ' + requestCount + ' HTTP requests; route boundaries verified in BG/RU/EN')
