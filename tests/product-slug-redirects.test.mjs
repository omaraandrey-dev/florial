import assert from 'node:assert/strict'
import test from 'node:test'
import { getProductSlugRedirectPath } from '../src/lib/productSlugRedirects.mjs'

test('redirects the retired Washingtonia product slug to the active published product slug', () => {
  assert.equal(
    getProductSlugRedirectPath('/product/washingtonia'),
    '/product/ventlieva-palyma-vashintoniya',
  )
})

test('normalizes the legacy plural route and trailing slash to the canonical product route', () => {
  assert.equal(
    getProductSlugRedirectPath('/products/washingtonia/'),
    '/product/ventlieva-palyma-vashintoniya',
  )
})

test('does not redirect current slugs or unknown product URLs', () => {
  assert.equal(getProductSlugRedirectPath('/product/ventlieva-palyma-vashintoniya'), null)
  assert.equal(getProductSlugRedirectPath('/product/unknown-product'), null)
  assert.equal(getProductSlugRedirectPath('/category/washingtonia'), null)
  assert.equal(getProductSlugRedirectPath('/product/washingtonia/extra'), null)
})

test('safely rejects malformed or encoded path separators', () => {
  assert.equal(getProductSlugRedirectPath('/product/%E0%A4%A'), null)
  assert.equal(getProductSlugRedirectPath('/product/washingtonia%2Fextra'), null)
})
