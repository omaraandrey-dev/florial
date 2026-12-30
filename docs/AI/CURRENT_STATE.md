## 2026-12-30 — Three long blog articles completed and published in all locales

- Completed the full BG/RU/EN editorial pass for:
  - `landshaften-dizain-proekt-zasazhdenie` — rebuilt all three language bodies, aligned section coverage, refreshed SEO metadata and localized image ALT text. Removed unsupported survival guarantees, the unsupported experience claim and unrelated trailing SEO fragments. Preserved both existing image assets.
  - `landshaften-proekt-nesebar` — retained the approved BG article and completed RU/EN to the same scope and terminology; removed the obsolete 50% advance claim from both translations; preserved all three image assets in every locale and added localized ALT text.
  - `podroben-landshaften-proekt-gradina` — live published BG/RU/EN content was re-read and confirmed complete; 16 images and the project-specific facts (38 planting positions vs 32 species; 3D views limited to two selected areas) were retained. SEO titles/descriptions were shortened to the documented length limits and published.
- Sanity project `bxvcy0qs`, dataset `production`. First two documents were backed up before editing in GitHub branch `content/blog-three-articles-complete-2026-12-30`; backup files are under `docs/content-backups/sanity/`.
- Published first two articles and performed a live published-perspective readback. Third article remained unchanged because it already matched the approved content.
- This was a Sanity content publication, not a code release. No application source, schema, infrastructure, D1, secrets or DNS were changed. Public browser rendering was not independently checked in this phase; Firecrawl browser QA remains scheduled from 2027-01-05.
- Editorial scope for these three articles is complete. Remaining independent tasks (GSC review, Merchant Center, Sanity cache measurement, Web Push Android test and browser QA) are not part of this editorial closure.

## 2026-12-29 — Blog corrections released to Production

