## 2027-01-02 — Sveti Vlas local irrigation pages published; rendered QA pending

- Published service `/services/avtomatichno-napoyavane-sveti-vlas` and blog article `/blog/polivno-oborudvane-sveti-vlas` in BG/RU/EN.
- The service is active at `sortOrder: 10000`, after the previous highest active service order (180). It links to two active ready-made irrigation kits and the new blog article. The blog article links to both kits and the service.
- The existing `/blog/rain-bird-oborudvane` article was left unchanged. No schema or code changes were required.
- **Still open — public rendered-page QA:** verify both localized routes, SEO output, product links, service/blog cross-links and visible content after cache expiry, using an approved checker. Firecrawl availability is scheduled for recheck from 2027-01-05. Until then, only Sanity Production published-perspective read-back is confirmed; no browser/rendered-page QA or cache purge is claimed.

## 2027-01-01 — Published blog editorial review closed; remaining follow-ups

- **Closed:** the BG/RU/EN editorial comparison and correction scope for all 21 published Sanity Production blog articles. The three previously listed long-article comparisons (`landshaften-dizain-proekt-zasazhdenie`, `landshaften-proekt-nesebar`, `etapi-landshaften-proekt-nesebar`) have been reviewed/reconciled; the final approved corrections to `kiparis-totem`, `rozi-sympathy` and `landshaften-proekt-nesebar` were published on 2027-01-01. Do not reopen these editorial checks absent a new observed defect or owner request.
- PR [#603](https://github.com/omaraandrey-dev/florial/pull/603), which records the 2026-12-30 publication of `etapi-landshaften-proekt-nesebar`, was merged into `main` on 2027-01-01 as `690825c020ee206ffcd2e1485e5237a123f5a95d`.
- **Still open — SEO length tuning (read-only audit, 2027-01-01):** among the 21 published articles, 11 localized SEO descriptions exceed 160 characters and two localized SEO titles exceed 60 characters. The exact candidates are:
  - Descriptions: `kak-raboti-avtomatichnata-polivna-sistema` (BG 197, RU 198, EN 207); `kapkovo-napoyavane-hrasti-zhivi-ogradi-maslini-palmi` (BG 164); `maslina-sredizemnomorie` (EN 165); `nov-vnos-palmi-2025` (BG 198, RU 179, EN 212); `polivane-na-treva-razprskvachi-dyuzhi` (EN 168); `rain-bird-istoriya-na-markata` (BG 163, EN 168).
  - Titles: `avtomatika-za-polivane-rain-bird-kontroleri` (EN 63); `polivane-na-treva-razprskvachi-dyuzhi` (BG 64).
  - Length is a screening guideline, not proof that Google will truncate a snippet; assess wording, search intent and pixel width before proposing changes. Do not change published Sanity content without separate exact-scope owner approval and verified backups.
- **Still open — public rendered-page QA:** verify the updated article content and links after the relevant public cache window, using an approved available checker. No visual/browser QA or cache purge is claimed for the editorial pass.
- Full article-level correction, backup and readback evidence is recorded in `CHANGELOG.md` and `docs/roadmaps/ROADMAP_STATUS_INDEX_2026-11-29.md`.

## 2026-12-29 — PR #598 released to Production

- PR [#598](https://github.com/omaraandrey-dev/florial/pull/598) merged into `main`; merge commit: `0ad96d9662dd777ca0ece74f679ce7057c01db3c`.
- Cloudflare Pages Production deployment `33cf3051-66b8-4593-b0ad-ae9cd9a32de0` completed successfully from that exact commit and is attached to the Production alias `https://florial-bg.com`.
- Post-merge Blog and Studio validation [run 52514833140](https://github.com/omaraandrey-dev/florial/actions/runs/52514833140) passed: 664/664 tests, application/Pages type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and build.
- Full Production SSR/SEO regression and SSR image-seed smoke [run 52514833155](https://github.com/omaraandrey-dev/florial/actions/runs/52514833155) passed against `https://florial-bg.com`: BG/RU/EN homepage, 25 service details, 21 blog articles, 59 plant products + 17 plant categories per locale, 54 equipment categories, 275 equipment products per locale, Contacts/About, robots and 1,390 sitemap URLs. The image-seed smoke checked 636 references across seven SSR seed types; all Sanity CDN URLs were normalized and non-Sanity URLs preserved.
- `main` and `develop` were fast-forward synchronized to `0ad96d9662dd777ca0ece74f679ce7057c01db3c`.
- The 24-hour public Sanity data cache policy is now in Production. Checkout still validates submitted prices against Live Sanity API; no Sanity documents/schema, D1 data/schema, Cloudflare settings/secrets or DNS were changed.
- **Post-release measurement pending:** collect at least seven full UTC days of Sanity Request Logs after deployment and compare CDN GROQ request counts/response bytes by tag and dataset with the previous baseline. Cache API HIT/MISS is not directly exposed by current telemetry; do not infer its ratio from Request Logs alone.
- Interactive browser QA remains pending until Firecrawl becomes available from 2027-01-05; the Production raw-HTTP SSR/SEO and image-seed smoke passed. No Browser Use was performed.

## 2026-12-28 — browser-side public Sanity cache TTL aligned to 24 hours

- Updated `src/lib/routeData/productDetails.ts`: full public product details now remain in the in-memory SPA cache for 24 hours. The slug-to-product-ID routing cache intentionally remains 30 seconds so renamed/deactivated slugs are rechecked promptly.
- Updated `src/lib/routeData/search.ts`: public equipment and plant search results use a 24-hour in-memory cache.
- Updated `src/lib/blog.ts`: blog index, slug-list, article-detail and related-article caches use one 24-hour TTL.
- Updated `src/lib/routeData/serviceDetails.ts`: public service details use a 24-hour in-memory cache.
- Missing blog articles and services use a 60-second negative cache; successful published documents use 24 hours, and failed requests are evicted.
- Updated `src/pages/IrrigationAssistantPage.tsx`: public irrigation-assistant product catalogue cache uses 24 hours.
- These browser caches are module-memory caches for the current SPA runtime; they are not persisted across a full browser reload or a new tab. No localStorage/IndexedDB cache was introduced.
- On `develop`, server-side Cache API policy in `functions/_middleware.ts` uses 24 hours for positive public content/catalogue results and 60 seconds for negative lookups. Production `main` remains on the previous 300-second Sanity data TTL until PR #598 is separately approved and merged; HTML response caching remains separate.
- Checkout validation in `functions/api/orders.ts` remains an uncached direct Live Sanity API read and continues validating current product prices and plant variants before creating the order. No checkout code was changed.
- Regression coverage updated in `tests/sanity-client-read-cache.test.mjs` to assert the 24-hour browser cache policy and the intentionally short identity TTL.
- Blog and Studio validation [52301180180](https://github.com/omaraandrey-dev/florial/actions/runs/52301180180) passed: **664/664 tests**, application/Pages Functions type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and build.
- Preview deployment `4a298112-9509-4863-86a6-5adba4a9934e` succeeded from runtime commit `602ce7f72d0f23ca21ad7f89a1ebfef0a986c88d`: `https://4a298112.florial.pages.dev`.
- Full SSR/SEO regression workflow [52301180162](https://github.com/omaraandrey-dev/florial/actions/runs/52301180162) completed, but its full-regression job was skipped by the path filter because this phase changed only browser-side cache logic and did not change SSR middleware/renderers; no SSR regression pass is claimed for this phase.
- All changes are on `develop` / PR #598. No Production merge/deployment, Sanity write, D1 change, Cloudflare setting/secret or DNS change.
- Measurement limitation: in-memory browser caches reduce repeated SPA-navigation reads but reset on full reload. The shared server Cache API TTL is the primary cross-request reuse mechanism. Actual Sanity request/byte reduction must be measured after a separately approved Production release.

## 2026-12-28 — 24-hour public Sanity cache: CI and Preview verified

- - CI [Blog and Studio validation run 52295010752](https://github.com/omaraandrey-dev/florial/actions/runs/52295010752) passed on test/documentation head `b65a241c1d61df74defb95b5f31d42119a03943f`: **662/662 tests**, TypeScript, ESLint, website build, Pages route manifest, migration syntax/read-only dry-run, Studio TypeScript and Studio build.
- Full SSR/SEO regression [run 52294748073](https://github.com/omaraandrey-dev/florial/actions/runs/52294748073) passed on runtime head `093f3ba1877995a7f048608d958f2ba9151d3ccb`; it checked BG/RU/EN homepage, 25 service routes, 21 blog articles, 59 plant products + 17 plant categories per locale, 54 equipment categories and 275 equipment products per locale, contacts/About, robots and 1,390 sitemap URLs.
- Exact Preview deployment `54249271-9731-4119-8e45-3783d68748af` succeeded: `https://54249271.florial.pages.dev`, runtime commit `093f3ba1877995a7f048608d958f2ba9151d3ccb`.
- PR #598 remains open/unmerged. Production deployment `382c42fa-df5d-436f-bd64-afbcff05f1ba` was re-read and remains successful on `main` `becdf8930e540244510f5534628206a246923ad3`.
- **Still open:** separate owner approval for Production merge/deployment; then compare at least seven full UTC days of Sanity Request Logs (CDN GROQ requests and response bytes, grouped by route-family tags/dataset) against the prior baseline.
- Cache API HIT/MISS remains unmeasured. Do not infer cache-hit ratio from Request Logs alone.

## 2026-12-28 — 24-hour public Sanity cache policy

- **Implemented on develop:** successful public published SSR data now uses a 24-hour Cloudflare Cache API TTL, including categories, catalogue/product detail, homepage, blog, services, contacts and About. Sitemap and services RSS use a 24-hour edge TTL.
- Missing documents and empty article lookups retain a 60-second negative TTL.
- Checkout remains uncached against the Live Sanity API: submitted prices are compared to current product/variant prices; plant variant `outOfStock` is checked live. Equipment order behavior is unchanged.
- HTML page cache headers remain short and separate from the 24-hour underlying Sanity data cache.
- **Pending:** separate owner approval for Production release and compare at least seven full UTC days of Sanity Request Logs afterward. CI/Preview checks passed. Cache API HIT/MISS is still not exposed by connected telemetry.

## 2026-12-28 — Category Index Cache API measurement

- Source verification: `querySanityData()` uses Cache API `match/put`, 300-second TTL for Category Index v6 and Category Products v2, and same-isolate in-flight coalescing keyed by `cachePath`.
- No runtime HIT/MISS counters or diagnostic headers exist. Sanity Request Logs only reveal upstream requests, not Cache API hits.
- Cloudflare Workers Observability usage for 2026-12-21–2026-12-28 UTC returned zero events. Prior 2026-12-04 audit also found no usable events.
- **Open:** add temporary Preview-only, explicit opt-in diagnostics for Cache API hit/miss/coalesced outcomes. Keep Production disabled; no new telemetry service. Define exact diagnostic header and cleanup path before implementation.
- Do not change cache TTL, key, namespace or query semantics until measured. Details in [roadmap Phase 4](../roadmaps/SANITY_TRAFFIC_AND_PREVIEW_CLEANUP_ROADMAP_2026-12-28.md).

## 2026-12-28 — Product-detail query projection status

- **Implemented on develop:** bounded equipment/plant detail translations, nested related-content/related-product/kit translations and category reference projections to the fields consumed by the UI. Removed unused plant metadata and added the missing equipment `vatIncluded` field.
- CI [52287929398](https://github.com/omaraandrey-dev/florial/actions/runs/52287929398) passed 661/661 tests plus type-check, lint, builds and read-only validation. Preview `https://a214c5dc.florial.pages.dev` succeeded.
- **Still open:** interactive browser hydration/Network verification after 2027-01-05; compare response bytes and browser detail request volumes in fresh Sanity Request Logs after an approved Production release.
- Full SSR/SEO regression was skipped by the workflow's path filter because SSR middleware/renderers were not changed; do not represent this as an SSR smoke pass.
- PR #598 remains open and unmerged; Production unchanged. Phase 4 Cache API HIT/MISS is not instrumented or measured yet.

## 2026-12-28 — Product-detail query audit

- The browser product detail read is **one exact-ID query**, not two slug lookups; the SSR identity seed is intentionally compact and already avoids repeating both slug lookups.
- December 19–25 logs: SSR product reads 7,983 / 69.633 MB; browser detail reads 799 / 15.223 MB; optional related reads 588 / 1.620 MB.
- 70.0% of equipment detail, 72.6% of plant detail and 61.9–70.6% of related-query user-agents were recognized crawlers. Avoid expanding every SSR response with a full product document without measuring incremental bytes.
- Candidate next steps: trim fields proven unused in the browser detail projection; reduce duplicate category dereferencing using the Category Index seed already present on product routes; assess combining optional related queries. Preserve exact-ID lookup and current price/stock behavior.
- Phase 3 is audited but not implemented. Details and counts are in [the roadmap](../roadmaps/SANITY_TRAFFIC_AND_PREVIEW_CLEANUP_ROADMAP_2026-12-28.md).

## 2026-12-28 — SSR image seed implementation status

- **Public SSR image URLs:** normalized on `develop` for blog index/article, homepage, contacts, About, services directory and service detail. Unit tests and live Preview smoke passed for 636 image URL references across BG/RU/EN. PR #598 is open and unmerged; Production remains unchanged.
- **Remaining verification:** interactive browser hydration QA is pending until Firecrawl is available from 2027-01-05. After a separately approved Production release, observe Sanity Request Logs to quantify raw-image request/byte reduction.
- **Preview cleanup:** exact obsolete deployment `3f31220c-5ec6-4e9b-ae18-79cc09361d4b` deleted; branch remains. Monitor if a future push recreates it.
- **Direct Sanity API:** December 19–25 archive shows an approximately 2.4k direct API cluster; re-count and attribute any remaining direct API requests after Preview cleanup.
- **Product detail:** SSR emits identity-only route seed and React then fetches the full document. Audit whether safe data reuse can eliminate duplicate initial read without weakening dynamic price/stock behavior.
- **Category Index cache:** v6 request volume is high, but Cache API HIT/MISS is not yet measured. Instrument bounded telemetry before changing TTL, cache key or query semantics.
- **Analytics:** reconcile D1 page event counts and consented GA4 delivery; neither source alone provides unique human visitors.
- Plan and acceptance gates: [SANITY_TRAFFIC_AND_PREVIEW_CLEANUP_ROADMAP_2026-12-28.md](../roadmaps/SANITY_TRAFFIC_AND_PREVIEW_CLEANUP_ROADMAP_2026-12-28.md).

## 2026-12-28 — Sanity traffic and Preview cleanup follow-up

- **Preview cleanup:** exact obsolete deployment `3f31220c-5ec6-4e9b-ae18-79cc09361d4b` deleted; Cloudflare GET now returns 404. Production deployment remains unchanged. Does the old alias return a non-serving response at the edge? HTTP verification is pending.
- **Preview branch:** `feat/ssr-blog-articles-v1` still exists in GitHub; PR #541 is merged. Monitor whether a future push recreates a Preview. Do not delete the branch without separate confirmation.
- **Sanity direct API:** December 19–25 archive contains an approximately 2.4k direct API cluster, mostly December 19 and 22. A prior recount reported 2,416; re-count the source archive and map remaining query IDs before making a final attribution.
- **Image SSR seeds:** inspect actual nested image URL fields and React consumers in blog index/article, homepage, contacts, about, services and service detail payloads; normalize only confirmed Sanity CDN URLs and preserve all content.
- **Product detail:** SSR currently emits identity-only `florial-product-route-data`; React then fetches the full document. Determine safe field-level reuse without weakening price/stock authority or dynamic behavior.
- **Category Index cache:** high v6 query volume is visible, but runtime Cache API HIT/MISS is not. Add bounded telemetry only after reviewing cache key, TTL, dataset and privacy implications.
- **Analytics:** reconcile D1 event counts and consented GA4 event delivery; neither source alone gives unique human visitors.
- Author-approved work plan and acceptance gates: [SANITY_TRAFFIC_AND_PREVIEW_CLEANUP_ROADMAP_2026-12-28.md](../roadmaps/SANITY_TRAFFIC_AND_PREVIEW_CLEANUP_ROADMAP_2026-12-28.md). No Production release approval is included.

## 13. GROQ category-tree consolidation — 2026-12-10 (develop implementation; CI/Preview verified)

- **Owner approval received** for a develop-only implementation; Production release is not authorized by this approval.
- `functions/_middleware.ts` now uses a request-scoped `WeakMap<Request, Promise<CategoryIndexSeed>>` so SSR and the later category-index JSON injection share the same v5 query result for a single request.
- Category SSR now receives the v5 plants/equipment category array; equipment product breadcrumbs receive the v5 production category array. Both legacy v4 and product-category-tree v1 query paths were removed from middleware. The category-products query remains separate and unchanged.
- Added `slugValue` to v5 category projections for the existing SSR category/breadcrumb consumers. The Cache API namespace is `category-tree-v6`, ensuring cached v5 objects from before this field existed are not reused.
- Regression assertions were added for request-scoped reuse, both dataset paths, equipment breadcrumbs, seed injection and removal of the legacy query paths.
- **CI VERIFIED:** full SSR/SEO regression run `48529453679` passed against runtime commit `8eafe227c712ed7e28d3b95f35bffcd8612de6a3`; Blog and Studio validation run `48530191338` passed on final test head `356d6ed8e8f8d7521209fcfe6c2f2e08b41fda7c` (652/652 tests, type-check, lint, website and Studio builds, Pages route manifest and read-only D1 checks).
- **PREVIEW VERIFIED:** deployment `59f12e9d-0e3c-49bf-a426-9fc60e23f652` / https://59f12e9d.florial.pages.dev. Raw BG/RU/EN SSR smoke passed for all 17 plant categories, 54 equipment categories, 177 current plant product routes and 275 equipment product routes per locale.
- Interactive browser hydration/filter/sort/pagination was not separately rechecked after this consolidation; raw HTTP/SSR is verified, browser-level interaction remains open.
- **Measurement pending:** compare fresh Sanity Request Logs after a sufficiently long observation window. The 1,022 requests / 5.852 MB from 6–7 Dec are only the potential baseline reduction, not measured savings.
- Keep About root-category reuse, category-detail query duplication, smaller GROQ product projections, Cache HIT/MISS instrumentation and image-byte measurement as separate tasks.
- No `main`/Production, Sanity data/schema, Cloudflare settings/secrets, D1, DNS or Resend changes.

---

## 12. GROQ category-tree reuse audit — 2026-12-10 (read-only)

### Request-log evidence: clean control window 2026-12-06–2026-12-07

- Category-index v5, production query ID `fa5e6ffb60c2824f`: 1,036 requests / 9.541 MB.
- Category-index v5, plants query ID `96974adcf2b06d55`: 1,035 requests / 4.266 MB.
- Category-tree v4 query ID `f847efb8b45f5cb4`: 374 requests / 2.860 MB (260 production, 114 plants).
- Equipment product-category-tree v1 query ID `5f921b359723b4b4`: 648 requests / 2.992 MB.
- v4 + v1 are **1,022 additional category-tree requests / 5.852 MB** in the control window. They are candidates for reuse of the v5 category-index data already fetched on the same category/product routes; this is a potential removable amount, not measured savings.
- About-page root category lookups: 18 calls / 0.023 MB (9 production combined-about calls, 9 plants root-category calls); low priority.
- Browser category-detail query ID `6dbefe33403c6d51`: 66 calls / 0.326 MB. SSR generic category-document queries are part of query ID `aeb1d747170eeeb8`; possible client/SSR overlap is a separate P2 candidate.

### Source and live-data equivalence

- `fetchCategoryIndexSeed()` runs the v5 queries for both datasets in `onRequest` for `/about`, `/category/*`, `/product/*` and `/products/*`.
- Before `onRequest` injects that seed, `handleRequest` separately runs v4 in `fetchCategoryProducts()` for category SSR and v1 in `fetchEquipmentProductCategoryTree()` for equipment product breadcrumbs. Their cache paths differ from v5, so the cache does not share those results.
- `src/App.tsx` consumes a valid category-index seed and marks categories loaded; the normal browser category-tree fallback is skipped. It also consumes the category-products seed and marks that category scope loaded. The separate category-detail fetch remains.
- Read-only published Sanity API checks: production has 54 categories, 0 categories without slug, 0 external-only category images and 275 active slugged products. Plants has 17 categories, 0 categories without slug, 60 products, no products without slug, and 0 products outside the v5 productType allowlist.
- Direct published-data comparison: v4 and v5 category projections matched for all 54/54 production categories and 17/17 plant categories, with zero differences in IDs, parent IDs, slugs, sort order, product counts, image URLs, translations, alt text or image titles. This validates equivalence for the currently published datasets; future data/schema changes still need regression coverage.
- v5 contains the fields needed by the category navigation and equipment product breadcrumb consumers. Category product GROQ itself remains necessary and is not part of this consolidation.

### Proposed next implementation (not yet approved or performed)

1. Add request-scoped reuse of one `CategoryIndexSeed` promise so the same resolved data serves SSR category/product rendering and the later JSON seed injection. Do not rely solely on cache HIT behavior.
2. Replace `fetchCategoryProducts()` v4 category-tree query with the matching v5 array from that shared seed.
3. Replace `fetchEquipmentProductCategoryTree()` v1 query with the production category array from the same seed.
4. Preserve the product query, category detail query, page output, product ordering and SEO fields.
5. Add tests for request-scoped single fetch, descendant resolution, plant/equipment navigation and equipment product breadcrumbs; then run full SSR/SEO and Preview BG/RU/EN checks.
6. Keep About root-category reuse and category-detail SSR seed as separate lower-priority work.

No GROQ runtime query was changed in this audit. No Sanity documents or schema were changed.


---

## 2026-12-10 — Sanity image remediation started (develop)

- **Owner approval received** for the first develop-only runtime batch: SSR seed image URL normalization and responsive `srcSet` candidate bounds. No approval for Production release.
- Runtime commit: `3c1f4927e0112cc268a8f4a8b6c99920bb4ece3b`.
- Confirmed changes: category-index seed category `imageUrl` and category-product seed `imageUrl`, `mainImageUrl`, `galleryImageUrls` are transformed to width 640 before serialization; no product/gallery records are removed. Responsive candidates now cap at 2× preferred slot width, source width and 1600px.
- Cloudflare Pages Preview check succeeded: `9628da45-3d00-4429-8690-d612f68c92b5` / https://9628da45.florial.pages.dev.
- **CI passed:** full SSR/SEO regression run 48522252580 for runtime commit `3c1f4927e0112cc268a8f4a8b6c99920bb4ece3b`; Blog/Studio validation run 48522818362 for final code/test head `6519a259ad00ea0803613d8b8f534793a7d7f6ab` (651/651 tests, type-check, lint, website and Studio builds).
- **Preview HTML passed:** six category routes (plants/equipment × BG/RU/EN) returned the requested locale; no untransformed Sanity image URL was found. BG seed parsing confirmed all category/product/main/gallery image fields carry width transforms.
- **Still open:** obtain actual image byte sizes from a Network/HAR or another measurement path because browser Resource Timing is blocked by Sanity CDN cross-origin timing policy (TAO); verify sale-variant image switching and filter application beyond panel expansion; obtain fresh complete Production Request Logs after any separately approved release. Preview observed 20 equipment product-card images selecting `w=480` at about 266px rendered width and small category thumbnails selecting `w=160`. The plant sort and pagination controls were exercised. Do not claim CDN savings from URL inspection alone.
- **Still open:** Preview raw HTML/JSON inspection and browser Network/HAR verification in BG/RU/EN; verify no untransformed Sanity URLs remain in category hydration seeds and compare bytes. Measure actual response sizes and CDN savings only with new request logs.
- **Not included in this batch:** category query consolidation, smaller category product projections, cache HIT/MISS instrumentation, large transformed image format/byte investigation, Washingtonia redirect. Production release remains blocked pending separate owner approval.

---

## 2026-12-10 — Sanity data efficiency: read-only source audit and next work

- Owner-selected Request Logs control window: **2026-12-06–2026-12-07 UTC only**. Archive SHA-256: d419ffd2324e6aad4e6dc2c94edc991da150c1fc6fbbd648496c048401a5b624.
- Baseline: 9,878 records / 659.91 MB total response bytes; 2,330 image requests / 603.32 MB; 7,511 apicdn/query calls / 55.29 MB.
- Classification correction: 337 image responses >300 KB are **not all transformed** — 286 transformed / 390.09 MB and 51 untransformed / 66.82 MB. Of 160 responses >1 MB, 142 are transformed and 18 are untransformed.
- The 75 no-w requests total 70.68 MB, are all crawler-attributed (GPTBot 35, Googlebot 27, Reflectionbot 13), and represent 73 unique asset URLs: 42 plants / 31 production. All 73 map to published Sanity imageAsset documents; 72 have document references and one is the hardcoded Florial logo.
- **Confirmed code issue:** functions/_middleware.ts serializes raw Sanity image URLs into florial-category-index-ssr-data and florial-category-products-ssr-data. Live HTML confirms 7/7 largest sampled plant raw assets in the plants category seed and 2/2 sampled equipment assets in the equipment category seed. Exact request-to-route attribution remains unproven because logs lack usable referers.
- Bot UA families account for 1,414 image requests / 547.83 MB (**90.8%** of image bytes). Do not block crawlers as a substitute for image URL/data fixes.
- Live category seed measurements: plants category 60 products / 130,235 chars / 161 image refs; equipment root 275 products / 504,618 chars / 273 image refs. The full product set supports client filters/sorting/pagination; do not remove records without tests. The category-index seed is 66,580 chars and carries 70 category image references.
- Category query overlap: category-tree-v5 2,071 calls total; product-category-tree-v1 648; category-tree-v4 374; **3,093 category-tree/index calls** in the control window. Consolidation is a candidate, not yet implemented.
- Equipment product detail query: 1,252 calls across 336 distinct slugs (max 11 per slug; median 3), not one product repeatedly fetched. Browser product-detail reads add 283 calls / 5.68 MB.
- Cache code uses Cloudflare Cache API match/put and in-flight deduplication. Actual HIT/MISS ratio remains unknown. 141 same-asset/same-transform parameter-order variants across 317 requests are a possible cache-key issue, not a proven saving.
- **Open:** implement/test seed URL normalization; design smaller route-specific category seed and client product projection; prove category-tree query equivalence; capture actual Content-Type/Accept for large PNG responses; measure Preview cache HIT/MISS. No runtime changes or Production release are authorized by this read-only audit; each implementation batch needs explicit scope approval.
- PR #597 remains open and unmerged; this work is documentation-only so far.


## 2026-12-08 — Sanity data efficiency and image delivery (historical baseline; superseded 2026-12-10)

- Portable task specification and cross-chat handoff: [SANITY_DATA_EFFICIENCY_AND_IMAGE_DELIVERY_ROADMAP_2026-12-08.md](../roadmaps/SANITY_DATA_EFFICIENCY_AND_IMAGE_DELIVERY_ROADMAP_2026-12-08.md).
- Owner-selected log analysis window: 2026-12-04–2026-12-07 UTC. 2026-12-01–2026-12-03 are excluded from root-cause attribution because of active project work during those dates.
- Recalculated image baseline: 4,559 requests / 791.46 MB; 116 requests without w/h / 102.00 MB; 360 transformed responses >300 KB / 480.18 MB; 174 transformed responses >1 MB.
- 2026-12-04 contains both pre- and post-PR #592 Production traffic; deployment boundary is 14:52 UTC. It must be split for comparisons.
- **Open:** map all no-size image requests to assets/routes/callers; explain large transformed responses with actual Content-Type/Accept and Network bytes; audit srcset/sizes/preload; inventory GROQ payloads and consumers; detect repeated reads; obtain comparable full UTC-day post-release logs.
- **Evidence discrepancy:** 2026-12-05 documented Production check found 140 Sanity image URL references across seven routes, all transformed. A separate ad-hoc chat scrape appeared to show raw URLs in the plants category SSR seed. No defect is confirmed until the exact same response and parser reproduce the discrepancy.
- No runtime changes are authorized by this roadmap. Each implementation batch and Production release requires separate owner approval. No Sanity/Cloudflare writes were performed.

---

## 2026-12-05 — Sanity image delivery: HTML check complete, byte/log acceptance open

- **Verified:** 7 live Production routes returned HTTP 200. The HTML/DOM snapshots contained 140 Sanity CDN image URL references after deduplication within each page (duplicates across pages remain); every inspected URL included `w`, `fit=max`, `auto=format`, and `q=75`. No nonconforming URL was found in this sample.
- **Not verified:** actual image response bytes, the 300 KB per-image target, whole-site zero-original coverage, or causal CDN savings. HTML URL inspection is not a browser Network capture.
- Sanity usage snapshot 2026-12-05: MTD CDN 44,623; direct API 14. Daily CDN/direct: Dec 1 21,080/0; Dec 2 3,715/1; Dec 3 12,310/9; Dec 4 6,296/4; Dec 5 1,222/0 (partial; last recorded 00:00 UTC). Dec 4 spans both before and after the 2026-12-04 14:52 UTC image deployment. Aggregate usage cannot attribute requests to image URLs or routes.
- **Next required evidence:** upload a fresh Sanity Request Logs `.ndjson.gz` export from Manage → Usage → Request logs. The self-serve export covers up to 7 days ending the day before download (maximum 1 GB; one export per 24 hours). Analyze `body.responseSize`, `body.url`, `body.status`, `attributes.sanity.domain`, and tags to quantify image bytes, transformed/original URL counts and before/after request profile.
- The connected Sanity integration provides aggregate usage only; it does not expose Request Logs download. No runtime code change is justified until the fresh request-level evidence is analyzed.
- No runtime or live-service settings were changed during this read-only check.

---

## 2026-12-04 — Sanity image optimization: remaining acceptance

- Source audit and six-route Production browser spot-check are complete. No remaining public raw Sanity image URL was confirmed in the previously flagged public components. The Studio-only `KitComponentPreview.tsx` 44×44 image remains an intentional owner-approved exception and is not scheduled for modification.
- **Still open:** obtain browser Network evidence with actual response bytes (the Firecrawl session was blocked by TAO for `transferSize` / `encodedBodySize`); compare complete post-release UTC-day Sanity Request Logs against a comparable baseline; verify whether original/unparameterized image requests persist across the complete site; assess actual CDN traffic change. Do not claim the 300 KB target or savings until measured.
- No application code or live service settings were changed by this audit.

---

## 2026-12-04 — TTL live-verification boundary and latest usage checkpoint

- Source/test status is unchanged: `functions/_middleware.ts` uses Cloudflare Cache API `caches.default` with key `/__edge-cache/sanity/{dataset}/category-products-v2/{categoryId}` and stores the response with `Cache-Control: public, max-age=300`. This is code verification, not an elapsed-time live expiry result.
- Cloudflare Workers Observability read-only queries were run for the previous 30 days against `events.workersSubrequests`, `events.workersCacheRequests`, `events.workersInvocations`, `logs.workersLogs` and `logs.traces`. All returned zero event rows for the queried period. Therefore there is currently no usable per-request subrequest/cache hit/miss trace for this Pages project through the connected telemetry surface.
- Sanity project `bxvcy0qs` usage snapshot dated 2026-12-04: month-to-date API CDN Requests 39,477; direct API Requests 14. Daily history for 2026-12-04 currently reports CDN 2,372 / direct API 4. The current UTC day is partial; the counters are aggregate and not attributable to the category seed or a specific route.
- **Conclusion:** a read-only 300-second wait-and-refill experiment cannot be called proven without observing the cache hit/miss or the corresponding Sanity subrequest. No causal API savings are claimed.
- To prove the TTL safely, the next technical step is temporary, Preview-only diagnostic instrumentation (no Production route/configuration change), then remove it after the test. This requires an explicitly scoped code change; it has not been added.
- Production deployment for runtime PR #585 remains independently verified: Pages deployment `da8d7c9d-439f-4ef8-9e2c-919f9c6c1726`, success, exact `main` SHA `89f940859338d9e65bcf7e570e9e07ecc6c37334`.

---

## 2026-12-04 — post-merge CI and Production HTTP/SSR spot-check

- Exact Production merge-SHA CI completed successfully: Blog/Studio validation [run 47329861753](https://github.com/omaraandrey-dev/florial/actions/runs/47329861753) and full SSR/SEO regression [run 47329861563](https://github.com/omaraandrey-dev/florial/actions/runs/47329861563).
- Read-only Firecrawl Production smoke: homepage `/` returned HTTP 200; plants category `/category/rastenia` returned HTTP 200; equipment overview `/category/vsichko-za-polivane` returned HTTP 200; controllers `/category/controllers` returned HTTP 200. The guessed path `/category/kontroleri` returned 404 and is not a valid route; it is not treated as a defect.
- Cloudflare Pages Production deployment was independently verified through the Cloudflare API: deployment `da8d7c9d-439f-4ef8-9e2c-919f9c6c1726`, environment `production`, final deploy stage `success`, created `2026-12-04T11:57:48Z`, source branch `main`, exact commit `89f940859338d9e65bcf7e570e9e07ecc6c37334`; production aliases include `https://florial-bg.com`.
- Production raw HTML contains one `florial-category-products-ssr-data` JSON script on both tested category pages. Parsed payloads: plants — version 1, locale bg, dataset plants, slug rastenia, 17 category IDs, 60 products; controllers — version 1, locale bg, dataset production, slug controllers, 5 category IDs, 24 products. The larger seed is the scoped source dataset; the UI page size remains 20.
- Cloudflare Pages Production deployment was independently verified through the Cloudflare API: deployment `da8d7c9d-439f-4ef8-9e2c-919f9c6c1726`, environment `production`, final deploy stage `success`, created `2026-12-04T11:57:48Z`, source branch `main`, exact commit `89f940859338d9e65bcf7e570e9e07ecc6c37334`; production aliases include `https://florial-bg.com`.
- No Production forms, cart writes, orders or emails were submitted. No Sanity/D1/configuration writes were made.

---

## 2026-12-04 — post-merge verification and remaining acceptance

- PR #585 is merged into Production `main` at `89f940859338d9e65bcf7e570e9e07ecc6c37334`; `develop` was synchronized without force-push (merge commit `2947aa03c4181e380e3dd251cc25534df33432c6`).
- Preview acceptance for category SSR seed is complete for the tested plant/equipment catalogue, pagination, filters, sorting, category-scope navigation, independent search and empty-cart display. Evidence and limitations are recorded in CHANGELOG/CURRENT_STATE.
- Exact-main-SHA Blog/Studio validation [run 47329861753](https://github.com/omaraandrey-dev/florial/actions/runs/47329861753) and full SSR/SEO regression [run 47329861563](https://github.com/omaraandrey-dev/florial/actions/runs/47329861563) completed successfully.
- Read-only Production HTTP/SSR smoke passed for homepage, plants category, equipment overview and controllers category; both category HTML responses contain a valid version-1 SSR seed. Cloudflare Pages deployment `da8d7c9d-439f-4ef8-9e2c-919f9c6c1726` completed successfully from exact `main` SHA `89f940859338d9e65bcf7e570e9e07ecc6c37334`; deployment-record verification is closed.
- **Still pending:** live cache expiry/refill measurement after 300 seconds. The 300-second TTL is verified in source/tests, not by a live elapsed-time experiment. Current read-only tools expose aggregate Sanity metering but not per-request tag logs or Worker Cache API hit/miss events, so a causal TTL expiry/refill observation needs a traceable telemetry path.
- **Still pending:** comparable complete Production UTC-day Sanity API/CDN and Cloudflare Pages Functions measurements, request-tag attribution and any evidence of actual savings. Do not infer savings from the Preview test or aggregate counters.
- Existing broad interactive desktop/mobile QA, SEO social/Rich Results checks, GSC recrawl, Merchant Center/feed, Android/Chrome Push acceptance, CWV baseline and other roadmap items remain open unless separately closed in the unified roadmap.

---

## 2026-12-04 — category SSR product seed (develop; Preview acceptance open)

- PR #587 is merged into `develop` as `6f96516cdd239d89fa483d0d25b84ab321a8cd58`; duplicate PR #586 was closed unmerged. `main` is unchanged.
- Exact-commit Cloudflare Pages Preview deployment succeeded: https://fa52049d.florial.pages.dev (deployment `fa52049d-baa1-416d-a160-182e24643657`). This is not a Production release.
- PR-head Blog/Studio validation [run 47316738875](https://github.com/omaraandrey-dev/florial/actions/runs/47316738875) passed 646/646 tests plus type-check, lint, website build, route manifest, migration checks and Studio type-check/build.
- The failed quick-smoke [run 47316738842](https://github.com/omaraandrey-dev/florial/actions/runs/47316738842) was for duplicate PR #586 targeting `main`; it timed out waiting for an exact Preview check and did not execute HTTP assertions. It is not a failed smoke for PR #587.
- **Open acceptance:** run raw HTTP checks for plant/equipment categories in BG/RU/EN against the exact Preview; verify the seed payload, 20 rendered cards, initial browser request suppression, category-scope navigation, filtering/sorting, search and cart; capture HAR and HTML size. Browser Use was not invoked; this environment could not access the Preview URL directly.
- No Production release, Sanity write, D1 change, Cloudflare configuration/secrets/DNS change or Resend change.

---

## 2026-12-03 — unified roadmap checkpoint (supersedes older status summaries)

- Current cross-workstream status and priority order: [unified roadmap index](../roadmaps/ROADMAP_STATUS_INDEX_2026-11-29.md).
- Sanity project `bxvcy0qs` usage snapshot on 2026-12-03: month-to-date direct API 9; API CDN 35,963. Daily history: 2026-12-01 direct 0 / CDN 21,080; 2026-12-02 direct 1 / CDN 3,715; 2026-12-03 direct 8 / CDN 11,168. The 3 Dec bucket is partial and lastRecorded is 00:00Z. These aggregate counters do not expose request tags/routes or distinguish blocked/failed attempts; do not claim measured savings.
- Still open: capture complete comparable UTC days for Sanity and Cloudflare Production Pages Functions, obtain Request Logs/tag attribution if available, and assess 24–48-hour run rate.
- Still open: broad interactive desktop/mobile QA for mobile Header/menu, plant/equipment catalogue, search, product details, cart and irrigation assistant; record browser/device, console and network outcomes. The earlier limited Preview smoke is not exhaustive.
- Still open: SEO image post-checks (social previews, transparent PNG review, Product/BlogPosting Rich Results); Washingtonia GSC recrawl; original third-party list of 11 excluded URLs remains unavailable. `maslina-3` remains an unmapped 404; do not guess a redirect.
- Still open: Merchant Center account and feed setup; real Android/Chrome Web Push subscription/receipt/click/unsubscribe QA; CWV/Network baseline; targeted image resize Production verification; controller inventory 23/24 reconciliation.
- GitHub open PR snapshot checked 2026-12-04: #585 is merged and closed as the Production release for category SSR seed; it is not a GSC follow-up. The only open PRs returned by the current repository snapshot are #528 and #529, historical/superseded irrigation alternatives; do not merge them without a separate owner decision. Main-branch protection remains a separate governance follow-up and was not changed by this documentation task.
- No Production configuration or application data was changed by this checkpoint.

---

## 2026-12-03 — GSC legacy product URL follow-up (read-only; unresolved source list)

- A later GSC URL Inspection pass and live Production checks confirm that several old “Excluded by noindex” snapshots no longer describe the live pages: `fitting-01311?lang=en`, all checked `kavkazka-ela` locales, `brahea-armata` and `rakat-na-buda` currently return HTTP 200 product content with `index, follow`. Their GSC last-crawl dates remain in November 2026; recrawl is still needed. Do not redirect these valid products.
- `ispanska-ela`, `a44120`, `rain-bird-100-pga-9v` and `tsvetok-bordo` currently show “Submitted and indexed” in GSC.
- `washingtonia` still has the pre-release noindex crawl snapshot from 2026-11-26; Production now redirects it to the current Washingtonia slug. GSC recrawl remains open.
- `maslina-3` is confirmed as a real 404/noindex URL. No exact slug exists in raw Sanity reads of either dataset or in repository search. Multiple different olive products exist; target identity is **NOT KNOWN — do not guess or redirect**.
- The exact third-party list of 11 excluded URLs has not been recovered. Available historical context contains six example URLs from a broader 333-page GSC report plus the separate Rain Bird example; this is not a complete 11-URL list. The GSC connector cannot export the Page indexing issue URL set or request indexing. Obtain the original report/export or continue only with individually supplied URLs.
- Detailed evidence: `docs/audits/2026-12-03-product-slug-redirect-audit.md`. This follow-up was read-only; no Sanity writes, code changes or Production changes.

## 2026-12-03 — product legacy URL redirect (Production released; GSC recrawl open)

- PR #583 is merged into `main` as `2a6b309b0df1d2c095af9c8cd8bd900c29fe2797`; `develop` is fast-forward synchronized and branch comparison is identical (0 ahead / 0 behind).
- Cloudflare Pages Production deployment `ec30449b-be4d-4a86-a4e9-f4a350ea0737` succeeded from the exact merge commit.
- Production HTTP/HTML checks confirm old Washingtonia URL resolves to the current slug for BG/RU/EN, preserving `lang` and additional query parameters; destination is index/follow with self-canonical. Unknown product remains 404/noindex.
- GSC inspection still shows old crawl snapshots: Washingtonia last crawled 2026-11-26; Brahea 2026-11-24; Buddha's hand 2026-11-23. This inspection data did not refresh immediately after deployment. Request/monitor recrawl through Search Console; the current GSC connector exposes URL inspection but no request-indexing action.
- `maslina-3` remains unresolved and unmapped: no exact active Sanity slug match was found, and several distinct olive products exist. Do not guess its target; seek historical GSC/sitemap/product records if it remains important.
- The initial third-party report's full set of 11 exclusions has not been individually reconciled. The audit matched 241 GSC product URLs against 335 active published product slugs and identified only two unmatched paths (`maslina-3`, `tsvetok-bordo`); GSC inspection showed `tsvetok-bordo` indexed. Further work is needed only for any remaining specifically identified URLs.
- Audit: `docs/audits/2026-12-03-product-slug-redirect-audit.md`.


---

## 2026-12-03 — targeted UI image resizing (implementation pending release verification)

- The two identified UI call sites have been updated on `develop`: Irrigation Assistant thumbnail 160 px; ValveServiceCrosslink image 640 px. Regression assertions were added.
- Still required after approved integration/release: verify the deployed HTML/DOM image URLs include the expected Sanity transforms and capture the actual response sizes/transfer bytes for ValveServiceCrosslink.
- The previously observed 21 requests / approximately 6.1 MB is historical evidence only; it is not yet confirmed whether it came from the current deployment, cache state, or the exact original asset response.
- Keep the static OG/logo fallback unchanged unless a separate measured issue justifies revisiting it. No Production deployment or measured savings are claimed by this develop change.

## 2026-12-03 — SEO image optimization (Production release complete; post-release checks open)

- PR [#580](https://github.com/omaraandrey-dev/florial/pull/580) is merged into `main` as `5f47cc12c763469026112b44852353ac7c397c23`; Cloudflare Pages Production deployment `f6cf77e1-47da-4e75-996d-3547ae88bed3` succeeded from that exact commit.
- Exact merge-SHA Blog/Studio validation [run 47088631126](https://github.com/omaraandrey-dev/florial/actions/runs/47088631126) passed all checks, including 635/635 tests, type-check, lint, website build, route manifest, read-only migration dry-run and Studio type-check/build.
- Exact Production SSR/SEO regression [run 47088631173](https://github.com/omaraandrey-dev/florial/actions/runs/47088631173) and Preview regression [run 47088314012](https://github.com/omaraandrey-dev/florial/actions/runs/47088314012) passed across BG/RU/EN route groups. The implementation/release acceptance gates for code, build, Preview and Production smoke are resolved.
- Remaining post-release checks: validate OG/Twitter previews in Facebook, Telegram, Viber and WhatsApp; inspect transparent PNG assets because fixed JPG conversion can remove alpha; validate Product/BlogPosting structured data with Google Rich Results / Schema Markup Validator.
- After release, compare complete UTC-day Sanity image request counts/bytes with the prior baseline and obtain request-level attribution if available. The previously observed original-image traffic is a theoretical opportunity, not measured savings.
- No Sanity content/schema, Manager upload limits, D1, Cloudflare settings/secrets, DNS or Resend changes were made.

---



## 2026-12-03 — final branch reconciliation and CI-noise remediation (RESOLVED)

- PR [#577](https://github.com/omaraandrey-dev/florial/pull/577) is merged into `main` as `2bc4342308b275d444e9b372978c95c56e63cb1b`; the pre-closeout `develop` synchronization point was `d37b77c2785620b336a36de7a9ff30140ab4d602`. The documentation closeout that follows is a five-file, docs-only update on `develop` for the final integration PR.
- At the pre-closeout live compare, `develop` was 15 commits ahead / 0 behind with an empty file diff. The ahead count was retained commit history after the squash-merge/synchronization, not unmerged source changes. The five-file documentation closeout below is the only intended diff for the final integration PR.
- The commit-aware CI gate is implemented and accepted. Exact merge-SHA validation passed (Blog/Studio run 47073687988; full SSR/SEO run 47073687973). Dedicated docs-only synchronize checks passed (runs 47073392563 and 47073392631), with the heavy validation jobs correctly skipped.
- Cloudflare Pages skipped the CI/docs-only merge commit by existing `path_config`; no Production build was required. The last successful Production deployment remains the PR #576 deployment from `235e935859b976478d4252f5228019021ef5fea6`.
- No runtime code, Sanity data/schema, D1, Production configuration, secrets, DNS or Resend settings changed in PR #577. PRs #528 and #529 are old independent irrigation proposals and were not included or modified.

### Still open — Sanity measurement
- Collect comparable complete UTC-day Sanity direct API and API CDN usage for the owner-selected 2–3 December window, plus request-level attribution if an export becomes available.
- Distinguish successful, blocked and failed direct API requests. Aggregate counters alone do not prove request savings or causality.

### Still open — interactive browser QA
- Broad desktop/mobile interaction checks for catalogue, search, product details, cart and irrigation assistant remain incomplete. Raw HTTP SSR/SEO tests and the limited Preview smoke do not replace this coverage.
- Do not spend unavailable Browser Use credits or request a top-up without owner approval.

### Still open — repository governance
- GitHub branch-protection/ruleset requirements remain unconfirmed because the connected integration could not read the settings. An authorized administrator must verify required protections and checks in GitHub Settings.


---

## 2026-12-01 — post-PR #576 release: remaining questions and acceptance gates

### Sanity API / Cloudflare measurement (OPEN; planned 2–3 December)
- What are the comparable full-UTC-day Sanity direct API Requests and API CDN Requests after PR #576 Production deployment?
- Can we obtain Sanity Request Logs through an available export/UI and confirm the deployed request tags, routes, datasets, status classes and blocked attempts? The currently connected Sanity tools expose aggregate usage counters only; tag attribution is **not verified**.
- What is the Production Pages Functions requests/subrequests profile over the same complete UTC days, excluding Preview and test traffic?
- Do not report percentage savings or causal attribution from aggregate totals alone. The 2026-12-01 snapshot (0 direct / 9,839 CDN) is a metered aggregate, not proof of zero attempted direct requests.
- Existing comparable baseline: 2026-11-30 full UTC Production Pages Functions = 3,532 requests / 7,119 subrequests / 0 errors. This is pre-PR-#576 and not a before/after result.

### Browser functional QA (OPEN)
- Extend the limited Preview smoke (hydration, menu/category navigation and BG/RU/EN language switching) to mobile Header/menu, equipment and plant catalogues, search, product detail, cart and irrigation assistant.
- Capture browser/device, console errors and observed interaction results. The previous smoke did not capture console errors and is not exhaustive QA.

### Monitoring (OPEN)
- Request-tag attribution has not been verified in Sanity Request Logs.
- Automated monitoring/alerts and a monitoring owner/cadence/failure policy are not configured. Reassess only after measured request profile and review of existing Cloudflare capabilities; no Production bindings/settings changes without explicit approval.

### Release status
- PR #576 is merged; exact Production deployment from `235e935859b976478d4252f5228019021ef5fea6` succeeded. Older entries below that say merge approval/release is pending are historical and superseded by this status.

---

## 2026-12-01 — PR #576 interactive Preview smoke completed

- A read-only interactive browser session was completed against Preview `https://71c192b7.florial.pages.dev` (not Production). The page hydrated and rendered its Header and main content; the irrigation controllers category rendered with its category navigation.
- The visible language selector changed the category page to Russian and back to English. Confirmed Russian URL `/category/controllers?lang=ru`, document language `ru`, H1 `Контроллеры и программаторы для автоматического полива`; confirmed English URL `/category/controllers?lang=en`, document language `en`, H1 `Controllers and Programmers for Automatic Irrigation`.
- The interactive run also navigated from the homepage/menu to the irrigation controllers category. No forms were submitted and no cart/order data was changed. One automated menu interaction was reported as intercepted by an overlay and required a programmatic click workaround; treat this as an automation caveat requiring owner-side mobile menu spot-check, not as a confirmed user-facing defect.
- Browser console errors were **not captured** by the browser session; do not claim a clean console. Hydration and visible interaction smoke passed, but this is not exhaustive device/browser QA.
- Browser Use's separate integration remains credit-blocked; the interactive check above used the available Firecrawl browser session. Sanity request-level attribution remains unavailable from the current connector, so actual request savings are still unmeasured.

---

## 2026-12-01 — PR #576 exact-head CI and Preview HTTP verification

- Current `develop` HEAD at verification start: `de1f60eb670d751b7ab56c95179b1aeb781e78dd`; Production `main`: `77d1789da91887a7b6329692041d0f08fae6d1af`. PR [#576](https://github.com/omaraandrey-dev/florial/pull/576) remains open, Ready for review, mergeable, 86 commits ahead / 0 behind; no merge or Production release.
- Exact-HEAD GitHub Actions: validation [46655404838](https://github.com/omaraandrey-dev/florial/actions/runs/46655404838) **success**; full SSR/SEO regression [46655404821](https://github.com/omaraandrey-dev/florial/actions/runs/46655404821) **success**; quick smoke [46655404867](https://github.com/omaraandrey-dev/florial/actions/runs/46655404867) skipped by the configured Draft-only condition for a Ready PR.
- Runtime-bearing Preview [https://71c192b7.florial.pages.dev](https://71c192b7.florial.pages.dev) is confirmed deployed successfully from `6f385719c2fd629b75b90d235925a785e11babd7`; deployment ID `71c192b7-35bc-4c8d-867d-d48890f6d3cb`. Read-only HTTP checks returned 200 for BG homepage/category/About, RU and EN homepage/About/category routes. Locales are query-based (`?lang=ru` / `?lang=en`), not path prefixes.
- Raw HTML inspection confirmed static Header logo identity, no `florial-header-ssr-data`, homepage combined seed on homepage, and `florial-category-index-ssr-data` on category pages with only `language`, `equipmentCategories`, `plantCategories`. No interactive browser/hydration QA was performed; Browser Use previously returned `insufficient_credits`.
- A separate Pages deployment for documentation-only HEAD `de1f60eb670d751b7ab56c95179b1aeb781e78dd` (ID `81afe631-af41-450e-a4d4-7d40ff5a9b69`) is **skipped** with `skip_reason=path_config`; it is not a failed build and the runtime-bearing Preview above remains the tested deployment.
- Sanity Request Logs/request attribution are not exposed by the currently available Sanity connector actions; only aggregate usage counters are available. Measured API savings therefore remain unproven until request-level attribution and an approved Production release.
- No application source/tests, Sanity documents/schema, D1, Cloudflare settings/secrets, DNS, Resend or Production resources were changed. This update is documentation-only. Release gate remains explicit owner approval for `develop → main`.

---

## 2026-12-01 — Cloudflare Pages Functions baseline captured (read-only)

- Cloudflare GraphQL Analytics dataset `pagesFunctionsInvocationsAdaptiveGroups` is available for this account and returned daily Pages Functions metrics. This is separate from Sanity's metered usage counters.
- Full UTC day 2026-11-30, Production script `pages-worker--21633031-production`: 3,532 requests; 7,119 subrequests; 0 errors.
- Full UTC day 2026-11-30, Preview script: 14,871 requests; 24,215 subrequests; 0 errors (14,860 + 11 requests; 24,203 + 12 subrequests, split by success/clientDisconnected).
- Full UTC day 2026-11-29, Production: 2,692 requests; 5,151 subrequests; 0 errors (2,690 + 2; 5,150 + 1).
- Full UTC day 2026-11-28, Production: 7,520 requests; 12,649 subrequests; 0 errors.
- 2026-12-01 is partial at query time: Production 1,959 requests / 3,692 subrequests; Preview 21,334 requests / 34,898 subrequests. Do not compare a partial day with full days or attribute the Nov 30–Dec 1 changes to PR #576, which is not in Production.
- The full-day 2026-11-30 Production figures are a pre-PR-#576 reference point, not a causal before/after proof. Continue collecting full UTC days after any approved release and compare like-for-like periods.
- Source query grouped by date, Pages script, invocation status and usage model; no Cloudflare settings or resources were modified.

---

## 2026-12-01 — Sanity usage snapshot after monthly reset (aggregate only)

- Project `bxvcy0qs`, month-to-date snapshot: direct API requests 0; API CDN requests 9,839. Daily history: 2026-11-27 39,074 / 17,246; 2026-11-28 1 / 70,897; 2026-11-29 0 / 14,936; 2026-11-30 1 / 13,680; 2026-12-01 0 / 9,839 (direct / CDN).
- These are metered aggregate totals. They do not expose query tags/routes, do not prove absence of blocked attempts, and cannot establish causal savings. Sanity Request Logs / request attribution remain outstanding.

---

## 2026-12-01 — PR #576 release-gate work resumed

- Current repository state checked live: `develop` HEAD `e0b13d4108f85a4072287ea60b63dbf87151a679`; Production `main` HEAD `77d1789da91887a7b6329692041d0f08fae6d1af`. PR [#576](https://github.com/omaraandrey-dev/florial/pull/576) is open, Ready for review, mergeable, base `main`, head `develop`; no merge or Production release performed.
- The current PR HEAD's `validate` run [46653144647](https://github.com/omaraandrey-dev/florial/actions/runs/46653144647) and `full-regression` run [46653144635](https://github.com/omaraandrey-dev/florial/actions/runs/46653144635) both completed successfully. The Ready-PR `quick-smoke` job was skipped by the configured Draft-only condition.
- The full PR diff (16 files) was re-read. It contains the Header static brand identity, category-index SSR route scoping, regression tests, the focused smoke runner/workflow changes and documentation. No new code changes were made in this checkpoint.
- Cloudflare Pages API confirms the successful Preview deployment `71c192b7` was built from runtime-bearing source commit `6f385719c2fd629b75b90d235925a785e11babd7`. A newer Preview deployment `5c05e8ac` for the documentation-only HEAD `e0b13d4108f85a4072287ea60b63dbf87151a679` is queued and has not completed.
- Interactive Browser Use QA was attempted read-only against the deployment-specific Preview but the Browser Use service returned `insufficient_credits`; no browser interaction was performed. Raw HTTP/SSR CI is not a substitute for this QA. Continue when Browser Use credits are available.
- Sanity usage snapshot for 2026-12-01 reports month-to-date `apirequests=0`, `apicdnrequests=9839`; daily history: Nov 27 39,074 direct / 17,246 CDN; Nov 28 1 / 70,897; Nov 29 0 / 14,936; Nov 30 1 / 13,680; Dec 1 0 / 9,839. These are aggregate metered counters only. They do not attribute requests to routes/tags or prove blocked attempts/savings; Request Logs/attribution are still required.
- **Release gate remains open:** explicit owner approval is required before merging `develop → main` and releasing Production. Do not merge automatically merely because CI is green. No Sanity writes, D1 changes, Cloudflare settings/secrets, DNS, Resend or Production actions were made.

---

## 2026-12-01 — PR #576 final source audit and validation after logo ALT correction

- PR [#576](https://github.com/omaraandrey-dev/florial/pull/576) remains Ready for review, open and mergeable; it has not been merged. Production release still requires explicit owner approval.
- Final source-bearing revision: `6f385719c2fd629b75b90d235925a785e11babd7` (localized logo ALT correction); final checked PR branch checkpoint: `db1b0b46c9dbccafa8ce44a0d124d3e29364f470`. At this checkpoint `develop` was 80 commits ahead of `main`, 0 behind; the PR diff contained 16 files.
- Exact-head validation [run 46652563489](https://github.com/omaraandrey-dev/florial/actions/runs/46652563489) passed: 625/625 tests, application/Pages Functions type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and Studio build.
- Exact-head full SSR/SEO regression [run 46652563693](https://github.com/omaraandrey-dev/florial/actions/runs/46652563693) passed against deployment-specific Preview `https://71c192b7.florial.pages.dev`, built from runtime-bearing revision `6f385719c2fd629b75b90d235925a785e11babd7`. It covered all route groups and locales; the 21-request category-index boundary smoke passed across seven route classes in BG/RU/EN.
- The Ready-PR quick smoke [run 46652563633](https://github.com/omaraandrey-dev/florial/actions/runs/46652563633) was skipped by the configured Draft-only condition; this is expected, not a failure.
- Final diff review confirmed: Header identity is static; Content Lake queries for site name/logo metadata are removed; the logo image remains on Sanity CDN; category-index data is route-scoped; equipment `production` and plants `plants` remain separate Sanity dataset queries; static menu links are preserved. Logo ALT is localized in BG/RU/EN and does not repeat the brand name.
- Still open: interactive browser/hydration QA; measured Sanity API savings after an approved Production release using Request Logs/usage attribution; explicit owner approval for merge and Production release. No Sanity writes, D1 changes, Cloudflare settings/secrets, DNS, Resend or Production actions were performed.

---

## 2026-12-01 — PR #576 final release-gate checkpoint

- PR [#576](https://github.com/omaraandrey-dev/florial/pull/576) is Ready for review, open, unmerged and reported mergeable. No Production merge/deployment has occurred.
- Exact validation checkpoint HEAD: a00cf4e750a3370c9612313b542d4b3ef37e7928. Production main is 76 commits behind develop and is an ancestor (0 commits ahead of develop).
- Exact-head validation [run 46651706550](https://github.com/omaraandrey-dev/florial/actions/runs/46651706550) passed: 624/624 tests, application/Pages Functions type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and Studio build.
- Exact-head full SSR/SEO regression [run 46651706276](https://github.com/omaraandrey-dev/florial/actions/runs/46651706276) passed against deployment-specific Preview https://05ff1c9b.florial.pages.dev, built from runtime-bearing revision 18a3246f8d5ffb68e538ec559278c97adaa3297a. It covered homepage, services and 25 service details, blog and 19 articles, 60 plants/17 plant categories, 54 equipment categories/275 products, contacts, About, robots, 1,384 sitemap URLs and noindex routes in BG/RU/EN.
- The same full regression passed the focused category-index boundary smoke: 21 HTTP requests across seven route classes in BG/RU/EN. Category/product/About receive the category-index seed; homepage/services/blog/contacts do not.
- Quick-smoke run [46651706192](https://github.com/omaraandrey-dev/florial/actions/runs/46651706192) was skipped because the PR is Ready rather than Draft; this is expected under the two-tier workflow.
- The PR changes 16 files. Header brand name and localized logo metadata are static; the logo image itself remains on Sanity CDN. Header no longer queries Content Lake for site name/logo metadata. Category-index SSR data is route-scoped; page-specific catalogue and service data remain available where consumed.
- No Sanity writes, D1 changes, Cloudflare settings/secrets, DNS, Resend or Production changes were made.
- Still open: interactive browser/hydration QA (do not spend Browser Use credits without owner approval); measured Sanity API savings (measure only after an approved Production release using Request Logs/usage attribution); explicit owner approval for develop → main merge and Production release. No merge or Production deployment is authorized by this checkpoint.

---


## 2026-12-01 — Header identity and category-index separation

- **IMPLEMENTED ON develop / PR #576 — pending full release gate:** Header brand identity is static and no longer reads siteSettings/logo from Sanity Content Lake. The official image itself remains a Sanity CDN asset request.
- **IMPLEMENTED:** category-index SSR payload is route-scoped to About, category and product pages. Homepage uses its combined homepage seed; contacts, services and blog do not receive category-index data. About is intentionally included because AboutPage reads category images.
- **RESOLVED — validation:** PR integration run [46643743016](https://github.com/omaraandrey-dev/florial/actions/runs/46643743016) passed 624/624 tests, app/Pages type-check, lint, website build, route manifest, read-only migration dry-run, Studio type-check and build.
- **RESOLVED — focused and full SSR:** current-head quick smoke [46633545205](https://github.com/omaraandrey-dev/florial/actions/runs/46633545205) passed the category-index seed test; full SSR/SEO [46643742756](https://github.com/omaraandrey-dev/florial/actions/runs/46643742756) passed against the exact Preview across BG/RU/EN route groups.
- **OPEN — Production release:** PR #576 is Ready for review and mergeable but remains unmerged. Obtain explicit owner approval before merging develop into main or deploying to Production.
- **DOCUMENTATION AUDIT:** validated code/test head `9ff7313a719075e1c9f24904090e274fe08a9c1b` is followed by 10 documentation-only commits. GitHub compare to checkpoint develop HEAD `97510d8c3bf5e34f144dc12496536833a4964b96` shows changes in exactly four shared documents and no source/test changes. At that checkpoint, `main` `77d1789da91887a7b6329692041d0f08fae6d1af` was an ancestor of `develop`.
- **OPEN — Sanity usage attribution:** actual request reduction is not measured. After any approved Production release, collect fresh Request Logs/usage attribution; do not infer savings from payload contents or HTTP smoke counts.
- **OPEN — interactive QA:** browser hydration/menu/navigation interaction checks remain unperformed; raw HTTP SSR regression does not replace browser QA. Do not spend Browser Use credits without owner approval.
- No Sanity writes, D1 changes, Cloudflare settings/secrets, DNS or Resend actions were performed.

---

## 2026-12-01 — develop/main reconciliation completed

- Reconciled Production `main` into the permanent `develop` branch with a two-parent merge commit: `1ad090806b36aface4b61e118d5ea1e8d96273a4`.
- Merge parents: previous `develop` `63793bf90841cad525bcab9192f63caa6c1b7e0e`; Production `main` `77d1789da91887a7b6329692041d0f08fae6d1af`. GitHub compare after synchronization: `develop` ahead 25 / behind 0; `main` is an ancestor of `develop`.
- Recovery ref preserved: `backup/develop-pre-reconciliation-2026-12-01` at the pre-sync develop SHA. No force-push, reset, rebase or history rewrite.
- Conflict resolution: use the final Production `src/App.tsx` and `src/components/Header.tsx` as the authoritative implementation; this preserves `shellServices` for About/Home page cards while keeping the static Header independent of Sanity category/service menu arrays. The develop-only static-navigation regression test was retained and adapted to the final `*_MENU_ITEMS` implementation.
- PR #575 closed as merged by the two-parent synchronization commit. Superseded Draft PR #572 closed without merging; its regression test remains in `develop`.
- Exact reconciliation validation: GitHub Actions run [46627787867](https://github.com/omaraandrey-dev/florial/actions/runs/46627787867) succeeded — 625/625 tests, app/Pages type-check, lint, website build, route manifest, read-only migration dry-run, Studio type-check and build.
- Cloudflare Pages Preview deployment `8e16aa86-b085-47ad-b205-6471876cb35c` succeeded from exact develop merge SHA; URL: https://8e16aa86.florial.pages.dev. This confirms build/deploy, not interactive browser QA or full raw-HTTP SSR regression.
- Cloudflare Pages project read-only configuration confirms Production branch `main` and Preview branch include `develop`. Production configuration was not changed.
- GitHub branch-protection endpoint returned 403 for this integration; repository rulesets endpoint returned an empty list. Effective branch protection settings therefore remain **NOT CONFIRMED** and must be checked by an authorized repository administrator in GitHub Settings.
- No Production `main` changes, Sanity writes, D1 changes, Cloudflare settings/secrets changes, DNS or Resend actions occurred.

---

## 2026-12-01 — Header static navigation release

- **RESOLVED:** fixed localized plants, irrigation equipment and services menus implemented and merged via PR #573.
- **RESOLVED:** exact-head CI run `46621304565` passed (622/622 tests, app/Pages type-check, lint, website build, route manifest, read-only migration dry-run and Studio type-check/build).
- **RESOLVED:** Cloudflare Pages Production deployment `b16498f9-ea2a-46ad-aea6-02ae659f80ab` succeeded from merge commit `b74062ca371ac681297f52148016fa6391d3f7a6`.
- **RESOLVED — branch reconciliation:** `develop` contains Production `main` through two-parent merge `1ad090806b36aface4b61e118d5ea1e8d96273a4`; compare at sync was 25 ahead / 0 behind. Previous develop history is preserved, Production Header/App implementation is authoritative, and the develop-only static-navigation test is retained/adapted. Recovery ref: `backup/develop-pre-reconciliation-2026-12-01`.
- **OPEN — GitHub branch protection:** the integration could not read branch-protection settings (403); repository rulesets query returned an empty list. An authorized repository administrator must verify main/develop protection and required checks in GitHub Settings.
- **OPEN — interactive QA:** hydration and menu interaction checks across desktop/mobile were not performed. Browser Use credits were not used. The Production homepage HTML rendered; specialist route URLs are present in App routing and sitemap, but the web crawler could not independently open those pages.
- No Sanity document/schema writes, D1 changes, Cloudflare settings/secrets, DNS or Resend actions were performed.

---

## 2026-12-01 — Header static navigation implementation

- **IMPLEMENTED ON FEATURE BRANCH — pending CI/review:** fixed BG/RU/EN menu lists for plants, irrigation equipment and services.
- Static plant list mirrors all currently published non-root plant categories; static equipment list mirrors the 10 current direct children of the all-irrigation category. New Sanity categories will not appear in Header automatically.
- Service links target the existing specialist direction routes and the existing delivery page.
- **Still required:** exact-head CI, PR review, merge to `main`, Production deployment verification and branch synchronization.
- No Sanity data/schema, D1, Cloudflare settings/secrets, DNS or Resend changes are part of this work.

---

## 2026-12-01 — release completed; remaining verification items

- **RESOLVED:** owner instructed completion of final PR review, Production merge and documentation closeout.
- **RESOLVED:** PR #568 merged into `main` as `e7a89563e2c44f5335eb694d960d557320e3fe9d`.
- **RESOLVED:** Cloudflare Pages Production deployment `fb6a8b35-1518-4158-a9cf-d8bf9ce38353` succeeded from that exact SHA; build and deploy stages passed.
- **RESOLVED:** `develop` fast-forward synchronized to the new `main` HEAD.
- **PASSED:** exact pre-merge develop head validation `46441944813` and full SSR/SEO `46441945079`; Ready-PR quick smoke skipped by design (`46441944850`), earlier Draft quick smoke passed (`46417665295`).
- **OPEN — Sanity measurement:** obtain post-reset Request Logs or another authoritative export that distinguishes successful, blocked and failed direct API requests and allows request-tag/route attribution. Do not infer savings from HTTP smoke counts or aggregate CDN counters alone.
- **OPEN — interactive QA:** hydration, navigation, catalogue/search, product details, cart and irrigation-assistant browser interactions have not been verified. Do not spend Browser Use credits without owner approval.
- No Sanity writes, D1 changes, Cloudflare configuration/secrets, DNS or Resend actions were performed during release.

---

## 2026-11-30 — current open items after branch synchronization

- **RESOLVED:** `develop` synchronized with Production `main` at merge commit `cae0b5a8927d193210aa254e0a6bf09f526e172c`; GitHub compare is 94 ahead / 0 behind.
- **PASSED:** exact merge-head `validate` run `46428652500`, full SSR/SEO run `46428652502`, and Cloudflare Pages Preview check.
- **EXPECTED SKIP:** quick-smoke run `46428652275` skipped because PR #568 is Ready, not Draft. Prior Draft smoke `46417665295` passed. No Production fallback was used.
- **OPEN — release approval:** PR [#568](https://github.com/omaraandrey-dev/florial/pull/568) remains open, Ready and mergeable, but unmerged. Explicit owner approval is required before `develop → main` and Production release.
- **OPEN — Sanity measurement:** obtain post-reset Request Logs and attribute successful/blocked/failed direct API requests by request tag and route. No usage reduction is claimed yet.
- **OPEN — browser QA:** interactive hydration/navigation/catalogue/search/product/cart checks remain unperformed. Do not spend Browser Use credits without owner approval.
- No Sanity writes, D1 changes, Cloudflare configuration/secrets changes, DNS changes or Resend actions occurred during synchronization.

---

## 2026-11-30 — latest checkpoint: CI and Preview RESOLVED; usage attribution, browser QA and release approval OPEN

## 2026-11-30 — CI two-tier SSR validation — implementation in progress

- Implemented Draft-PR quick smoke and Ready-PR full regression gating on develop; see [two-tier SSR validation policy](../operations/GITHUB_ACTIONS_TWO_TIER_SSR_2026-11-30.md).
- **OPEN — exact workflow validation:** confirm the current Draft PR quick smoke succeeds against the Preview tied to its latest runtime-bearing SHA.
- **OPEN — release-gate validation:** convert PR #568 to Ready only after quick smoke passes, then confirm full regression succeeds on the exact current PR head. Confirm a later synchronize on a Ready PR would trigger full regression.
- **OPEN — Production release:** merge only after exact-head checks pass; verify the resulting Pages Production deployment and raw HTTP regression. No API/Functions savings are measured by request-count estimates alone.

- Main HEAD 7587431a9b03a1e443fdfb725201014a6fc63938 remains an ancestor of develop.
- At the documentation-closeout checkpoint before this update, develop was 614c8c5036f5bb865b32941ae22f1f7e50733f43 (ahead 68 / behind 0 versus main). A comparison from the validated code/test head e33599b66c4b69816e189acdc3b50fffe68d0c50 confirms the 12 intervening commits changed documentation files only; no source or test files changed. This closeout adds further documentation-only commits, so query GitHub for the live HEAD.
- The validated code/test head e33599b66c4b69816e189acdc3b50fffe68d0c50 passed runs 46410937076 and 46410937018.
- Delivery tariff CDN Preview deployment 839b9b2f-7fe4-4215-b7fb-540a6680971c succeeded. PR #568 remains Draft/open; no Production release.
- Sanity usage snapshot 2026-11-30: direct API 253,868 / 250,000; API CDN 147,482 / 1,000,000. Direct API zero counts after quota exhaustion are not proof that no calls were attempted.
- **OPEN:** obtain fresh Request Logs after the 2026-12-01 reset and attribute successful/blocked/failed requests; connected Sanity tools currently expose Usage API snapshots/history, not Request Logs export.
- **OPEN:** interactive browser/hydration QA. Do not spend Browser Use credits or request a top-up without owner approval.
- **PENDING:** explicit owner approval before merging PR #568 or releasing the tariff CDN change to Production.

---
## 2026-11-30 — branch synchronization and SSR/Preview validation — RESOLVED; usage attribution OPEN

- `develop` includes Production `main` through merge commit `2bd63860471c63b83d98f63d1927e1d24b517823`; main HEAD `7587431a9b03a1e443fdfb725201014a6fc63938` is an ancestor. At validation checkpoint, GitHub compare: develop ahead 56, behind 0.
- The merge preserved the exact prior develop tree and did not change runtime code, tests, Sanity, D1, Cloudflare settings or Production.
- **RESOLVED — stale CI assertions:** corrected `tests/homepage-ssr-seed.test.mjs` and `tests/sanity-header-ssr-seed.test.mjs` to distinguish homepage BlogSection seed reuse from the Header props. Exact-head validation run `46410937076` passed 620/620 tests, application/Pages type-check, lint, website build, Pages route manifest, read-only dry-run and Studio type-check/build. Exact-head full SSR/SEO run `46410937018` passed.
- **RESOLVED — delivery tariff CDN code/Preview validation:** implementation on `develop` passed the regression suite and Preview raw-HTTP SSR/SEO run against deployment `839b9b2f-7fe4-4215-b7fb-540a6680971c` (`https://839b9b2f.florial.pages.dev`), built from `d2fb95a1a63dde9ad14941849713d0adc12c159d`. Checkout/order validation stays Live. PR #568 is Draft; no Production release has occurred.

---

## 2026-11-30 — Delivery tariff CDN decision — RESOLVED

- **OWNER DECISION:** Delivery tariffs change approximately once a year or less often. A short Sanity API CDN cache propagation delay is acceptable.
- **IMPLEMENTED ON DEVELOP:** `src/pages/IrrigationSupportPage.tsx` now uses the published `sanityClient` instead of `sanityLiveClient`; query tag `browser.delivery.zones` and all UI behavior remain unchanged.
- **REGRESSION:** `tests/sanity-live-api-tagging.test.mjs` now expects only authenticated Manager category reads among the remaining direct browser SDK callsites and explicitly guards the delivery page's CDN client/tag.
- **UNCHANGED:** checkout/order validation in `functions/api/orders.ts` remains Live API and authoritative. No Sanity writes, D1 changes, Cloudflare configuration changes or Production release.
- **RESOLVED:** exact-head CI and Preview/raw-HTTP validation; see run IDs `46410937076` and `46410937018` above.
- **OPEN — Sanity usage attribution:** collect Request Logs after the 2026-12-01 quota reset and separate successful/blocked direct API requests from API-CDN requests. Do not claim measured savings from code or Preview alone.
- **OPEN — interactive browser QA:** hydration, navigation, search, product and cart interactions remain unverified; raw HTTP regression is not browser QA.
- **PENDING:** owner-approved Production release decision. No measured savings are claimed before fresh Sanity logs/usage evidence.

---

## 2026-11-29 — Portfolio menu blog-seed removal

- **IMPLEMENTED IN DEVELOP:** Header Portfolio now has five fixed localized links (all blog articles first, then landscape project, irrigation system cost, palms, olives); no Header client-side blog fetch or SSR blog-post seed remains.
- **CODE SCOPE:** removed the nested blogPost projection from the combined non-homepage Header GROQ query and bumped Cache API namespace to shell-v4. Homepage BlogSection and blog index/article reads remain unchanged.
- **IMPORTANT:** this removes a nested projection, not a standalone Sanity API request. The shared Header seed still makes two CDN calls (production + plants); request-count reduction is not claimed.
- **RESOLVED — CI/Preview:** Blog/Studio validation run `46275219030` passed (620/620 tests, application/Pages type-check, lint, website build, Studio type-check/build); full SSR/SEO regression run `46275219071` passed against Preview `https://60d7bb2b.florial.pages.dev` for BG/RU/EN and public route groups.
- **MEASURED — Header seed JSON only:** BG 119,015 bytes (−865 / −0.72% vs prior Preview), RU 119,015 (−846 / −0.71%), EN 119,015 (−692 / −0.58%). This does not reduce Sanity API request count because the removed projection was part of the existing combined query.
- **OPEN:** Sanity live read-only query remains blocked by monthly API Requests quota; after the 2026-12-01 reset, verify usage attribution. Interactive browser/hydration QA remains unperformed. No Production release or Sanity write was made.

---

## 2026-11-29 — regular Header seed optimization

- **RESOLVED — implementation, live Preview and payload measurement:** service ALT fields removed from SSR/fallback; regular Header blog entries reduced to ID/slug/localized title. Cache namespace bumped from shell-v2 to shell-v3 after Preview was observed serving the old cached projection. Live Preview b8f3eb48 confirms the removed fields are absent.
- **MEASURED:** BG Header seed JSON fell from Production baseline 130,735 bytes to Preview 119,880 bytes (−10,855 bytes / 8.30%). RU 119,861; EN 119,707. GROQ query count is unchanged.
- **RESOLVED — exact-head CI:** PR head 2e15b7458cede8b25e79343d6bc510d541e2b804; Blog/Studio run 46269769639 success (620/620); full SSR/SEO run 46269769777 success against Preview https://b8f3eb48.florial.pages.dev.
- **OPEN — Sanity usage attribution:** collect Request Logs after the 2026-12-01 reset; separate direct API, blocked direct API and CDN requests. Payload reduction alone does not prove fewer requests.
- **OPEN — interactive browser QA:** hydration, navigation, search, product and cart interactions remain unverified. Browser Use could not start because the connected project has insufficient credits; no top-up was requested. Raw HTTP smoke is not a substitute.
- **UNCHANGED:** homepage latestPosts, category projections and productCount, Header UI, Sanity documents/schema, Production and Cloudflare settings/secrets. PR #566 remains Draft; no merge.

---

## 2026-11-29 — unified roadmap and owner-confirmed address roles

- The current cross-workstream status is consolidated in [ROADMAP_STATUS_INDEX_2026-11-29.md](../roadmaps/ROADMAP_STATUS_INDEX_2026-11-29.md). It supersedes the 23 Nov dated index as the current handoff; older records remain historical.
- **RESOLVED — address distinction:** Nessebar garden centre = Han Krum St, 8230 Nessebar (near Janet); registered company address = Cherno More St №28, Nessebar. Both are correct. Ravda is a separate active garden-centre location. Do not create an address correction task or change Sanity/site data on this basis.
- Remaining operational follow-ups after PR #559: Sanity Request Logs after 1 Dec reset; first complete Production Cloudflare Functions day; interactive browser hydration/route QA. Details and measurement boundaries are in the unified index and Sanity stabilization roadmap.

---

## 2026-11-29 — PR #559 released; measurement and QA follow-ups

- **RESOLVED — owner release approval and Production deployment:** PR #559 merged as `90bcdec0126f7d64d8594c1df848c9f567cafb3d`; Cloudflare Production deployment `1918801c-fb73-4be3-9c41-25f33329ee90` succeeded from the exact SHA. `main` and `develop` are synchronized.
- **OPEN — Sanity usage attribution:** monthly direct API usage remains 253,868/250,000. First post-release sample: monthly API CDN 133,703/1,000,000; 29 Nov daily API 0 and CDN 4,470. This daily bucket spans before and after the 08:57 UTC deployment, so it cannot isolate post-release behavior. Export Request Logs after 2026-12-01 reset and separate successful/blocked direct API requests from API-CDN requests.
- **OPEN — Cloudflare post-release measurement:** collect the first complete UTC-day Pages Functions request/subrequest totals after Production deployment. Compare Production with its own pre-release baseline; keep Preview/test traffic separate.
- **OPEN — browser interaction/hydration QA:** automated raw HTTP SSR/SEO passed on Preview; interactive browser behavior and request count after hydration have not been verified.
- **RESOLVED — contacts/legal address distinction (owner reconfirmed 29.11.2026):** `ул. „Хан Крум“` is the correct customer-facing Nessebar garden-centre address; `ул. „Черно море“ №28` is the correct registered company address. They serve different purposes and are not a discrepancy. Do not replace either address with the other. No Sanity or Production content change is required for this clarification.
- No Sanity content/schema, D1 data/schema, Cloudflare settings/secrets, DNS or Production configuration changes were made by the release.

---

## 2026-11-29 — PR #559 owner release approval

- **RESOLVED:** owner approval to release PR #559 has been explicitly granted. The previous hold on updating `CHANGELOG.md`, `docs/AI/CURRENT_STATE.md`, `docs/AI/OPEN_QUESTIONS.md` and `docs/TECHNICAL_PASSPORT.md` is lifted for this release closeout only. PR #409 itself remains untouched.
- **CI correction verified:** latest runtime-bearing Preview `5a715ea96abcebc39af1ffb6fc52a617c59a59b2` (`caff3dff`); Blog/Studio run `46244369423` success; full SSR/SEO run `46244369392` success on the current PR checkout.
- **OPEN — browser QA:** interactive browser/hydration checks have not been performed and are not represented as passed.
- **OPEN — Sanity measurement:** collect fresh Request Logs after the 2026-12-01 monthly reset; separate direct API Requests, API CDN Requests, blocked requests and successful requests. Do not infer actual usage reduction solely from code or the CDN/Functions metrics.
- **OPEN — Production release verification:** after merge, confirm exact main SHA, Cloudflare Production deployment and public BG/RU/EN smoke before treating the release as live.

## 2026-11-29 — Cloudflare Pages Functions daily request limit — post-reset verification

- **STATIC-ASSET INVOCATION FIX — VERIFIED ON PREVIEW:** `public/_routes.json` excludes static bundles/assets and now explicitly excludes nested Manager resources `/manager/manifest.webmanifest` and `/manager/sw.js`. `/manager/icons/*` remains excluded. SSR HTML, `/api/*`, sitemap and services RSS remain eligible. The global security-header rule in `public/_headers` is protected by tests.
- **EXACT-HEAD CI — VERIFIED:** Blog/Studio run `46236851069` passed; full raw first-response SSR/SEO run `46236851149` passed against Preview `https://caff3dff.florial.pages.dev`, source `5a715ea96abcebc39af1ffb6fc52a617c59a59b2`. Coverage includes all public route families in BG/RU/EN, 1,384 unique sitemap URLs, 404/noindex checks, contacts/Header seed and About. Later `develop` documentation-only commits were correctly skipped by Cloudflare with `skip_reason=path_config`, leaving `caff3dff` as the latest code Preview.
- **USAGE EFFECT — MEASURED, ATTRIBUTION QUALIFIED:** same 00:00–07:00 UTC window: Preview Pages Functions requests 94,519 (28 Nov, before route manifest) → 76 (29 Nov, after), a 99.92% decrease; Preview subrequests 141,939 → 95. Production 7,500 → 487, but no Production code was deployed, so this change is not attributed to the develop fix. After CI smoke, latest 29 Nov total is 2,039 (1,545 Preview + 494 Production), including 1,469 Preview test invocations. The combined decrease is affected by traffic variation; analytics has no path/user-agent/referrer attribution. These are partial-day figures.
- **SANITY MONTHLY QUOTA — STILL EXCEEDED:** 29 Nov usage history reports daily API Requests 0 and API CDN Requests 2,000; the monthly snapshot reports API Requests 253,868/250,000 and API CDN Requests 131,233/1,000,000. These are daily/monthly aggregates, not an hourly live meter. Recheck Request Logs after the 1 Dec monthly reset.
- **FAIL-OPEN — CONFIGURATION UNCHANGED:** Preview and Production still report `fail_open=true`. Raw SSR/SEO regression now passes after the daily reset; do not change fail-open mode or upgrade the plan without a separate owner decision.
- **PRODUCTION — UNCHANGED:** `main` remains `541223d7e8b01094223d53a140c139a99222952b`; PR #559 remains Draft/unmerged. No Production deployment, Sanity writes/schema changes, D1 writes/schema changes, Cloudflare settings/secrets or DNS changes.
- Detailed record: [Cloudflare Pages Functions request-limit remediation](../operations/CLOUDFLARE_PAGES_FUNCTIONS_REQUEST_LIMIT_REMEDIATION_2026-11-28.md).


## 2026-11-28 — GitHub Actions CI consolidation verification

- **Run-count reduction — VERIFIED:** exact `develop` commit `900eab9fc38a199e00f764686bbdcc5905cd71b2` produced 3 automatic workflow runs versus 12 on baseline `9354efcc14f33a0c746324869cf109fa24e55fe8`.
- **Blog/Studio CI — OPEN:** run `46126385821` failed on seven test assertions: About SSR seed/middleware (3), content-route performance/product CDN (2), product detail cache (1), and Sanity client/tagging (1). Reconcile each assertion with current source; do not suppress tests.
- **Full SSR/SEO — OPEN:** run `46126385836` used the successful exact Preview deployment `https://ef0dd56a.florial.pages.dev` for commit `900eab9fc38a199e00f764686bbdcc5905cd71b2`, but homepage raw HTML returned HTTP 200 without `data-florial-ssr-homepage="v1"` through 24 attempts. The suite stopped before services/blog; the prior blog-article SPA-shell failure is not revalidated.
- **D1 validation — VERIFIED for the initial CI consolidation commit:** run `46126385819` succeeded. A follow-up inspection found that including the D1 workflow YAML in its own PR path filter caused repeated runs on later PR synchronizations because GitHub matches the full PR diff. The self-path was removed at `a0aeda3170a04739b9c1337689ca6c83c959628f`; migration SQL/Python tests still trigger it, and workflow-only changes can use manual dispatch. Verify the final filter on a future migration-path change.
- **Release guard — ACTIVE:** PR #559 remains Draft/unmerged; no Production deployment or main-branch change is authorized by this verification.
- Detailed evidence and follow-up order: [GitHub Actions CI consolidation](../operations/GITHUB_ACTIONS_CI_CONSOLIDATION_2026-11-28.md).

## 2026-11-28 — Browser-side product request single-flight — CI/Preview verified 2026-11-29

- **IMPLEMENTATION — VERIFIED ON DEVELOP:** product slug/detail in-flight deduplication remains in Draft PR #559. Concurrent slug lookups share the paired dataset identity request; concurrent detail loads share the full dataset/document request and enrichment work. Per-caller cancellation and rejected-promise retry behavior are covered by `tests/sanity-client-read-cache.test.mjs`.
- **CI — VERIFIED:** exact head `5a715ea96abcebc39af1ffb6fc52a617c59a59b2`, Blog/Studio validation `46236851069` passed the website test suite, type-check, lint and build. Full SSR/SEO regression `46236851149` passed against exact Preview `caff3dff`, including plant and equipment detail pages across BG/RU/EN.
- **STILL OPEN:** browser-level interactive/hydration QA and real Sanity request-count attribution. Retrieve fresh Request Logs after the 1 Dec monthly reset; distinguish direct API Requests from API CDN Requests and blocked from successful traffic.
- No Production release or live-service configuration/data changes. PR #559 remains Draft pending explicit owner approval.

## 2026-11-28 — Sanity API stabilization Phase 6: services/blog release and measurement remain open

- **IMPLEMENTATION VERIFIED ON PREVIEW:** code-bearing head `676cc68e72c81e9df620554aeed608eadac27013`; Draft PR #559. Service directory and 25 service detail routes passed BG/RU/EN raw first-response smoke on Preview `https://e4169bb4.florial.pages.dev`. Blog index and 19 article routes per locale also passed raw SSR smoke.
- **CI VERIFIED:** Blog/Studio validation `46113461352`, D1 validation `46113461408`, full SSR/SEO regression `46113461344`, service directory `46113461340`, service details `46113461333`, blog index `46113461336`, blog articles `46113461332` all succeeded. Website and Pages Functions type-check, lint, tests/build, Studio type-check/build and read-only D1 validation/dry-run passed.
- **OWNER RELEASE APPROVAL — GRANTED (2026-11-29):** the owner explicitly approved lifting the documentation-file hold for PR #559 and proceeding toward release. PR #409 itself remains untouched. Final merge still requires the current PR head to retain successful CI/Preview evidence and a post-merge Production verification.
- **SANITY MEASUREMENT — OPEN:** Request Logs export and before/after route-family counts cannot yet be validated because the next usage reset is December 1. After reset, export fresh logs and compare `/services`, service detail, blog index and blog article tags/queries, distinguishing API Requests from API CDN Requests and successful from blocked requests. Do not claim a measured reduction from code changes alone.
- **BROWSER QA — OPEN:** automated raw HTTP/SSR smoke does not replace interactive browser QA or owner visual acceptance. Browser Use was not used in this implementation.
- No Sanity content/schema, D1 data/schema, Cloudflare settings/secrets, DNS, orders, emails or Production state changed.

## 2026-11-25 — SSR Content v1 Phase 1: homepage parity and verification update (PR #533)

- **IMPLEMENTATION VERIFIED:** branch `feat/ssr-homepage-content-v1`, draft PR #533. The renderer includes the full homepage content sequence and matches the client category-visibility, service-order, featured-product, plant-stock, blog-order and responsive-image contracts. Homepage JSON-LD includes `OnlineStore` and `WebSite`, plus the existing local `GardenStore` entities.
- **CODE-BEARING HEAD:** `0276d4d99256a92c500487f94a501da57b36ca21`.
- **VERIFIED:** Preview deployment `5206776a-6a44-459e-9f5c-89a33f83dbff` succeeded. Raw first-response smoke run `45514703501` passed BG/RU/EN without JavaScript. Blog and Studio validation run `45514716263` passed app/Pages type-check, lint, 493/493 tests, website build, migration syntax and read-only dry-run, Studio type-check/build. D1 validation run `45514716029` passed. No Production release is claimed.
- **OPEN — client startup/CLS:** `src/main.tsx` uses React `createRoot`, not `hydrateRoot`. It replaces server markup inside `#root` when the SPA starts. Raw first-response HTML is present for crawlers, but the browser may briefly replace that content while client queries load. A safe “keep SSR visible until client homepage data is ready” or true-hydration solution requires a scoped change to the app bootstrap/HomePage data readiness; do not change this global startup path without owner approval.
- **OPEN — cart discoverability:** homepage now exposes `OnlineStore` and `WebSite` structured data and links to product/category pages. `/cart` remains correctly `noindex, nofollow`. `Header.tsx` still renders the cart control as a button, not a crawlable anchor; a visible semantic anchor conversion requires separate owner approval. No hidden link is proposed.
- No Header, main menu, Footer, Sanity content, D1 schema/data, Cloudflare settings/secrets or Production settings were changed.

## 2026-11-24 — SSR Catalog v1: equipment category initial HTML (PR #531) — CLOSED

- PR #531 merged into __BT__main__BT__ as __BT__39e756fe63993557ee7702dee4eaefc6c8111b14__BT__.
- Cloudflare Pages Production deployment __BT__d558f601-ebc0-495c-ac2a-a900214a60ca__BT__ succeeded from that exact merge commit.
- Production raw first-response smoke run __BT__45466953350__BT__ passed against __BT__https://florial-bg.com__BT__ for BG/RU/EN using native Node __BT__fetch()__BT__ without JavaScript. Each response returned 20 server-rendered equipment product links and the link order matched CollectionPage ItemList.
- Exact code-bearing PR revision __BT__17aefbb2781d24b401310d759dbe9cb678b4e945__BT__ passed 483/483 tests, type-check, lint, website build, Studio type-check/build and D1 validation.
- The separate Search Console noindex/canonical discrepancies affecting other URLs remain open and are not closed by SSR Catalog v1.
- No Sanity writes, D1 data/schema changes, Cloudflare settings/secrets or Production settings were changed.


## 2026-11-24 — SSR Content v1 Phase 1: homepage initial HTML (PR #533; historical snapshot superseded by 2026-11-25 update)

- **IN PROGRESS — implementation:** draft PR https://github.com/omaraandrey-dev/florial/pull/533, branch `feat/ssr-homepage-content-v1`. Dedicated homepage renderer and bounded parallel Sanity projections are added for hero, categories, featured plants/equipment, services and blog teaser. Existing React UI and selection rules are intended to remain unchanged.
- **PENDING — exact-head verification:** unit/regression tests, type-check, lint, website build, Pages Functions checks, Preview deployment and native-fetch raw HTML smoke for BG/RU/EN have not yet been confirmed. No Production release is claimed.
- **OPEN — cart discoverability decision:** `Header.tsx` uses a cart `<button>` without an `href`; crawlers do not get a standard anchor from that control. The `/cart` route already has `noindex, nofollow`, which must remain. A visible semantic anchor conversion preserving appearance and SPA behavior requires owner approval; no Header change is included in PR #533.
- No hidden link is proposed. No Sanity writes, D1 changes, Cloudflare settings/secrets or Production settings were made.
## 2026-11-24 — irrigation assistant paused by owner

- **Owner decision:** pause all further development of the irrigation-design assistant until the owner returns with observed errors or a new task. This is an intentional project pause, not a request to continue polishing, optimize, refactor, or proactively fix anything.
- **Frozen baseline:** PR #530 is merged. Its merge commit is `ac29eafb5e4e1af4706c05e28e9de9fe31743336`; PR #530 integrates PR #527 and #528. The geometric 3504-PC corner-first/shared-cell algorithm and the existing R-VAN algorithm (with only the previously approved narrowly scoped 7.5 cm seam-corner adjustment) are accepted as the current baseline. Do not change algorithm behavior, solver ordering, rotor placement, radius choices, R-VAN selection/placement, geometry decomposition, or zone grouping without a new explicit owner request and prior explanation/approval.
- **Current main at pause:** `1bbda90dfd1789357d2b1a5e95c6361981cdbf7d`. This HEAD contains documentation-only handoff updates after the successful code/Production release. No application source, tests, Sanity content, D1 schema/data, Cloudflare settings/secrets, orders, or email behavior is changed by this pause record.
- **Production baseline:** Cloudflare Pages deployment `3304a92b-4284-4293-88a4-8d5605d5c437` succeeded from the PR #530 merge commit `ac29eafb5e4e1af4706c05e28e9de9fe31743336`, URL https://3304a92b.florial.pages.dev. A later docs-only deployment attempt from `1bbda90dfd1789357d2b1a5e95c6361981cdbf7d` (`fa46d684-d18a-4f7f-b576-c44937a59c45`) built successfully but Cloudflare failed while publishing assets with an internal error. This did not change application code; the successful PR #530 Production deployment remains the verified code baseline. Do not repeatedly retry this docs-only deployment unless requested or a new relevant deployment is needed.
- **Recorded verification:** exact PR head passed 475/475 tests, app/Pages Functions type-check, lint, website build, read-only D1 migration dry-run, Studio type-check/build; D1 validation passed without applying a migration. Preview calculations passed for 8×8 m, 10×10 m, 38×16 m, 28×14 m with a 16×12 m top-right cut-out, and 28×4 m with a 16×2 m top-right cut-out. Preview screenshots were reviewed for 8×8, 38×16 and 28×14. Automated PDF regression tests passed.
- **Known items deliberately left for later owner review:** rendered-PDF visual inspection; Production browser-interaction smoke test; the explanatory `modelSelectionBasis` text in `src/lib/irrigation/irrigationLayoutBridge.mjs` appears inconsistent with the radius-stage descriptions in the solver documentation and must be reconciled against code before any edit; hydraulic pressure/flow, pipe losses, precipitation uniformity and real field performance have not been validated. These are not authorization to proceed while paused.
- **Design boundaries:** this is sampled geometric layout planning, not a full hydraulic design or manufacturer-certified throw guarantee. Existing documented geometry support limits remain in force.
- **Resume rule:** do not resume automatically. Wait until the owner explicitly returns with a reported issue or asks for the next task. On resumption, first read the current GitHub `main` instructions and handoff, then address only the requested scope. Preserve this frozen baseline unless a change is explicitly approved.

## 2026-11-24 — PR #530 merged and Production released

- **CLOSED — integration and merge:** PR #530 merged into `main` at `ac29eafb5e4e1af4706c05e28e9de9fe31743336`; it integrates PR #527 geometry/dimensions/PDF work and PR #528 3504-PC rotor persistence/BOM contract.
- **CLOSED — automated validation:** exact PR head `2e4337c132694c35f0a33aa20282c9506b47479b`; Blog/Studio run `45451360534` passed 475/475 tests and all listed checks; D1 validation `45451040299` passed without applying a migration.
- **CLOSED — Production deployment:** Cloudflare Pages deployment `3304a92b-4284-4293-88a4-8d5605d5c437` succeeded from merge commit `ac29eafb5e4e1af4706c05e28e9de9fe31743336`.
- **CLOSED — functional Preview calculations:** 8×8, 10×10, 38×16, 28×14 L-shape with 16×12 cut-out, and 28×4 L-shape with 16×2 cut-out passed the recorded browser-rendered calculations. Screenshots reviewed for 8×8, 38×16 and 28×14.
- **OPEN — rendered-PDF visual review:** automated PDF regression tests passed, but a separate visual inspection of a rendered PDF is not recorded.
- **OPEN — hydraulic/field validation:** pressure/flow, pipe losses, precipitation uniformity and actual field performance remain outside the geometric solver. The layout is sampled geometric planning, not a complete hydraulic design.
- **NOT CONFIRMED — Production browser-interaction smoke:** not completed in this run; the Production deployment itself is confirmed successful.
- **SCOPE CONFIRMATION:** no Sanity writes, D1 schema/data changes, Cloudflare settings/secrets changes, Production orders or emails were performed.
- **OPEN — explanatory metadata consistency:** `src/lib/irrigation/irrigationLayoutBridge.mjs` still emits a `modelSelectionBasis` description that says the 3504-PC radius order is 10/9/8 m, while `rainBird3504Layout.mjs` implements stages 8/9/10/7/6/5 m with scoring that prefers the 8 m baseline. The solver code order is the operative behavior; reconcile the explanatory string and add a focused regression assertion in a separate code change. This is a text/metadata discrepancy, not evidence of incorrect rotor positions.

## 2026-11-24 — PR #525 Production release close-out

- **CLOSED — implementation and merge:** PR #525 merged into main at `a14e2e3294f96f76542623e7956f5cece78919d0`.
- **CLOSED — automated validation:** Blog/Studio run `45369756924` passed; D1 validation `45369757211` passed.
- **CLOSED — Production deployment:** Cloudflare Pages deployment `1e048889-5840-4aad-9411-f50d8dd1d4d6` is in environment `production`, stage `success`, with exact source SHA matching main. https://1e048889.florial.pages.dev; configured aliases include https://florial-bg.com and https://www.florial-bg.com.
- **OPEN — owner functional acceptance:** verify the 4 m / 5 m R-VAN18 choices and the different orthogonal shapes/exclusions on the deployed irrigation assistant.
- **OPEN — engineering validation outside the algorithm:** hydraulic pressure/flow and pipe losses, precipitation uniformity and field performance remain unverified. This is a preliminary sampled geometric layout, not a full hydraulic design.
- **GEOMETRY BOUNDARY:** one region, simple orthogonal outer boundary and rectangular non-overlapping exclusions. Curved boundaries, non-rectangular exclusions and multiple separate lawn regions remain unsupported.

## 2026-11-24 — generalized orthogonal lawn solver (PR #525)

- **CLOSED — R-VAN18 sizing for 4 m / 5 m widths:** both widths use R-VAN18. Corner reach is capped by the local short side (4 m or 5 m) to avoid overspray; 6 m corner reach remains the R-VAN24 class.
- **CLOSED — orthogonal decomposition:** simple orthogonal polygons and one or more rectangular exclusions are partitioned into non-overlapping rectangles with exact net-area reconciliation. Regions are processed by ascending short-side width, then length.
- **CLOSED — sequential coverage reuse and combined validation:** each region sees the actual previously placed heads; final 0.5 m sampled coverage and sampled spray-footprint checks run against the original lawn and all exclusions; zones are grouped after the complete layout is assembled.
- **CLOSED — customer exclusion input:** multiple rectangular non-irrigated areas can be entered in BG/RU/EN using lower-left-origin X/Y coordinates.
- **VERIFIED — exact PR head `696ff3b71972797bf4a2f643da07784cbcd28cec`:** Blog/Studio validation 45368758939, D1 validation 45368759097 and Cloudflare Pages Preview `7f783b21-1404-42c8-aba1-f3927d1bd02a` succeeded.
- **OPEN — owner visual Preview acceptance:** https://7f783b21.florial.pages.dev. No Production deployment has been made.
- **OPEN — engineering validation outside the algorithm:** hydraulic pressure/flow and pipe losses, precipitation uniformity and field performance remain unverified. The solver remains a preliminary sampled geometric layout, not a full hydraulic design.
- **GEOMETRY BOUNDARY:** one region, simple orthogonal outer boundary and rectangular non-overlapping exclusions. Curved boundaries, non-rectangular exclusions and multiple separate lawn regions remain unsupported.

## 2026-11-24 — irrigation solver integration close-out (PR #522 merged)

- **CLOSED — 3 m rectangle nozzle sizing integration:** PR #522 merged into main at 9ecdb05506e6f1bc28b5debc046cdd37972856d3. Exact head 9e4973ad5b4c4fbd45fbc57059715e0e91421c83 passed Blog/Studio run 45358607939, D1 run 45358607880, and Cloudflare Pages Preview deployment 80bc2842-cdd2-415b-8630-6e8276958127.
- **CLOSED — regression coverage:** 18 × 3 m and 3 × 18 m require R-VAN14 / 3 m, no interior row, zero uncovered sampled points, passing head-to-head and all heads inside the rectangle.
- **OPEN — generalized orthogonal-polygon algorithm:** arbitrary multiple cut-outs, rectangle decomposition in ascending short-side order, reuse of actual prior sector/strip coverage, final validation against the original polygon, and zone grouping only after the full sprinkler layout remain unimplemented.
- **OPEN — visual Preview acceptance:** owner visual/interaction review of the integrated narrow-rectangle result has not been performed. No Production deployment was made.
- **Documentation artifacts restored to main:** SEO Step 4 Sanity read-only audit, spray-nozzle content rewrite audit and ESP-BAT-BT1 / 100-HV-9V pre-write Sanity snapshot. Existing audits/backups and current roadmap statuses were preserved without duplicate copies.

## 2026-11-24 — irrigation solver integration follow-up

- **CLOSED — supported narrow-arm L-shape solver:** PR #520 merged at `3387e8ff140756e69339b11215b82f5c6acbc9ed`.
- **IN PROGRESS — 3 m rectangle nozzle sizing:** correction reapplied on a fresh branch after PR #520; automated validation pending.
- **OPEN — generalized rectangle decomposition:** arbitrary orthogonal polygons/multiple cut-outs, ascending short-side processing, reuse of prior actual sector coverage, original-polygon coverage/overspray validation and final perimeter-first zone grouping remain to be implemented.

## 2026-11-24 — PR #520 connected strip correction — verification update

- **CLOSED — runtime ReferenceError:** latest PR head `dbf49336b58cb093dac7f125c6b97ac6f6a4c063` passes `connectedEnd` explicitly into the base strip solver; connected square regions use the shared-edge orientation.
- **CLOSED — automated verification:** Blog/Studio run `45347161890` passed 448/448 tests, type-checks, lint, website build, read-only D1 validation and Sanity Studio type-check/build. D1 workflow `45347161809` succeeded.
- **CLOSED — exact-head Preview deployment:** Cloudflare Pages deployment `980c2271-6a36-4456-86b9-59613259aa3e` deployed successfully from `dbf49336b58cb093dac7f125c6b97ac6f6a4c063`.
- **OPEN — visual Preview QA:** inspect all four cut-out orientations on the latest preview; previous manual checks were on an earlier commit and only covered top-right horizontal and transposed vertical reference cases.
- **OPEN — merge/Production release:** PR #520 awaits explicit owner approval; no Production deployment has been made.
- **OPEN — hydraulic/field validation:** pressure/flow, losses, nozzle pressure, precipitation uniformity and field distribution remain outside the geometric solver.

## 2026-11-24 — L-shape rectangular-zone solver and spray-sector boundary check (PR #520 pending)

- **CLOSED — algorithm implementation:** supported orthogonal L-shapes with a 1 m / 2 m arm are split into two exact rectangular calculation regions; each uses its own local solver.
- **CLOSED — reference horizontal case:** 28 × 14 m with 16 × 12 m top-right cut-out is calculated as 12 × 14 m plus 16 × 2 m; preview result 15 heads, 3 zones, 100% sampled coverage in the circular zone, 0 uncovered circular samples, head-to-head passed.
- **CLOSED — rotated vertical case:** transposed 14 × 28 m with 12 × 16 m top-right cut-out also passed preview interaction with 15 heads, 3 zones, 100% circular-zone sampled coverage, 0 uncovered circular samples and head-to-head passed.
- **CLOSED — regression/CI:** all four cut-out corners, vertical strip, two narrow arms, unique head IDs and SVG arrow size are covered. Exact PR head `16b537442d949751cb22650389681806b6a7f9f4`; Blog/Studio run `45342615527` passed 447/447 tests plus type-checks, lint and website/Studio builds; D1 run `45342615577` succeeded.
- **CLOSED — Preview deployment:** Cloudflare Pages Preview deployment `e320d6d7-ae8f-4456-a91d-29572e9dbbb1` succeeded from the exact PR head.
- **OPEN — visual preview QA for remaining cut-out orientations:** automated tests cover all four corners, but only the top-right horizontal and top-right vertical cases have been manually inspected in Browser Rendering.
- **OPEN — merge/Production release:** PR #520 awaits explicit owner approval; no Production deployment has been made.
- **OPEN — hydraulic/field validation:** measured dynamic pressure/flow, losses, nozzle pressure, precipitation uniformity and field distribution remain outside the geometric solver.
- Evidence: `../audits/2026-11-24-irrigation-lshape-rectangular-zone-solver.md`; algorithm: `../engineering/IRRIGATION_ASSISTANT_L_SHAPE_RECTANGULAR_ZONES_V1.md`.

## 2026-11-24 — L-shape orientation and directional narrow-strip layout (PR #518)

- **CLOSED — selected L-shape cut-out corner:** all four corners are normalized into the solver's Y-up coordinate system; regression tests confirm heads do not enter the cut-out and preliminary/calculated diagrams share the same transform.
- **CLOSED — 1 m / 2 m narrow-strip model selection:** directional LCS/RCS/SST placement is implemented with owner-approved length thresholds, vertical orientation, catalogue SKU resolution and persisted direction/axis metadata.
- **CLOSED — catalogue mapping:** published Sanity Production records for LCS A84667, RCS A84668 and SST A84669 were checked read-only and are active.
- **CLOSED — implementation, regression suite and merge:** PR #518 merged to `main` at `bcc2afa32cded5359d3a52807f2a13c8d92627f4`; exact PR-head Blog/Studio validation #2512 and D1 validation #2693 succeeded (442/442 tests in Blog/Studio run).
- **CLOSED — Production deployment:** Cloudflare Pages Production deployment `ef950cfb-2c24-48d0-ab9e-7f46cd0f89a3` completed successfully from exact merge SHA `bcc2afa32cded5359d3a52807f2a13c8d92627f4`.
- **CLOSED — top-right preview interaction QA:** the 28 × 14 m / 16 × 12 m horizontal-arm and transposed 14 × 28 m / 12 × 16 m vertical-arm cases were inspected in Preview under PR #520; see the PR #520 evidence above.
- **OPEN — remaining live visual QA:** inspect the other three cut-out corners in Preview. Automated regression tests cover all four corners but are not a substitute for visual acceptance.
- **OPEN — hydraulic/field validation:** actual pressure/flow, nozzle pressure, hydraulic feasibility and field distribution uniformity are outside this geometric strip algorithm and remain unverified. Do not describe the layout as a hydraulic design or circular sampled-coverage proof.
- Evidence: `docs/audits/2026-11-24-irrigation-l-shape-and-narrow-strip-layout.md`.

## 2026-11-24 — Irrigation mixed R-VAN selection and result UX (implementation pending)

- **CLOSED — per-position nozzle selection:** do not choose one R-VAN model for the entire lawn. Select corner, edge and interior candidates from local geometric reach/spacing, with each sprinkler retaining its own radius and exact model/arc performance lookup.
- **CLOSED — 8 × 8 m reference:** four corner R-VAN24 heads at 6 m and four side-midpoint R-VAN18 heads at 4 m; test sampled coverage and head-to-head with mixed radii.
- **CLOSED — customer result:** use Rain Bird nozzle identification colors, show a model legend and per-zone model quantities; remove fixed planning-radius explanation and flex-pipe metres/coil wording from the kit summary.
- Implementation is on `fix/irrigation-mixed-rvan-visual-layout`. Exact code/test commit `53e73149644a5e567f6c272eb0479242e35959a8` passed Blog/Studio CI #2498 and D1 validation #2683; Preview deployment `0f21ec49-6e44-4e8a-b3dc-41a2ac1faa09` succeeded for the same commit. Manual browser visual QA remains unconfirmed; Production merge/deployment awaits owner approval.

## 2026-11-24 — Irrigation layout owner decisions

- **CLOSED — fixed Florial R-VAN planning radii:** R-VAN14 = 3 m; R-VAN18 = 4/5 m; R-VAN24 = 6 m. Radius does not change with arc.
- **CLOSED — control mesh:** 0.5 m default.
- **CLOSED — L-shape interior candidates:** rectangular axis-aligned grid clipped to the original L polygon; no triangular/staggered lattice.
- **CLOSED — RCS strip layout:** rectangular 1 m / 2 m widths use R-VAN-RCS SKU A84668; planning throw 2 m / 4 m; first head lower-right; further heads evenly distributed along the same long side. For 2 m width, lengths 4/6/8 m require 1/2/3 heads.
- **CLOSED — mixed zones:** R-VAN14, R-VAN18, R-VAN24 and R-VAN-RCS may coexist in one zone; model, radius, arc and strip/circular pattern are not zone boundaries.
- **CLOSED — precipitation-intensity compatibility:** owner confirms the manufacturer compatibility of these R-VAN models/patterns. Do not add a separate per-zone precipitation-intensity matching gate.
- **OPEN — 1804 body / selected R-VAN nozzle assembly and pressure-regulation compatibility:** this remains a distinct product-assembly question and is not the precipitation-intensity matching rule above.
- Implementation PR #515: CI passed; Cloudflare Pages Preview deployment succeeded (ba29688a-1117-4c5b-bbfc-1c84260cef0b). PR #515 merged to main (commit 6057a28159282e1449fde961613dee301480d93c); Cloudflare Pages Production deployment 5be817f9-e59e-4744-92bb-3f88cfceffa8 succeeded. This implementation/release item is closed.

## 2026-11-24 — Blog article performance release: measurement follow-up

- **CLOSED — runtime implementation and merge:** PR #512 merged at `2fe92f6b269fa29183cd02e7bc334d27ccb8006c`; exact Production Pages deployment `e2b84205-e7a2-4164-ba20-d657dbad0a8e` succeeded. Article loading skeleton, initial HTML viewport reservation, Sanity CDN hints, responsive high-priority cover preload and image sizing/quality changes are live.
- **CLOSED — exact-head CI and browser smoke:** Blog/Studio run `45272014683` and D1 validation run `45272014645` succeeded on PR head `fd0ef9c279bb5d484440ff77ba3903198baac98c`. Production Browser Rendering confirmed raw HTML hints/reserved height and hydrated article content with skeleton removal.
- **CLOSED — documentation and main publication:** PR #513 merged at `739ce9a12b9b1ef8f816a388cddce65949a6f01e`; documentation-integrated Production Pages deployment `2d9b3529-336f-4f01-90c4-ed093d8d45f8` succeeded from exact `main` SHA.
- **OPEN — matched post-release performance measurement:** the supplied PageSpeed report was captured 23.11.2026 at 23:28 GMT+2, before the runtime merge at 23:41. It is the baseline (Performance 66, FCP 0.9 s, LCP 3.6 s, TBT 10 ms, CLS 0.760, Speed Index 1.7 s), not a post-release measurement. Run PSI three times on Production with the same Moto G Power / Lighthouse 13.6 / low-end 4G profile and compare medians. Until then, do not claim a numeric improvement in Performance, LCP or CLS.
- **OPEN — regular-browser visual/interaction QA:** independently inspect article rendering on mobile/desktop after the matched measurement; prior Production Browser Rendering is evidence of HTML markers, not a substitute for full visual and interaction testing.
- Evidence: `../audits/2026-11-23-blog-article-performance-remediation.md`.

## 2026-11-23 — Blog/portfolio correction release (PR #509)

- **CLOSED — Production deployment and localized HTML smoke:** Cloudflare Pages Production deployment `e006bf14-6b8c-4796-924e-761e40a150a6` succeeded from `main` SHA `c44e3bbd007c7ae4599dad84a540043ee0ecd2f8`; aliases `https://florial-bg.com` and `https://www.florial-bg.com` are attached. Live rendered HTML checks on Production confirmed the BG page (mobile), RU page (mobile) and EN page (mobile) each have their localized intro/H1, all four localized category labels and the compact filter button; publication-type filter is absent.
- **OPEN — full visual and interaction QA:** screenshot inspection and actual dropdown/category clicks, combined-filter behavior, empty/reset states and detailed visual review remain unconfirmed. Browser Use could not run because project credits were unavailable; rendered HTML is not a substitute for interaction testing.
- Evidence: `../audits/2026-11-23-blog-filter-localization-corrections.md`.

## 2026-11-23 — Blog/portfolio correction release (PR #509)

- **CLOSED — merge and exact-head CI:** PR #509 merged to `main` at `f899e0592bcab4221d606568ddb459ba39941e35`. Blog/Studio runs `45245064385` and `45245088129`, plus D1 run `45245064540`, succeeded. Preview `01588588.florial.pages.dev` deployed from the exact PR head.
- **CLOSED — rendered HTML localization smoke:** RU mobile and EN desktop preview responses contain localized intro, H1, all four category labels and Filters button. Publication-type filter and Project/Article card chips are absent.
- **OPEN — full visual and interaction QA:** screenshot inspection and actual dropdown/category clicks, combined-filter behavior, empty/reset states and full BG/RU/EN visual review remain unconfirmed. Browser Use could not run because project credits were unavailable; rendered HTML is not a substitute for interaction testing.
- **OPEN — Production deployment verification:** confirm Cloudflare Pages deployment from the final documentation-integrated `main` SHA and live `florial-bg.com/blog` rendering.
- Evidence: `../audits/2026-11-23-blog-filter-localization-corrections.md`.

## 2026-11-23 — Blog and portfolio UX release verification

- **CLOSED — Pages Production deployment and BG HTML smoke:** final `main` SHA `f0c5fe6121e4733273877cad61e73e86fd1068e7` deployed successfully as `e0a2dbef-d9fa-47e4-b114-d3172b6a8b0d`; aliases `florial-bg.com` and `www.florial-bg.com` are attached. Live rendered HTML confirmed the correct title/H1, one current breadcrumb, no redundant Florial eyebrow, four category labels and search control.
- **OPEN — full desktop/mobile visual and interaction QA:** visually inspect category card images, responsive layout, BG/RU/EN versions, combined filters, empty/reset states and click behavior. Browser Use was blocked by insufficient credits; a follow-up Cloudflare Browser Rendering request was rate-limited. Static rendered-HTML smoke is not a substitute for visual or interaction QA.
- Evidence: `../audits/2026-11-23-blog-portfolio-ux.md`.

## 2026-11-23 — Published Florial Irrigation Assistant service: remaining QA

- **CLOSED — publication:** Sanity Production service `c265afd2-f31d-41f0-b377-ed95664a6d20`, slug `inzhener-pomoshtnik-florial-online`, BG/RU/EN content, localized SEO/ALT, linked cover image and four related irrigation categories. Published-perspective read-back succeeded. Evidence: `../audits/2026-11-23-irrigation-assistant-service-publication-closeout.md`.
- **OPEN — service lead form configuration:** existing `/api/service-leads` requires `name`, `phone`, and `location`; it reads project details from `details` or `comment`. The newly published service currently has no `location` field and uses `message`. Owner approval is required before correcting the protected published service document. No test submission or D1 lead was created.
- **OPEN — public visual QA:** confirm BG/RU/EN rendering, hero image load, image click-through to `/irrigation-assistant`, and the four category image links. Browser Use was unavailable due insufficient credits; web fetch could not access the public page.
- No code/schema/API/Cloudflare/D1/Resend changes. No public form submission.

## 2026-11-23 — Local SEO public audit; owner confirmations updated

- **CLOSED — read-only audit:** public Google Maps listings for Nessebar and Ravda, website NAP/hours, live GardenStore/Organization JSON-LD, service-area statements and indexed external mentions reviewed. Evidence: `../audits/2026-11-23-local-seo-readonly-audit.md`.
- **CLOSED — Ravda status:** owner confirms Ravda is a new, active Florial garden centre where customers can visit in person. Keep its separate Maps record and `GardenStore` entity; do not merge it with Nessebar or treat it as service-area-only.
- **CLOSED — Ravda hours:** owner confirms daily opening hours of 09:00–17:00. Public Maps/site/schema values have not yet been updated or independently verified against this schedule.
- **CLOSED — legacy Bulgarian DROP site status:** owner confirms Bulgarian-language legacy DROP pages redirect to the current Bulgarian Florial website. The exact redirect chain and page-to-page destination mapping have not been independently tested; do not treat the old URL in a citation as a separate active-site conflict solely on that basis.
- **OPEN — Nessebar hours:** confirm actual opening hours for Nessebar, including Sunday and seasonal schedules. Website, JSON-LD and public Maps values currently conflict; Ravda Maps Friday/Saturday values appear anomalous.
- **OPEN — phone assignment:** confirm +359876777902 as Nessebar's primary Bulgarian number and +359877055605 as Ravda's local number; current Nessebar JSON-LD uses the additional ENG/UA/RU number +359885834860.
- **OPEN — service areas:** confirm whether Burgas and Varna are current on-site service areas or delivery-only areas.
- **OPEN — related web/social properties:** confirm whether `palmandolivetrees.com` is an official/current Florial property and identify canonical Facebook/Instagram profiles.
- No Google Business Profile, directory, website, Sanity or Production edits were made. Do not change public listings until the remaining facts are confirmed and an exact plan is approved.


## 2026-11-23 — SEO roadmap: desktop GSC checkpoint and next stage

- **CLOSED AS PRELIMINARY CHECKPOINT — SEO Step 5 (GSC opportunities):** desktop-only Search Console aggregate for 2026-10-24–2026-11-20: 392 impressions, 10 clicks, CTR 2.55%, average position 22.9. Detailed query/page rows are incomplete; the short site history is insufficient for broad SEO conclusions or content changes. Repeat GSC analysis around 2026-12-23 using the latest 28 finalized days.
- **NOT A BLOCKER — SEO Step 1 (indexability):** historical saved URL Inspection anomalies remain unresolved by a new Google live test, but the owner instructed that later roadmap stages should proceed. Schedule a separate read-only recheck around 2026-12-23; no code/Sanity changes without new evidence and approval.
- **NEXT — SEO Step 6 (Local SEO):** read-only review of actual Google Business Profiles, NAP, service areas and citations. Do not create doorway pages or edit profiles/listings without approval.
- Evidence: `docs/audits/2026-11-23-gsc-desktop-preliminary-analysis.md`.
- No website, Sanity, Google settings or Production changes were made.

## 2026-11-23 — Product description refresh (separate owner-approved content stream)

- CLOSED — spray/rotary nozzle category: 26/26 active products published in BG/RU/EN; published read-back confirmed all target IDs and zero remaining drafts. Detailed evidence: `../audits/2026-11-23-nozzle-product-descriptions-refresh.md`.
- CLOSED — ready-made kits: 12/12 products published in BG/RU/EN. Owner confirmed from personal installation experience that ESP-BAT-BT1 works with 100-HV-9V production versions manufactured from 01.01.2026 when fitted with a suitable 9 V DC latching solenoid; earlier versions are not claimed compatible. The 10 × 5 m kit and both product cards were synchronized; kit components/quantities were preserved. Evidence: `../audits/2026-11-23-irrigation-kit-descriptions-refresh.md` and `../audits/2026-11-23-esp-bat-bt1-100-hv-9v-compatibility-copy.md`.
- OPEN — controller inventory mismatch: live Sanity returns 23 products (including 23 active), while the 15.11.2026 controller audit records 24. Reconcile exact IDs/SKUs before editing.
- CLOSED — sprinklers: 20/20 published products now have the localized delivery/service closing section in BG/RU/EN; published read-back confirmed all 20 and zero remaining drafts. Existing descriptions and technical fields were preserved. Evidence: `../audits/2026-11-23-sprinkler-delivery-refresh.md`.
- Humanizer connector was searched for but not available; no Humanizer use is claimed.
- This content-refresh approval is separate from SEO Step 4. SEO metadata work remains read-only until its own exact field/ID review and approval.
## 2026-11-23 — Plant description editorial pilot stopped by owner

- STOPPED — the 13 published «Палми и юки» descriptions in BG/RU/EN were not accepted by the owner; no further plant description editing is authorized. No rollback was requested or performed. The six «Маслини» documents were confirmed unchanged by published read-back. No backup export was made for the palm batch under the owner's explicit one-task instruction. See `../audits/2026-11-23-plant-description-editing-stop.md`.

## 2026-11-23 — Sanity SEO partial remediation

- PARTIAL — published/read-back verified BG/RU/EN metaTitle for two Irritec Connecto elbows and Rotor Sprinklers category, plus BG/RU/EN ALT for Nipel-mufa category image. Four documents are complete; remaining Step 4 work is read-only audit and proposal preparation. Evidence: `../audits/2026-11-23-sanity-seo-partial-remediation.md`.

## 2026-11-23 — Roadmap synchronization / next active work

Единый актуальный статус всех основных дорожных карт: [ROADMAP_STATUS_INDEX_2026-11-23.md](../roadmaps/ROADMAP_STATUS_INDEX_2026-11-23.md).

- **NEXT — SEO Step 4 (read-only):** re-audit published Sanity product/category/service content and localized SEO fields; verify the four already-published partial-remediation documents, inspect frontend ALT fallback, and prepare BG/RU/EN proposals for remaining gaps. No Sanity writes. Any future write requires a fresh exact ID/field plan and separate approval.
- **OPEN — SEO indexability:** live Production sample passes index/follow and self-canonical, but Google live URL Test and post-recrawl are not verified; saved GSC state remains historical.
- **OPEN — GA4:** PR #488 integration deployed; verify real consented-session events in Realtime/DebugView. No test order without approval.
- **OPEN — Google Shopping:** dedicated Rich Results / URL Inspection evidence; Merchant Center account creation and later feed work remain separate stages.
- **OPEN — Manager Web Push:** authenticated Owner self-test and real Android/Chrome delivery/click/unsubscribe QA.
- **PAUSED — Performance:** no measured current Core Web Vitals baseline; resume only with separate owner direction.

Подробные границы и evidence — в едином реестре; старые датированные записи ниже сохраняются как история.
 
---

## 2026-11-23 — Irrigation assistant automation/BOM owner corrections

- CLOSED — default TM2 variants are indoor-mount SKUs F54234/F54236/F54238; RC2 remains indoor-mount.
- CLOSED — TM2 and RC2 display one standard 100-HV valve per zone as a priced automation line, alongside controller(s); total automation cost includes valves. Snapshot validation accepts the indoor TM2 SKUs and validates valve quantity/pricing from server-resolved order lines.
- CLOSED — manual mode excludes valve-only items: H01000/H01040, VBA02672, IQ21120M0N25D and IQ2142000N250. Sprinkler-side fittings remain.
- CLOSED — cable notes for TM2/RC2 no longer claim separately priced installation labour; only required cable is stated. RC2 also requires stable Wi-Fi.
- CLOSED — flex installation allowance range is 0.5–1.5 m/head. Coil estimate uses 0.5 m/head; 30 m coil-only sales means one coil through 60 heads, then additional coils by that baseline. Cutting/by-metre sales remain out of scope.
- NOT VERIFIED — exact-head CI/build, Production deployment, live UI review of revised prices, and real order/PDF/email delivery. No real order or email test is authorized by this change.

## 2026-11-23 — Irrigation engineer scope and installation PDF decisions

- CLOSED — geometric-only irrigation assistant. No hydraulic calculations: no flow/pressure sizing, friction/minor losses, velocities, residual pressure or hydraulic zone capacity calculations. Manufacturer nozzle performance tables may be used only as reference inputs for geometric sprinkler selection; this is not site hydraulic verification.
- CLOSED — all schematic pipe routes use fixed PE Ø25 mm: main and zone lines. No Ø32 mm option is exposed. Server normalizes submitted project snapshot pipe diameters to 25 mm.
- CLOSED — generated project PDF appends the owner's original three-page Bulgarian installation guide after the generated project pages, preserving original PDF pages and illustrations without redraw or abridgement.
- NOT VERIFIED — exact PR-head CI/build, Preview/Production deployment, visual review and actual owner/customer email delivery. Browser visual QA is not performed unless the owner separately authorizes Browser use.
- Remaining non-hydraulic engineering questions stay open where applicable: 1804/regulator compatibility, out-of-stock cart policy, full PE pipe/accessory installation BOM, exclusions/obstacles/overspray/wind/DU-CU and field validation.

---

## 2026-11-22 — Irrigation automation selection (PR #481 merged; Production deployed)

- CLOSED — customer chooses manual, TM2, RC2 or BAT-BT before the generated kit is added to the cart.
- CLOSED — manual mode omits the assistant BOM's electromagnetic valve SKU and VBA02672 valve boxes; TM2/RC2 add selected controller SKUs and preserve standard valves/boxes; BAT replaces the ordinary valve with Rain Bird 100-HV-9V (H01040) per zone and adds BAT-BT controllers. H01040 requires the updated HV bonnet (manufactured from 30.06.2025) and compatible TBOSPSOL 9 V DC latching solenoid.
- CLOSED — live catalog images/prices, controller zone allocation, cable notice for TM2/RC2, Wi-Fi notice for RC2, server-side snapshot validation and owner project-PDF automation section.
- CLOSED — exact-head CI and Pages Preview succeeded. Owner visual review of the latest Production revision remains open; Browser use requires owner permission.
- OPEN — safe checkout test with owner approval to confirm cart contents, server validation, both PDF attachments and Resend inbox delivery. Do not create Production orders or test emails before agreement.
- OPEN — owner confirmation whether to expose indoor/outdoor model variants as an additional choice. Current defaults: TM2 outdoor; RC2 indoor.
- Catalogue note: checked automation products currently have `stockStatus=onRequest`; the displayed price is the current published Sanity price, not a live stock guarantee. H01040's published Sanity description still contains an older incompatibility statement; verify the supplied bonnet revision and TBOSPSOL fitment before fulfilment.
- Release: PR #481 merged at `1ce629772e8a1e3f7be6d0af6d20d60e76849202`; Production deployment `eb9110fc-1b98-41cc-8b65-a63272cf8049` succeeded. Catalog audit: `../audits/2026-11-22-irrigation-automation-selection.md`.

---

## 2026-11-22 — Owner irrigation PDF handoff correction (PR #480 merged; Production deployed)

- CLOSED — исправлена проверка `ORDER_NOTIFICATION_EMAIL`: двойное экранирование regex не пропускало обычный email владельца и блокировало ветку отправки PDF проекта.
- CLOSED — владелец получает одним письмом два отдельных вложения: PDF заказа/проформа и предварительный PDF проекта. Если один из PDF не сформирован, письмо явно сообщает об отсутствующем вложении.
- CLOSED — проект не отправляется клиенту при checkout. Для банковского перевода он прикладывается к окончательной проформе через `confirm_proforma`; для остальных способов оплаты Owner запускает `approve_irrigation_project`, отправляющий оба PDF клиенту с копией владельцу. Повторная отправка блокируется; факт одобрения записывается в `order_events`.
- PR #480 merged SHA: `8214cdeef0183af6011f7f27aae5dd3730ef8ad5`. Production deployment `e2469d28-10f3-4efc-b1b7-9e9290f3d02b` успешно завершён. PR-head D1 и Blog/Studio validation runs `45042467098` / `45042467160` — success.
- OPEN — фактическое получение писем Resend в почтовом ящике и полный checkout E2E не подтверждены. Нужен безопасный тестовый сценарий с разрешением владельца; не создавать реальные Production-заказы и тестовые письма до согласования такого сценария.

---

## 2026-11-22 — Irrigation assistant balanced zones and owner PDF release

- PR #476 and PDF-detail follow-up PR #477 are merged into `main`; final merge SHA: `6ae20420380f5794aba331b65427ac31d3160e2d`.
- CLOSED — zoning behavior: perimeter and interior 90°/180°/270°/360° heads may share one zone. The complete deterministic sequence is evenly partitioned into the minimum number of zones, max six heads each (14 → 5+5+4; 13 → 5+4+4; 12 → 6+6). Mixed zone branch direction is handled per head.
- CLOSED — project handoff implementation: checkout sends a versioned snapshot, server validates it against resolved order SKU quantities, and D1 persists it in existing `order_events.metadata` (`irrigation_project_attached`) without schema migration.
- CLOSED — owner PDF implementation: separate A4 preliminary project PDF includes geometry/dimensions, sprinkler positions/arcs, zones, pipe-route drawing, catalogue names and BOM SKU/quantities. It is emailed only to the owner through existing Resend helper with a per-order idempotency key. Existing customer proforma/confirmation remains separate.
- NOT VERIFIED — actual end-to-end checkout and Resend inbox delivery. No Production order or test email was created by the assistant. Arrange a safe owner-approved test before claiming delivery is confirmed.
- OPEN engineering decisions remain: resolve mainline Ø25 vs earlier audit Ø32; measure dynamic source pressure/flow and prove nozzle operating pressure; hydraulically size zones and verify six-head suitability; confirm 1804/regulator compatibility; decide out-of-stock cart policy; complete PE mainline/accessory BOM; add exclusions/obstacles/overspray/wind/DU-CU and field validation.
- Production deployment `c122e2dd-e854-44fd-a68b-bfc2bcb4524a` succeeded from merge SHA above. No Sanity write, D1 schema/data migration, Cloudflare settings/secrets change or test order/email was performed.

Implementation: [balanced zones and order PDF](../engineering/IRRIGATION_ASSISTANT_BALANCED_ZONES_AND_ORDER_PDF_V1.md).

---

## 2026-11-22 — Irrigation engineer: release accepted; hydraulic decisions remain open

- PR #473 merged into `main` at `1926d632cc0861341a46ec932a2130ca94dfa103`; Production Pages deployment `0da20669-6b24-4697-8ac4-b281eebec9a2` succeeded from the exact SHA.
- Owner manually accepted the Preview UI and will provide detailed product/engineering feedback later. Do not treat this as field validation.
- CLOSED by owner decision 23.11.2026: all schematic main and zone pipes are PE Ø25 mm; Ø32 mm is not an option.
- CLOSED by scope decision 23.11.2026: no site pressure/flow measurements or hydraulic verification are performed by this geometric assistant. Manufacturer table values are geometric selection references only.
- CLOSED by scope decision 23.11.2026: hydraulic zone capacity is not calculated; six-head maximum remains only a geometric grouping rule.
- OPEN: verify 1804 + R-VAN assembly/regulation compatibility for the selected sprinkler model; this is a product compatibility question, not a hydraulic calculation.
- OPEN: decide cart policy for active catalogue products with `stockStatus=outOfStock`; current irrigation module resolves `isActive != false` and passes stockStatus to cart but has no independent out-of-stock gate.
- OPEN: determine exact PE mainline product/length and full installation BOM; current cart deliberately omits unverified mainline and hydraulic accessories.
- OPEN: extend engineering validation to exclusions/obstacles/overspray, wind, precipitation uniformity (DU/CU), multiple regions and field testing.
- Scope of owner-approved resumption on 22.11 is the perimeter-first lawn assistant, sequential zones and cart kit documented in `docs/engineering/IRRIGATION_ASSISTANT_PERIMETER_FIRST_IMPLEMENTATION_V1.md`. It does not automatically authorize all historical Rain Bird 3500/stage-8 roadmap work.
- No D1 schema/data, Cloudflare settings/secrets, Resend or order data changed. Sanity Production change was limited to the separately approved IQ21520F0N25C correction.

---

## 2026-11-22 — Storefront plant product page UX acceptance

- PR pending: `feat/plant-product-page-ux` improves plant purchase hierarchy, groups botanical information, consolidates variant details, collapses the care guide and adds a mobile sticky add-to-cart action.
- OPEN: exact-branch CI and Preview deployment; visual acceptance on desktop/mobile in BG/RU/EN; test variant changes, inStock/onRequest/outOfStock, missing price, no sale variants, long plant names and sticky action visibility/overlap with the mobile safe area.
- No Production release until the PR is reviewed and the owner explicitly authorizes merge/deployment. No Sanity/D1/Cloudflare/Resend writes are part of this UI-only task.
- Audit: `docs/audits/2026-11-22-plant-product-page-ux.md`.

## 2026-11-21 — Manager plant editor UX acceptance

- Exact PR head `a7219381ed47ebaa6cc44f3ee2365d3cb08be7a1`: Blog and Studio run `44921957018` and D1 validation run `44921957051` both succeeded.
- OPEN: Owner acceptance of Seller/Manager and Owner editor workflows on phone and desktop. Confirm unsaved-change warnings and role-specific field visibility in authenticated sessions.
- No Preview/Production deployment was performed; do not treat CI success as live UI acceptance.
- GitHub initially returned `mergeable=false` for PR #467; a subsequent refresh returned `mergeable=true`. No merge was attempted; recheck mergeability immediately before any future merge.

---

## 2026-11-21 — Bank transfer checkout / proforma release checks


- Implementation is on `feat/bank-transfer-proforma-invoice`; PR and CI verification are pending.
- OPEN: verify Blog/Studio validation, D1 validation and Pages Preview on the exact PR head. Confirm PDF font loading and inspect generated Bulgarian PDF visually, including a long item list and multiple-page behavior.
- OPEN: owner acceptance of bank transfer checkout wording and the rule that bank transfer is unavailable while plant delivery cost is still being agreed.
- OPEN: after merge and Production deployment are explicitly approved, use an agreed safe test order/email procedure; do not create a real Production order or send a test email without approval.
- The implementation does not create a tax invoice. The PDF is a proforma/payment request. Confirm with the company's accountant the exact tax-document issuance point and whether the five-day term should be attached to the proforma or only to a later tax invoice before representing it as a legally issued invoice.

## 2026-11-21 — Manager real-event visibility and push follow-up

- Owner reports the Owner-only push self-test and lifecycle checks 2.1, 2.2 and 2.3 as working.
- Owner created a service enquiry and a plant order in Production. The new records did not appear in Manager until a manual pull-to-refresh.
- Code review found the UI cause: order list polling was 15 minutes; service-lead list had no polling. PR #453 proposes 20-second visible-tab polling for both, plus focus/visibility refresh and overlap protection.
- [x] Exact-head CI and Preview for PR #453 passed (Blog/Studio 44867072658; D1 44867072702; Preview https://fab55962.florial.pages.dev). OPEN: merge and verify exact-SHA Production deployment.
- OPEN: independently confirm actual push reception for a real order on active Owner/Manager/Seller subscriptions and a service enquiry on Owner only. The owner report about list visibility does not establish whether the push notification itself arrived.
- OPEN: confirm notification tap opens the correct Manager section. No additional test orders/leads/emails should be created for QA without an agreed safe scenario.

# Florial — текущие открытые вопросы и проверки

Дата сверки: 2026-11-21.

## 2026-11-21 — Manager Web Push: post-release QA

- PR #450 merged into main at 54026c75030e5f950576cc1b99f7ebf8903006f1.
- Exact merge-commit Blog/Studio validation run 44859242349 — success; D1 validation run 44859242327 — success.
- Cloudflare Pages Production deployment e80238e2-af1a-4441-8134-4388124accee succeeded from the exact merge SHA; aliases florial-bg.com and www.florial-bg.com.
- Production D1 migration 0017 and VAPID variables were configured and verified before merge. Push implementation is deployed, but actual device subscription/delivery is not independently verified.
- OPEN: verify authenticated Manager Push UI and GET/POST/DELETE /api/manager/push/subscriptions on a real device; verify D1 subscription ownership without exposing endpoint/key material.
- OPEN: Android/Chrome permission, subscribe, persistence after reload, real push delivery, notification click to correct Manager section, unsubscribe and re-subscribe for Owner, Manager and Seller.
- OPEN: verify order push recipients (active Owner/Manager/Seller), service-lead recipients (active Owner only), test-order exclusion (is_test=1) and no customer PII in payload.
- Do not create real Production orders/leads or send test emails without an agreed safe test scenario. A safe way to trigger events without affecting real customers/data is required.
- Live Production scrape returned HTTP 200 for /manager/ (Bulgarian staff sign-in page, robots noindex/nofollow) and HTTP 401 Authentication required for unauthenticated GET /api/manager/push/subscriptions. Route presence/auth gating are verified; authenticated behavior and delivery remain open. Owner reports Manager appears to work.
- PRAGMA integrity_check remains unavailable through the current D1 API (SQLITE_AUTH); PRAGMA foreign_key_check after migration 0017 returned zero violations.

## 2026-11-20 — Manager Web Push: release prerequisites (historical snapshot; superseded by the 2026-11-21 status above)

- PR #450 contains the Manager Web Push implementation and remains Draft. Exact implementation/test head `a908426f3355c793e369ea0e0adaae170bbac6de` passed Blog/Studio run `44793855068`, D1 run `44793855086`, and Preview deployment `33d99b8b-e866-4701-85a9-d6809c9c62df`.
- Production D1 migration and VAPID setup were pending at that historical checkpoint; both were later completed with separate owner approval.
- Real Android Chrome install/permission/subscribe/push/click/unsubscribe verification remains pending.

## 2026-11-20 — Sanity category schema descriptor: legacy SEO fields

- При публикации контекстной ссылки в категории `Ротаторни дюзи` (`6690848d-a4a5-4386-b9ae-5f63604914b1`) Sanity document validator отметил существующие root-поля `seoTitle` и `seoDescription` как unknown fields для текущего descriptor типа `category`.
- Сами поля не изменялись в задаче переноса статьи; публикация категории прошла успешно, а локализованные ссылки на статью присутствуют в SEO content.
- Нужно сверить deployed schema descriptor с исходниками единственной Studio в GitHub и определить, являются ли эти поля историческим остатком или пропущенными schema fields. Не удалять значения и не менять schema до отдельной проверки и согласования.

Полная предыдущая история, включая закрытые задачи и старые проверки, сохранена без изменений в [OPEN_QUESTIONS_HISTORY_2026-11-18.md](../archive/OPEN_QUESTIONS_HISTORY_2026-11-18.md).



## 2026-11-20 — rotary nozzle replacement service: remaining verification

- Owner confirmed the published service changes work in the live interface. Sanity Production read-back confirmed the edited fields, unchanged slug/ID and preserved image assets.
- **Not independently verified:** browser-based visual/rendered HTML check of the public service URL and an end-to-end lead-form submission. The external page reader could not retrieve the URL. Do not claim those tests passed.
- Sanity beta validator reports `valid` but `complete=false`: custom validation callbacks (including custom slug uniqueness callbacks) were not executed. Built-in validation passed.
- Documentation PR #442 is merged in `main` at `ef1c0b5881759ee114665c6231fe09d80d52f362`; PR-head Blog/Studio and D1 workflows passed. No frontend/schema/runtime change or Production deployment was made.



## 2026-11-20 — Manager: приёмка закрыта подтверждением владельца

- Owner/Manager/Seller: владелец подтвердил, что приёмку прямого каталога считает пройденной.
- Password reset: владелец подтвердил, что проверку считает пройденной. Важно: во время реализации отдельное тестовое письмо не отправлялось; это owner-confirmed acceptance, а не сохранённый нами Resend delivery log.
- Cloudflare plant-care service binding: оставлен без изменений; владелец принимает его текущий статус. Отключение не требуется в рамках этой задачи и запрещено без отдельного согласования.
- Эти пункты закрыты как задачи текущего workstream. При будущих изменениях соответствующие сценарии проверяются повторно.

## 1. Главная ветка и репозиторий

- `main` — единственная главная и авторитетная ветка Florial. Все остальные ветки — исторические/вспомогательные refs; владелец решил не проводить их дальнейшую инвентаризацию, сравнение или удаление. В обычной работе их игнорировать и начинать новые задачи от актуального HEAD `main`.
- На дату последней проверки открытых PR было 0. Наличие старых веток не считается открытой задачей и не влияет на Production.
- GitHub branch metadata на 18.11.2026 показывала `main.protected=false`. Настройка защиты main — отдельная опция GitHub governance; не блокирует использование main как единственного источника истины.

## 2. Cloudflare Pages — dormant legacy variables

- Решение владельца от 18.11.2026: legacy-переменные `SUPABASE_*` / `VITE_SUPABASE_*`, которые могут оставаться в Cloudflare Pages Production/Preview, намеренно сохранены как неактивный резерв «на всякий случай».
- Они не являются частью действующей архитектуры Florial и не используются проектом. Не удалять, не изменять, не читать значения и не проводить повторные проверки только из-за их наличия.
- Возвращаться к этому вопросу только если владелец отдельно решит активировать Supabase или изменить инфраструктурную политику.

## 3. Текущие QA и технические вопросы

- **PostHog telemetry coverage:** live ingestion is active and five Florial events are confirmed in project `349453`. The code paths for `florial_phone_click`, `florial_chat_click` and `florial_checkout_start` were not present in the live event schema on 18.11.2026. Investigate delivery/trigger coverage before treating these as available analytics. Dashboard and evidence: `docs/FLORIAL_ANALYTICS_CONSENT_POSTHOG.md`.
- **Hreflang услуг:** ранее Production QA выявил неполные alternates для `avtomatizirano-kapkovo-napoyavane`. Проверить текущие BG/RU/EN HTML, исправить только SEO projection при подтверждении дефекта и повторно проверить все локали.
- **Растения и статьи:** Sanity Published read-back подтверждён, но live rendered HTML/browser QA остаётся неподтверждённым для категории `/category/rastenia` и статьи об оливе BG/RU/EN; для зимней статьи BG проверен, RU/EN остаются pending. Google recrawl/indexing не подтверждены. См. соответствующие audits в `docs/audits/`.
- **Hosted Sanity Studio:** проверить фактический hosted Studio deployment после последних schema updates, если работа затронет Studio; успешный Studio build в CI сам по себе не доказывает hosted deployment.
- **Gemini Manager smoke:** повторить только с авторизованной Manager-сессией и согласованной тестовой записью; root cause прежней ошибки не подтверждён.
- **D1 migration ledger:** актуальная Production сверка 2026-11-21 подтвердила миграцию `0017_manager_push_subscriptions`, таблицу и индексы; `PRAGMA foreign_key_check` — 0 нарушений. `PRAGMA integrity_check` остаётся недоступным через Cloudflare D1 API (`SQLITE_AUTH`); повторять его без изменения метода доступа не требуется.
- **Irrigation product SEO:** базовый аудит 2026-11-13 выявил 193/275 товаров без отдельного локализованного H1 и 143 с неполными RU/EN meta-полями. Это исторические counts, не актуальная перепись. Перед любым исправлением повторно получить live inventory; bulk apply, перезаписывающий заполненные поля, не использовать.
- **Google Shopping / Product Schema / Search Console:** продолжать строго по [дорожной карте](../roadmaps/GOOGLE_SHOPPING_SEO_ROADMAP_2026-11-18.md). PR #407 and PR #410 are merged; Product Offer remediation and brand parity are deployed to Production. CI for the corrected Product Schema and merge commit passed (see CHANGELOG and roadmap). Owner-provided Google Inspection Tool output on 19.11.2026 confirms successful crawl, indexing allowed, and Product, Merchant listings and Breadcrumbs detected without errors for Kumquat; the valve's later indexed state is owner-reported. These are URL Inspection observations, not a separately authenticated standalone Rich Results Test. Optional warnings remain: review/aggregateRating (do not fabricate), availability for `onRequest` (intentionally omitted), and shipping/return policy fields (blocked on confirmed business terms). Plant stock statuses for three palms were normalized in published Sanity; active plant counts are 26 inStock / 3 outOfStock / 21 onRequest with no root-vs-first-variant mismatch. The Offer helper files in `src/lib` and `functions/_lib` are currently identical but duplicated; consider a parity test or consolidation before future behavior changes. The BG `/terms` page remains marked as a legal-review draft, but the owner instructed to use the existing published rules for Google policy markup. Organization-level `MerchantReturnPolicy` now links to `/terms` using `merchantReturnLink` without inventing universal return conditions. Shipping markup remains open: current delivery terms do not specify the exact supported destination list or rate/transit-time values; do not infer country-wide or worldwide delivery. Dedicated Rich Results Test, broader URL Inspection/sitemap checks, Merchant Center account setup and commercial policy confirmation remain open. Merchant Center was confirmed not registered by owner on 18.11.2026.
- **Performance:** несколько старых release audits не имеют сопоставимых post-release Lighthouse/CLS/INP замеров. Не приписывать улучшение производительности без повторных измерений.

- **Google ProductGroup readiness:** Product Offer remediation passed CI on commit 92da3ec (Blog/Studio validation run 44355682859; D1 validation run 44355682858) and Cloudflare Preview deployed at https://9ba37c43.florial.pages.dev. Google Rich Results Test remains pending because the interactive testing application was not accessible through the available web reader; prefilled owner-run links are in the active roadmap/audit. Published plants dataset has 50 product documents with saleVariants and 0 documents with a non-empty SKU on any variant; current routing does not provide crawlable per-variant URLs. Do not implement ProductGroup or fabricate SKU/GTIN until real variant identifiers and variant URLs are added. Windsor.ai Search Console connector does not expose URL Inspection fields; use Search Console UI/API. Roadmap: [GOOGLE_SHOPPING_SEO_ROADMAP_2026-11-18.md](../roadmaps/GOOGLE_SHOPPING_SEO_ROADMAP_2026-11-18.md).

## 4. Намеренно приостановленная инженерная работа

- **Irrigation engineer assistant / Rain Bird 3500:** stage 7 (#349) уже объединён в `main` commit `1ddd1d99dd6cf086303c09ff2f856e96db84a8e6`. Workstream намеренно paused; stage 8 не начинать без отдельной просьбы владельца. Инженерные ограничения и порядок возобновления: [PAUSED_WORK_IRRIGATION_ENGINEER_ASSISTANT_2026-11-16.md](PAUSED_WORK_IRRIGATION_ENGINEER_ASSISTANT_2026-11-16.md).

## 5. Подтверждённое закрытие
- **2026-11-20 — внутренняя перелинковка доставки крупномерных растений закрыта:** 35 товаров, категория «Солитеры» (BG/RU/EN) и четыре страницы услуг обновлены в Sanity; Published read-back и Production HTML проверки прошли. Детали и snapshots: `docs/audits/2026-11-20-large-specimen-delivery-internal-links.md` и `docs/backups/sanity/2026-11-20-large-specimen-links-*.json`. Открытых действий по этой задаче нет.

- PR #383 (Manager plant catalog search controls / Seller permissions) merged в `main` commit `1716996c487c3dbfa6995b4eaa7a617cb90ad480`; не считать его открытой задачей.
- На момент сверки открытых PR: 0.
- Актуальный build/deployment статус зафиксирован в [REPOSITORY_RELEASE_READINESS_2026-11-18.md](../operations/REPOSITORY_RELEASE_READINESS_2026-11-18.md).


- **Google Product Schema validation:** PR #407's corrected Preview equipment and plant pages were parsed by Schema.org Validator: each 5 items, 0 errors, 0 warnings. Preview shows two Product and two BreadcrumbList nodes because middleware canonical URLs point to Production while client-rendered URLs use the Preview host; current Production equipment baseline has one Product and one BreadcrumbList. Official Google Rich Results Test is blocked by login/reCAPTCHA in the remote browser; no Google result exists yet. Rerun in an authenticated owner browser and after the corrected code is deployed to Production with approval. Roadmap: [GOOGLE_SHOPPING_SEO_ROADMAP_2026-11-18.md](../roadmaps/GOOGLE_SHOPPING_SEO_ROADMAP_2026-11-18.md).


## 2026-11-18 — PR #407 merged and Product Offer remediation deployed to Production

- PR #407 (Product Offer JSON-LD remediation, Google Shopping roadmap and stage-1 audit) merged into `main`; merge commit / exact `main` HEAD at verification: `458dd9d8e8edb78973a4660f3796f43d4d1c22d2`.
- Pre-merge comparison confirmed PR head `f30af1e940d8bccb627a55265c6fa6468651b520` was 42 commits ahead and 0 behind current `main`; the merge used expected head SHA protection.
- GitHub Actions on exact PR head `f30af1e`: Blog and Studio validation run `44358163151` — success; D1 migration validation run `44358126198` — success. A subsequent Blog and Studio run `44358126185` also succeeded. No workflow runs were returned for the merge commit itself; do not describe those PR-head checks as merge-commit CI.
- Cloudflare Pages Production deployment `3deb2a5d-cd16-4201-821e-7b6d6c7bba09` succeeded at `2026-11-18T18:08:28Z`; source branch `main`, exact source commit `458dd9d8e8edb78973a4660f3796f43d4d1c22d2`. Production aliases are `https://florial-bg.com` and `https://www.florial-bg.com`.
- The shared Product Offer implementation is now in Production. Schema.org Validator evidence in the PR applies to the Preview pages; the previous Production validator result is a pre-release baseline. Google Rich Results Test on Production has not yet been run and is not claimed as passed.
- Owner-run Google Rich Results Test links for Production:
  - Equipment: https://search.google.com/test/rich-results?url=https%3A%2F%2Fflorial-bg.com%2Fproduct%2Frain-bird-100-pga-9v
  - Plant: https://search.google.com/test/rich-results?url=https%3A%2F%2Fflorial-bg.com%2Fproduct%2Fcitrus-japonica-kumquat
- Stages 1 and 2 of the roadmap remain open pending authenticated Google Rich Results evidence and the remaining Search Console URL Inspection checks. Merchant Center account was confirmed by the owner as not yet registered; Merchant Center setup remains a later roadmap stage.
- No Sanity schema/documents, Cloudflare settings/secrets, D1 data/schema, Resend or Google settings were changed. The only Production change was the automatic Pages deployment from the explicitly approved PR merge.



## 2026-11-19 — Manager order details / proforma task closed

- PR #430 merged into `main` as `881db09ed84b0887560ddebc38fdcfa54aab4bcd`; implementation and documentation are in the authoritative branch.
- PR-head CI workflows passed and Cloudflare Preview succeeded. Cloudflare Pages Production deployment `6d8c4a4b-3cdc-43d8-a782-06223d32b55e` succeeded from the exact merge commit.
- Owner reports that the updated order workflow appears to work in the live interface; the task is paused at the owner's request.
- A separate independently observed Resend end-to-end delivery test to the customer and active Owner was not performed. Do not treat email delivery as independently verified. No live test order or test email was created by the assistant.
- Company email and IBAN are recorded in `docs/business/FLORIAL_COMPANY_PROFILE.md`.

## 2026-11-20 — delivery of large specimen plants service closeout

- Published service `df7893e8-902e-4265-921c-3cb0fd270cc8` is live at https://florial-bg.com/services/dostavka-na-edrorazmerni-rasteniya. BG/RU/EN public fetches returned HTTP 200 with localized metadata and indexable robots directives.
- No unresolved category decision remains: `planting` is the existing supported Gardener mapping in BG/RU/EN.
- Remaining verification boundary: no real Production enquiry was submitted, so the form's end-to-end delivery path was not tested. Do not create a test lead without approval.
- Detailed evidence and backups: `docs/audits/2026-11-20-delivery-plants-service-publication.md`.



## 2026-11-23 — GA4 rollout follow-ups

- **OPEN — Production analytics receipt:** PR #488 is merged and Pages Production deployment succeeded from exact merge commit `5ca0276fe3098f45a6871cb866f1ea96df325fb2`. A Realtime report immediately after deployment returned no events in the observed 30-minute window. Verify consent-gated tag loading and page/ecommerce events in Realtime/DebugView during an actual visit/session. Do not create a real order solely for testing without separate owner approval.
- **OPEN — privacy governance:** controller review of the analytics legal basis, Google provider terms, data retention and international transfer disclosures. Current BG/RU/EN copy is a technical disclosure update, not legal certification.
- **CLOSED — GA4 property configuration:** live read-back confirms EUR / Europe/Sofia, stream `16395579273`, email/query redaction and the existing `purchase` key event.


## 2026-11-23 — Blog performance release follow-up (PR #510)

- **CLOSED — implementation/merge/CI/Preview/Production:** PR #510 merged at f0913f3d379c718bc140d539e5b66beb7411a8f2; Blog/Studio CI 45267333166 and D1 validation 45267333146 succeeded; Preview 905e4a1d-f586-439e-abb9-f48802b5f177 and Production b7fd5ab1-4628-46b4-90af-8d6dd1853674 succeeded.
- **CLOSED — Production BG/RU/EN mobile HTML smoke:** localized title/intro, four category labels, localized Filters button, footer and blog preconnect hints were found in each rendered page; loading skeleton was absent after data loaded.
- **OPEN — matched performance measurement:** rerun PSI/Lighthouse at least three times on the same Moto G Power / Lighthouse 13.6 / low-end 4G profile and compare medians with the owner baseline (79 / FCP 0.9 s / LCP 2.7 s / TBT 10 ms / CLS 0.337 / SI 2.9 s). No after-change metric is claimed yet.
- **OPEN — visual/interaction QA:** screenshot review, actual filter dropdown open/close, category selection, combined filters, empty/reset state and desktop layout. Browser Use could not run due insufficient credits; rendered HTML smoke does not establish these behaviors.
- Evidence: docs/audits/2026-11-23-blog-performance-remediation.md and docs/ROADMAP_PERFORMANCE_OPTIMIZATION.md.


## 2026-11-24 — Equipment category SSR Catalog v1 verification

- **CLOSED — first HTTP response SSR proof:** exact-head GitHub Actions raw HTTP smoke passed for BG/RU/EN. The check uses Node native `fetch()` in the GitHub runner (no browser and no JavaScript execution), confirms 20 equipment product links in the server-rendered section, and compares their order with the CollectionPage ItemList.
- **CLOSED — code/CI/Preview:** latest verified PR head `17aefbb2781d24b401310d759dbe9cb678b4e945`; Blog/Studio run `45466168536` and D1 validation run `45466168430` passed; Preview deployment `34fe3142-5306-4391-afb5-d195691361a4` succeeded from the same SHA.
- **PENDING — integration/Production:** PR #531 awaits merge. After merge, verify the exact Pages Production deployment and run a read-only first-response smoke against the canonical BG/RU/EN category URLs. This does not close the separate 2026-11-23 Search Console indexability/canonical questions for other URLs.
- No Sanity documents/schemas, D1 data/migrations, Cloudflare configuration/secrets or Production settings were changed during implementation.


## 2026-11-24 — Equipment category SSR Catalog v1 — CLOSED

- PR #531 merged into `main` as `39e756fe63993557ee7702dee4eaefc6c8111b14`.
- Cloudflare Pages Production deployment `d558f601-ebc0-495c-ac2a-a900214a60ca` succeeded from the exact merge commit.
- Production raw initial-HTTP smoke run `45466953350` passed against `https://florial-bg.com` for BG/RU/EN. It uses native Node `fetch()` without browser execution or JavaScript hydration. Each response contained 20 server-rendered equipment product links; product-link order matched CollectionPage ItemList; RU/EN locale suffixes were retained.
- Preview raw smoke also passed, and exact code-bearing PR revision `17aefbb2781d24b401310d759dbe9cb678b4e945` passed 483/483 tests plus app/Pages Functions type-check, lint, website build, Studio type-check/build and D1 validation.
- No Sanity writes, D1 data/schema changes, Cloudflare settings/secrets or Production configuration changes were made.
- This closes the SSR catalogue implementation and release checks only. The separate 2026-11-23 Search Console noindex/canonical discrepancies for other URLs remain open in the comprehensive SEO audit.


## 2026-11-24 — SSR Content v1: homepage-first roadmap

- **OPEN — Phase 1: homepage initial HTML:** owner approved the workstream and explicitly set the order: homepage first; then services; blog; portfolio; contacts; About. The full sequential plan and per-phase acceptance criteria are in [SSR Content v1 roadmap](../roadmaps/SSR_CONTENT_V1_ROADMAP_2026-11-24.md).
- **IN PROGRESS — read-only homepage discovery:** inspect current Sanity queries/projections, locale fallback, category ordering, curated featured plants/equipment, service ordering, pinned blog cards, image handling and client hydration parity before implementing server output.
- **GUARDRAILS:** no Sanity writes; existing published service/blog/portfolio content is protected; no Header/menu/Footer/global shell/routing changes; no Cloudflare settings/secrets or D1 changes. Keep React UI and behavior intact.
- **ACCEPTANCE:** raw first HTTP response (native fetch, no JS) in BG/RU/EN must include the homepage's substantive sections, key content links and metadata; compare selected content/order with the hydrated app; run exact-SHA tests/build/Preview and Production smoke only after the phase is approved for release.
- Baseline at roadmap creation: main `f4e04913a2876bf863deef9fa1b7774b5c416a47`. Roadmap documentation is on branch `docs/ssr-content-v1-roadmap`; application implementation has not started.



---

## 2026-12-04 — Sanity CDN original-image remediation (PR #592 released)

1. **P0 image URL remediation — merged and deployed:** PR [#592](https://github.com/omaraandrey-dev/florial/pull/592) was merged into `main` at `72d38419ea5f685392b69187dfb9e8df5dc0abf6`. Cloudflare Pages Production deployment `1de47423-83e5-48b4-b2a6-c17e313f67bd` completed successfully from that exact SHA; aliases include `https://florial-bg.com`.
2. **Exact-main CI — passed:** Blog and Studio validation [run 47358575325](https://github.com/omaraandrey-dev/florial/actions/runs/47358575325) and full SSR/SEO regression [run 47358575408](https://github.com/omaraandrey-dev/florial/actions/runs/47358575408) both completed successfully for the merge SHA.
3. **P0 browser Network acceptance — open:** inspect 5–6 representative pages (R-VAN-24/R-VAN-14, ESP-TM2/ESP-BAT-BT, service pages, blog articles, equipment categories, plant pages). Every Sanity CDN image request must include `w`, `fit=max`, `auto=format`, and `q=75`. Record response bytes; 300 KB is an observed acceptance target, not a guarantee from query parameters. This has not yet been measured in a browser.
4. **P0 post-release log verification — open:** compare complete UTC-day Sanity CDN logs after the deployment. Confirm the unparameterized request count approaches zero and investigate any remaining raw URL source. The 2026-12-03 logs are pre-release evidence and must not be treated as post-fix results.
5. No Sanity asset/document edits or Production configuration changes were made. Do not claim traffic savings or a zero-original result until browser Network captures and comparable post-release Sanity logs support it.

## 14. Firecrawl Production performance baseline — 2026-12-10

- **CLOSED — read-only browser inspection:** Firecrawl + Chromium CDP replaced Browser Use for this checkpoint. Four controlled mobile route samples returned HTTP 200; actual transfer bytes, Brotli compression and Cloudflare cache headers are recorded in [the audit report](../audits/2026-12-10-performance-baseline-firecrawl.md).
- **CLOSED — SSR seed redundancy proof:** on all 275 equipment and 60 plant products, per-product `categoryIds` exactly matched `categories[]._id`; `slugValue` matched `slug.current`; `categoryTranslations` matched the corresponding Category Index translations. The three fields account for about 75,603 B equipment / 8,619 B plants in uncompressed JSON seeds.
- **OPEN — owner approval for develop-only implementation:** decide whether to strip those fields from browser seed after SSR generation first, then separately refactor GROQ projections/server builders to avoid fetching redundant fields. Preserve all product records, filters, sorting, pagination, localized labels, SEO, prices, stock and plant sale variants.
- **OPEN — stable lab metrics:** repeat multiple mobile and desktop runs under fixed profiles; LCP/INP/CLS/TBT were not reliably measured in this Firecrawl checkpoint and must remain unclaimed until valid captures exist.
- **OPEN — post-PR #597 Sanity verification:** wait for a sufficient observation period and compare complete UTC-day Request Logs. Aggregate daily usage is not evidence of causal savings.
- No runtime code, Sanity documents/schemas, Cloudflare configuration, D1, DNS, Resend or Production changes were made.


## 15. Пауза оптимизации после PR #597 и повторная проверка Sanity

- **Решение владельца от 10.12.2026:** не начинать дальнейшие runtime-оптимизации, пока не накопится несколько полных дней статистики после Production-развёртывания PR #597.
- После периода наблюдения получить Sanity Request Logs и сравнить API CDN, Live API, image requests/bytes и наиболее активные запросы. Экономия после PR #597 пока не доказана.
- До повторного анализа не менять runtime-код, Sanity-запросы, Production и не создавать оптимизационные PR. После анализа подготовить выводы и согласовать следующий этап отдельно.
- Firecrawl лимиты исчерпаны: не использовать его до 04.01.2027 включительно; возобновлять — не ранее 05.01.2027 и только при наличии лимитов.
- Baseline и подробные ограничения измерений: [performance baseline](../audits/2026-12-10-performance-baseline-firecrawl.md). Полное решение и критерии возобновления: [Sanity observation pause](../audits/2026-12-10-sanity-observation-pause.md).
