import test from 'node:test'
import assert from 'node:assert/strict'
import { resizeSanityImageUrl, resizeSanityImageForDisplay, getSanitySeoImageDimensions, getSanityImageCandidateWidths } from '../src/lib/sanityImageUrl.mjs'
import { buildEquipmentProductStructuredData } from '../functions/_lib/equipmentProductHtml.mjs'

const original = 'https://cdn.sanity.io/images/bxvcy0qs/production/hero-2400x1600.png'
const resized = 'https://cdn.sanity.io/images/bxvcy0qs/production/hero-2400x1600.png?w=1200&fit=max&auto=format&q=75'

test('SEO resize creates a 1200px auto-format URL with max fit and quality 75', () => {
  assert.equal(resizeSanityImageUrl(original), resized)
  assert.deepEqual(getSanitySeoImageDimensions(original), { width: 1200, height: 800 })
  assert.deepEqual(getSanitySeoImageDimensions(resizeSanityImageUrl(original)), { width: 1200, height: 800 })
})

test('SEO resize never upscales smaller source images', () => {
  const image = 'https://cdn.sanity.io/images/bxvcy0qs/production/small-800x600.jpg'
  assert.equal(resizeSanityImageUrl(image), 'https://cdn.sanity.io/images/bxvcy0qs/production/small-800x600.jpg?w=800&fit=max&auto=format&q=75')
  assert.deepEqual(getSanitySeoImageDimensions(image), { width: 800, height: 600 })
})

test('external URLs remain unchanged and existing Sanity transforms are normalized', () => {
  const external = 'https://images.example.com/photo.png'
  const parameterized = original + '?w=640&auto=format'
  assert.equal(resizeSanityImageUrl(external), external)
  const normalized = new URL(resizeSanityImageUrl(parameterized))
  assert.equal(normalized.searchParams.get('w'), '1200')
  assert.equal(normalized.searchParams.get('auto'), 'format')
  assert.equal(normalized.searchParams.get('fit'), 'max')
  assert.equal(normalized.searchParams.get('q'), '75')
  assert.deepEqual(getSanitySeoImageDimensions(parameterized), { width: 640, height: 427 })
  assert.deepEqual(getSanitySeoImageDimensions(original + '?auto=format'), { width: 1200, height: 800 })
  assert.deepEqual(getSanitySeoImageDimensions(original + '?w=640&h=640&fit=crop'), { width: 640, height: 640 })
  assert.equal(getSanitySeoImageDimensions(original + '?w=640&fit=crop'), undefined)
  assert.deepEqual(getSanitySeoImageDimensions(original + '?h=400'), { width: 600, height: 400 })
})

test('ordinary SSR images use auto-format resizing without forcing JPG transparency loss', () => {
  const dimensionless = 'https://cdn.sanity.io/images/bxvcy0qs/production/transparent.png'
  assert.equal(
    resizeSanityImageForDisplay(dimensionless, 960, 72),
    'https://cdn.sanity.io/images/bxvcy0qs/production/transparent.png?w=960&fit=max&auto=format&q=75',
  )
  const parameterized = dimensionless + '?w=640&auto=format'
  const normalized = new URL(resizeSanityImageForDisplay(parameterized + '&h=300&fm=jpg', 960, 72))
  assert.equal(normalized.searchParams.get('w'), '960')
  assert.equal(normalized.searchParams.get('auto'), 'format')
  assert.equal(normalized.searchParams.get('fit'), 'max')
  assert.equal(normalized.searchParams.get('q'), '75')
  assert.equal(normalized.searchParams.has('h'), false)
  assert.equal(normalized.searchParams.has('fm'), false)
  assert.equal(resizeSanityImageForDisplay(original, 2200, 90).includes('w=1600'), true)
  assert.equal(resizeSanityImageForDisplay('https://images.example.com/photo.png'), 'https://images.example.com/photo.png')
})

test('responsive srcset candidates are bounded by slot width, source width and the 1600px ceiling', () => {
  assert.deepEqual(
    getSanityImageCandidateWidths(2400, 640),
    [160, 240, 320, 480, 640, 720, 800, 960, 1200, 1280],
  )
  assert.deepEqual(getSanityImageCandidateWidths(2400, 160), [160, 240, 320])
  assert.deepEqual(getSanityImageCandidateWidths(800, 640), [160, 240, 320, 480, 640, 720, 800])
  assert.deepEqual(getSanityImageCandidateWidths(120, 640), [120])
  assert.deepEqual(
    getSanityImageCandidateWidths(2400, 1200),
    [160, 240, 320, 480, 640, 720, 800, 960, 1200, 1280, 1600],
  )
})