- PR [#599](https://github.com/omaraandrey-dev/florial/pull/599) merged into `main`: `0459bc819b718ffe98c54747d82c32cb748d14fe`.
- Cloudflare Pages Production deployment `18dd0484-8b97-4636-b264-1c0db193796d` succeeded from the exact merge commit and is attached to `https://florial-bg.com`.
- Blog and Studio validation [52632806866](https://github.com/omaraandrey-dev/florial/actions/runs/52632806866) passed on the exact merge SHA: **665/665 tests**, app/Pages type-check, lint, website build, route manifest, read-only migration validation, Studio type-check/build.
- Full Production SSR/SEO regression and image-seed smoke [52632806297](https://github.com/omaraandrey-dev/florial/actions/runs/52632806297) passed against `https://florial-bg.com`: 21 blog articles and all other BG/RU/EN route groups, 1,390 sitemap URLs and 636 SSR image URL references.
- Both `main` and `develop` are synchronized at the merge commit. No cache purge or unrelated infrastructure/data changes.
- The three long blog articles have completed semantic BG/RU/EN editorial review and are published in Sanity Production. See the 2026-12-30 completion entry below.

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

## 2026-12-28 — 24-hour public Sanity cache rollout verified on develop

- - CI [Blog and Studio validation run 52295010752](https://github.com/omaraandrey-dev/florial/actions/runs/52295010752) passed on test/documentation head `b65a241c1d61df74defb95b5f31d42119a03943f`: **662/662 tests**, TypeScript, ESLint, website build, Pages route manifest, migration syntax/read-only dry-run, Studio TypeScript and Studio build.
- Full SSR/SEO regression [run 52294748073](https://github.com/omaraandrey-dev/florial/actions/runs/52294748073) passed on runtime head `093f3ba1877995a7f048608d958f2ba9151d3ccb`; it checked BG/RU/EN homepage, 25 service routes, 21 blog articles, 59 plant products + 17 plant categories per locale, 54 equipment categories and 275 equipment products per locale, contacts/About, robots and 1,390 sitemap URLs.
- Exact Preview deployment `54249271-9731-4119-8e45-3783d68748af` succeeded: `https://54249271.florial.pages.dev`, runtime commit `093f3ba1877995a7f048608d958f2ba9151d3ccb`.
- PR #598 remains open/unmerged. Production deployment `382c42fa-df5d-436f-bd64-afbcff05f1ba` was re-read and remains successful on `main` `becdf8930e540244510f5534628206a246923ad3`.
- 24-hour positive TTL, 60-second negative TTL, 24-hour sitemap/RSS edge cache; HTML response cache stays shorter. Checkout Live API validation unchanged.
- PR #598 open/unmerged. Production remains on `becdf8930e540244510f5534628206a246923ad3`. Request Logs measurement is pending after any approved release.

## 2026-12-28 — owner-approved 24-hour public Sanity cache policy implemented on develop

- Public published SSR reads through `querySanityData()` now use a 24-hour Cloudflare Cache API TTL; missing documents/empty article results retain a 60-second negative TTL.
- Scope includes Category Index v6, Category Products v2, product/category/service details, homepage, blog, services directory, contacts and About. Sitemap and services RSS edge caches also use 24 hours.
- HTML cache headers remain separate/short. Checkout remains on direct Live Sanity API and validates current prices; plant variant out-of-stock check remains live.
- Regression tests passed (662/662); full SSR/SEO Preview regression passed. Production not changed. See `docs/roadmaps/SANITY_TRAFFIC_AND_PREVIEW_CLEANUP_ROADMAP_2026-12-28.md`.

## 2026-12-10 — GROQ category-tree consolidation implemented on develop (CI/Preview verified; measurement pending)

- Owner approved a develop-only implementation reusing the existing Category Index v5 result across SSR and later JSON seed injection.
- `functions/_middleware.ts` now keeps one `CategoryIndexSeed` promise per `Request` in a `WeakMap`. Category pages use the matching plants/production category array for descendant resolution and category-product SSR; equipment product breadcrumbs use the production array; `onRequest` reuses the same promise when serializing `florial-category-index-ssr-data`.
- Added the `slugValue` projection to both v5 category datasets for compatibility with existing SSR navigation/breadcrumb consumers. The v4 and product-category-tree v1 GROQ query paths were removed from middleware; category-product GROQ and category-detail GROQ remain unchanged. The Category Index Cache API namespace was bumped from v5 to v6 so previously cached v5 objects cannot omit the added `slugValue` field.
- No product query projection, filtering, ordering, product variants, category detail data, SEO metadata, or Sanity documents/schema were changed.
- Runtime implementation commit: `8eafe227c712ed7e28d3b95f35bffcd8612de6a3`; final test/documentation head before this status update: `356d6ed8e8f8d7521209fcfe6c2f2e08b41fda7c`.
- Cloudflare Pages Preview deployment `59f12e9d-0e3c-49bf-a426-9fc60e23f652` succeeded: https://59f12e9d.florial.pages.dev.
- Full SSR/SEO regression run `48529453679` passed against the exact runtime Preview: 177 current plant product routes + 3 locale-preserving legacy redirects, 51 plant category routes, 162 equipment category routes, 275 equipment products per locale, and the remaining public SSR/SEO checks.
- Blog and Studio validation run `48530191338` passed on the final test head: TypeScript, lint, 652/652 tests, website build, Pages route manifest, migration syntax/read-only dry-run, Studio type-check and build.
- Raw HTTP smoke verified category and product routes in BG/RU/EN. Interactive browser hydration after this consolidation was not separately exercised; the earlier interactive check belongs to the preceding image-delivery batch.
- No savings are claimed yet. The 1,022 calls / 5.852 MB from 6–7 Dec remain a candidate baseline until fresh Sanity Request Logs confirm the reduction.
- `main`, Production, Sanity content/schema, Cloudflare settings/secrets, D1, DNS and Resend were not changed.

---

## 2026-12-10 — GROQ category-tree audit (read-only)

- v4 category tree: 374 requests / 2.860 MB in the 6–7 Dec control period.
- Equipment product-category-tree v1: 648 requests / 2.992 MB.
- Both are overlapping with the v5 category-index seed already fetched on the same routes. Published Sanity comparison found zero differences across 54 production and 17 plants category records for all consumer-relevant fields.
- Candidate reuse amount: 1,022 calls / 5.852 MB for the control period; not yet realized or claimed as savings.
- Proposed request-scoped shared category seed reuse is documented in the Sanity roadmap. No GROQ runtime code was changed.

---

## 2026-12-10 — Sanity image remediation in develop; validation pending

- Current `main`: `930cc2d3827d79a249b7088d970acd990a3553b6`; current runtime commit on `develop`: `3c1f4927e0112cc268a8f4a8b6c99920bb4ece3b`. PR #597 remains open and unmerged.
- Owner approved a develop-only change to normalize category-index and category-product SSR hydration image URLs to `w=640` before serialization. The product seed retains every product and the plant main/gallery image choices.
- Responsive `srcSet` candidate widths are now limited to up to 2× the preferred slot width, source dimensions and 1600px maximum.
- Regression tests added for candidate-width policy and transformed category seed image fields.
- Cloudflare Pages Preview check succeeded for the runtime commit: `9628da45-3d00-4429-8690-d612f68c92b5` / https://9628da45.florial.pages.dev.
- Exact runtime commit full SSR/SEO regression passed (run 48522252580). Final-head Blog/Studio validation passed (run 48522818362): TypeScript, lint, all 651 tests, website build, Pages route manifest, read-only migration checks, Studio type-check/build.
- Preview HTML verified six plant/equipment category routes across BG/RU/EN. All returned localized HTML and no untransformed Sanity CDN URLs. Parsed BG seeds: plants 60 products / 161 image references; equipment 275 / 273; category index 71 categories / 70 image references.
- Browser interaction on BG plants category confirmed hydration, filter panel and controls, sort-by-price reordering, 20 cards per page and 4-page pagination; no runtime errors. Equipment category displayed the expected irrigation equipment and parameterized image URLs; no runtime errors. Resource inspection saw 31 Sanity image entries; all 20 equipment product-card images selected `w=480` at about 266px rendered width, while small category thumbnails selected `w=160`.
- Cross-origin timing restrictions (TAO) made `transferSize`, `encodedBodySize` and `decodedBodySize` unavailable (all zero); actual image bytes remain unmeasured.
- Browser Network/HAR and actual response-byte measurements remain pending; no CDN savings are claimed.
- No `main`/Production, Sanity content/schema, Cloudflare settings/secrets, D1, DNS or Resend changes. Washingtonia routing, category query consolidation, Preview cache HIT/MISS instrumentation and GROQ projection reduction remain separate tasks.

---

## 2026-12-10 — Sanity image/data efficiency: read-only audit handoff

- Verified branch starting point: main 930cc2d3827d79a249b7088d970acd990a3553b6; develop 8349413fb1bb468e1bc5b6fe4f39fc297bc52065. Fetch live refs again after documentation commits. PR #597 is open and unmerged.
- Request Logs control period is **2026-12-06–2026-12-07 UTC only**. Baseline: 2,330 image requests / 603.32 MB; 7,511 GROQ queries / 55.29 MB.
- Corrected large-image split: 337 responses >300 KB = 286 transformed / 51 untransformed; 160 >1 MB = 142 transformed / 18 untransformed.
- All 75 untransformed image requests are crawler-attributed. Their 73 unique assets were mapped to published Sanity imageAsset docs (42 plants / 31 production). Live Production HTML confirms raw image URLs inside the two SSR JSON seeds; exact per-request referer is unavailable.
- **Confirmed code-level source:** functions/_middleware.ts projects raw image URLs into florial-category-index-ssr-data and florial-category-products-ssr-data. Visible DOM images are transformed; serialized seed URLs are not.
- Crawler UA families account for 90.8% of image bytes in the control period. This supports fixing the emitted URLs/data, not blocking crawlers.
- SSR seed sizes: plants category 60 products / 130,235 chars; equipment root 275 products / 504,618 chars; category-index seed 66,580 chars / 70 image refs. Product records support client filtering/sorting/pagination; field trimming needs consumer tests.
- Category query overlap: v5 index 2,071 calls; product-category-tree-v1 648; category-tree-v4 374. Query consolidation is a candidate. Cache implementation exists, but runtime HIT/MISS is unknown.
- **Current phase:** read-only mapping and source analysis substantially complete; remediation scope prepared but not implemented. No runtime source/tests, Sanity data/schema, Cloudflare configuration/secrets, D1, DNS, Resend or Production resources changed.
- Next: obtain explicit scope approval for a develop-only runtime change that normalizes SSR seed image URLs and adds regression tests; separately approve query consolidation and Preview instrumentation. Production remains a separate approval gate.
- Washingtonia routing conflict remains separate and untouched.


## 2026-12-05 — Sanity image delivery follow-up (read-only)

- At the start of this read-only follow-up, `main` was `930cc2d3827d79a249b7088d970acd990a3553b6` and `develop` was `0d00f53e6187125a34c4925fe90ceb77f846b085` (6 commits ahead / 0 behind / no file differences; retained history only). The audit closeout then added documentation-only records to `develop`; the resulting `main...develop` file delta is limited to five documentation files and contains no runtime/test/configuration changes.
- Production image runtime: PR #592 commit `72d38419ea5f685392b69187dfb9e8df5dc0abf6` passed exact-main Blog/Studio validation (run 47358575325) and full SSR/SEO regression (run 47358575408). Cloudflare Pages deployment `1de47423-83e5-48b4-b2a6-c17e313f67bd` succeeded from that exact commit on 2026-12-04 14:52 UTC. The latest successful canonical Production deployment is `713d23eb-293d-4d7e-b866-08d644af8580`, from `48fa8a4ddde7e0245de6c67b5eed523c3fa27781`; the later documentation-only main commit `930cc2d...` was skipped by Pages `path_config`, so no new runtime deployment was expected.
- Read-only live HTML spot-check on 2026-12-05: 7 routes returned HTTP 200 — `/`, `/category/vsichko-za-polivane`, `/category/rastenia`, `/product/rain-bird-100-pga-9v`, `/product/evropeyska-vetriloobrazna-palma`, `/services/avtomatichno-napoyavane`, and `/blog/kapkovo-napoyavane-hrasti-zhivi-ogradi-maslini-palmi`. Across these page snapshots, the sum of per-page-deduplicated Sanity CDN image URL references was 140 (cross-page duplicates are not removed). Every inspected Sanity image URL included `w`, `fit=max`, `auto=format`, and `q=75`; no nonconforming URL was found in this sample.
- This is HTML/DOM URL verification, not browser Network byte measurement. Actual image response sizes, the 300 KB acceptance target, whole-site raw-original request count, and causal CDN savings remain unverified.
- Sanity project `bxvcy0qs` usage snapshot on 2026-12-05: month-to-date API CDN Requests 44,623; direct API Requests 14. Daily history (CDN / direct): Dec 1 21,080 / 0; Dec 2 3,715 / 1; Dec 3 12,310 / 9; Dec 4 6,296 / 4; Dec 5 1,222 / 0. Dec 5 is partial; the usage tool's last-recorded timestamp is 00:00 UTC. Dec 4 includes both pre- and post-image-deployment traffic. These aggregate counters do not identify image URLs, routes, tags, or response bytes and must not be treated as proof of savings.
- The connected Sanity tools expose aggregate usage snapshots/history but no Request Logs download action. Sanity's self-serve documentation says the export is available in Manage → Usage → Request logs, covering up to the last 7 days through the day before download, capped at 1 GB, with one new export every 24 hours. A fresh NDJSON.GZ export is required to analyze `body.responseSize`, image URL parameters, status and tags.
- No runtime code, Sanity content/schema, D1, Cloudflare configuration/secrets, DNS, Resend, or Production resources were changed during this follow-up. No code defect was identified that justifies an unmeasured runtime change.

---

## Исторический checkpoint 2026-12-04 — Post-PR #594 and image audit checkpoint

- Current repository baseline: `main` = `develop` = `48fa8a4ddde7e0245de6c67b5eed523c3fa27781` before this documentation-only update.
- Latest main merge commit: `48fa8a4ddde7e0245de6c67b5eed523c3fa27781` (PR #594). Cloudflare Pages Production deployment `713d23eb-293d-4d7e-b866-08d644af8580` was verified successful for that commit. Runtime image URL implementation was introduced by PR #592 at `72d38419ea5f685392b69187dfb9e8df5dc0abf6`.
- Code audit: previously identified public raw-image paths are corrected in current main; the irrigation assistant uses 160 px transforms, ValveServiceCrosslink uses 640 px, and fallback logo/SEO images use bounded 1200 px transforms. The shared helpers cover client/SSR/Manager and auxiliary email/PDF paths as asserted by `tests/sanity-seo-image-url.test.mjs`.
- Production browser audit (read-only, six routes): HTTP 200 on all six; 101 Sanity CDN image resources observed, all transformed; all inspected image elements loaded. Actual transfer bytes were unavailable due to TAO restrictions. The 300 KB per-image target, zero raw-original count across the whole site, and causal CDN savings are not proven.
- Owner decision: leave the 44×44 Studio-only image preview in `studio/components/KitComponentPreview.tsx` unchanged. No test is added to require a change the owner explicitly declined.
- No runtime or live-service mutations were made.

---

## 2026-12-04 — Sanity CDN remediation Production release and branch sync

- PR #590 merged to `main` first (`8acbdd13c3cb2e26cc0e1a5bc902e9eda42bac1f`); PR #592 merged second (`72d38419ea5f685392b69187dfb9e8df5dc0abf6`). Both are closed with `merged=true`.
- Cloudflare Pages Production deployment `1de47423-83e5-48b4-b2a6-c17e313f67bd` succeeded from exact `main` SHA `72d38419ea5f685392b69187dfb9e8df5dc0abf6`; aliases include `florial-bg.com` and `www.florial-bg.com`.
- Exact-main Blog/Studio validation run `47358575325` and full SSR/SEO regression run `47358575408` completed successfully.
- `develop` synchronized to Production `main` with merge commit `30100d822ec8b30dc4ee6ffdd1ad261b89ebb914`; parent list includes previous `develop` HEAD `e7c313960048f025279e6a7b26a62b321dbb6b0e` and Production `main` SHA `72d38419ea5f685392b69187dfb9e8df5dc0abf6`. Compare: 73 commits ahead / 0 behind, no changed files; retained commit history is not outstanding source diff.
- Remaining image acceptance is not complete: inspect 5–6 live pages in browser Network, record actual Sanity CDN response bytes, then compare complete post-release UTC-day Sanity logs. No measured traffic savings are claimed.

## 2026-12-04 — documentation and branch-state reconciliation

- Repository checkpoint immediately after the first reconciliation batch (2026-12-04): `main` `02042eef27d579c2793059baac2bcbae03a4ea2e`; `develop` `b95d3d7c37990828b3d69bfa7254314c31d07446`.
- GitHub compare at that checkpoint: 66 commits ahead / 0 behind. This is an ancestry/commit count, not a count of outstanding files or tasks; the repository has retained historical and integration commits. Later documentation closeout commits advance `develop`; always resolve the live HEAD before a new task or release.
- PR #543 is merged and closed (merge commit `7465914b61f859768b073d1f678f9d22161e9ba6`); it is not an active transitional PR. PR #585 is merged and its Production deployment, exact-main CI and raw HTTP/SSR checks are verified in the entries below.
- Documentation corrections in this reconciliation do not change application runtime, Sanity content/schema, D1, Cloudflare configuration/secrets, DNS or Resend.
- Branch protection is a separate repository-governance control. No branch-protection/ruleset settings were changed in this task; verify the exact required checks before enabling enforcement so the Production release flow is not accidentally blocked.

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

## 2026-12-04 — PR #585 released to Production; category SSR seed acceptance recorded

- Owner explicitly approved the release. PR [#585](https://github.com/omaraandrey-dev/florial/pull/585) was squash-merged from `develop` to `main`; Production merge commit: `89f940859338d9e65bcf7e570e9e07ecc6c37334`.
- The merged scope includes the versioned SSR category-products JSON seed, locale/dataset/category validation and client reuse, missing-category-scope fetches, `category-products-v2` cache TTL **300 seconds**, 20-card page size, and the related targeted image-resize fixes and documentation already present in the integration PR.
- Exact pre-merge PR-head CI on `b4f1809d4949e752b3ddc45cb2c225de03626e7f`: Blog/Studio validation [run 47319522436](https://github.com/omaraandrey-dev/florial/actions/runs/47319522436) passed; full SSR/SEO regression [run 47319522264](https://github.com/omaraandrey-dev/florial/actions/runs/47319522264) passed; quick smoke [run 47319522411](https://github.com/omaraandrey-dev/florial/actions/runs/47319522411) was skipped by its configured condition (not failed).
- Exact Preview acceptance against `https://fa52049d.florial.pages.dev`: plant category rendered 20 cards from the versioned SSR seed; pagination showed cards 21–40 (2/4); equipment controllers rendered 20 cards and category-scope navigation to “Autonomous controllers” rendered 10. No duplicate full product-list fetch was observed on initial hydration or that scope transition.
- Client-side filtering and price sorting worked without additional Sanity CDN query requests; the “Palms” filter returned 18 items. Search returned 131 Rain Bird matches and made its separate expected production/plants CDN requests. Empty cart state rendered correctly; no order was placed.
- Preview navigation measurement: decoded HTML body 173,716 bytes; encoded body 23,219 bytes; transferSize 23,519 bytes. Treat these as a sampled Preview navigation measurement, not Production traffic savings.
- **Cache evidence boundary:** code and regression tests confirm the category-products cache TTL is 300 seconds, with fallback and in-flight deduplication. A live wait-and-expiry/refill test across the full 300-second interval was not performed. HTML response cache `s-maxage=30, stale-while-revalidate=60` is a separate layer.
- No measured Sanity API savings are claimed. Request-level tag attribution, comparable complete Production UTC-day counters and causal savings remain open. Search/cart/order-time validation remain independent.
- Post-merge exact-main-SHA CI is running: Blog/Studio [run 47329861753](https://github.com/omaraandrey-dev/florial/actions/runs/47329861753) and full SSR/SEO [run 47329861563](https://github.com/omaraandrey-dev/florial/actions/runs/47329861563). Their final conclusions and the Cloudflare Pages Production deployment must be recorded only after they complete and the deployed commit is verified.
- After squash merge, `develop` was synchronized to `main` without force-push via merge commit `2947aa03c4181e380e3dd251cc25534df33432c6`; its tree matched the Production tree before documentation closeout.
- No Sanity documents/schema, D1 data/schema, Cloudflare settings/secrets, DNS or Resend configuration were changed as part of this release or acceptance.

---

## 2026-12-04 — category SSR product seed integrated into develop (Preview acceptance pending)

- PR [#587](https://github.com/omaraandrey-dev/florial/pull/587) was merged into `develop` at `6f96516cdd239d89fa483d0d25b84ab321a8cd58` on 2026-12-04 10:39 UTC. Duplicate PR #586, which incorrectly targeted `main`, was closed without merge.
- Cloudflare Pages Preview deployment `fa52049d-baa1-416d-a160-182e24643657` succeeded from that exact merge commit: https://fa52049d.florial.pages.dev. This is a Preview only; `main` and Production were not changed.
- At documentation update, `develop` HEAD is `d4594054f01696266af39a583a04367e6bbea6df`; `main` remains `0b777e2045fcc300e46526d01a7b31f1b4264058`. GitHub compare: develop 26 commits ahead / 0 behind; the ahead count includes retained branch history and other develop work, not 26 commits from this task.
- Blog and Studio validation for the PR head `07fa5908001d52dd931c5de5dd6f057593a46fe7`, run [47316738875](https://github.com/omaraandrey-dev/florial/actions/runs/47316738875), passed: 646/646 tests, application/Pages type-check, lint, website build, route manifest, migration checks, Studio type-check and build. This is PR-head CI evidence, not a merge-SHA CI claim.
- The failed quick-smoke run [47316738842](https://github.com/omaraandrey-dev/florial/actions/runs/47316738842) belonged to duplicate PR #586 (base `main`), not merged PR #587. It timed out waiting for a Cloudflare Pages check on runtime-bearing commit `77f8f8f9006a4c38a9c8a338f0ab386a2bb8faab`; no HTTP smoke steps ran. PR #587 targeted `develop`, so the PR quick-smoke workflow (configured for PRs targeting `main`) did not run for it.
- Implementation on `develop`: versioned locale/dataset/category-scoped `florial-category-products-ssr-data` seed; validated React initialization and loaded category-scope tracking; category-scoped fetches for uncovered scopes; Sanity category-product cache TTL 300 seconds; rendered category page size remains 20. Search, cart and order-time price validation remain independent.
- **Still open before release acceptance:** raw HTTP checks against the exact Preview in BG/RU/EN; confirm seed payload and 20 rendered cards; interactive browser/Network verification that a valid seed suppresses the initial `browser.catalog.*` request and that out-of-scope navigation, filtering, sorting, search and cart still work; capture HAR/HTML size. No measured API savings or payload-size reduction is claimed.
- No Production merge/deployment, Sanity document/schema writes, D1 changes, Cloudflare settings/secrets/DNS changes or Resend changes.

---
## 2026-12-03 — Sanity SEO image URL optimization (released to Production)

- PR #579 was merged into `develop`; release PR [#580](https://github.com/omaraandrey-dev/florial/pull/580) was merged into `main` as `5f47cc12c763469026112b44852353ac7c397c23`.
- Cloudflare Pages Production deployment `f6cf77e1-47da-4e75-996d-3547ae88bed3` succeeded from the exact main merge commit.
- Exact merge-SHA Blog/Studio validation [run 47088631126](https://github.com/omaraandrey-dev/florial/actions/runs/47088631126) passed: 635/635 tests, app/Pages type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and build.
- Exact Production SSR/SEO regression [run 47088631173](https://github.com/omaraandrey-dev/florial/actions/runs/47088631173) and Preview regression [run 47088314012](https://github.com/omaraandrey-dev/florial/actions/runs/47088314012) passed across BG/RU/EN route groups.
- Fixed JPG URLs are used for OG/Twitter and Product, Service and BlogPosting JSON-LD; normal SSR images remain responsive and dimensionless Sanity fallbacks use `auto=format`. Florial logo fallback and dimensions are unchanged.
- `develop` was synchronized with Production `main` using merge commit `61a6c4bb868c384c7e868b2f4faf44098f1dd96f`; no force-push.
- No Sanity data/schema, D1, Cloudflare settings/secrets, DNS, Resend or Manager upload settings changed.
- Remaining post-release acceptance: social previews, transparent PNG inspection, Google Rich Results and comparable Sanity request-log measurement. No measured traffic savings are claimed.

---



## 2026-12-03 — PR #577 merged; final branch and documentation reconciliation

- PR [#577](https://github.com/omaraandrey-dev/florial/pull/577) is merged into Production `main`. Merge commit: `2bc4342308b275d444e9b372978c95c56e63cb1b`.
- Pre-closeout `develop` head was `d37b77c2785620b336a36de7a9ff30140ab4d602`; it contained the Production merge through the synchronization commit. The five-file documentation closeout described here was committed afterward on `develop`; no force-push, reset, rebase or history rewrite was used.
- At the pre-closeout comparison, GitHub reported `develop` 15 commits ahead / 0 behind `main`, with **no changed files**. That 15-commit difference was retained branch history, not pending source changes. The subsequent five-file documentation closeout is the intentional diff for the final integration PR.
- Before the documentation closeout, core documentation blob checks confirmed identical content on both branches for `AI_INSTRUCTIONS.md`, `docs/AI/START_HERE.md`, `docs/AI/OPEN_QUESTIONS.md`, `CHANGELOG.md`, `docs/operations/BRANCH_HYGIENE.md`, the roadmap index and the Sanity API stabilization roadmap. The five files listed in this closeout are the deliberate documentation updates to integrate.
- Exact merge-SHA CI passed: Blog/Studio validation [run 47073687988](https://github.com/omaraandrey-dev/florial/actions/runs/47073687988) and full SSR/SEO regression [run 47073687973](https://github.com/omaraandrey-dev/florial/actions/runs/47073687973). The Draft-only quick smoke was skipped as intended for a Ready PR.
- Dedicated docs-only synchronize acceptance passed: [Blog/Studio gate run 47073392563](https://github.com/omaraandrey-dev/florial/actions/runs/47073392563) and [SSR/SEO gate run 47073392631](https://github.com/omaraandrey-dev/florial/actions/runs/47073392631); both lightweight workflows succeeded and skipped their expensive validation jobs because the latest relevant code had already passed.
- Cloudflare Pages skipped the docs/CI-only merge commit with `path_config`; no new Production build or deployment was expected or created. The latest successful Production deployment remains PR #576 deployment `d7f4feb3-abcb-462f-ac8b-292c64633a81`, from commit `235e935859b976478d4252f5228019021ef5fea6`.
- No runtime application code, Sanity documents/schema, D1 schema/data, Cloudflare settings/secrets, DNS or Resend configuration changed in PR #577. No Production deployment is claimed for this documentation/CI-only release.
- **Remaining roadmap work is separate:** obtain comparable full-UTC-day Sanity usage and request-level attribution for the 2–3 December measurement window; complete broad interactive browser QA when an approved browser session is available; verify repository branch-protection settings with an authorized administrator. Do not claim measured API savings from aggregate counters alone.
- The old open irrigation PRs #528 and #529 are not part of this integration and were not merged or modified.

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


## 2026-12-01 — Header brand and category-index separation on develop

- PR [#576](https://github.com/omaraandrey-dev/florial/pull/576) is open, Ready for review, mergeable, base `main`, head `develop`. It is not merged; no Production deployment has occurred.
- Final checked `develop` HEAD: `5ed3eeb1a4da40a35ccbff3b5351dbcb1227c644`. The PR diff is 16 files; `develop` is 73 commits ahead of `main`, 0 behind.
- Exact-head validation run [46650699361](https://github.com/omaraandrey-dev/florial/actions/runs/46650699361) passed: 624/624 tests, app/Pages Functions type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and build.
- Exact-head full SSR/SEO regression [46650699410](https://github.com/omaraandrey-dev/florial/actions/runs/46650699410) passed against Preview `https://05ff1c9b.florial.pages.dev`. It covered BG/RU/EN homepage, services and 25 service details, blog index and 19 articles, 60 plants/17 plant categories, 54 equipment categories/275 products, contacts, About, robots, sitemap (1,384 unique URLs), noindex routes, and the expanded 21-request category-index route-boundary check.
- The exact-head Ready-PR quick smoke [46650699331](https://github.com/omaraandrey-dev/florial/actions/runs/46650699331) was skipped as designed because quick smoke is Draft-only. The expanded focused smoke also passed on the earlier exact source revision [run 46649801042](https://github.com/omaraandrey-dev/florial/actions/runs/46649801042); the final full regression independently reran the same category-index route-boundary script.
- Static Header identity removes the Content Lake lookups for site name and logo metadata. The logo image itself still loads from the Sanity CDN; this remains a CDN asset request, not a GROQ/Content Lake query.
- Category-index SSR data is included only on `/about`, `/category/*`, `/product/*` and `/products/*`. Homepage keeps its own combined seed; services, blog and contacts do not receive the category-index seed. About intentionally needs category imagery. Homepage-only service fallback remains scoped to the homepage.
- **Not yet measured:** actual Sanity API request reduction. After an approved Production release, measure with fresh Request Logs/usage attribution; do not infer savings from CI or payload size.
- **Not yet performed:** interactive browser/hydration QA. Raw HTTP SSR checks do not prove post-hydration interactions.
- No Sanity writes, D1 changes, Cloudflare settings/secrets, DNS, Resend or Production actions were performed.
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

## 2026-12-01 — Static Header navigation released and deployed

- **RESOLVED:** PR #573 merged into `main` as `b74062ca371ac681297f52148016fa6391d3f7a6`.
- **RESOLVED:** static localized Header menus are deployed to Production. Plant list: all 16 currently published non-root plant categories plus all plants. Irrigation list: 10 current direct child categories plus all irrigation equipment. Services: all services, four specialist pages and the separate engineer delivery page.
- **PASSED:** exact-head CI run `46621304565` — 622/622 tests; app/Pages type-check; lint; website build; route manifest; read-only migration dry-run; Studio type-check/build.
- **PASSED:** Cloudflare Pages Production deployment `b16498f9-ea2a-46ad-aea6-02ae659f80ab`, exact source SHA `b74062ca371ac681297f52148016fa6391d3f7a6`, build and deploy stages successful; aliases `florial-bg.com` and `www.florial-bg.com`.
- Header menus no longer depend on Sanity category/service arrays. Catalogue SSR/category data, homepage sections, About/Home page service cards, site settings and logo remain intact.
- **RESOLVED — branch reconciliation:** `develop` now contains Production `main` through merge commit `1ad090806b36aface4b61e118d5ea1e8d96273a4` (parents: previous develop `63793bf90841cad525bcab9192f63caa6c1b7e0e` and main `77d1789da91887a7b6329692041d0f08fae6d1af`). Compare at sync: 25 ahead / 0 behind. Recovery ref: `backup/develop-pre-reconciliation-2026-12-01`.
- **OPEN:** interactive browser/hydration QA. Production homepage HTML was opened and rendered; specialist URLs are present in App routing and sitemap, but this turn did not complete interactive browser checks.

---

## 2026-12-01 — Static Header menu implementation in progress on feature branch

- Implemented fixed localized menu definitions for plant categories, irrigation equipment categories and the six agreed service destinations.
- Header no longer accepts dynamic services/categories/plantCategories props; App no longer passes these arrays. The client fallback category requests used only by Header navigation were removed.
- Catalogue category SSR seed, homepage category/product/service content, About page service data and site identity/logo loading are preserved.
- Existing service specialist routes were verified in App routing and sitemap; the delivery route remains `/services/dostavka-poliv`.
- Feature branch: `feat/static-header-navigation-2026-12-01`. PR/CI/Production status will be recorded after validation.

---

## 2026-12-01 — current verified release state

- **Production main:** `e7a89563e2c44f5335eb694d960d557320e3fe9d` — PR #568 merged.
- **develop:** fast-forward synchronized to the same merge commit; no ahead/behind divergence at synchronization time.
- **Cloudflare Pages:** Production deployment `fb6a8b35-1518-4158-a9cf-d8bf9ce38353`, exact source SHA `e7a89563e2c44f5335eb694d960d557320e3fe9d`, build and deploy stages successful (2026-12-01 09:12:26 UTC).
- **CI on exact pre-merge develop head `45116e66773b921bbfac7e4264106b2909ae3aa2`:** Blog/Studio validation `46441944813` passed; full SSR/SEO `46441945079` passed. Ready-PR quick smoke `46441944850` skipped as designed; earlier Draft smoke `46417665295` passed.
- **Released changes:** two-tier SSR CI is in `main`; public delivery-zone tariff display uses published Sanity API CDN; server-side checkout/order validation remains Live API.
- **Open:** post-reset Sanity Request Logs and actual request attribution; interactive browser/hydration QA. No measured Sanity API savings are claimed. Do not spend Browser Use credits without owner approval.
- No Sanity content/schema writes, D1 changes, Cloudflare settings/secrets, DNS or Resend changes were performed during this release.

---

## 2026-11-30 — develop/main synchronization and exact-head verification

- **Branch sync:** `develop` contains current Production `main` through two-parent merge commit `cae0b5a8927d193210aa254e0a6bf09f526e172c` (parents: pre-sync develop `6ce7d629732327db1ca7930bed08e2eb18b02339` and main `25d1906e47b19e9f39176096d003a3f66bc0af2b`). GitHub compare: 94 commits ahead, 0 behind. No force-push, rebase, reset or history rewrite.
- **Exact merge-head checks:** `validate` run [46428652500](https://github.com/omaraandrey-dev/florial/actions/runs/46428652500) passed; full SSR/SEO regression run [46428652502](https://github.com/omaraandrey-dev/florial/actions/runs/46428652502) passed; Cloudflare Pages Preview check completed successfully for the same commit.
- **Quick smoke:** run `46428652275` was skipped because PR #568 was already Ready (not Draft). This is the configured two-tier behavior, not a failure. The earlier Draft quick smoke run `46417665295` passed. The workflow on develop includes the `BASE_SHA` ancestry guard and never substitutes Production for a missing Preview.
- **PR #568:** open, Ready for review, mergeable, base `main`, head `cae0b5a8927d193210aa254e0a6bf09f526e172c`. It remains unmerged; no Production release has occurred.
- **Remaining scope in PR #568:** public delivery-tariff display in `src/pages/IrrigationSupportPage.tsx` now reads from the published Sanity CDN; its regression test is in `tests/sanity-live-api-tagging.test.mjs`. Checkout/order validation remains on Live API. Other PR changes are documentation/status updates.
- **Safety boundary:** no Production merge/deployment, Sanity write, D1 change, Cloudflare settings/secrets change, DNS change or Resend action was performed by this synchronization.
- **Still open:** owner decision before any `develop → main` release; post-reset Sanity Request Logs/usage attribution; interactive browser/hydration QA. CI/Preview validation of the synchronized head is complete. HTTP smoke counts are not Sanity API usage measurements.

---

## 2026-11-30 — latest verified project checkpoint

## 2026-11-30 — CI two-tier SSR validation (implementation on develop)

- Added Draft-PR quick SSR smoke workflow and representative runner; it checks BG/RU/EN first-response routes, robots, sitemap and noindex pages without querying Sanity inventory directly.
- Full SSR/SEO regression is now gated to Ready PRs and later commits to Ready PRs; it remains mandatory for relevant Production pushes and manual dispatch. Full dynamic route coverage is preserved.
- Policy and scope: [Two-tier SSR validation](../operations/GITHUB_ACTIONS_TWO_TIER_SSR_2026-11-30.md).
- Implementation is in PR #568. Final quick-smoke run, Ready-PR full regression and Production release remain pending. No measured API/Functions savings are claimed.

- GitHub main (Production): 7587431a9b03a1e443fdfb725201014a6fc63938. Main is an ancestor of develop.
- At the documentation-closeout checkpoint before this update, develop was 614c8c5036f5bb865b32941ae22f1f7e50733f43 (ahead 68 / behind 0 versus main). A comparison from the validated code/test head e33599b66c4b69816e189acdc3b50fffe68d0c50 confirms the 12 intervening commits changed documentation files only; no source or test files changed. This closeout adds further documentation-only commits, so query GitHub for the live HEAD.
- The code/test head e33599b66c4b69816e189acdc3b50fffe68d0c50 passed Blog/Studio validation run 46410937076 (620/620 tests, app/Pages type-check, lint, website build, route manifest, read-only migration dry-run, Studio type-check/build) and full SSR/SEO run 46410937018.
- Preview deployment 839b9b2f-7fe4-4215-b7fb-540a6680971c succeeded from runtime source d2fb95a1a63dde9ad14941849713d0adc12c159d. BG/RU/EN raw HTTP SSR/SEO regression passed. Browser hydration/interaction QA remains unperformed.
- PR #568 is Draft/open from develop to main. It has not been merged. No Production release of the tariff CDN migration has occurred.
- Cloudflare Production deployment remains b7a43e9c-4784-4ac2-835a-837a72687153 from main SHA 7587431a9b03a1e443fdfb725201014a6fc63938 (success).
- Sanity Usage API snapshot 2026-11-30: direct API Requests 253,868 / 250,000; API CDN Requests 147,482 / 1,000,000. Direct API daily counts were 1 on Nov 28 and 0 on Nov 29–30, but the direct quota was already exhausted, so zero does not prove zero attempted calls.
- Open: fresh Request Logs attribution after the 2026-12-01 quota reset; browser interaction/hydration QA; owner approval before Production release. The connected Sanity tools expose usage snapshot/history but no Request Logs export action.

---
---

## 2026-11-30 — Sanity API stabilization: delivery tariffs moved to CDN on develop

- Owner approved using Sanity's published API CDN for the public delivery-zone tariff display because rates change approximately annually or less often and short cache propagation is acceptable.
- `src/pages/IrrigationSupportPage.tsx` now imports and calls `sanityClient` (`useCdn: true`) instead of `sanityLiveClient`; query fields, tag `browser.delivery.zones`, localization and UI states are unchanged.
- Regression test updated: delivery tariff page must use CDN; remaining direct browser SDK read is the authenticated Manager plant-category operation.
- Checkout/order validation remains Live API and unchanged. Implementation commits: `d2fb95a1a63dde9ad14941849713d0adc12c159d`, `c8ea1cb7cf89dc49c1744d21ba3640215f5a1835`.
- Exact-head CI and Preview validation passed (runs `46410937076` / `46410937018`; Preview `https://839b9b2f.florial.pages.dev`). Production release remains pending. No live Sanity writes, D1 changes, Cloudflare configuration changes or measured usage reduction are claimed.

---

## 2026-11-29 — active develop task: curated Portfolio menu

- Implemented fixed Portfolio navigation links for /blog and four selected published articles; removed menu-only recent-post loading from Header and the shared Header SSR seed.
- The homepage BlogSection remains unchanged. The combined Header seed still uses two Sanity CDN requests; only the nested blogPost projection was removed, so no API request-count savings are claimed.
- Four public slugs were confirmed through the live public blog index/article links. Sanity MCP read was blocked by the exhausted API Requests quota.
- CI passed on PR head `3d80f2d0d5b8dac3d639d8853aa83a017592b607`: validation run `46275219030` (620/620 tests, type-checks, lint, website/Studio builds) and full SSR/SEO run `46275219071` against Preview `https://60d7bb2b.florial.pages.dev`.
- Preview Header seed JSON is 119,015 bytes in BG/RU/EN; compared with the previous Preview this saves 865/846/692 bytes respectively. This is payload reduction, not fewer Sanity API calls.
- Preview runtime-bearing commit: `67ad271cacf468d30deeb6c67684b1f0d9b65aa4`; final test/docs head: `3d80f2d0d5b8dac3d639d8853aa83a017592b607`. PR #566 remains Draft; Production/main unchanged.

---

## 2026-11-29 — active develop work: compact Header seed verified

- Code/test/docs are in PR #566 on develop; current exact head before this documentation refresh: 2e15b7458cede8b25e79343d6bc510d541e2b804. Main remains unchanged.
- Cache namespace changed to shell-v3 after the Preview was found serving the previous broad shell-v2 payload. Successful live Preview deployment b8f3eb48 from runtime commit 73ff350f17382506c3dfdfec009a1d5d706613ef now returns compact fields.
- BG Header seed JSON: Production baseline 130,735 bytes; Preview 119,880 bytes (−10,855 / −8.30%). RU 119,861; EN 119,707. Live smoke asserts removed fields are absent.
- Exact-head Blog/Studio validation 46269769639 and full SSR/SEO regression 46269769777 both passed; 620/620 tests, builds/type-checks, and all raw HTTP route/locales regression.
- Open: Sanity Request Logs after 2026-12-01 reset and interactive browser/hydration QA. Browser Use was unavailable due insufficient credits; no top-up or Production change was made. PR #566 remains Draft for owner review.

---

# Documentation synchronization — 2026-11-29

- Current unified roadmap: [ROADMAP_STATUS_INDEX_2026-11-29.md](../roadmaps/ROADMAP_STATUS_INDEX_2026-11-29.md). It is the authoritative cross-workstream handoff as of this date.
- Owner reconfirmed that the registered company address (Cherno More №28, Nessebar) and the customer-facing Nessebar garden-centre address (Han Krum St, near Janet) are both correct for their respective purposes. Ravda remains a separate active garden centre. This supersedes the earlier mistaken interpretation of the `/contacts` display as a discrepancy.
- No website, Sanity, Google Business Profile or other live business data was changed as part of this documentation clarification.

---

# Current Production state — 2026-11-29

- **Released:** PR #559 merged to `main` as `90bcdec0126f7d64d8594c1df848c9f567cafb3d`.
- **Branch synchronization:** `develop` was fast-forwarded to the merge commit. Current `main` and `develop` remain synchronized after documentation-only PRs #561 and #562. Runtime release commit remains `90bcdec0126f7d64d8594c1df848c9f567cafb3d`; neither documentation-only PR changed runtime code or Production.
- **Cloudflare Pages Production:** deployment `1918801c-fb73-4be3-9c41-25f33329ee90` succeeded from that exact SHA; aliases include `florial-bg.com` and `www.florial-bg.com`. Deploy completed 2026-11-29 08:57:27 UTC.
- **Final PR checks:** Blog/Studio `46244767165` success; full SSR/SEO regression `46244767156` success. The SSR workflow correction was exercised and selected runtime-bearing source `5a715ea96abcebc39af1ffb6fc52a617c59a59b2` / Preview `caff3dff`.
- **Sanity first post-release sample:** monthly API Requests 253,868/250,000; API CDN Requests 133,703/1,000,000. 29 Nov daily history: API Requests 0; API CDN Requests 4,470. The daily count includes a mixed pre/post-deployment window; it is not a normalized post-release rate. Monthly direct API quota remains exceeded.
- **Cloudflare measurement:** no reliable post-deployment full-day Production usage figure is available yet. Use the first complete UTC day after release; do not attribute Preview request reductions to Production.
- **Open follow-ups:** fresh Sanity Request Logs after the 1 Dec reset; Cloudflare Pages Functions full-day Production comparison; interactive browser/hydration QA. **Address clarification (owner reconfirmed 29.11):** Han Krum is the correct Nessebar garden-centre address; Cherno More №28 is the registered company address. They are intentionally different; no address correction is required.
- This release did not change Sanity documents/schemas, D1 data/schema, Cloudflare settings/secrets or DNS.

---

# Current release checkpoint — PR #559 (2026-11-29)

- **Owner approval:** granted. The owner approved lifting the prior hold on the shared documentation files for PR #559 and proceeding toward release. PR #409 itself remains untouched.
- **PR:** https://github.com/omaraandrey-dev/florial/pull/559 — integration from `develop` to `main`; the PR was still Draft at this checkpoint.
- **Production baseline before release:** `main` = `541223d7e8b01094223d53a140c139a99222952b`; Cloudflare Pages Production remains on that baseline.
- **Verified code Preview:** `5a715ea96abcebc39af1ffb6fc52a617c59a59b2`, deployment `caff3dff-0a84-4bab-b52c-da14f324dbaf`.
- **Latest exact PR-head validation before this documentation closeout:** Blog/Studio `46244369423` success; full SSR/SEO `46244369392` success. The full regression used the latest runtime-bearing ancestor Preview and tested the current PR checkout.
- **CI fix:** workflow `.github/workflows/ssr-seo-regression.yml` now detects the latest runtime-bearing ancestor so documentation-only commits do not wait for a Cloudflare deployment that Pages correctly skipped. The new logic was exercised successfully in run `46244369392`.
- **Still open after release:** browser interaction/hydration QA is not claimed; actual Sanity request reduction must be measured from fresh Request Logs after the December 1 monthly reset. Distinguish direct API Requests from API CDN Requests and successful from blocked requests.
- **Release boundary:** this checkpoint records approval and preparation only. It does not itself claim a merge or Production deployment. No Sanity, D1, Cloudflare settings/secrets, DNS or Production writes were made during preparation.

---

## 2026-11-28 — Cloudflare Pages Functions request-limit stabilization

- Current `develop` HEAD at code validation: `83cb44d0a1fdaf250d5c1525a27b225bc03f0d04`; PR #559 remains Draft/unmerged.
- Cloudflare Analytics showed Preview usage far above Production: 119,130 Preview vs 7,520 Production requests in the partial 2026-11-28 window (data through 07:00 UTC). The 100,000/day limit was exceeded. Analytics is delayed; no post-fix reduction is claimed.
- Confirmed avoidable invocation path: root `functions/_middleware.ts` was eligible to run for static assets; no source `_routes.json` existed. Added `public/_routes.json` to bypass static assets while preserving HTML SSR, APIs, sitemap and RSS. `public/_headers` preserves static security headers.
- Cloudflare Preview is now limited to `develop` and build-relevant paths. Code-bearing Preview `a278c200` succeeded from `86ed15a`; subsequent test/script/workflow-only commits were skipped by `path_config`. Production `main` remains enabled and unchanged.
- Blog/Studio CI run `46145932038` passed exact-head type-check, lint, tests, build, dist route-manifest validation, read-only D1 validation and Studio build. Full SSR/SEO run `46145932128` is still waiting for an exact deployment check on a non-runtime commit; the branch Preview alias points to the route-manifest deployment.
- Both environments have `fail_open=true`; this may explain missing SSR while quota is exhausted. Re-test raw SSR after the reset at 2026-11-29 00:00 UTC.
- Production remains on successful deployment `691be01b-aadf-429b-a417-fec55ddc67fb`, source SHA `541223d7e8b01094223d53a140c139a99222952b`. No Production release, DNS/secrets/bindings, Sanity or D1 writes, or paid-plan upgrade.
- Full evidence and next actions: [Cloudflare Pages Functions request-limit remediation](../operations/CLOUDFLARE_PAGES_FUNCTIONS_REQUEST_LIMIT_REMEDIATION_2026-11-28.md).

# Current implementation handoff — Sanity API stabilization (2026-11-28)

**Active workstream:** reduce repeated public Sanity CDN reads.  
**Working branch:** `develop`; **Production branch:** `main`.  
**Draft integration PR:** https://github.com/omaraandrey-dev/florial/pull/559  
**Phase 8 code/test commits:** `1d8b4a76`, `668c4574`, `b32bd59d`; documentation handoff updated on `develop`. PR #559 base remains `main` at `541223d7e8b01094223d53a140c139a99222952b`; current branch relationship was last checked as 98 commits ahead, 0 behind.  
**Latest code commits added in this session:** `1d8b4a76` (product detail single-flight), `668c4574` (product slug lookup single-flight), `b32bd59d` (regression assertions).  
**Release:** not merged; no Production deployment.

- Existing PR #559 SSR handoffs and 30-second search/product/irrigation caches were inspected and retained.
- New in-flight deduplication covers concurrent product slug resolution and full product detail loads, keyed respectively by slug and dataset/document ID.
- Regression assertions were added. Latest commit has no returned CI status/workflow evidence yet; tests/build/type-check/Preview are **not verified** for the new commits.
- Still open: inspect remaining public callsites and their measured frequency; verify the full PR exact head through CI and Preview; perform browser QA; compare fresh Sanity Request Logs after reset. Do not infer measured usage reduction from implementation alone.
- `main`, Production, Sanity content/schema, D1, Cloudflare settings/secrets and DNS were not changed.

# Current implementation handoff — active Sanity API stabilization (2026-11-28)

**Current active workstream:** Sanity API stabilization, Phase 6 — services and blog SSR/API request reduction.  
**Working branch:** `develop`; **Production branch:** `main`.  
**Draft integration PR:** https://github.com/omaraandrey-dev/florial/pull/559  
**Code-bearing head:** `676cc68e72c81e9df620554aeed608eadac27013`.  
**Preview:** https://e4169bb4.florial.pages.dev

- Implemented safe SSR payload reuse for `/services` (service list and role photos) and `/services/{slug}` (full service document). The client validates locale/slug/document identity and skips only the matching initial duplicate read. Later SPA navigation and locale changes still use the existing fetch path.
- Blog index/article SSR payload reuse was already present and remains unchanged; regression coverage protects both paths.
- Exact-head Blog/Studio validation, D1 validation, full SSR/SEO regression and service/blog BG/RU/EN raw HTTP smoke all passed. Details and run IDs are in the Sanity API roadmap, CHANGELOG and Technical Passport.
- **PR #559 remains Draft and unmerged.** No Production deployment has occurred. Owner approval is required before merge/release.
- **Still open:** fresh Sanity Request Logs after the December 1 usage reset; actual before/after request-family measurements; interactive browser/visual QA. Do not claim measured API-request reduction until fresh logs confirm it.
- No Sanity content/schema, D1 data/schema, Cloudflare settings/secrets, DNS, orders, emails or Production state changed.
- Temporary PR #409 was closed by the owner on 2026-11-28 and is not an active task, branch base, source of code or documentation freeze. Current workflow follows `develop` → draft PR → owner-approved `main` release.

## Historical workstream handoff — irrigation assistant PAUSED by owner

# Current implementation handoff — irrigation assistant PAUSED by owner (2026-11-24)

**Status: PAUSED. Do not continue development until the owner explicitly returns with an error report or a new task.** No proactive refactoring, optimization, solver adjustment, visual redesign or code fix is authorized.

## 2026-11-24 — irrigation assistant paused by owner

- **Owner decision:** pause all further development of the irrigation-design assistant until the owner returns with observed errors or a new task. This is an intentional project pause, not a request to continue polishing, optimize, refactor, or proactively fix anything.
- **Frozen baseline:** PR #530 is merged. Its merge commit is `ac29eafb5e4e1af4706c05e28e9de9fe31743336`; PR #530 integrates PR #527 and #528. The geometric 3504-PC corner-first/shared-cell algorithm and the existing R-VAN algorithm (with only the previously approved narrowly scoped 7.5 cm seam-corner adjustment) are accepted as the current baseline. Do not change algorithm behavior, solver ordering, rotor placement, radius choices, R-VAN selection/placement, geometry decomposition, or zone grouping without a new explicit owner request and prior explanation/approval.
- **Current main at pause:** `1bbda90dfd1789357d2b1a5e95c6361981cdbf7d`. This HEAD contains documentation-only handoff updates after the successful code/Production release. No application source, tests, Sanity content, D1 schema/data, Cloudflare settings/secrets, orders, or email behavior is changed by this pause record.
- **Production baseline:** Cloudflare Pages deployment `3304a92b-4284-4293-88a4-8d5605d5c437` succeeded from the PR #530 merge commit `ac29eafb5e4e1af4706c05e28e9de9fe31743336`, URL https://3304a92b.florial.pages.dev. A later docs-only deployment attempt from `1bbda90dfd1789357d2b1a5e95c6361981cdbf7d` (`fa46d684-d18a-4f7f-b576-c44937a59c45`) built successfully but Cloudflare failed while publishing assets with an internal error. This did not change application code; the successful PR #530 Production deployment remains the verified code baseline. Do not repeatedly retry this docs-only deployment unless requested or a new relevant deployment is needed.
- **Recorded verification:** exact PR head passed 475/475 tests, app/Pages Functions type-check, lint, website build, read-only D1 migration dry-run, Studio type-check/build; D1 validation passed without applying a migration. Preview calculations passed for 8×8 m, 10×10 m, 38×16 m, 28×14 m with a 16×12 m top-right cut-out, and 28×4 m with a 16×2 m top-right cut-out. Preview screenshots were reviewed for 8×8, 38×16 and 28×14. Automated PDF regression tests passed.
- **Known items deliberately left for later owner review:** rendered-PDF visual inspection; Production browser-interaction smoke test; the explanatory `modelSelectionBasis` text in `src/lib/irrigation/irrigationLayoutBridge.mjs` appears inconsistent with the radius-stage descriptions in the solver documentation and must be reconciled against code before any edit; hydraulic pressure/flow, pipe losses, precipitation uniformity and real field performance have not been validated. These are not authorization to proceed while paused.
- **Design boundaries:** this is sampled geometric layout planning, not a full hydraulic design or manufacturer-certified throw guarantee. Existing documented geometry support limits remain in force.
- **Resume rule:** do not resume automatically. Wait until the owner explicitly returns with a reported issue or asks for the next task. On resumption, first read the current GitHub `main` instructions and handoff, then address only the requested scope. Preserve this frozen baseline unless a change is explicitly approved.


# Current implementation handoff — PR #530 merged and Production deployed (2026-11-24)

- **PR #530 merge commit:** `ac29eafb5e4e1af4706c05e28e9de9fe31743336`; PR #530 is closed and merged into `main`.
- **Production:** Cloudflare Pages deployment `3304a92b-4284-4293-88a4-8d5605d5c437`, environment `production`, build and deploy stages succeeded from the exact merge SHA. Deployment URL: https://3304a92b.florial.pages.dev.
- **CI on exact PR head:** Blog/Studio run `45451360534` passed 475/475 tests, application/Pages Functions type-check, lint, website build, read-only D1 dry-run, Studio type-check/build. D1 validation run `45451040299` passed; no migration was applied.
- **Preview:** final PR-head Preview deployment https://bdbe70cc.florial.pages.dev succeeded.
- **Current geometry order:** decompose supported orthogonal lawn/exclusion geometry into non-overlapping rectangles; process rectangles from smallest area to largest; pass actual previously placed heads to the next rectangle. Validate final sampled coverage and spray footprints against the original lawn and exclusions. Group zones only after the complete head set is assembled; maximum six heads per zone.
- **3504-PC:** for each non-strip rectangle, test four true geometric corner rotors first. If they do not pass, build a complete shared-cell grid with deduplicated shared nodes. Require complete sampled coverage and mutual Head-to-Head. Prefer 8 m; 9/10 m are alternatives when they materially reduce head count; use local 7/6/5 m where safe clearance requires. A failed rotor candidate set is discarded before the existing R-VAN fallback.
- **R-VAN protection:** all established model/nozzle/radius selection, normal candidate placement, perimeter/interior ordering and spacing remain unchanged. The only approved extension is the opt-in 7.5 cm inward offset for the exact matching R-VAN corner candidate at a shared narrow-strip/rectangle seam when the adjacent rectangle falls back to R-VAN. No offset is passed to the 3504-PC solver.
- **Functional Preview cases:** 8×8, 10×10, 38×16, 28×14 L-shape with 16×12 cut-out, and 28×4 L-shape with 16×2 cut-out all passed the recorded browser-rendered calculations. Screenshots were reviewed for 8×8, 38×16 and 28×14.
- **Still open:** separate rendered-PDF visual review; hydraulic pressure/flow, pipe losses, precipitation uniformity and field performance are not evaluated. Production browser-interaction smoke was not completed in this run.
- **No live data/config writes:** no Sanity writes, D1 schema/data changes, Cloudflare settings/secrets changes, Production orders or emails.

---


# Current implementation handoff — orthogonal lawn solver Production release (2026-11-24)

- **Main:** `a14e2e3294f96f76542623e7956f5cece78919d0`; PR #525 is merged.
- **Production:** Cloudflare Pages deployment `1e048889-5840-4aad-9411-f50d8dd1d4d6`, environment `production`, stage `success`, exact source SHA matches main. Deployment URL: https://1e048889.florial.pages.dev; configured project aliases include https://florial-bg.com and https://www.florial-bg.com.
- **CI:** Blog/Studio run `45369756924` passed; D1 validation run `45369757211` passed.
- R-VAN model selection: 4 m and 5 m rectangular short sides use R-VAN18; corner reach is capped by local short-side width to avoid overspray. R-VAN24 remains the 6 m corner-reach class; edge heads continue to use local spacing.
- Geometry solver: one simple orthogonal lawn polygon and one or more rectangular non-irrigated exclusions are decomposed into exact non-overlapping rectangles. Rectangles are processed by ascending short-side width, then length. Each next rectangle reuses the actual coverage of previously placed circular/strip heads.
- Final validation: 0.5 m sampled target mesh against the full irrigated geometry; spray footprints sampled against the original boundary and all exclusions; zones grouped after the complete sprinkler set is assembled.
- Customer UI: multiple non-irrigated rectangles can be entered in BG/RU/EN; X/Y are measured from the lower-left lawn corner.
- **Owner verification pending:** test the new 4 m / 5 m R-VAN18 behavior and several orthogonal layouts with exclusions on the deployed site. Hydraulic feasibility, precipitation uniformity and field validation remain outside this geometric solver.
- Geometry boundaries: one lawn region; simple orthogonal outer boundary; rectangular, non-overlapping exclusions. Curved boundaries, non-rectangular exclusions and multiple separate lawn regions are unsupported.

---

# Current implementation handoff — orthogonal lawn decomposition (2026-11-24)

- Implementation PR: [#525](https://github.com/omaraandrey-dev/florial/pull/525), based on main `8444f4b63d074887a45b35c4aa92e650513d7cc7`; exact validated head `696ff3b71972797bf4a2f643da07784cbcd28cec`.
- R-VAN model selection: 4 m and 5 m rectangle widths use R-VAN18. Corner reach is bounded by the local rectangle short side to keep the spray envelope inside the lawn. The 6 m reach class retains R-VAN24 for corners; edge heads continue to use their own local spacing.
- Geometry solver: simple orthogonal polygons and one or more rectangular exclusions are decomposed into exact, non-overlapping rectangular calculation regions. Regions are sorted by ascending short-side width, then length. Each next region reuses coverage from previously placed actual sprinkler heads.
- Final validation: 0.5 m target sampling against the complete irrigated geometry; spray footprints sampled against the original boundary and exclusions; head-to-head checks are kept within each rectangular region and for cross-region pairs that mutually reach. Irrigation zones are grouped after the full sprinkler set is assembled.
- Customer UI: multiple non-irrigated rectangular areas can be entered in BG/RU/EN; X/Y are measured from the lower-left lawn corner.
- Exact head checks: Blog/Studio validation 45368758939 and D1 validation 45368759097 succeeded. Cloudflare Pages Preview `7f783b21-1404-42c8-aba1-f3927d1bd02a` succeeded: https://7f783b21.florial.pages.dev.
- **Owner Preview review pending.** No Production deployment was made. Hydraulic feasibility, precipitation uniformity and field validation remain outside this sampled geometric solver.
- Remaining geometry boundaries: one lawn region; simple orthogonal outer boundary; rectangular, non-overlapping exclusions. Curved boundaries, non-rectangular exclusions and multiple separate lawn regions are not covered by this implementation.

---

# Current implementation handoff — irrigation solver integration (2026-11-24)

- Irrigation code baseline: PR #522 merged at 9ecdb05506e6f1bc28b5debc046cdd37972856d3; the subsequent documentation consolidation PR #523 merged into main at ad6f8ebdbccf68477b69b6be3ff87e2d7c72e1c6.
- PR #520 merged at 3387e8ff140756e69339b11215b82f5c6acbc9ed, delivering the supported narrow-arm L-shape rectangular solver.
- PR #522 merged at 9ecdb05506e6f1bc28b5debc046cdd37972856d3, integrating the 3 m-wide rectangle corner-sizing correction after PR #520. Exact PR head 9e4973ad5b4c4fbd45fbc57059715e0e91421c83: Blog/Studio run 45358607939 and D1 validation 45358607880 succeeded; Preview 80bc2842-cdd2-415b-8630-6e8276958127 succeeded at https://80bc2842.florial.pages.dev.
- Regression targets: 18 × 3 m and 3 × 18 m use R-VAN14 / 3 m, no interior row, full sampled coverage, head-to-head pass and in-bounds positions. No Production deployment was made.
- PR #521 was closed as superseded by #522; it was not merged separately.
- **Still open:** generalized decomposition of arbitrary orthogonal lawns/multiple cut-outs into rectangles, processing by ascending short-side width, reusing actual selected sector/strip coverage, final 0.5 m sampled coverage/no-overspray validation against the original polygon, and grouping zones after the full sprinkler set. Visual owner QA of the integrated Preview is also pending.
- The previous handoff entries below are historical snapshots and must be interpreted using their own timestamps; where their PR state differs, this section and the current main HEAD are authoritative.

---

# Current implementation handoff — 3 m rectangle sizing after L-shape merge (2026-11-24)

- PR #520 merged into main at `3387e8ff140756e69339b11215b82f5c6acbc9ed`; supported narrow-arm L-shapes now use the rectangular-zone calculation.
- The 3 m-wide rectangle corner-sizing correction from former PR #521 has been reapplied on a fresh branch based on that merge; implementation and regression test are included in the current integration PR.
- Important boundary: current L-shape decomposition is still limited to supported narrow-arm geometry. The owner's generalized rule — decompose orthogonal lawns into rectangles, process in ascending short-side width while reusing prior real spray coverage, then validate the original polygon and zone the complete sprinkler set — is not yet implemented.
- No Production release is claimed for this integration. CI/Preview evidence will be attached to the PR after it runs.

# Current implementation under review — L-shape rectangular-zone solver (2026-11-24)

- PR #520 is open: https://github.com/omaraandrey-dev/florial/pull/520.
- Current exact PR head: `dbf49336b58cb093dac7f125c6b97ac6f6a4c063` (branch `fix/irrigation-lshape-rectangular-zone-solver`; based on current main with 19 commits ahead, 0 behind at verification).
- Corrected the `connectedEnd is not defined` runtime failure by passing the connected edge into the strip solver. Square connected rectangles now take their axis from the shared edge rather than a width/height comparison.
- Blog/Studio CI run `45347161890`: 448/448 tests passed; type-checks, lint, website build, read-only D1 validation, Studio type-check and Studio build succeeded. D1 workflow `45347161809` succeeded.
- Exact-head Cloudflare Pages Preview deployment `980c2271-6a36-4456-86b9-59613259aa3e` succeeded: https://980c2271.florial.pages.dev.
- The prior manual Browser Rendering checks cover the top-right horizontal and transposed vertical examples on an earlier code revision. All four corners and square-axis regression are automated; visual interaction acceptance of all four orientations on the latest preview remains open.
- PR #520 has not been merged; Production remains on main. No Sanity writes, D1 schema/data changes, Cloudflare settings/secrets changes or Production deployment were performed.

---

# Current implementation under review — L-shape rectangular-zone solver (2026-11-24)

- PR #520 is open: https://github.com/omaraandrey-dev/florial/pull/520.
- Branch: `fix/irrigation-lshape-rectangular-zone-solver`; exact reviewed head: `16b537442d949751cb22650389681806b6a7f9f4`.
- Supported L-shapes with a 1 m / 2 m arm are split into two exact rectangular calculation regions; the wide region uses boundary-safe R-VAN placement and the narrow connected arm uses directional LCS/RCS/SST placement.
- The 28 × 14 m / 16 × 12 m top-right cut-out and the transposed 14 × 28 m / 12 × 16 m top-right cut-out both passed Preview interaction: 15 heads, 3 zones, 100% sampled coverage in the circular zone, 0 uncovered circular samples and head-to-head passed.
- Blog/Studio CI run `45342615527`: 447/447 tests passed; TypeScript, lint, website build, Studio type-check and Studio build succeeded. D1 validation run `45342615577` succeeded. Cloudflare Pages Preview deployment `e320d6d7-ae8f-4456-a91d-29572e9dbbb1` succeeded from the exact head.
- Other three cut-out corners have automated regression coverage but still need visual Preview acceptance. Hydraulic/field validation remains open.
- PR #520 has not been merged; Production remains on the existing `main` release. No Sanity writes, D1 schema/data changes, Cloudflare settings/secrets changes, Production orders/emails or Production deployment were performed.
- Engineering details: `docs/engineering/IRRIGATION_ASSISTANT_L_SHAPE_RECTANGULAR_ZONES_V1.md`; evidence: `docs/audits/2026-11-24-irrigation-lshape-rectangular-zone-solver.md`.


---

# Latest merged main release — irrigation assistant L-shape and narrow-strip layout (2026-11-24)

- PR #518 merged to `main` at `bcc2afa32cded5359d3a52807f2a13c8d92627f4`.
- The fix aligns all four L-shape cut-out corners with the solver's Y-up coordinates and makes the preliminary/calculated SVG transforms consistent.
- The 1 m / 2 m strip algorithm now uses directional R-VAN-LCS/RCS/SST selection; catalogue SKUs A84667/A84668/A84669 were read-only verified active in Sanity Production.
- Exact PR-head Blog/Studio validation #2512 and D1 validation #2693 passed; Blog/Studio reports 442/442 tests, plus type checks, lint, website and Studio builds.
- Cloudflare Pages Production deployment `ef950cfb-2c24-48d0-ab9e-7f46cd0f89a3` completed successfully from this exact main SHA; deployment URL `https://ef950cfb.florial.pages.dev`.
- No Sanity writes, D1 schema/data changes, Cloudflare settings/secrets changes, Production orders or emails. Browser-based live interaction QA remains open.
- Audit: `docs/audits/2026-11-24-irrigation-l-shape-and-narrow-strip-layout.md`.

---

# Latest content publication — Florial Irrigation Assistant service (2026-11-23)

- Sanity Production service: `c265afd2-f31d-41f0-b377-ed95664a6d20`, slug `inzhener-pomoshtnik-florial-online`, route `/services/inzhener-pomoshtnik-florial-online`.
- Published BG/RU/EN content, localized SEO/ALT, original linked cover image and four related irrigation category references. Sanity published read-back succeeded.
- The service explains the existing online Irrigation Assistant as a preliminary geometric layout and catalogue-selection tool; it does not claim hydraulic calculation.
- Backup and audit: `docs/backups/sanity/2026-11-23-irrigation-assistant-service-before-edit.json`, `docs/audits/2026-11-23-irrigation-assistant-service-content.md`, and `docs/audits/2026-11-23-irrigation-assistant-service-publication-closeout.md`.
- **Owner action required before considering the lead form ready:** add required `location` and rename `message` to `details` in the three localized form configurations. No further Sanity write was made because the page is now protected published content and this exact correction awaits separate approval.
- Public visual QA was not possible in this session (Browser Use insufficient credits; public fetch inaccessible). Sanity publication is confirmed, not browser rendering.
- No schema, frontend, infrastructure or deployment changes.

---

# Latest main and Production — irrigation automation selection (PR #481 merged and deployed)

- PR #481 squash-merged into `main`: `1ce629772e8a1e3f7be6d0af6d20d60e76849202`.
- Added a customer choice after reviewing the lawn BOM: manual, TM2 wired, RC2 Wi-Fi or BAT-BT battery/Bluetooth. Manual excludes both the electromagnetic valve SKU and VBA02672 valve boxes. TM2/RC2 add real Sanity controllers and retain standard valves/boxes; BAT adds ESP-BAT-BT controller(s) and replaces the standard valve with 100-HV-9V SKU H01040 per zone. H01040 compatibility requires the updated HV bonnet manufactured from 30.06.2025 and a compatible TBOSPSOL 9 V DC latching solenoid.
- Controller allocations follow the owner-approved 9-zone 6+4 and 10–12-zone 6+6 rules. The UI displays catalog photos, live EUR prices, quantities and totals; TM2/RC2 explicitly show cable-routing work, RC2 additionally requires stable Wi-Fi.
- Automation metadata and resolved price lines are validated server-side against order items and included in the owner project PDF. Existing D1 `order_events.metadata` is reused; no migration is required.
- Catalog prices were read from published Sanity Production; checked products currently report `onRequest`. No Sanity writes were performed.
- Exact PR-head Blog/Studio run `45053370930` and D1 validation run `45053357011` succeeded for `71cf237e5523dc18dc9594816a26499ada2bc2cc`. Preview `97fc94d3-ca3b-4ff0-8a0e-33111b86ae63` and Production `eb9110fc-1b98-41cc-8b65-a63272cf8049` both deployed successfully. Production aliases: https://florial-bg.com and https://www.florial-bg.com.
- No D1 migration, Sanity write, Cloudflare settings/secrets change, real order or test email. Owner review of the latest live revision and a safe checkout/E2E test remain open; Browser was not used.
- Full audit: `docs/audits/2026-11-22-irrigation-automation-selection.md`.

---

# Latest main and Production — owner irrigation PDF handoff correction (PR #480 merged and deployed)

- PR #480 squash-merged into `main` at `8214cdeef0183af6011f7f27aae5dd3730ef8ad5` (runtime release commit). The documentation closeout was then committed to `main`; read the live branch head for the latest documentation SHA.
- Cloudflare Pages Production deployment `e2469d28-10f3-4efc-b1b7-9e9290f3d02b` completed successfully from that exact SHA. Production: https://florial-bg.com.
- Root cause: the owner notification guard in `functions/api/orders.ts` used a double-escaped email regex, rejecting ordinary email addresses and skipping the project-PDF branch.
- The owner receives one notification with two separate attachments: order/proforma PDF and irrigation project PDF. Missing PDF generation is reported explicitly in the email.
- The project PDF is not sent to the customer during checkout. Bank-transfer orders send it with the final proforma through `confirm_proforma`; other payment methods require the Owner-only Manager action `approve_irrigation_project`, which sends both PDFs to the customer, copies the owner and records approval in `order_events`. Repeated approval sends are blocked.
- PR-head SHA `2529cc88dfa7fbb1d972bdbad21699add43f89b7`: D1 validation run `45042467098` and Blog/Studio validation run `45042467160` succeeded, including lint, type-checks, website tests/build, migration dry-run and Studio build. Preview `https://9c15b61d.florial.pages.dev/irrigation-assistant` succeeded.
- No Sanity writes, D1 schema/data changes, Cloudflare settings/secrets changes or test orders/emails were performed. Actual Resend inbox receipt and full checkout end-to-end delivery remain unverified; a safe owner-approved test is still required.

---

# Latest main and Production — balanced irrigation zones and owner project PDF (2026-11-22)

- Runtime PR #476 merged into `main` at `dbcf63e2ad05e2132ba39b2ec30936fdb6c6abe1`; PDF-detail follow-up PR #477 merged at `6ae20420380f5794aba331b65427ac31d3160e2d`.
- Documentation closeout PR #478 merged at `6ce23f86620b466b9a8a40cd65556bfd5df14342`; this is the current `main` HEAD for this snapshot.
- Perimeter and interior sprinkler heads share one deterministic sequence. Arc 90°/180°/270°/360° does not split zones; groups are balanced with at most six heads each.
- Checkout submits the versioned project snapshot; the server validates BOM SKU quantities and zone membership, then persists it in existing D1 `order_events.metadata`. No D1 migration is required.
- A separate owner-only PDF includes overall/cut-out dimensions, lawn outline, sprinkler positions/arcs/models, balanced zones, drawn main/zone/lateral routes, catalogue names and BOM SKU/quantities. Customer proforma email remains unchanged.
- Exact PR-head CI: #476 runs `45014451568` / `45014451557`; #477 runs `45014880321` / `45014880308`; #478 docs run `45015264344` / `45015264325`; all succeeded.
- Main CI after #476: `45014654327` / `45014654333`; after #477: `45015013305` / `45015013373`; after docs PR #478: `45015394038` / `45015394028`; all succeeded.
- Final code Preview: `https://988ce669.florial.pages.dev/irrigation-assistant`. Runtime Production deployment `c122e2dd-e854-44fd-a68b-bfc2bcb4524a` succeeded from #477 merge SHA. Documentation-only Production deployment `9d0f5458-5d55-4062-83a7-43acd7fea564` succeeded from current main SHA `6ce23f86620b466b9a8a40cd65556bfd5df14342`; aliases remain `https://florial-bg.com` and `https://www.florial-bg.com`.
- No Production order or test email was created. Actual Resend inbox delivery and checkout E2E remain unverified pending an owner-approved safe test. No Sanity write, D1 schema/data migration, Cloudflare settings/secrets change.
- Live Production D1 was checked read-only: `order_events` contains the required `id`, `order_id`, `order_number`, actor, event, note, metadata and timestamp columns; `schema_migrations` confirms versions `0001_initial` through `0017_manager_push_subscriptions`. Both queries reported zero rows written.
- Hydraulic sizing, dynamic pressure/flow, six-head hydraulic suitability, Ø25/Ø32 mainline confirmation, overspray/DU/CU and field validation remain open. The six-head limit is a grouping rule only.
- Technical guide: `docs/engineering/IRRIGATION_ASSISTANT_BALANCED_ZONES_AND_ORDER_PDF_V1.md`.


---

# Florial — CURRENT STATE

> Snapshot date: 2026-11-21. Verified against live GitHub main, GitHub Actions and Cloudflare Pages. This is a handoff summary, not a substitute for the mandatory startup protocol or live checks before future changes.

## Latest main and Production release — 2026-11-21

- PR #450 (Manager Web Push) merged into main at 54026c75030e5f950576cc1b99f7ebf8903006f1.
- Exact merge-commit Blog/Studio validation run 44859242349 and D1 validation run 44859242327 both succeeded.
- Cloudflare Pages Production deployment e80238e2-af1a-4441-8134-4388124accee succeeded from the exact merge SHA; production aliases remain https://florial-bg.com and https://www.florial-bg.com.
- Manager Web Push implementation is deployed. D1 migration 0017 and VAPID Production configuration were applied and verified before merge under owner approval.
- Actual Android/Chrome subscription, persistence, push delivery, notification click, unsubscribe and re-subscribe are not yet independently verified. Do not create real Production orders/leads without an agreed test procedure.

## Latest documentation closeout — 2026-11-20

- PR #434 and final documentation closeout PR #435 are merged into `main`; PR #435 is documentation-only. Latest runtime changes remain PR #433 merge `0ec090932007d49c04f633875534af8eacbe49a6` and PR #432 merge `0f6368e0f758e8a16a7ddd321d598c61790e1373`; their Production deployments are recorded below and in CHANGELOG.
- Owner confirmed that the remaining Manager direct-catalog acceptance, password-reset acceptance and decision on the existing plant-care binding are complete/accepted. This is owner-confirmed acceptance, not a claim of independently captured browser or Resend delivery logs. No test email was sent during implementation.
- The legacy Cloudflare plant-care binding remains unchanged and accepted in its current state; do not disable it without separate approval.

## Latest main and Production release — 2026-11-19

- Latest application/runtime code commit in `main`: `9b697379c43db5e19a15bd91b48fb8d507da8479` (PR #410). PR #411 is documentation-only and merged at `93955895baa8777286cccacda2ef6731b0f392db`; it does not change runtime code.
- PR #410 synchronizes optional Schema.org Product `brand` between middleware and client ProductPage. Plant product-detail GROQ now fetches `brand->name`; equipment already did.
- Exact code commit `6b4c78f` passed Blog/Studio validation run `44432432693` (317/317 tests, TypeScript, lint, website build, migration syntax/dry-run, Studio typecheck/build) and D1 validation run `44432432898`. Latest PR head `8ce3257` also passed Blog/Studio run `44432666988` and D1 run `44432666815`.
- On merge commit `9b69737`, D1 validation run `44432799931` succeeded; Blog/Studio validation run `44432801621` succeeded on the exact merge commit.
- Cloudflare Pages Production deployment `ed8a8b40-bff1-4e35-948f-6b33970bcfff` succeeded from exact merge commit `9b69737`; aliases remain `https://florial-bg.com` and `https://www.florial-bg.com`.
- Google Rich Results Test on Production and Search Console URL Inspection remain pending. No Sanity documents/schema, Cloudflare settings/secrets, D1 data/schema, Resend or Google settings changed.

## Project and source of truth

- Repository: [omaraandrey-dev/florial](https://github.com/omaraandrey-dev/florial), default and production branch: `main`.
- GitHub `main` is the only main, authoritative and permanent source for code and technical documentation. All non-main refs are historical/auxiliary; ignore them during ordinary work. Start new work from the live HEAD of `main`.
- Business: Bulgarian online store for irrigation equipment, ready-made kits and plants, with related landscaping, planting, irrigation design/installation and maintenance services.
- Main language: Bulgarian; additional languages: Russian and English. Currency: EUR. Production: https://florial-bg.com.
- Priority geography: Bulgarian Black Sea coast, including Nessebar, Ravda, Sunny Beach, Sveti Vlas, Aheloy, Pomorie and nearby settlements. Do not add Sozopol to new geo-content without owner approval.

## Active architecture

- Sanity — published products, plants, categories, services and editorial content.
- Cloudflare Pages / Pages Functions — website hosting and server-side APIs.
- Cloudflare D1 — orders and Manager data.
- Resend — transactional email.
- Supabase is excluded from active architecture. Historical files under `docs/archive/supabase/` are for reference only; never execute or restore them.
- Owner-confirmed: legacy `SUPABASE_*` / `VITE_SUPABASE_*` variables that remain in Cloudflare Pages are intentionally retained dormant reserves, unused by Florial. Do not audit again, remove, change or read their values unless the owner explicitly starts a future Supabase activation project.
- Wix and Lovable are not the foundation of Florial.

## Latest verified main / CI / Production

- Latest verified application/Production source commit: `3ff2c96d208d7c871cbf6b5975b5458e6efff4ea`. PR #405 (Manager PostHog analytics) and PR #403 (15 Bulgarian plant category editorial updates plus audit/backups) are both merged. Documentation-only status updates do not change this runtime baseline; no open PRs after integration.
- PR #405 runtime implementation was merged at `a7da7916d2fc728432f116f395cc16038b0258ce`; the subsequent PR #403 merge is documentation/backups only and leaves that runtime unchanged.
- GitHub Actions on exact current main SHA `3ff2c96d208d7c871cbf6b5975b5458e6efff4ea`:
  - Blog and Studio validation run `44321010828` — success.
  - D1 migration validation run `44321010791` — success.
  - Cloudflare Pages check run `134859953008` — success.
- Cloudflare Pages Production deployment: `3edf0d48-e8ca-4d29-878d-a8e308c4d4c8`, URL `https://3edf0d48.florial.pages.dev`, exact source commit `3ff2c96d208d7c871cbf6b5975b5458e6efff4ea`; queued, initialize, clone, build and deploy stages all succeeded. Production aliases remain `florial-bg.com` and `www.florial-bg.com`.
- PostHog Manager feature was introduced by PR #405 and deployed in Production. The owner personally confirmed on 18.11.2026 that the Manager analytics page loads and displays PostHog data correctly; functional acceptance is complete. Cloudflare metadata confirms server secret `POSTHOG_API_KEY` as `secret_text`; its value was not read. Keep this credential server-side.
- Deployment success proves build/publication for this commit. Manager PostHog functional acceptance was separately confirmed by the owner in Production on 18.11.2026. Other unrelated visual/browser QA items remain tracked separately.
## Git branches and release governance

- GitHub returned 417 branch refs including `main`; 416 refs are non-main historical branches (including this cleanup branch). No open PRs.
- Only `main` is authoritative. Do not continue from an old branch without comparing it to the latest main and confirming the exact task.
- GitHub branch metadata at the 2026-11-18 audit reported `main` as `protected=false`; this is a separate optional repository-governance setting, not a reason to audit or clean old branches. The owner may enable PR/check protection in GitHub settings.
- Old refs are intentionally left alone as historical/auxiliary references. No branch-by-branch audit or cleanup is required; do not use them in ordinary work. See [BRANCH_HYGIENE](../operations/BRANCH_HYGIENE.md).

## Important infrastructure caveats

- Legacy Supabase-named Cloudflare Pages variables are intentionally retained dormant reserves by owner decision (18.11.2026). They are not part of the active Florial architecture. Do not remove or alter them; no further audit is required unless the owner explicitly proposes activating Supabase.
- Production has D1 binding `DB`. Preview is not equivalent to Production and does not have the same D1/server-side bindings; do not use Preview as a Manager/order acceptance environment without a separate safe test setup.
- D1's latest documented live audit is 2026-11-11; the migration 0014 status and table-count metadata discrepancy require a fresh read-only check before the next D1 migration.
- The legacy Supabase archive and old Manager setup documents are not current implementation instructions. Follow the current architecture and Manager Technical Passport.

## Active Google Shopping / SEO visibility workstream

- Roadmap: [GOOGLE_SHOPPING_SEO_ROADMAP_2026-11-18](../roadmaps/GOOGLE_SHOPPING_SEO_ROADMAP_2026-11-18.md). Any follow-up chat or implementation must read this roadmap first, update it with evidence, and continue from the first unfinished stage.
- Stage 1 is in progress; source audit and Search Console baseline are recorded in [stage-1 audit](../audits/2026-11-18-google-shopping-seo-stage-1-audit.md). Fresh Production Product HTML, Rich Results validation and URL Inspection remain pending. Windsor.ai Google Merchant Center connector has no connected account; standalone account status is unknown.

## Google Shopping / Product Schema workstream

- Active roadmap: [GOOGLE_SHOPPING_SEO_ROADMAP_2026-11-18.md](../roadmaps/GOOGLE_SHOPPING_SEO_ROADMAP_2026-11-18.md). Continue from its earliest unfinished item and update it after each material step.
- PR #407 was merged into `main` at `458dd9d8e8edb78973a4660f3796f43d4d1c22d2`; the Product Offer remediation is deployed to Production in Pages deployment `3deb2a5d-cd16-4201-821e-7b6d6c7bba09` from that exact SHA.
- Product Offer builder is shared between middleware and ProductPage. Plants use only the default first variant Offer; onRequest is not PreOrder. AggregateOffer is not used for a set of variants.
- ProductGroup is deferred because the published plants dataset has no non-empty variant SKU and the current route does not provide crawlable per-variant URLs.
- Product Offer implementation and tests passed full Blog/Studio validation run 44355759803 and D1 validation run 44355682858 (source code commit 8fd6704). Cloudflare Preview for functional code plus the updated roadmap succeeded at https://811f1545.florial.pages.dev (Preview commit df414aa). Later PR commits are documentation-only; latest checked PR head 7305780 had CI and Preview in progress.
- Google Rich Results Test and URL Inspection remain pending. The interactive Google test app and Preview pages were inaccessible through the available web reader; prefilled owner-run Rich Results links are in the roadmap/audit. Windsor.ai Search Console fields do not expose URL Inspection.
- ProductGroup remains deferred: no plant variant SKU is populated in published Sanity, and there are no crawlable per-variant URLs.

## Current work boundaries / pending verification

- Manager PostHog on-demand analytics is deployed and owner-accepted. The owner confirmed successful PostHog data display in Manager Production on 18.11.2026.
- The irrigation engineer assistant is intentionally paused after stage 7; PR #349 is merged. Do not begin stage 8 without the owner's explicit request.
- Live rendered HTML QA is still pending for the refreshed plant root category and olive article BG/RU/EN; winter landscape article RU/EN rendering also remains pending. Published Sanity read-back is not the same as browser rendering.
- Service hreflang projection, Manager Gemini smoke, irrigation product SEO inventory refresh, Google Search Console indexing checks and matched performance measurements remain listed in [OPEN_QUESTIONS](OPEN_QUESTIONS.md).
- Historical open-question notes were preserved in [OPEN_QUESTIONS_HISTORY_2026-11-18.md](../archive/OPEN_QUESTIONS_HISTORY_2026-11-18.md).

## Required startup reading

1. [AI_INSTRUCTIONS.md](../../AI_INSTRUCTIONS.md)
2. [START_HERE.md](START_HERE.md)
3. [WORK_PROTOCOL.md](WORK_PROTOCOL.md)
4. [MASTER_SPEC.md](MASTER_SPEC.md)
5. [TECHNICAL_PASSPORT.md](../TECHNICAL_PASSPORT.md)
6. [CHANGELOG.md](../../CHANGELOG.md)
7. [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md)
8. Relevant source, tests, workflows and live services for the task.


### Latest Google structured-data QA (18.11.2026)

- Schema.org Validator: corrected PR Preview equipment and plant each report 5 items, 0 errors, 0 warnings; Product and BreadcrumbList appear twice because the middleware canonical URL is Production while client markup uses the Preview host.
- Current Production equipment baseline: 3 items, 0 errors, 0 warnings (Organization 1, BreadcrumbList 1, Product 1); this is pre-PR code.
- Official Google Rich Results Test requires login/reCAPTCHA and returned “Log in and try again”; no Google test outcome confirmed. Owner-authenticated run and later Production retest remain pending. Details in roadmap and audit.


## Google Shopping / Product Schema — merge and Production release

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

