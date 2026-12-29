## 2026-12-29 — PR #598 released to Production

- PR [#598](https://github.com/omaraandrey-dev/florial/pull/598) merged into `main`; merge commit: `0ad96d9662dd777ca0ece74f679ce7057c01db3c`.
- Cloudflare Pages Production deployment `33cf3051-66b8-4593-b0ad-ae9cd9a32de0` completed successfully from that exact commit and is attached to the Production alias `https://florial-bg.com`.
- Post-merge Blog and Studio validation [run 52514833140](https://github.com/omaraandrey-dev/florial/actions/runs/52514833140) passed: 664/664 tests, application/Pages type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and build.
- Full Production SSR/SEO regression and SSR image-seed smoke [run 52514833155](https://github.com/omaraandrey-dev/florial/actions/runs/52514833155) passed against `https://florial-bg.com`: BG/RU/EN homepage, 25 service details, 21 blog articles, 59 plant products + 17 plant categories per locale, 54 equipment categories, 275 equipment products per locale, Contacts/About, robots and 1,390 sitemap URLs. The image-seed smoke checked 636 references across seven SSR seed types; all Sanity CDN URLs were normalized and non-Sanity URLs preserved.
- `main` and `develop` were fast-forward synchronized to `0ad96d9662dd777ca0ece74f679ce7057c01db3c`.
- The 24-hour public Sanity data cache policy is now in Production. Checkout still validates submitted prices against Live Sanity API; no Sanity documents/schema, D1 data/schema, Cloudflare settings/secrets or DNS were changed.
- **Post-release measurement pending:** collect at least seven full UTC days of Sanity Request Logs after deployment and compare CDN GROQ request counts/response bytes by tag and dataset with the previous baseline. Cache API HIT/MISS is not directly exposed by current telemetry; do not infer its ratio from Request Logs alone.
- Interactive browser QA remains pending until Firecrawl becomes available from 2027-01-05; the Production raw-HTTP SSR/SEO and image-seed smoke passed. No Browser Use was performed.

# Florial — Sanity traffic, Preview cleanup and data-efficiency roadmap

**Created:** 2026-12-28  
**Owner authorization:** 2026-12-28 — proceed with the bounded workstreams below on `develop`; Production release remains a separate approval gate.  
**Repository:** `omaraandrey-dev/florial`  
**Development branch:** `develop`  
**Production branch:** `main`  
**Sanity project:** `bxvcy0qs`  
**Related plans:** [Sanity data efficiency and image delivery](SANITY_DATA_EFFICIENCY_AND_IMAGE_DELIVERY_ROADMAP_2026-12-08.md); [Sanity API usage stabilization](SANITY_API_USAGE_STABILIZATION_ROADMAP_2026-11-27.md).

## 1. Purpose

Reduce avoidable Sanity requests and image bytes while preserving the existing Florial architecture, SSR/SEO behavior, client hydration, catalogue behavior, localization, order-time price/stock validation and published content.

The December 19–25 Request Logs show that image delivery improved after the earlier image work, while GROQ CDN traffic rose and a new direct-API request cluster appeared. The next work must distinguish Production traffic from crawlers and obsolete Preview deployments before changing runtime code.

## 2. Evidence snapshot — 2026-12-28

Archive: `bxvcy0qs-2026-12-19-2026-12-26.ndjson.gz`. The archive contains 42,089 records and covers **2026-12-19 through 2026-12-25 UTC**; it contains no December 26 records.

Preliminary comparison with the preceding seven-day archive (December 11–17):

- Images: 5,508 requests / approximately 462.4 MB, versus 8,188 / approximately 887.4 MB (about 33% fewer requests and 48% fewer bytes).
- Image URLs without transform parameters: 52 requests / approximately 56.9 MB, versus 564 / approximately 274.8 MB.
- GROQ through Sanity CDN: 33,975 requests, versus 27,551 (about 23% more).
- Direct Sanity API: approximately 2.4k requests, concentrated mainly on December 19 and December 22. A later recount in the prior analysis reported 2,416; revalidate the exact count from the source archive before using it as a final metric.

These are request-log counts, not unique visitors or Core Web Vitals. Normalize future comparisons by complete UTC days, response bytes, request tags, user-agent family and D1 page-view counts. Do not attribute every request to a human visitor or to Production.

## 3. Phase 1 — remove the obsolete Preview deployment

**Status: COMPLETED — 2026-12-28.**

Target was verified in Cloudflare Pages before deletion:

- Project: `florial`; environment: `preview`.
- Deployment ID: `3f31220c-5ec6-4e9b-ae18-79cc09361d4b`.
- Created: 2026-11-25 06:35 UTC.
- Source branch: `feat/ssr-blog-articles-v1`.
- Source commit: `0b9c23b2bb3af420457e35e22f2205cf5315b737`.
- The deployment had one branch alias: `https://feat-ssr-blog-articles-v1.florial.pages.dev`.
- Related PR #541 is merged; the Git branch still exists.

Owner authorized removal of this exact obsolete Preview. Cloudflare DELETE completed successfully. A subsequent GET of the same deployment ID returned HTTP 404 / deployment does not exist.

Production isolation check:

- Production deployment: `382c42fa-df5d-436f-bd64-afbcff05f1ba`.
- Environment: `production`; branch: `main`; commit: `becdf8930e540244510f5534628206a246923ad3`.
- Status: `success`; production alias: `https://florial-bg.com`.
- Re-read after Preview deletion returned the same Production deployment ID, commit, status and alias.

Only the named Preview deployment was deleted. The Git branch, PR history, Production deployment, custom domain, Cloudflare settings, secrets, D1, Sanity data and schemas were not changed. The alias's HTTP response was not independently tested; the Cloudflare deployment record itself is confirmed absent. A future push to the still-existing branch could create a new Preview.

**Follow-up:** monitor for recreation of this branch Preview and check whether the old direct-API request cluster falls in subsequent Sanity logs. Do not delete other deployments or branches as part of this phase without checking their owner and purpose.

## 4. Phase 2 — normalize images in all public SSR/hydration payloads

**Status: IMPLEMENTED ON DEVELOP — CI AND LIVE PREVIEW VERIFIED; NOT RELEASED TO PRODUCTION.**

Confirmed code entry points on `main` commit `becdf893`:

- `functions/_lib/blogIndexHtml.mjs`: `serializeBlogIndexPayload()` serializes the supplied posts array as-is.
- `functions/_lib/blogArticleHtml.mjs`: `serializeBlogArticlePayload()` serializes `post` and `relatedPosts` as-is; rendered cover image separately passes through `resizeSanityImageUrl()`.
- `functions/_middleware.ts`: emits `florial-homepage-ssr-data`, `florial-contacts-ssr-data`, `florial-about-ssr-data`, `florial-services-ssr-data` and `florial-service-detail-data`.

The serializers are confirmed candidates for inspection, not proof that every nested image field is currently an untransformed Sanity URL. Before editing, map every image field and its React consumer, inspect HTML/JSON-LD/OG/preload/sitemap paths, and distinguish Sanity CDN assets from external URLs.

Implementation on `develop`:
1. Reuse the established Sanity image URL transformer for applicable Sanity URLs in serialized payloads.
2. Preserve non-Sanity URLs, source asset identity, image quality, transparency, galleries, captions, alt/title and all records.
3. Do not remove payload fields or records as part of URL normalization.
4. Add tests for blog index, article body/related cards, homepage, services, contacts, about and service detail payloads.
5. Add a regression assertion that no applicable original Sanity image URL is emitted in the covered public SSR seeds.
6. Verify BG/RU/EN raw SSR output and client hydration on Preview. Keep Firecrawl unavailable until 2027-01-05; do not use Browser Use without separate permission.

Acceptance: transformed URLs in all covered seed image fields; unchanged page content and route metadata; no broken external image URLs; existing tests plus new regressions pass.

## 5. Phase 3 — reduce duplicate product-detail reads

**Status: IMPLEMENTED ON DEVELOP — CI VERIFIED; BROWSER QA AND POST-RELEASE MEASUREMENT PENDING.**

Current code path on `main`:
- `functions/_middleware.ts` resolves the product document for SSR and emits `florial-product-route-data` containing only `slug`, `language`, `dataset` and `id`.
- `src/App.tsx` consumes that identity and calls `fetchProductDetailsByIdentity()`.
- `src/lib/routeData/productDetails.ts` fetches the full product document in the browser.

This is a deliberate identity-only seed, not automatically a defect. Audit the SSR projection, browser projection and actual UI consumers field by field. Determine whether safe detail data can be passed to the client without increasing HTML excessively or weakening dynamic price/stock behavior.

Implementation, if the audit confirms equivalence:
1. Reuse the SSR-resolved document for first client render where all required fields are present.
2. Keep server-side checkout/order price and stock validation authoritative.
3. Preserve variant selection, galleries, related/recommended products, language, dataset boundaries and error/fallback behavior.
4. Keep a lightweight refresh only where a field genuinely needs revalidation.
5. Add tests proving no duplicate initial full-document fetch and no behavior regression.

Do not change Sanity data or schema.

### 2026-12-28 — Phase 3 implementation and validation

- Updated `src/lib/routeData/productDetails.ts` to narrow the browser-side equipment and plant detail GROQ projections to fields consumed by the product page and its child cards.
- Main product translations now request the localized fields used by ProductPage (name, short/long description, formatted description, specifications, compatibility, stock status and SEO) instead of the full translation objects.
- Related-content translations are limited to name/title/short description; related-product and kit-component translations are limited to names. Category references retain the fields needed for fallback breadcrumbs (`_id`, name, slug and parent ID) but no longer repeat full category translations already supplied by Category Index.
- Removed plant detail metadata not consumed by the current product page: `isFeatured`, `plantDetails.availabilityNote` and `sourcePageUrl`.
- Corrected the equipment detail projection to include `vatIncluded`, which ProductPage already reads to display the VAT label.
- Preserved product identity lookup, price/old price, stock status/quantity, plant sale variants, images/gallery, specifications, compatibility, PDFs, related products/content, kit components and category membership IDs.
- Added `tests/product-detail-query-projection.test.mjs` to guard the narrowed projections and retained consumer fields.
- CI validation passed on head `a25982bad442fcdf3c41bc722248547986180613`: **661/661 tests**, application/Pages Functions type-check, lint, website build, Pages route manifest, migration syntax/read-only dry-run, Studio type-check and Studio build. Workflow [52287929398](https://github.com/omaraandrey-dev/florial/actions/runs/52287929398).
- Cloudflare Pages Preview deployment `a214c5dc-5ad9-4d0c-8c17-6fba92d45d87` succeeded from runtime commit `64e8e6eb30970bb3a5fdd0c5c8e9463c3311354f`; deployment-specific URL: `https://a214c5dc.florial.pages.dev`.
- Full SSR/SEO regression was skipped by its configured path filter; the changed runtime file is the browser detail loader, not SSR middleware/rendering. No browser interaction test is claimed. Interactive hydration and Network verification remain pending until Firecrawl is available from 2027-01-05.
- No Production merge/deployment, Sanity writes/schema changes, D1 changes, Cloudflare settings/secrets or DNS changes. Sanity Request Logs have not yet measured the byte reduction.

### 2026-12-28 — browser-side public content cache TTL alignment

- Browser SPA in-memory caches now use 24 hours for public product details, product search, blog lists/slug lists/article details/related articles, service details and the irrigation-assistant equipment catalogue.
- Product slug-to-ID identity remains 30 seconds intentionally; it is routing metadata and should recheck renamed/deactivated products promptly. Product content cache is independently 24 hours.
- These JavaScript module-memory caches are per running SPA instance and are cleared by a full reload/new tab. No persistent browser storage was introduced.
- On `develop`, the edge Cache API positive TTL is 24 hours and negative document lookups remain 60 seconds. Production `main` still uses 300 seconds for positive Sanity data until PR #598 is separately approved and merged. HTML response cache policy remains separate.
- Checkout remains unchanged: `functions/api/orders.ts` reads the Live Sanity API directly and checks current prices and plant sale variants before order creation.
- Missing blog articles and services use a 60-second negative cache; failed requests are evicted immediately. Successful published content remains cached for 24 hours.
- Regression tests now assert positive and negative TTLs and the short product identity TTL. Blog and Studio validation [52301180180](https://github.com/omaraandrey-dev/florial/actions/runs/52301180180) passed: 664/664 tests, type-check, lint, website build, Pages route manifest, read-only migration dry-run and Studio type-check/build. Preview deployment `4a298112-9509-4863-86a6-5adba4a9934e` succeeded from runtime commit `602ce7f72d0f23ca21ad7f89a1ebfef0a986c88d` at `https://4a298112.florial.pages.dev`. Full SSR/SEO regression [52301180162](https://github.com/omaraandrey-dev/florial/actions/runs/52301180162) was skipped by its path filter because only browser-side cache logic changed; no SSR regression pass is claimed for this phase.
- No Production release. Sanity Request Logs measurement remains pending after a separately approved release.

## 6. Phase 4 — measure Category Index cache effectiveness and remaining GROQ traffic

**Status: 24-HOUR TTL IMPLEMENTED ON DEVELOP; CACHE HIT/MISS MEASUREMENT OPEN.**

Current code uses Category Index v6 and Category Products v2. Request Logs show upstream Sanity CDN requests but do not reveal Cache API HIT/MISS directly.

1. Map query IDs/tags to exact query builders and callers.
2. Compare full UTC-day Sanity Request Logs before and after an approved Production release.
3. Separate Production from Preview and crawlers from browser traffic.
4. Keep the existing cache keys, namespace, dataset separation and in-flight coalescing unless later evidence requires a change.
5. Use bounded Preview-only telemetry only if Request Logs are insufficient to answer a specific question.

The owner explicitly approved 24-hour public published-data freshness on 2026-12-28. The 24-hour TTL is now implemented on develop and guarded by regression tests; do not revert it to 300 seconds without a new owner decision.

### 2026-12-28 — Phase 4 read-only cache audit

- Code-verified `querySanityData()` in `functions/_middleware.ts`: Cache API key is `SITE_URL + '/__edge-cache/' + cachePath`; a valid `cache.match()` returns the cached `result`; a miss calls Sanity `apicdn.sanity.io` and stores the result with `Cache-Control: public, max-age={ttl}`.
- Same-isolate concurrent misses are coalesced by module-scoped `sanityQueryInFlight`, keyed by `cachePath`. This is not cross-isolate coalescing.
- Category Index v6 uses two separate keys/datasets: `sanity/production/category-tree-v6` and `sanity/plants/category-tree-v6`, both TTL 300 seconds. Category Products v2 uses `sanity/{dataset}/category-products-v2/{categoryId}`, also TTL 300 seconds.
- Request tags are generated by `getSanityRequestTag()`: Category Index maps to `florial.ssr.category.{dataset}`; Category Products maps to `florial.ssr.catalogue.{dataset}`. These tags identify upstream requests, not cache hits.
- The source currently exposes no Cache API HIT/MISS metric or response header. Sanity Request Logs can count upstream misses but cannot reveal total Cache API lookups or hits.
- Live Cloudflare Workers Observability usage query for 2026-12-21–2026-12-28 UTC returned `events: 0` and an empty breakdown. This agrees with the earlier 2026-12-04 audit that found no usable Workers Observability event rows. Current Cache API HIT/MISS therefore remains **not measurable through the connected telemetry data**.
- No TTL, cache key, namespace or query semantics changed in this audit.
- Next bounded step: prepare temporary Preview-only diagnostic telemetry for Category Index v6 and Category Products v2, enabled only on the exact Preview host and explicit diagnostic request. It should report per-request hit/miss/coalesced counts without logging URLs, slugs, visitor identifiers or content. Remove it after the controlled test. Do not enable on Production or introduce a new telemetry service.

### 2026-12-28 — owner-approved 24-hour public cache policy implemented on develop

- Added `PUBLIC_SANITY_CACHE_TTL_SECONDS = 24 * 60 * 60` to `querySanityData()` and applied it to successful published public SSR reads: Category Index v6, Category Products v2, contacts/About data, category/blog document lookups, product detail, service detail, homepage, blog index/article/related posts and services directory.
- Product SSR cache includes display price and status fields. This is an owner-approved display-freshness window; it does not make the cached value authoritative for an order.
- Missing documents and empty blog article lookups keep a 60-second negative TTL to avoid hiding newly published/restored routes for a day.
- Sitemap and services RSS Cache API headers changed from `s-maxage=300` to `s-maxage=86400`; stale-while-revalidate remains 600 seconds.
- HTML response cache headers remain on their existing shorter route-specific windows. This avoids conflating HTML caching with the underlying Sanity data cache.
- Checkout is unchanged: `functions/api/orders.ts` fetches current product/variant values from direct `api.sanity.io`, compares the submitted expected price, and rejects plant variants marked `outOfStock`. No order validation or equipment made-to-order behavior changed.
- Added/updated tests in `tests/sanity-public-endpoint-caching.test.mjs` for 24-hour positive TTL, 60-second negative TTL, sitemap/RSS headers and Live checkout validation.
- CI [52295010752](https://github.com/omaraandrey-dev/florial/actions/runs/52295010752) passed on `b65a241c1d61df74defb95b5f31d42119a03943f`: 662/662 tests, TypeScript, ESLint, website build, Pages route manifest, migration syntax/read-only dry-run, Studio TypeScript and build.
- Full SSR/SEO regression [52294748073](https://github.com/omaraandrey-dev/florial/actions/runs/52294748073) passed on runtime commit `093f3ba1877995a7f048608d958f2ba9151d3ccb` against Preview `https://54249271.florial.pages.dev`. It checked public routes and sitemap across BG/RU/EN, including 25 services, 21 blog articles, 59 plants + 17 plant categories per locale, 54 equipment categories, 275 equipment products per locale, Contacts/About and 1,390 sitemap URLs.
- Cloudflare Pages Preview deployment `54249271-9731-4119-8e45-3783d68748af` succeeded from develop. Production deployment `382c42fa-df5d-436f-bd64-afbcff05f1ba` was re-read and remains successful on main `becdf8930e540244510f5534628206a246923ad3`.
- Develop-only. No Production merge/deploy, Sanity/D1 writes, Cloudflare settings/secrets or DNS changes. Cache HIT/MISS remains unmeasured; post-release Sanity Request Logs over at least seven full UTC days are the acceptance measurement.

## 7. Phase 5 — direct Sanity API and Preview hygiene

**Status: IN PROGRESS — target Preview removed; observation pending.**

1. Re-check new Request Logs after the obsolete deployment removal.
2. Compare direct `api.sanity.io` requests, `apicdn.sanity.io` GROQ requests, tags, status, query IDs, user-agent and daily pattern.
3. Map any remaining direct API query IDs to current `main` and `develop` source.
4. Inventory other active Preview deployments only when they appear in evidence; do not bulk-delete deployments.
5. Confirm whether the old branch alias is recreated after any future push.

Acceptance: no unexplained direct API cluster; every remaining source is mapped or explicitly marked unknown.

## 8. Phase 6 — reconcile analytics and real traffic

**Status: OPEN.**

- Compare D1 `site_events` page views with Sanity request volumes by full UTC day.
- Treat D1 page views as event counts, not unique users; do not equate the difference to bot requests.
- Re-check GA4 Realtime/DebugView after consented test visits. Do not create orders or leads for analytics testing.
- Keep crawler traffic visible; do not block legitimate search/AI crawlers as a substitute for efficient HTML and payloads.

## 9. Phase 7 — controlled release and measurement

**Status: NOT STARTED.**

For each bounded runtime batch:
1. Work only on `develop`.
2. Run focused unit/regression tests, full SSR/SEO regression, type-check, lint and builds.
3. Deploy to Preview and check raw BG/RU/EN HTTP output; perform interactive browser QA only with an approved tool.
4. Update this roadmap, CHANGELOG, START_HERE, OPEN_QUESTIONS and Technical Passport where warranted.
5. Open/review PR `develop → main`; Production merge/deploy requires separate explicit owner approval.
6. After release, observe at least seven full UTC days and compare like-for-like logs.

Report separate results for image requests/bytes, raw image URLs, direct API, CDN GROQ, top query IDs, cache HIT/MISS, D1 page events, Cloudflare Functions and errors. Do not claim a Core Web Vitals improvement without field or lab measurements.

## 10. Guardrails

- No Sanity document/schema/data writes or plan upgrades.
- No Cloudflare Production settings, secrets, bindings, DNS or D1 changes.
- No Production deployment or `main` merge without separate approval.
- No bulk Preview cleanup; each deployment must be identified and checked.
- No Header/menu/Footer/global architecture changes.
- Do not weaken checkout validation, Manager permissions, localization, SEO or catalogue behavior.
- Do not use Firecrawl before 2027-01-05. Do not use Browser Use without explicit permission.
- Clearly label code-verified, live-verified, CI-verified and unknown facts.

## 11. Work log

### 2026-12-28 — new Request Logs analysis and obsolete Preview cleanup

- Analyzed the 2026-12-19–2026-12-25 archive; preliminary image bytes improved while GROQ CDN calls rose. Exact direct API count needs one clean re-count from the source archive.
- Identified old Preview deployment `3f31220c-5ec6-4e9b-ae18-79cc09361d4b`, branch `feat/ssr-blog-articles-v1`, source commit `0b9c23b2bb3af420457e35e22f2205cf5315b737`.
- Confirmed related PR #541 is merged and the deployment has one branch alias.
- Deleted only this Preview deployment with owner approval. Cloudflare API returned success; follow-up GET returned HTTP 404.
- Re-read Production deployment `382c42fa-df5d-436f-bd64-afbcff05f1ba`: still successful from `main` commit `becdf893...`, alias `https://florial-bg.com`.
- No Git branch, source code, Sanity data/schema, D1, Cloudflare settings/secrets, DNS or Production resource was changed.
- Alias HTTP response and post-removal Sanity traffic effect remain to be measured.


### 2026-12-28 — public SSR image-seed source map (read-only, `main`)

Verified against Production source commit `becdf8930e540244510f5534628206a246923ad3`:

- **Blog index:** `functions/_middleware.ts` query returns `cover.asset.url`; `serializeBlogIndexPayload()` in `functions/_lib/blogIndexHtml.mjs` serializes posts without transforming nested image URLs. HTML rendering separately uses responsive transformed URLs.
- **Blog article:** the article query returns cover URL, gallery asset URLs and inline body `assetUrl`; related-post query returns cover URLs. `serializeBlogArticlePayload()` in `functions/_lib/blogArticleHtml.mjs` serializes `post` and `relatedPosts` unchanged, while rendered HTML separately resizes images.
- **Homepage:** `fetchHomepageHtml()` returns a payload containing equipment/plant category images, featured plant/equipment images, service images, hero image and pinned/latest blog posts. The SSR renderer uses responsive image helpers, but the hydration payload is built from the original query objects.
- **Contacts:** `fetchContactsHtml()` maps raw Sanity image URLs into `images`; the HTML renderer resizes them, while `florial-contacts-ssr-data` serializes the raw image map.
- **About:** `fetchAboutHtml()` maps raw role-photo URLs into `rolePhotos`; the HTML renderer resizes images, while `florial-about-ssr-data` serializes the raw URLs.
- **Services directory:** `florial-services-ssr-data` serializes `services` and `rolePhotos`; the directory renderer independently transforms displayed image URLs.
- **Service detail:** `florial-service-detail-data` serializes the service document. The source projection includes top-level/hero images, gallery URLs, content-block image URLs and related-content images; the HTML renderer transforms displayed URLs. The seed path needs field-by-field consumer verification before normalizing.
- **Already handled:** category-index and category-products seeds pass through `resizeCategoryImages()` / `resizeCategoryProductImages()`; do not duplicate or regress those transformations.

This is source-code evidence of untransformed values entering several hydration payloads, not yet a live Production HTML re-check for every route. The exact image fields consumed by React and all non-Sanity URL cases must be tested before implementation. No runtime code was changed in this audit.


### 2026-12-28 — Phase 2 implementation and validation

- Implemented targeted seed URL normalization in `functions/_lib/ssrImageSeeds.mjs` and wired it into blog index/article serializers plus homepage, contacts, About, services-directory and service-detail hydration payloads.
- Non-Sanity URLs are unchanged by the shared `resizeSanityImageForDisplay()` policy. Text, captions, alt fields, links, records, gallery structure and locale payload shape are preserved.
- Existing category-index/category-products transforms remain unchanged.
- Added `tests/ssr-image-seeds.test.mjs`, updated relevant SSR tests, and added live HTTP script `scripts/smoke-ssr-image-seeds.mjs` to the full regression workflow.
- PR #598 is open from `develop` to `main`, head `7fb4957f4e87f861454784d73787a2bf2cd92b00`; it is mergeable/clean and **not merged**.
- Runtime-bearing Preview commit: `41e1e8665a0c270fdd78ebe90c11f4bdf02d04a3`; exact successful Preview deployment: `f570a57d-8d95-42a8-b661-2ebd72ce5bd4`, URL `https://f570a57d.florial.pages.dev`.
- Full SSR/SEO regression and live image-seed smoke passed: workflow run [52285363564](https://github.com/omaraandrey-dev/florial/actions/runs/52285363564). The live smoke checked 212 image URL references per locale (BG/RU/EN), **636 total**, across seven public SSR seed types. All Sanity CDN image URLs had `w`, `fit`, `auto` and `q` parameters; non-Sanity URLs were left unchanged.
- Website/Studio validation passed: workflow run [52285363658](https://github.com/omaraandrey-dev/florial/actions/runs/52285363658). 657/657 website utility tests passed; app/Pages Functions type-check, lint, build, Pages route manifest, read-only migration dry-run, Studio type-check and Studio build passed.
- No Production deployment, main merge, Sanity write/schema change, D1 change, Cloudflare settings/secrets or DNS change occurred.
- Interactive browser QA is pending. Firecrawl remains unavailable until 2027-01-05; Browser Use was not used.

### 2026-12-28 — Phase 3 read-only audit: product-detail query economics

The prior idea of embedding the complete browser product document into every SSR response is **not recommended** based on the log distribution:

- SSR product queries: equipment 6,750 requests / 63.654 MB; plants 1,233 / 5.979 MB. Total: 7,983 requests / 69.633 MB.
- Browser detail queries by exact request tags: equipment 587 / 12.488 MB; plants 212 / 2.735 MB. Total: 799 / 15.223 MB.
- Optional related reads: equipment category-related 425 / 0.719 MB; plant related-and-recommended 163 / 0.901 MB. Total: 588 / 1.620 MB.
- Recognized crawler user-agents account for 70.0% of equipment detail requests, 72.6% of plant detail requests, 61.9% of category-related requests and 70.6% of related-and-recommended requests.

The current SSR seed passes exact `dataset` and `_id`. The browser uses one detail query by ID; it does **not** repeat both slug lookups. The identity-only seed is deliberate and already avoids two browser slug-resolution queries.

Why not embed the full detail document in SSR: the SSR product query runs about ten times as often as the browser detail query. Expanding the SSR projection for every crawler/visitor could increase Sanity response bytes for many more requests than it would eliminate. The incremental byte cost has not been measured, so do not implement a full-document SSR seed by assumption.

Verified source observations:

- `ProductPage` consumes product detail fields for images/gallery, prices/stock, translations/SEO, plant care/variants, specifications/compatibility, PDFs, related products/content and kit components.
- The product route already receives Category Index seed through `onRequest`; the browser detail query also dereferences category records with translations. This is a candidate for reducing category projection to the minimum fields needed by breadcrumb resolution.
- Plant browser detail query includes `isFeatured`, `plantDetails.availabilityNote` and `sourcePageUrl`; no consumer was found in `src` for these properties in the current ProductPage flow.
- Equipment category-related and plant related/recommended data are fetched as separate browser queries. These are 588 calls / 1.620 MB combined; evaluate safe query combination or cache reuse separately.

**Next bounded Phase 3 work:** trim only fields proven unused by the browser product page, reduce redundant category dereferencing using the already-loaded Category Index, and evaluate merging related reads only if GROQ semantics, response bytes and behavior can be validated. Keep the exact-ID lookup, product detail data, price/stock behavior and SPA fallback. No Phase 3 runtime code was changed in this audit.
