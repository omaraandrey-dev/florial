import test from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'

const loader = await readFile(new URL('../src/lib/routeData/productDetails.ts', import.meta.url), 'utf8')
const page = await readFile(new URL('../src/pages/ProductPage.tsx', import.meta.url), 'utf8')

function queryBetween(startMarker, endMarker) {
  const start = loader.indexOf(startMarker)
  const end = loader.indexOf(endMarker, start + startMarker.length)
  assert.ok(start >= 0 && end > start, `could not locate query block: ${startMarker}`)
  const block = loader.slice(start, end)
  const match = block.match(/= \x60([\s\S]*?)\x60/)
  assert.ok(match, `could not extract GROQ query: ${startMarker}`)
  return match[1]
}

const equipmentQuery = queryBetween('const equipmentDetailQuery', 'const plantDetailQuery')
const plantQuery = queryBetween('const plantDetailQuery', 'const isPlant = isPlantProductType(foundProduct.productType)')

test('equipment detail projection keeps the product-page fields and the VAT flag', () => {
  for (const field of [
    '_id', 'name', 'sku', 'brand', 'priceEUR', 'oldPriceEUR', 'vatIncluded',
    'stockStatus', 'stockQuantity', 'weightKg', 'imageUrl', 'galleryImages',
    'shortDescription', 'description', 'specifications', 'compatibility', 'seo',
    'manualPDFUrl', 'catalogPDFUrl', 'categoryId', 'relatedProducts', 'relatedContent', 'kitComponents',
  ]) assert.ok(equipmentQuery.includes(field), `equipment detail query is missing ${field}`)

  assert.match(page, /product\.vatIncluded !== false/)
  assert.match(equipmentQuery, /translations \{[\s\S]*?bg \{ name, shortDescription, description, formattedDescription, specifications, compatibility, stockStatus, seo \}/)
  assert.doesNotMatch(equipmentQuery, /categoryTranslations|categorySlug|categoryParentId|"category": category->name/)
})

test('plant detail projection retains offers, care, localized text and removes unused metadata', () => {
  for (const field of [
    '_id', 'name', 'productType', 'sku', 'priceEUR', 'oldPriceEUR', 'vatIncluded',
    'stockStatus', 'stockQuantity', 'saleVariants', 'shortDescription', 'description',
    'seo', 'scientificName', 'plantCare', 'careGuide', 'recommendedIrrigation',
    'relatedContentBySlug', 'categoryRelatedContent', 'imageUrl', 'galleryImages', 'categoryId',
  ]) assert.ok(plantQuery.includes(field), `plant detail query is missing ${field}`)

  assert.doesNotMatch(plantQuery, /isFeatured|plantDetails|sourcePageUrl|categoryTranslations|categorySlug|categoryParentId|"category": category->name/)
  assert.match(plantQuery, /translations \{[\s\S]*?bg \{ name, shortDescription, description, formattedDescription, specifications, compatibility, stockStatus, seo \}/)
})

test('nested product, category, kit and related-content translations request only rendered fields', () => {
  assert.match(equipmentQuery, /"categories": categories\[\]->\s*\{\s*_id, name,[\s\S]*?"parentId": parent->_id/)
  assert.doesNotMatch(equipmentQuery, /"categories": categories\[\]->\s*\{[^}]*translations/)

  assert.match(equipmentQuery, /"relatedProducts": relatedProducts\[\]->\{\s*_id, name,\s*translations \{ bg \{ name \}, ru \{ name \}, en \{ name \} \}/)
  assert.match(equipmentQuery, /"relatedContent": relatedContent\[\]->\{[\s\S]*?bg \{ name, title, shortDescription \}[\s\S]*?en \{ name, title, shortDescription \}/)
  assert.match(equipmentQuery, /"product": product->\{\s*_id, name,\s*translations \{ bg \{ name \}, ru \{ name \}, en \{ name \} \}/)
  assert.match(loader, /"recommendedProduct": \*\[[\s\S]*?translations \{ bg \{ name \}, ru \{ name \}, en \{ name \} \}/)
})

test('product page still consumes the retained localized fields and category references', () => {
  for (const field of [
    "localize(product, 'name')",
    "localize(product, 'shortDescription')",
    "localize(product, 'description')",
    "localize(product, 'specifications')",
    "localize(product, 'compatibility')",
    "localize(product, 'stockStatus')",
    'product.translations?.[language]?.seo',
    'product.categoryId',
    'product.categories',
    'product.relatedContent',
    'product.relatedProducts',
    'product.kitComponents',
  ]) assert.ok(page.includes(field), `ProductPage no longer contains expected consumer ${field}`)
})
