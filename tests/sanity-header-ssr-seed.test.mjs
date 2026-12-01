import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

test('shared header SSR seed replaces repeated browser-side header requests', async () => {
  const middleware = await readFile(new URL('../functions/_middleware.ts', import.meta.url), 'utf8')
  const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8')
  for (const fragment of ['async function fetchHeaderSeed(', 'header/production/shell-v4/', 'header/plants/categories-v2', 'florial-header-ssr-data', 'const sanityQueryInFlight = new Map', 'sanityQueryInFlight.get(inFlightKey)', '!isHomepage', '!isManager']) {
    assert.ok(middleware.includes(fragment), 'middleware missing: ' + fragment)
  }
  for (const fragment of ['function readHeaderSeed(language: string)', 'if (homepageSeed || initialHeaderSeed)']) {
    assert.ok(app.includes(fragment), 'app missing: ' + fragment)
  }
  const headerStart = app.indexOf('<Header')
  const headerEnd = app.indexOf('/>', headerStart)
  assert.ok(headerStart >= 0 && headerEnd > headerStart, 'shared Header component invocation is present')
  assert.doesNotMatch(app.slice(headerStart, headerEnd), /headerBlogPosts|initialBlogPosts/)
  assert.doesNotMatch(app, /headerBlogPosts/)
})

test('combined header query preserves every existing header data family', async () => {
  const middleware = await readFile(new URL('../functions/_middleware.ts', import.meta.url), 'utf8')
  for (const fragment of ['"equipmentCategories": *[_type == "category"]', '"services": *[_type == "service" && isActive != false]', '"siteSettings": *[_type == "siteSettings"][0]', '"logo": *[_type == "photo"']) {
    assert.ok(middleware.includes(fragment), 'combined query missing: ' + fragment)
  }
})

test('Header SSR category payload also satisfies the full catalogue category state', async () => {
  const middleware = await readFile(new URL('../functions/_middleware.ts', import.meta.url), 'utf8')
  const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8')
  assert.match(middleware, /"productCount": count\(\*\[_type == "product"/)
  assert.match(middleware, /"imageUrl": coalesce\(image\.asset->url, externalImageUrl\)/)
  assert.match(app, /useState\(!\(homepageSeed \|\| initialHeaderSeed\)\)/)
  assert.match(app, /useRef\(Boolean\(homepageSeed \|\| initialHeaderSeed\)\)/)
  assert.match(app, /initialHeaderSeed \? \[\.\.\.initialHeaderSeed\.equipmentCategories, \.\.\.initialHeaderSeed\.plantCategories\]/)
})

test('non-homepage fallback loads About page services separately from static navigation', async () => {
  const middleware = await readFile(new URL('../functions/_middleware.ts', import.meta.url), 'utf8')
  const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8')

  const servicesStart = middleware.indexOf('"services": *[_type == "service" && isActive != false]')
  const settingsStart = middleware.indexOf('"siteSettings":', servicesStart)
  assert.ok(servicesStart >= 0 && settingsStart > servicesStart, 'SSR service projection boundaries are present')
  const ssrServices = middleware.slice(servicesStart, settingsStart)
  assert.match(ssrServices, /"imageUrl": coalesce\(image\.asset->url, mainImage\.asset->url, hero\.image\.asset->url\)/)
  assert.doesNotMatch(ssrServices, /imageAlt(?:En|Ru)?/)

  const fallbackStart = app.indexOf('const aboutServiceQuery = `')
  const fallbackEnd = app.indexOf('\n    `', fallbackStart)
  assert.ok(fallbackStart >= 0 && fallbackEnd > fallbackStart, 'client fallback service query boundaries are present')
  const clientServices = app.slice(fallbackStart, fallbackEnd)
  assert.match(clientServices, /"imageUrl": coalesce\(image\.asset->url, mainImage\.asset->url, hero\.image\.asset->url\)/)
  assert.doesNotMatch(clientServices, /imageAlt(?:En|Ru)?/)

  const productionQueryStart = middleware.indexOf('const productionQuery = `')
  const plantQueryStart = middleware.indexOf('const plantQuery = `', productionQueryStart)
  assert.ok(productionQueryStart >= 0 && plantQueryStart > productionQueryStart, 'SSR Header production query boundaries are present')
  const productionQuery = middleware.slice(productionQueryStart, plantQueryStart)
  assert.doesNotMatch(productionQuery, /_type == "blogPost"/)
  const headerStart = app.indexOf('<Header')
  const headerEnd = app.indexOf('/>', headerStart)
  assert.ok(headerStart >= 0 && headerEnd > headerStart, 'shared Header component invocation is present')
  assert.doesNotMatch(app.slice(headerStart, headerEnd), /headerBlogPosts|initialBlogPosts/)
  assert.doesNotMatch(app, /headerBlogPosts/)
})

test('Header navigation uses fixed localized menu definitions rather than Sanity menu props', async () => {
  const header = await readFile(new URL('../src/components/Header.tsx', import.meta.url), 'utf8')
  const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8')

  assert.match(header, /const PLANT_MENU_ITEMS: StaticMenuItem\[\] = \[/)
  assert.match(header, /const IRRIGATION_MENU_ITEMS: StaticMenuItem\[\] = \[/)
  assert.match(header, /const SERVICE_MENU_ITEMS: StaticMenuItem\[\] = \[/)
  assert.match(header, /PLANT_MENU_ITEMS\.map\(/)
  assert.match(header, /IRRIGATION_MENU_ITEMS\.map\(/)
  assert.match(header, /SERVICE_MENU_ITEMS\.map\(/)
  assert.doesNotMatch(header, /getOrderedServiceEntries|plantCategories|categories\.filter|services\.map/)
  assert.doesNotMatch(header, /services: ServiceItem\[\]|categories: CategoryItem\[\]|plantCategories: CategoryItem\[\]/)

  const headerStart = app.indexOf('<Header')
  const headerEnd = app.indexOf('/>', headerStart)
  assert.ok(headerStart >= 0 && headerEnd > headerStart)
  assert.doesNotMatch(app.slice(headerStart, headerEnd), /services=|categories=|plantCategories=/)

  for (const slug of [
    'landshaften-arhitekt',
    'gardinar',
    'polivni-sistemi',
    'trevni-ploshti',
    'dostavka-poliv',
    'palmi-yuki',
    'maslini',
    'controllers',
    'sprinklers',
  ]) assert.ok(header.includes(slug), 'static menu is missing route: ' + slug)
})
