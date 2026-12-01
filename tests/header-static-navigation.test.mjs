import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const read = (path) => readFile(new URL(path, import.meta.url), 'utf8')

test('Header plant and irrigation menus are fixed localized link lists', async () => {
  const header = await read('../src/components/Header.tsx')
  const expectedPlantSlugs = [
    'palmi-yuki',
    'maslini',
    'tsitrusi',
    'darveta-i-hrasti',
    'tsvetya-i-rozi',
    'ekzotichni-rasteniya',
    'soliteri-edrorazmerni',
    'igol_listni',
    'shirokolistni-darveta',
    'rasteniya-zhiv-plet',
    'tsaftyashti-hrasti',
    'mnogogodishni-tsvetya',
    'sezonni-tsvetya',
    'pochvopokrivni',
    'dekorativni-trevi',
    'interiorni-rasteniya',
  ]
  const expectedIrrigationSlugs = [
    'controllers',
    'sprinklers',
    'nozzles',
    'shahti',
    'klapani',
    'trabi-fitingi-aksesoari',
    'drugi-komponenti-za-polivane',
    'gotovi-komplekti-za-polivane',
    'filtri-regulatori-nalyagane',
    'kapkovo-napoyavane',
  ]

  for (const slug of expectedPlantSlugs) assert.ok(header.includes(`slug: '${slug}'`), `plant menu is missing ${slug}`)
  for (const slug of expectedIrrigationSlugs) assert.ok(header.includes(`slug: '${slug}'`), `irrigation menu is missing ${slug}`)
  assert.match(header, /localizedHref\('\/category\/rastenia'/)
  assert.match(header, /localizedHref\('\/category\/vsichko-za-polivane'/)
  assert.match(header, /PLANT_MENU_ITEMS\.map\(/)
  assert.match(header, /IRRIGATION_MENU_ITEMS\.map\(/)
  assert.doesNotMatch(header, /plantCategories|categories\.filter|categories\.find|services\.map|getOrderedServiceEntries|renderCategory/)
})

test('Header services menu links to the approved fixed service destinations', async () => {
  const header = await read('../src/components/Header.tsx')
  const expectedSlugs = ['all', 'landscape', 'gardening', 'irrigation', 'lawn', 'delivery']
  const expectedPaths = [
    '/services',
    '/services/category/landshaften-arhitekt',
    '/services/category/gardinar',
    '/services/category/polivni-sistemi',
    '/services/category/trevni-ploshti',
    '/services/dostavka-poliv',
  ]
  for (const slug of expectedSlugs) assert.ok(header.includes(`slug: '${slug}'`), `service menu is missing ${slug}`)
  for (const path of expectedPaths) assert.ok(header.includes(path), `service menu is missing ${path}`)
  assert.match(header, /SERVICE_MENU_ITEMS\.map\(/)
  assert.match(header, /localizedHref\(href, language\)/)
  assert.doesNotMatch(header, /getOrderedServiceEntries|services\.map/)
})

test('Header no longer receives Sanity category or service arrays', async () => {
  const header = await read('../src/components/Header.tsx')
  const app = await read('../src/App.tsx')
  const propsStart = header.indexOf('interface HeaderProps')
  const propsEnd = header.indexOf('\n}', propsStart)
  assert.ok(propsStart >= 0 && propsEnd > propsStart)
  const props = header.slice(propsStart, propsEnd)
  for (const field of ['services:', 'categories:', 'plantCategories:']) assert.ok(!props.includes(field), `HeaderProps still contains ${field}`)

  const headerStart = app.indexOf('<Header\n')
  const headerEnd = app.indexOf('/>', headerStart)
  assert.ok(headerStart >= 0 && headerEnd > headerStart)
  const invocation = app.slice(headerStart, headerEnd)
  for (const field of ['services=', 'categories=', 'plantCategories=', 'onNavigateService=']) assert.ok(!invocation.includes(field), `App still passes ${field} to Header`)
  assert.match(app, /const \[categories, setCategories\]/)
  assert.match(app, /const categoryQuery =/)
  assert.match(app, /const plantCategoryQuery =/)
  assert.match(app, /const \[shellServices, setShellServices\]/)
  assert.match(app, /services=\{shellServices\}/)
  assert.doesNotMatch(app, /headerCategoryQuery|headerPlantCategoryQuery|headerServiceQuery|setHeaderCategories|setHeaderPlantCategories|setHeaderServices/)
})

test('Header logo ALT text is localized without repeating the Florial brand name', async () => {
  const header = await read('../src/components/Header.tsx')
  const start = header.indexOf('logoAlt: {')
  const end = header.indexOf('\n  },', start)
  assert.ok(start >= 0 && end > start, 'localized logo ALT block is present')
  const alt = header.slice(start, end)
  for (const locale of ['bg', 'ru', 'en']) assert.ok(alt.includes(locale + ':'), 'missing localized logo ALT: ' + locale)
  assert.doesNotMatch(alt, /florial|флориал/i)
})
