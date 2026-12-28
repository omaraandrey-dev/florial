import assert from 'node:assert/strict'

const baseUrl = process.env.BASE_URL
assert.ok(baseUrl, 'BASE_URL must point to the exact Preview or Production deployment')

const locales = ['bg', 'ru', 'en']
const localeSuffix = (language) => language === 'bg' ? '' : `?lang=${language}`

async function getHtml(path, label) {
  const url = new URL(path, baseUrl)
  const response = await fetch(url, { headers: { accept: 'text/html' } })
  const body = await response.text()
  assert.equal(response.status, 200, `${label}: expected HTTP 200, got ${response.status} at ${url}`)
  assert.match(response.headers.get('content-type') || '', /text\/html/i, `${label}: expected HTML response`)
  return body
}

function extractSeed(html, id, label) {
  const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  const match = html.match(new RegExp(`<script\\b[^>]*id="${escapedId}"[^>]*>([\\s\\S]*?)<\\/script>`, 'i'))
  assert.ok(match, `${label}: missing SSR seed ${id}`)
  try {
    return JSON.parse(match[1])
  } catch (error) {
    throw new Error(`${label}: invalid JSON in ${id}: ${error instanceof Error ? error.message : String(error)}`)
  }
}

function slugValue(value) {
  return typeof value === 'string' ? value : value?.current || ''
}

function imageUrlsFromRecords(records, field = 'imageUrl') {
  return Array.isArray(records) ? records.map((record) => record?.[field]).filter((value) => typeof value === 'string' && value) : []
}

function coverUrls(posts) {
  return Array.isArray(posts)
    ? posts.map((post) => post?.cover?.asset?.url).filter((value) => typeof value === 'string' && value)
    : []
}

function assertTransformed(urlValue, label) {
  let url
  try { url = new URL(urlValue) } catch { return }
  if (url.hostname !== 'cdn.sanity.io' || !url.pathname.startsWith('/images/')) return
  for (const parameter of ['w', 'fit', 'auto', 'q']) {
    assert.ok(url.searchParams.has(parameter), `${label}: raw Sanity image URL missing ${parameter}: ${urlValue}`)
  }
}

function assertAllTransformed(urls, label) {
  for (const url of urls) assertTransformed(url, label)
}

function homepageImageUrls(seed) {
  return [
    ...imageUrlsFromRecords(seed.equipmentCategories),
    ...imageUrlsFromRecords(seed.plantCategories),
    ...imageUrlsFromRecords(seed.featuredPlants),
    ...imageUrlsFromRecords(seed.featuredEquipment),
    ...imageUrlsFromRecords(seed.services),
    ...(typeof seed.heroImageUrl === 'string' ? [seed.heroImageUrl] : []),
    ...coverUrls(seed.pinnedPosts),
    ...coverUrls(seed.latestPosts),
  ]
}

function blogArticleImageUrls(seed) {
  const post = seed.post || {}
  const urls = [
    post.cover?.asset?.url,
    ...(Array.isArray(post.gallery) ? post.gallery.map((image) => image?.asset?.url) : []),
    ...(Array.isArray(seed.relatedPosts) ? coverUrls(seed.relatedPosts) : []),
  ]
  for (const translation of Object.values(post.translations || {})) {
    if (!Array.isArray(translation?.body)) continue
    for (const block of translation.body) {
      if (block?._type === 'image') urls.push(block.assetUrl)
    }
  }
  return urls.filter((value) => typeof value === 'string' && value)
}

function serviceDetailImageUrls(service) {
  return [
    service?.imageUrl,
    service?.hero?.imageUrl,
    ...(Array.isArray(service?.galleryImages) ? service.galleryImages.map((image) => image?.url) : []),
    ...(Array.isArray(service?.contentBlocks) ? service.contentBlocks.map((block) => block?.imageUrl) : []),
    ...imageUrlsFromRecords(service?.relatedContent),
  ].filter((value) => typeof value === 'string' && value)
}

async function run() {
  const firstBlogHtml = await getHtml('/blog', 'BG blog index')
  const firstBlogSeed = extractSeed(firstBlogHtml, 'florial-blog-ssr-data', 'BG blog index')
  const blogSlug = slugValue(firstBlogSeed.posts?.[0]?.slug)
  assert.ok(blogSlug, 'BG blog index must contain a published article for article-seed verification')

  const firstServicesHtml = await getHtml('/services', 'BG services directory')
  const firstServicesSeed = extractSeed(firstServicesHtml, 'florial-services-ssr-data', 'BG services directory')
  const serviceSlug = slugValue(firstServicesSeed.services?.[0]?.slug)
  assert.ok(serviceSlug, 'BG services directory must contain an active service for service-seed verification')

  let checkedUrls = 0
  for (const language of locales) {
    const suffix = localeSuffix(language)
    const homepage = extractSeed(await getHtml('/' + suffix, `${language} homepage`), 'florial-homepage-ssr-data', `${language} homepage`)
    const contacts = extractSeed(await getHtml('/contacts' + suffix, `${language} contacts`), 'florial-contacts-ssr-data', `${language} contacts`)
    const about = extractSeed(await getHtml('/about' + suffix, `${language} About`), 'florial-about-ssr-data', `${language} About`)
    const services = extractSeed(await getHtml('/services' + suffix, `${language} services`), 'florial-services-ssr-data', `${language} services`)
    const blog = extractSeed(await getHtml('/blog' + suffix, `${language} blog`), 'florial-blog-ssr-data', `${language} blog`)
    const article = extractSeed(await getHtml(`/blog/${encodeURIComponent(blogSlug)}${suffix}`, `${language} article`), 'florial-blog-article-data', `${language} article`)
    const service = extractSeed(await getHtml(`/services/${encodeURIComponent(serviceSlug)}${suffix}`, `${language} service detail`), 'florial-service-detail-data', `${language} service detail`)

    const urls = [
      ...homepageImageUrls(homepage),
      ...Object.values(contacts.images || {}).filter((value) => typeof value === 'string' && value),
      ...imageUrlsFromRecords(about.rolePhotos),
      ...imageUrlsFromRecords(services.services),
      ...imageUrlsFromRecords(services.rolePhotos),
      ...coverUrls(blog.posts),
      ...blogArticleImageUrls(article),
      ...serviceDetailImageUrls(service.service),
    ]
    assertAllTransformed(urls, `${language} SSR hydration seeds`)
    checkedUrls += urls.length
    console.log(`PASS ${language}: all ${urls.length} image URL references in seven public SSR seeds are normalized or non-Sanity URLs`)
  }

  console.log(`PASS SSR image-seed normalization: ${checkedUrls} image URL references checked across BG/RU/EN`)
}

run().catch((error) => {
  console.error(error)
  process.exitCode = 1
})
