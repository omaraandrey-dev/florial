import test from 'node:test'
import assert from 'node:assert/strict'
import {
  normalizeAboutRolePhotos,
  normalizeBlogArticlePayload,
  normalizeBlogIndexPosts,
  normalizeContactsSeedImages,
  normalizeHomepageSeedPayload,
  normalizeServiceDetailSeed,
  normalizeServicesDirectorySeed,
} from '../functions/_lib/ssrImageSeeds.mjs'

const sanity = (name = 'asset') => `https://cdn.sanity.io/images/bxvcy0qs/production/${name}-2000x1200.jpg`

function assertTransformed(value, width) {
  const url = new URL(value)
  assert.equal(url.hostname, 'cdn.sanity.io')
  assert.equal(url.searchParams.get('w'), String(width))
  assert.equal(url.searchParams.get('fit'), 'max')
  assert.equal(url.searchParams.get('auto'), 'format')
  assert.equal(url.searchParams.get('q'), '75')
}

test('blog index seed transforms cover URLs without changing article fields', () => {
  const posts = [{ _id: 'post-1', title: 'Keep me', cover: { asset: { url: sanity('cover') }, alt: 'Garden' } }]
  const normalized = normalizeBlogIndexPosts(posts)
  assertTransformed(normalized[0].cover.asset.url, 640)
  assert.equal(normalized[0].title, 'Keep me')
  assert.equal(normalized[0].cover.alt, 'Garden')
  assert.equal(posts[0].cover.asset.url, sanity('cover'))
})

test('blog article seed transforms cover, gallery, inline and related images', () => {
  const post = {
    cover: { asset: { url: sanity('cover') }, caption: 'Cover' },
    gallery: [{ asset: { url: sanity('gallery') }, caption: 'Gallery' }],
    translations: { bg: { body: [{ _type: 'image', assetUrl: sanity('inline'), caption: 'Inline' }, { _type: 'block', children: [] }] } },
  }
  const result = normalizeBlogArticlePayload(post, [{ cover: { asset: { url: sanity('related') } } }])
  assertTransformed(result.post.cover.asset.url, 640)
  assertTransformed(result.post.gallery[0].asset.url, 640)
  assertTransformed(result.post.translations.bg.body[0].assetUrl, 640)
  assertTransformed(result.relatedPosts[0].cover.asset.url, 640)
  assert.equal(result.post.gallery[0].caption, 'Gallery')
  assert.equal(result.post.translations.bg.body[1]._type, 'block')
})

test('homepage seed transforms category, product, service, hero and blog images', () => {
  const input = {
    equipmentCategories: [{ imageUrl: sanity('equipment-category') }],
    plantCategories: [{ imageUrl: 'https://images.example.test/plant.jpg' }],
    featuredPlants: [{ imageUrl: sanity('plant') }],
    featuredEquipment: [{ imageUrl: sanity('equipment') }],
    services: [{ imageUrl: sanity('service') }],
    heroImageUrl: sanity('hero'),
    pinnedPosts: [{ cover: { asset: { url: sanity('pinned') } } }],
    latestPosts: [{ cover: { asset: { url: sanity('latest') } } }],
  }
  const output = normalizeHomepageSeedPayload(input)
  assertTransformed(output.equipmentCategories[0].imageUrl, 640)
  assert.equal(output.plantCategories[0].imageUrl, 'https://images.example.test/plant.jpg')
  assertTransformed(output.featuredPlants[0].imageUrl, 640)
  assertTransformed(output.featuredEquipment[0].imageUrl, 640)
  assertTransformed(output.services[0].imageUrl, 640)
  assertTransformed(output.heroImageUrl, 1600)
  assertTransformed(output.pinnedPosts[0].cover.asset.url, 640)
  assertTransformed(output.latestPosts[0].cover.asset.url, 640)
})

test('contacts, About and services seeds transform only imageUrl fields', () => {
  const contacts = normalizeContactsSeedImages({ nesebr: sanity('contacts'), ravda: 'https://images.example.test/ravda.jpg' })
  assertTransformed(contacts.nesebr, 960)
  assert.equal(contacts.ravda, 'https://images.example.test/ravda.jpg')

  const about = normalizeAboutRolePhotos([{ slug: 'gardinar', imageUrl: sanity('about'), imageAlt: 'Gardener' }])
  assertTransformed(about[0].imageUrl, 480)
  assert.equal(about[0].imageAlt, 'Gardener')

  const services = normalizeServicesDirectorySeed(
    [{ imageUrl: sanity('service') }],
    [{ imageUrl: sanity('role-photo') }],
  )
  assertTransformed(services.services[0].imageUrl, 640)
  assertTransformed(services.rolePhotos[0].imageUrl, 480)
})

test('service detail seed transforms all projected image slots and preserves links/content', () => {
  const service = {
    imageUrl: sanity('service-main'),
    imageLinkUrl: 'https://example.test/service-link',
    hero: { imageUrl: sanity('hero') },
    galleryImages: [{ url: sanity('gallery'), linkUrl: 'https://example.test/gallery-link' }],
    contentBlocks: [{ imageUrl: sanity('block'), text: 'Keep text' }],
    relatedContent: [{ imageUrl: sanity('related'), slug: 'other-service' }],
  }
  const output = normalizeServiceDetailSeed(service)
  assertTransformed(output.imageUrl, 960)
  assertTransformed(output.hero.imageUrl, 960)
  assertTransformed(output.galleryImages[0].url, 960)
  assertTransformed(output.contentBlocks[0].imageUrl, 960)
  assertTransformed(output.relatedContent[0].imageUrl, 640)
  assert.equal(output.imageLinkUrl, service.imageLinkUrl)
  assert.equal(output.galleryImages[0].linkUrl, service.galleryImages[0].linkUrl)
  assert.equal(output.contentBlocks[0].text, 'Keep text')
  assert.equal(output.relatedContent[0].slug, 'other-service')
})
