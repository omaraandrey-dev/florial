const baseUrl = String(process.env.BASE_URL || process.env.PREVIEW_URL || '').replace(/\\/+$/, '')
if (!baseUrl) throw new Error('BASE_URL or PREVIEW_URL must point to the exact Florial Preview or Production deployment')
const locales = [{ code: 'bg', query: '' }, { code: 'ru', query: '?lang=ru' }, { code: 'en', query: '?lang=en' }]
for (const locale of locales) {
 const categoryUrl = baseUrl + '/category/rastenia' + locale.query
 const categoryResponse = await fetch(categoryUrl, { headers: { Accept: 'text/html' } })
 if (!categoryResponse.ok) throw new Error('Category SSR request failed (' + categoryResponse.status + '): ' + categoryUrl)
 const categoryHtml = await categoryResponse.text()
 const match = categoryHtml.match(/<script id="florial-category-index-ssr-data" type="application\\/json">([\\s\\S]*?)<\\/script>/)
 if (!match) throw new Error('Missing category-index SSR payload: ' + categoryUrl)
 let payload
 try { payload = JSON.parse(match[1]) } catch (error) { throw new Error('Invalid category-index JSON: ' + String(error)) }
 if (payload.language !== locale.code) throw new Error('Wrong category-index locale: ' + categoryUrl)
 for (const field of ['equipmentCategories', 'plantCategories']) {
  if (!Array.isArray(payload[field])) throw new Error('Missing category array ' + field)
  if (payload[field].length && typeof payload[field][0].productCount !== 'number') throw new Error('Missing productCount in ' + field)
 }
 for (const field of ['services', 'siteSettings', 'logo']) if (Object.hasOwn(payload, field)) throw new Error('Category seed includes unrelated data: ' + field)
 console.log('PASS ' + locale.code + ' category seed contains only category data (' + Buffer.byteLength(match[1], 'utf8') + ' bytes)')
 const contactsUrl = baseUrl + '/contacts' + locale.query
 const contactsResponse = await fetch(contactsUrl, { headers: { Accept: 'text/html' } })
 if (!contactsResponse.ok) throw new Error('Contacts SSR request failed (' + contactsResponse.status + '): ' + contactsUrl)
 const contactsHtml = await contactsResponse.text()
 if (!contactsHtml.includes('florial-contacts-ssr-data')) throw new Error('Contacts SSR payload missing: ' + contactsUrl)
 if (contactsHtml.includes('florial-category-index-ssr-data')) throw new Error('Contacts received unnecessary category seed: ' + contactsUrl)
 console.log('PASS ' + locale.code + ' contacts page has no category-index seed')
}