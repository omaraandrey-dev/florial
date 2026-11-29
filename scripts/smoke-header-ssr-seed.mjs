const baseUrl = String(process.env.BASE_URL || process.env.PREVIEW_URL || '').replace(/\/+$/, '')
if (!baseUrl) throw new Error('BASE_URL or PREVIEW_URL must point to the exact Florial Preview or Production deployment')

const locales = [
  { code: 'bg', query: '' },
  { code: 'ru', query: '?lang=ru' },
  { code: 'en', query: '?lang=en' },
]

for (const locale of locales) {
  const url = baseUrl + '/contacts' + locale.query
  const response = await fetch(url, { headers: { Accept: 'text/html' } })
  if (!response.ok) throw new Error('Header SSR seed request failed (' + response.status + '): ' + url)
  const html = await response.text()
  const match = html.match(/<script id="florial-header-ssr-data" type="application\/json">([\s\S]*?)<\/script>/)
  if (!match) throw new Error('Missing shared Header SSR payload: ' + url)

  let payload
  try {
    payload = JSON.parse(match[1])
  } catch (error) {
    throw new Error('Invalid shared Header SSR JSON for ' + url + ': ' + String(error))
  }

  if (payload.language !== locale.code) throw new Error('Wrong Header SSR locale for ' + url)
  for (const service of payload.services) {
    for (const field of ['imageAlt', 'imageAltEn', 'imageAltRu']) {
      if (Object.hasOwn(service, field)) throw new Error('Header SSR service projection still includes unused ' + field + ': ' + url)
    }
  }
  for (const post of payload.headerBlogPosts) {
    for (const field of ['cover', 'publishedAt', 'tags']) {
      if (Object.hasOwn(post, field)) throw new Error('Header SSR blog projection still includes unused ' + field + ': ' + url)
    }
    if (typeof post.translations?.[locale.code]?.title !== 'string') {
      throw new Error('Header SSR blog title is missing for ' + locale.code + ': ' + url)
    }
  }
  const seedBytes = Buffer.byteLength(match[1], 'utf8')
  console.log('INFO ' + locale.code + ' Header seed JSON: ' + seedBytes + ' UTF-8 bytes; full HTML: ' + Buffer.byteLength(html, 'utf8') + ' UTF-8 bytes')
  for (const field of ['equipmentCategories', 'plantCategories', 'services', 'headerBlogPosts']) {
    if (!Array.isArray(payload[field])) throw new Error('Header SSR field is not an array: ' + field + ' (' + url + ')')
  }
  if (!payload.siteSettings || typeof payload.siteSettings !== 'object') {
    throw new Error('Header SSR site settings are missing: ' + url)
  }
  if (!html.includes('florial-contacts-ssr-data')) {
    throw new Error('Contacts page SSR payload is missing alongside Header seed: ' + url)
  }

  for (const [dataset, categories] of [
    ['equipment', payload.equipmentCategories],
    ['plants', payload.plantCategories],
  ]) {
    if (categories.length && typeof categories[0].productCount !== 'number') {
      throw new Error('Header SSR ' + dataset + ' categories do not include catalogue product counts: ' + url)
    }
  }

  console.log('PASS ' + locale.code + ' ' + url + ' — shared Header seed contains categories, services, site settings and recent posts')
}
