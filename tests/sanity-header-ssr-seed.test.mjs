import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

test('shared header SSR seed replaces repeated browser-side header requests', async () => {
  const middleware = await readFile(new URL('../functions/_middleware.ts', import.meta.url), 'utf8')
  const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8')
  for (const fragment of ['async function fetchHeaderSeed(', 'header/production/shell-v2/', 'header/plants/categories-v2', 'florial-header-ssr-data', 'const sanityQueryInFlight = new Map', 'sanityQueryInFlight.get(inFlightKey)', '!isHomepage', '!isManager']) {
    assert.ok(middleware.includes(fragment), 'middleware missing: ' + fragment)
  }
  for (const fragment of ['function readHeaderSeed(language: string)', 'if (homepageSeed || initialHeaderSeed)', 'initialHeaderSeed?.language === language ? initialHeaderSeed.headerBlogPosts']) {
    assert.ok(app.includes(fragment), 'app missing: ' + fragment)
  }
})

test('combined header query preserves every existing header data family', async () => {
  const middleware = await readFile(new URL('../functions/_middleware.ts', import.meta.url), 'utf8')
  for (const fragment of ['"equipmentCategories": *[_type == "category"]', '"services": *[_type == "service" && isActive != false]', '"siteSettings": *[_type == "siteSettings"][0]', '"logo": *[_type == "photo"', '"headerBlogPosts": *[_type == "blogPost"']) {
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

test('non-homepage header seed requests only fields consumed by the shell', async () => {
  const middleware = await readFile(new URL('../functions/_middleware.ts', import.meta.url), 'utf8')
  const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8')

  const servicesStart = middleware.indexOf('"services": *[_type == "service" && isActive != false]')
  const settingsStart = middleware.indexOf('"siteSettings":', servicesStart)
  assert.ok(servicesStart >= 0 && settingsStart > servicesStart, 'SSR service projection boundaries are present')
  const ssrServices = middleware.slice(servicesStart, settingsStart)
  assert.match(ssrServices, /"imageUrl": coalesce\(image\.asset->url, mainImage\.asset->url, hero\.image\.asset->url\)/)
  assert.doesNotMatch(ssrServices, /imageAlt(?:En|Ru)?/)

  const fallbackStart = app.indexOf('const headerServiceQuery = `')
  const fallbackEnd = app.indexOf('\n    `', fallbackStart)
  assert.ok(fallbackStart >= 0 && fallbackEnd > fallbackStart, 'client fallback service query boundaries are present')
  const clientServices = app.slice(fallbackStart, fallbackEnd)
  assert.match(clientServices, /"imageUrl": coalesce\(image\.asset->url, mainImage\.asset->url, hero\.image\.asset->url\)/)
  assert.doesNotMatch(clientServices, /imageAlt(?:En|Ru)?/)

  const blogStart = middleware.indexOf('"headerBlogPosts": *[_type == "blogPost"')
  const blogProjectionStart = middleware.indexOf('{', blogStart)
  const blogEnd = middleware.indexOf('\n    }\n  }', blogProjectionStart)
  assert.ok(blogStart >= 0 && blogProjectionStart > blogStart && blogEnd > blogProjectionStart, 'SSR header blog projection boundaries are present')
  const headerBlog = middleware.slice(blogProjectionStart, blogEnd)
  assert.match(headerBlog, /_id, slug,/)
  assert.match(headerBlog, /"title": coalesce\(translations\.\$\{language\}\.title, translations\.bg\.title\)/)
  assert.doesNotMatch(headerBlog, /publishedAt|tags|cover|shortDescription|coverAlt/)
})