test('dimensionless Sanity assets receive resize parameters without fabricated height', () => {
  const image = 'https://cdn.sanity.io/images/bxvcy0qs/production/hero.png'
  assert.equal(resizeSanityImageUrl(image), 'https://cdn.sanity.io/images/bxvcy0qs/production/hero.png?w=1200&fit=max&auto=format&q=75')
  assert.equal(getSanitySeoImageDimensions(image), undefined)
})

test('equipment Product JSON-LD uses resized image URLs for the main image and gallery', () => {
  const gallery = 'https://cdn.sanity.io/images/bxvcy0qs/production/gallery-800x600.jpg'
  const [product] = buildEquipmentProductStructuredData({
    name: 'Test product',
    imageUrl: original,
    galleryImages: [{ url: gallery }],
  }, [], 'bg', 'https://florial-bg.com/product/test')
  assert.deepEqual(product.image, [
    resized,
    'https://cdn.sanity.io/images/bxvcy0qs/production/gallery-800x600.jpg?w=800&fit=max&auto=format&q=75',
  ])
})

test('all server and hydrated SEO image producers use the shared resize helper', async () => {
  const { readFile } = await import('node:fs/promises')
  const files = await Promise.all([
    readFile(new URL('../functions/_lib/equipmentProductHtml.mjs', import.meta.url), 'utf8'),
    readFile(new URL('../functions/_lib/aboutHtml.mjs', import.meta.url), 'utf8'),
    readFile(new URL('../functions/_lib/contactsHtml.mjs', import.meta.url), 'utf8'),
    readFile(new URL('../functions/_lib/homepageHtml.mjs', import.meta.url), 'utf8'),
    readFile(new URL('../functions/_lib/plantCategoryHtml.mjs', import.meta.url), 'utf8'),
    readFile(new URL('../functions/_lib/servicesDirectoryHtml.mjs', import.meta.url), 'utf8'),
    readFile(new URL('../functions/_middleware.ts', import.meta.url), 'utf8'),
    readFile(new URL('../functions/_lib/plantProductHtml.mjs', import.meta.url), 'utf8'),
    readFile(new URL('../functions/_lib/blogArticleHtml.mjs', import.meta.url), 'utf8'),
    readFile(new URL('../functions/_lib/serviceDetailHtml.mjs', import.meta.url), 'utf8'),
    readFile(new URL('../src/pages/ProductPage.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/pages/BlogPostPage.tsx', import.meta.url), 'utf8'),
    readFile(new URL('../src/pages/ServicePage.tsx', import.meta.url), 'utf8'),
  ])
  assert.match(files[6], /og:image', seoImage/)
  assert.match(files[6], /twitter:image', seoImage/)
  assert.match(files[6], /getSanitySeoImageDimensions\(seoImage/)
  assert.match(files[6], /LOGO_URL = resizeSanityImageUrl\('https:\/\/cdn\.sanity\.io\/images\/bxvcy0qs\/production\/[a-f0-9]+-1547x581\.png', 1200, 75\)/)
  assert.match(files[6], /og:image:width', '1200'/)
  assert.match(files[6], /og:image:height', '451'/)
  assert.match(files[6], /setCanonical\(html, options\.canonical\)/)
  assert.match(files[6], /resizeSanityImageUrl\(doc\.imageUrl\)/)
  assert.match(files[6], /resizeSanityImageUrl\(doc\.coverUrl\)/)
  assert.match(files[6], /resizeSanityImageForDisplay\(category\.imageUrl/)
  assert.match(files[6], /resizeSanityImageForDisplay\(imageUrl, 1200, 75\)/)
  assert.match(files[1], /resizeSanityImageForDisplay/)
  assert.match(files[1], /props\.srcSet \?/)
  assert.match(files[2], /resizeSanityImageForDisplay\(imageUrl, 960, 75\)/)
  assert.match(files[3], /resizeSanityImageForDisplay/)
  assert.match(files[4], /resizeSanityImageForDisplay\(imageUrl, 480, 75\)/)
  assert.match(files[5], /resizeSanityImageForDisplay/)
  assert.match(files[7], /resizeSanityImageForDisplay\(url, targetWidth, 78\)/)
  assert.match(files[7], /resizeSanityImageForDisplay\(imageUrl, 480, 75\)/)
  assert.match(files[8], /resizeSanityImageForDisplay\(sourceUrl, width, 72\)/)
  assert.match(files[0], /resizeSanityImageForDisplay\(sourceUrl, width, priority/)
  assert.match(files[9], /resizeSanityImageForDisplay\(value, width, 72\)/)
  assert.match(files[7], /resizeSanityImageUrl\(product\.mainImage\?\.asset\?\.url/)
  assert.match(files[8], /resizeSanityImageUrl\(safeImageUrl\(post\?\.cover\?\.asset\?\.url/)
  assert.match(files[9], /resizeSanityImageUrl\(meta\.image\)/)
  assert.match(files[10], /resizeSanityImageUrl\(product\.imageUrl\)/)
  assert.match(files[11], /resizeSanityImageUrl\(post\.cover\.asset\.url\)/)
  assert.match(files[12], /imageUrl: resizeSanityImageUrl\(service\.hero\?\.imageUrl \|\| service\.imageUrl/)
  assert.match(files[12], /image: \[resizeSanityImageUrl\(service\.hero\?\.imageUrl \|\| service\.imageUrl/)
  const clientImages = await readFile(new URL('../src/lib/sanityImage.ts', import.meta.url), 'utf8')
  assert.match(clientImages, /resizeSanityImageForDisplay\(imageUrl, width, 75\)/)
})


test('small irrigation UI images use bounded Sanity display widths', async () => {
  const [assistant, valve] = await Promise.all([
    import('node:fs/promises').then(({ readFile }) => readFile(new URL('../src/pages/IrrigationAssistantPage.tsx', import.meta.url), 'utf8')),
    import('node:fs/promises').then(({ readFile }) => readFile(new URL('../src/components/ValveServiceCrosslink.tsx', import.meta.url), 'utf8')),
  ])
  assert.match(assistant, /resizeSanityImageForDisplay\(line\.product\.imageUrl, 160\)/)
  assert.match(valve, /resizeSanityImageForDisplay\('[^']+95a24bbe6e98e8205655e910dac6ab29dd293d96-1536x1024\.png', 640\)/)
})


test('public and Manager image slots use the shared responsive URL builder', async () => {
  const { readFile } = await import('node:fs/promises')
  const paths = [
    '../src/pages/CartPage.tsx',
    '../src/components/KitComponents.tsx',
    '../src/pages/ContactsPage.tsx',
    '../src/pages/IrrigationSupportPage.tsx',
    '../src/manager/OrdersManager.tsx',
    '../src/manager/OrderCatalogBrowser.tsx',
    '../src/manager/PlantImageLibrary.tsx',
    '../src/manager/PlantDuplicatePicker.tsx',
    '../src/manager/PlantCatalogManager.tsx',
    '../src/manager/PlantPublicationEditor.tsx',
    '../src/manager/ManagerApp.tsx',
    '../src/manager/SubmissionDetails.tsx',
  ]
  const contents = await Promise.all(paths.map((path) => readFile(new URL(path, import.meta.url), 'utf8')))
  for (let index = 0; index < contents.length; index++) {
    assert.match(contents[index], /getSanityImageProps/, paths[index] + ' must use the shared image builder')
  }
})

test('blog index cards and JSON-LD use transformed image URLs', async () => {
  const { readFile } = await import('node:fs/promises')
  const blogIndex = await readFile(new URL('../functions/_lib/blogIndexHtml.mjs', import.meta.url), 'utf8')
  const middleware = await readFile(new URL('../functions/_middleware.ts', import.meta.url), 'utf8')
  const staticHtml = await readFile(new URL('../index.html', import.meta.url), 'utf8')
  assert.match(blogIndex, /resizeSanityImageForDisplay\(source\.toString\(\), width, quality\)/)
  assert.match(blogIndex, /resizeSanityImageUrl\(safeImageUrl\(list\[0\]\.cover\?\.asset\?\.url\)/)
  assert.match(middleware, /const LOGO_URL = resizeSanityImageUrl/)
  assert.match(middleware, /twitter:image', seoImage \|\| LOGO_URL/)
  assert.match(staticHtml, /1547x581\.png\?w=1200&fit=max&auto=format&q=75/)
  assert.match(staticHtml, /"width": 1200,\s*"height": 451/)
})


test('email and PDF image fetches request bounded Sanity transforms', async () => {
  const { readFile } = await import('node:fs/promises')
  const [orders, serviceLeads, orderDocuments, categoryNavigation] = await Promise.all([
    readFile(new URL('../functions/api/orders.ts', import.meta.url), 'utf8'),
    readFile(new URL('../functions/api/service-leads.ts', import.meta.url), 'utf8'),
    readFile(new URL('../functions/api/_lib/order-documents.ts', import.meta.url), 'utf8'),
    readFile(new URL('../functions/_lib/equipmentCategoryPageHtml.mjs', import.meta.url), 'utf8'),
  ])
  assert.match(orders, /resizeSanityImageForDisplay\(item\.imageUrl, 160, 75\)/)
  assert.match(serviceLeads, /resizeSanityImageForDisplay\('[^']+1547x581\.png', 1200, 75\)/)
  assert.match(orderDocuments, /resizeSanityImageForDisplay\('[^']+841x289\.png', 600, 75\)/)
  assert.match(orderDocuments, /Accept: 'image\/png'/)
  assert.match(categoryNavigation, /resizeSanityImageForDisplay\(value, 160, 65\)/)
})
