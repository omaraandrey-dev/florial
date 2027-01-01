## 2027-01-01 — Final blog editorial control pass completed

- Final published-content reconciliation completed across the 21 Sanity Production blog articles.
- Three approved fixes were published: remaining Cypress Totem BG/RU wording and removal of three unrelated BG blocks; Sympathie cover ALT correction in the three `translations.*.coverAlt` renderer fields; RU/EN CTA internal links for `landshaften-proekt-nesebar`.
- All three complete pre-change raw documents were backed up and read back byte-for-byte on dedicated GitHub backup branches. Published Sanity readback confirmed the approved values, preserved slugs and cover assets, and no remaining drafts.
- **Editorial review scope: CLOSED.** No unchecked published article remains in this pass. Separate SEO description/title length tuning and public visual/browser QA remain outside this closure.
- PR #603 was merged into `main` as `690825c020ee206ffcd2e1485e5237a123f5a95d`. After that integration, `docs/AI/OPEN_QUESTIONS.md`, `docs/AI/CURRENT_STATE.md`, `docs/AI/START_HERE.md` and `docs/TECHNICAL_PASSPORT.md` were reconciled on `develop`; the three long-article comparisons are closed, with SEO length tuning and public rendered-page QA retained as separate follow-ups.
- No frontend, schema, D1, Cloudflare, DNS, cache purge, merge to `main` or Production code deployment.

## 2027-01-01 — `prodavane-traven-chim` editorial corrections published

- Sanity Production article `blogPost-prodavane-traven-chim` / `prodavane-traven-chim`: owner-approved terminology consistency fixes to Bulgarian H2 blocks `bg-22` and `bg-45`, plus missing cover ALT translations in RU and EN.
- Exact values: “Доставка и полагане на рулонния тревен чим”; “Какво влияе върху цената на рулонния тревен чим?”; RU “Рулонный газон в Несебре”; EN “Rolled turf lawn in Nessebar”.
- Full raw pre-change backup was saved and re-read in `backup/blog-prodavane-traven-chim-2027-01-01` at `backups/sanity/2027-01-01-blogPost-prodavane-traven-chim.json` (source revision `4wsk3P4LWpbmPrrSds85Io`).
- Published revision `DCiK9rM0OwzwUCtJKMMPJm`; fresh Sanity Production readback confirmed all four values, unchanged slug/cover asset and 66 body blocks in each locale. No other article content changed.
- Public page/cache visibility remains unverified; no cache purge. No code release or merge to `main`.

## 2027-01-01 — Detailed landscape-project article audited

- Audited published Sanity Production article `podroben-landshaften-proekt-gradina` (document `52238416-ea46-4ba0-aa25-31c8b46ed6b8`, published revision `AfAWD4LX6orDJ3ln98Erxo`) in BG/RU/EN.
- Each locale has 42 body items (26 text blocks and 16 images), six H2 sections and four matching internal links. All inline image ALT values and localized cover ALT / SEO fields are populated; SEO descriptions are within 160 characters.
- Verified all four internal destinations exist as published Sanity documents. The article accurately distinguishes 38 planting positions from 32 plant species and its three versions cover the same project content.
- One translation item needs owner clarification before any proposed edit: BG `модулната баня` is rendered as RU `модульной ванной` and EN `modular bathroom`. The source-plan meaning of the facility should be confirmed first. No Sanity write was made.
- Public rendered-page/cache-visible QA was not performed. Full audit details are in `CHANGELOG.md`.

## 2027-01-01 — Editorial review sequence updated

- Completed this pass for the previously pending articles `landshaften-proekt-zima-burgas`, `maslina-sredizemnomorie` and `nov-vnos-palmi-2025`.
- `landshaften-proekt-zima-burgas`: the two owner-approved BG/RU wording corrections were published; the full pre-change backup and published read-back are recorded in `CHANGELOG.md`.
- `maslina-sredizemnomorie`: corrected and published the approved Bulgarian phrase in block `bg-053`; preserved the landscape-design link annotation. The full pre-change backup, source revision and published read-back are recorded in `CHANGELOG.md`.
- `nov-vnos-palmi-2025`: read-only BG/RU/EN check confirmed 53 body blocks, six inline images and 16 internal links per locale, complete localized image ALT and cover ALT, and valid linked documents. No content write was made. SEO descriptions are 198/179/212 characters (BG/RU/EN), above the 160-character guideline; this remains a separate non-critical follow-up.
- The older long-form comparison list is also reconciled: `landshaften-dizain-proekt-zasazhdenie` and `landshaften-proekt-nesebar` were owner-confirmed as already reviewed; `etapi-landshaften-proekt-nesebar` was checked read-only in this pass (62 body blocks, one image, two links per locale; localized ALT and metadata present; both linked services active).
- No frontend, schema, D1, Cloudflare configuration, DNS or deployment changes were made in this editorial pass.

## 2027-01-01 — Blog editorial audit reconciliation (owner-confirmed working sequence)

This entry reconciles the recent BG/RU/EN editorial review work with the earlier 2026-12-29 open-questions list. Do not select articles by Sanity creation order. Continue only from the pending list below.

### Completed / reviewed — do not repeat

The following 16 articles have already been reviewed in the current editorial pass. Where a correction was approved, it was published and recorded in CHANGELOG; where no correction was needed or the owner declined a proposed change, no further write is authorized by this status entry.

1. `cena-sistema-avtomatichno-napoyavane-burgas` — reviewed; no changes.
2. `sistema-magluvane-terasa-besedka` — BG/RU/EN corrections published 2026-12-30.
3. `etapi-landshaften-proekt-nesebar` — BG/RU/EN editorial update published 2026-12-30; see PR #603 / its audit record.
4. `godishna-poddruzhka-avtomatichni-sistemi` — BG/RU/EN corrections published; package prices confirmed by owner.
5. `etapi-montazh-avtomatichna-polivna-instalatsiya` — localized SEO descriptions published 2026-12-31; body unchanged.
6. `rain-bird-oborudvane` — reviewed; no changes.
7. `montazh-remont-elektromagnitni-klapani` — reviewed; owner declined the proposed technical clarification; no changes.
8. Sanity document `5398768e-2661-49b5-9886-54b3d8218ba1` (controller installation/settings/replacement article) — reviewed; owner declined the proposed technical clarification; no changes. Slug not re-stated because it was not confirmed in the available record.
9. `montazh-podmyana-remont-razprskvachi-nesebar` — reviewed; no changes.
10. `sravnenie-rotatorni-dyuzi-rain-bird-r-van-hunter-mp-rotator` — reviewed; possible wording differences were not authorized for editing.
11. `kak-raboti-avtomatichnata-polivna-sistema` — reviewed; no changes.
12. `avtomatika-za-polivane-rain-bird-kontroleri` — reviewed; no changes.
13. `polivane-na-treva-razprskvachi-dyuzhi` — reviewed; no changes.
14. `kapkovo-napoyavane-hrasti-zhivi-ogradi-maslini-palmi` — reviewed; no changes.
15. `rain-bird-istoriya-na-markata` — reviewed; owner explicitly chose to leave one minor English typo; no changes.
16. `rozi-sympathy` — BG/RU/EN corrections published 2027-01-01; red Sympathie cultivar and current 12.50 EUR price confirmed by owner.

### Previously handled separately — exclude from this pass

- `landshaften-dizain-proekt-zasazhdenie` — owner confirmed it had already been handled separately. Do not repeat the audit unless explicitly requested.

### Remaining editorial review

1. `landshaften-proekt-nesebar` — owner confirmed on 2027-01-01 that this article has also been checked. Marked complete; do not repeat.

### Audited and published 2027-01-01 — `rozi-sympathy`

- Sanity Production document `blogPost-rozi-sympathy`, published revision `AfAWD4LX6orDJ3ln9BiHUu`; BG/RU/EN editorial corrections published and verified by fresh readback.
- Standardized the cultivar to red Sympathie, retained the owner-confirmed 12.50 EUR price, removed three unrelated Bulgarian irrigation/misting blocks and removed unsupported limited-stock claims from all locales.
- Corrected cultivar spelling in localized titles, SEO titles, body references and image ALT. Updated BG/RU/EN SEO descriptions and short descriptions; populated missing RU/EN cover ALT. Kept locale-specific inline image ALT and the valid rose-category / planting-service links.
- Full pre-change Sanity JSON backup verified at `backups/sanity/2027-01-01-blogPost-rozi-sympathy.json` on `backup/blog-rozi-sympathy-2027-01-01`; source revision `rOW11EP0h6V5YhExSRTKve`.
- Public slug and all image assets preserved. No frontend or infrastructure changes; public page/cache-visible QA remains unperformed.

### Audited and published 2027-01-01 — `kiparis-totem`

- Sanity Production document `blogPost-kiparis-totem`, published revision `lteIC3OhwOVWTrtfoxYeTQ`. BG/RU/EN editorial review and corrections completed; published readback verified.
- Removed unsupported 30 m height claims and replaced them with cultivar-specific wording; aligned moisture to moderate and cone maturation to approximately two years; removed obsolete 100 BGN references and the unrelated yucca/palm category link.
- Preserved the confirmed Florial garden-centre address block, contact details, slug, cover, image references, localized ALT and SEO fields.
- Full pre-change JSON backup verified at `docs/backups/sanity/2027-01-01-blog-kiparis-totem-before-edit.json` on `backup/blog-kiparis-totem-2027-01-01`; source revision `dzOtcRORnq12IBirRDrNhn`.
- Detailed record: `CHANGELOG.md`, entry 2027-01-01. No code or infrastructure changes.

### Audited and published 2027-01-01 — `kupete-travna-plosht`

- Sanity Production document `blogPost-kupete-travna-plosht`, published revision `AfAWD4LX6orDJ3ln9BbAF6`; owner-approved corrections published and verified by fresh published readback.
- Updated the Bulgarian title to `Купете качествен рулонен тревен чим в Слънчев бряг`; corrected the Russian delivery/handling sentence in block `ru-038`.
- Owner confirmed the irrigation source requirement of 3.5 bar at 3 m³/h, rolled-turf specifications and overnight delivery schedule; existing technical text retained.
- Full pre-change JSON backup verified at `docs/backups/sanity/2027-01-01-blog-kupete-travna-plosht-before-edit.json` on `backup/blog-kupete-travna-plosht-2027-01-01`; source revision `4wsk3P4LWpbmPrrSdsLAZ6`.
- Fresh published readback confirmed `isPublished: true`, unchanged slug, 76 body blocks and five images per locale, and preserved cover asset/ALT. Details in `CHANGELOG.md`, 2027-01-01 entry.

### Audited — owner clarification pending

- `podroben-landshaften-proekt-gradina` — BG/RU/EN audit complete. One translation detail (`модулната баня` / `модульной ванной` / `modular bathroom`) requires confirmation of the facility shown in the source plan before proposing a wording correction. No Sanity write was made.

### Final reconciliation — 2027-01-01

The live Sanity Production published perspective contains 21 published blog articles. The final control pass has now reconciled the last three technical/editorial findings, and **no published article remains unchecked in this editorial pass**.

- `prodavane-traven-chim`: owner-approved BG heading corrections were published. Clarification: its `translations.*.coverAlt` fields were already populated; the added `cover.altRu/altEn` raw-object values are not used by the current blog renderer.
- `kiparis-totem`: remaining BG English-name fragments and unrelated blocks corrected; RU typo corrected; confirmed garden-centre address preserved.
- `rozi-sympathy`: actual rendered cover ALT fields `translations.*.coverAlt` corrected to the exact spelling “Sympathie” in BG/RU/EN.
- `landshaften-proekt-nesebar`: RU/EN CTA internal links added to match the existing BG CTA destinations.

Exact Sanity revisions, backups, changed fields, and read-back evidence are recorded in `CHANGELOG.md`, entry “Blog editorial control pass: three final corrections published”. This closes the published-article editorial review scope. It does not claim visual/browser QA or completion of the separate SEO-length tuning backlog.

Unpublished drafts remain outside the public editorial-review scope.

### Scope and status

- This is an editorial BG/RU/EN content review, not a claim that every visual/browser/SEO/technical QA item for every article is complete.
- The production SSR/SEO smoke covering 21 blog articles is a separate technical verification and does not replace semantic editorial review.
- Keep the existing public slug, images, internal links and valid localized adaptations unless a specific issue is demonstrated and the owner approves an exact change.
- The older three-item list in `docs/AI/OPEN_QUESTIONS.md` is stale: the first item was separately handled by owner confirmation, and the third was updated/published on 2026-12-30. Reconcile that shared file through the existing PR #603 integration before changing it; do not duplicate or overwrite its diff.

## 2026-12-29 — PR #599 blog corrections released to Production

- PR [#599](https://github.com/omaraandrey-dev/florial/pull/599) merged at `0459bc819b718ffe98c54747d82c32cb748d14fe`; `main` and `develop` are synchronized.
- Cloudflare Pages Production deployment `18dd0484-8b97-4636-b264-1c0db193796d` succeeded and is attached to `https://florial-bg.com`.
- Exact merge-SHA Blog and Studio validation [52632806866](https://github.com/omaraandrey-dev/florial/actions/runs/52632806866) passed 665/665 tests and all build/type-check steps.
- Full Production SSR/SEO and image-seed smoke [52632806297](https://github.com/omaraandrey-dev/florial/actions/runs/52632806297) passed: 21 blog articles, 25 service details, all plant/equipment route groups, 1,390 sitemap URLs and 636 SSR image URL references across BG/RU/EN.
- Three long blog articles remain for separate semantic editorial review; no broad rewrite was included.

## 2026-12-29 — PR #598 released to Production

- PR [#598](https://github.com/omaraandrey-dev/florial/pull/598) merged into `main`; merge commit: `0ad96d9662dd777ca0ece74f679ce7057c01db3c`.
- Cloudflare Pages Production deployment `33cf3051-66b8-4593-b0ad-ae9cd9a32de0` completed successfully from that exact commit and is attached to the Production alias `https://florial-bg.com`.
- Post-merge Blog and Studio validation [run 52514833140](https://github.com/omaraandrey-dev/florial/actions/runs/52514833140) passed: 664/664 tests, application/Pages type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and build.
- Full Production SSR/SEO regression and SSR image-seed smoke [run 52514833155](https://github.com/omaraandrey-dev/florial/actions/runs/52514833155) passed against `https://florial-bg.com`: BG/RU/EN homepage, 25 service details, 21 blog articles, 59 plant products + 17 plant categories per locale, 54 equipment categories, 275 equipment products per locale, Contacts/About, robots and 1,390 sitemap URLs. The image-seed smoke checked 636 references across seven SSR seed types; all Sanity CDN URLs were normalized and non-Sanity URLs preserved.
- `main` and `develop` were fast-forward synchronized to `0ad96d9662dd777ca0ece74f679ce7057c01db3c`.
- The 24-hour public Sanity data cache policy is now in Production. Checkout still validates submitted prices against Live Sanity API; no Sanity documents/schema, D1 data/schema, Cloudflare settings/secrets or DNS were changed.
- **Post-release measurement pending:** collect at least seven full UTC days of Sanity Request Logs after deployment and compare CDN GROQ request counts/response bytes by tag and dataset with the previous baseline. Cache API HIT/MISS is not directly exposed by current telemetry; do not infer its ratio from Request Logs alone.
- Interactive browser QA remains pending until Firecrawl becomes available from 2027-01-05; the Production raw-HTTP SSR/SEO and image-seed smoke passed. No Browser Use was performed.

## 2026-12-28 — browser-side public Sanity cache TTL alignment

- Public browser SPA caches now retain product details, search results, blog content, service details and irrigation-assistant catalogue data for 24 hours; missing blog/service documents use a 60-second negative TTL.
- Product slug-to-ID routing identity remains 30 seconds; checkout continues to validate current prices and plant variants through the Live Sanity API.
- Browser caches are in-memory per SPA runtime and do not persist across reloads/new tabs. On `develop`, Edge Cache API positive TTL is 24 hours and negative lookups 60 seconds; Production `main` remains at 300 seconds until PR #598 is separately approved and merged.
- Regression tests updated. Blog and Studio validation [52301180180](https://github.com/omaraandrey-dev/florial/actions/runs/52301180180) passed on the test/documentation head: **664/664 tests**, application/Pages Functions type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and build.
- Cloudflare Pages Preview deployment `4a298112-9509-4863-86a6-5adba4a9934e` succeeded from runtime commit `602ce7f72d0f23ca21ad7f89a1ebfef0a986c88d`: `https://4a298112.florial.pages.dev`.
- Full SSR/SEO regression workflow [52301180162](https://github.com/omaraandrey-dev/florial/actions/runs/52301180162) completed, but its full-regression job was skipped by the configured path filter because this phase changed only browser-side cache TTL files and did not change SSR middleware/renderers. No SSR regression pass is claimed for this phase. PR #598 remains open/unmerged; Production unchanged.
- Details: [Sanity traffic and Preview cleanup roadmap](SANITY_TRAFFIC_AND_PREVIEW_CLEANUP_ROADMAP_2026-12-28.md).

## 2026-12-28 — 24-hour public Sanity cache policy: CI and Preview verified

- CI [52295010752](https://github.com/omaraandrey-dev/florial/actions/runs/52295010752): 662/662 tests, type-check, lint, website build, route manifest, read-only migration validation, Studio type-check/build passed.
- Full SSR/SEO regression [52294748073](https://github.com/omaraandrey-dev/florial/actions/runs/52294748073) passed on Preview `https://54249271.florial.pages.dev`, runtime commit `093f3ba1877995a7f048608d958f2ba9151d3ccb`, across BG/RU/EN.
- PR #598 remains open/unmerged. Production unchanged. Next: owner-approved release, then at least seven full UTC days of Sanity Request Logs to measure savings.

## 2026-12-28 — owner-approved 24-hour public Sanity cache policy

- Implemented on develop: successful public SSR Sanity reads now use a 24-hour Cache API TTL across category index/products, product/category/service details, homepage, blog, services, contacts and About.
- Missing documents and empty article results retain a 60-second negative TTL.
- Sitemap and services RSS edge caches now use `s-maxage=86400`; HTML response TTLs remain separate and shorter.
- Checkout remains on direct Live Sanity API and validates current product/variant prices; plant `outOfStock` variants remain rejected live.
- Regression coverage passed: CI 662/662 tests and full SSR/SEO Preview smoke. Production unchanged; Request Logs measurement remains pending after any approved release. See [Sanity traffic roadmap](SANITY_TRAFFIC_AND_PREVIEW_CLEANUP_ROADMAP_2026-12-28.md).

## 2026-12-28 — product detail query projections and Cache API audit

- Phase 3 implemented on `develop`: browser product detail GROQ projections narrowed; `vatIncluded` restored to the equipment detail projection. CI [52287929398](https://github.com/omaraandrey-dev/florial/actions/runs/52287929398) passed 661/661 tests, type-check, lint, builds and read-only checks.
- Preview `https://a214c5dc.florial.pages.dev` succeeded from runtime commit `64e8e6eb30970bb3a5fdd0c5c8e9463c3311354f`. PR #598 remains open/unmerged.
- Phase 4 read-only source audit: Category Index v6 and Category Products v2 use Cloudflare Cache API with TTL 300s plus same-isolate in-flight dedup. No HIT/MISS telemetry is emitted; Cloudflare Workers Observability usage for 2026-12-21–2026-12-28 returned zero events.
- Next: design temporary Preview-only cache diagnostics; interactive browser QA and post-release Sanity Request Logs measurement remain pending. Production unchanged.

## 2026-12-28 — public SSR image seed normalization verified on develop

- Implementation: blog index/article, homepage, contacts, About, services directory and service detail seeds normalize Sanity CDN image URLs.
- PR #598 is open/unmerged. Preview `https://f570a57d.florial.pages.dev`, runtime commit `41e1e8665a0c270fdd78ebe90c11f4bdf02d04a3`.
- Validation passed: 657/657 website tests, type-check, lint, build, Studio type-check/build, full SSR/SEO smoke and 636 live seed URL references across BG/RU/EN.
- Production not changed; browser hydration QA and post-release Sanity log measurement remain pending.

## 2026-12-28 — Sanity traffic / Preview cleanup reopened

- New owner-authorized bounded workstream: [Sanity traffic, Preview cleanup and data-efficiency roadmap](SANITY_TRAFFIC_AND_PREVIEW_CLEANUP_ROADMAP_2026-12-28.md).
- Exact obsolete Preview deployment `3f31220c-5ec6-4e9b-ae18-79cc09361d4b` deleted; follow-up Cloudflare GET returned 404. The Git branch and merged PR #541 were retained.
- Production deployment `382c42fa-df5d-436f-bd64-afbcff05f1ba` remains successful from `main` `becdf893...` with `https://florial-bg.com`.
- Next priorities: inspect and normalize confirmed raw Sanity image URLs in public SSR seeds; audit duplicate product-detail reads; instrument Category Index cache HIT/MISS; re-measure direct API and GROQ traffic after Preview cleanup.
- No runtime or Production release in this phase. Firecrawl cooldown remains until 2027-01-05.

## 2026-12-10 — Sanity image/data efficiency: raw SSR seeds and query overlap mapped

- Owner-selected Request Logs control window: **2026-12-06–2026-12-07 UTC only**. Exclude 2026-12-01–2026-12-05 from root-cause attribution. Archive SHA-256: d419ffd2324e6aad4e6dc2c94edc991da150c1fc6fbbd648496c048401a5b624.
- Baseline: 9,878 records; 2,330 image requests / 603.32 MB; 7,511 apicdn/query calls / 55.29 MB.
- Corrected classification: 337 image responses >300 KB = 286 transformed / 51 untransformed; 160 >1 MB = 142 transformed / 18 untransformed.
- All 75 no-w requests (70.68 MB) are crawler-attributed; 73 unique assets were mapped to published Sanity imageAsset docs (42 plants / 31 production). Live Production HTML confirms raw asset URLs inside category-product SSR seeds for the largest sampled plant/equipment assets.
- Confirmed code source: functions/_middleware.ts serializes raw image URLs into florial-category-index-ssr-data and florial-category-products-ssr-data. Visible DOM images are transformed; serialized JSON seed URLs are not. Exact per-request route attribution remains unproven because logs lack usable referers.
- Crawler User-Agent families account for 1,414 image requests / 547.83 MB (90.8% of image bytes). Do not block crawlers as a substitute for correcting emitted URLs and data.
- Live category seed sizes: plants 60 products / 130,235 chars; equipment root 275 products / 504,618 chars; category-index seed 66,580 chars / 70 image refs. Full product sets support filters/sorting/pagination; field trimming requires consumer tests.
- Category query overlap: category-tree-v5 2,071 calls; product-category-tree-v1 648; category-tree-v4 374. Total 3,093 category-tree/index calls. Consolidation is a candidate, not implemented.
- Cache API match/put and in-flight dedup are present in code; runtime HIT/MISS is unknown. PR #597 remains open and documentation-only. No runtime or Production changes have been made.
- Next work: prepare a separately approved develop-only seed URL normalization and regression-test scope; then evaluate category-tree consolidation, reduced client seed projections, large PNG Content-Type/Accept behavior and Preview cache telemetry.


## 2026-12-08 — Sanity data efficiency and image delivery roadmap opened (historical baseline; superseded 2026-12-10)

- New P1 workstream: [Sanity data efficiency and image delivery roadmap](SANITY_DATA_EFFICIENCY_AND_IMAGE_DELIVERY_ROADMAP_2026-12-08.md). This is separate from the broader Sanity API usage stabilization roadmap and focuses on image CDN bytes, responsive image selection, SSR/GROQ payload efficiency and repeated reads.
- Initial Request Logs baseline for 2026-12-04–2026-12-07 UTC: 4,559 image requests / 791.46 MB; 116 requests without w/h / 102.00 MB; 360 transformed responses over 300 KB / 480.18 MB; 174 transformed responses over 1 MB. 2026-12-01–2026-12-03 are excluded from root-cause attribution by owner instruction.
- 2026-12-04 contains pre- and post-PR #592 deployment traffic (14:52 UTC) and must be split. The 2026-12-05 seven-route HTML check found all 140 inspected Sanity image URL references transformed; the separate ad-hoc plants-seed observation remains an unresolved discrepancy, not a confirmed defect.
- Current status: Phase 0 partially complete; Phases 1–6 analysis/proposal open; implementation and Production release blocked on separate owner approval. Documentation only; no runtime or live-service changes.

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
- Production raw HTML contains one `florial-category-products-ssr-data` JSON script on both tested category pages. Parsed payloads: plants — version 1, locale bg, dataset plants, slug rastenia, 17 category IDs, 60 products; controllers — version 1, locale bg, dataset production, slug controllers, 5 category IDs, 24 products. The larger seed is the scoped source dataset; the UI page size remains 20.
- Cloudflare Pages Production deployment was independently verified through the Cloudflare API: deployment `da8d7c9d-439f-4ef8-9e2c-919f9c6c1726`, environment `production`, final stage `success`, exact source commit `89f940859338d9e65bcf7e570e9e07ecc6c37334`; this supersedes earlier uncertainty about deployment-record visibility.
- No Production forms, cart writes, orders or emails were submitted. No Sanity/D1/configuration writes were made.

---

## 2026-12-04 — PR #585 released; category SSR seed Preview acceptance complete

- Production integration PR #585 squash-merged as `89f940859338d9e65bcf7e570e9e07ecc6c37334`; `develop` synchronized without force-push. Preview acceptance passed for seed reuse, 20-card pagination, equipment category scope, client-side filters/sort, independent search and cart display.
- Category product cache TTL is 300 seconds by code/tests. Live expiry/refill over 300 seconds remains unmeasured.
- Post-merge exact-main Blog/Studio validation (`47329861753`) and full SSR/SEO regression (`47329861563`) passed. Production Pages deployment `da8d7c9d-439f-4ef8-9e2c-919f9c6c1726` succeeded from the exact merge SHA. This later verification supersedes the pending status recorded at the time of the earlier entry.
- Sanity savings remain unmeasured; full-day comparable counters and request-level attribution remain open.

---

## 2026-12-04 — актуальный контрольный статус дорожных карт (этот раздел supersedes устаревшие статусы ниже)

**Срез:** GitHub `main` / `develop`, профильные roadmap-файлы и CHANGELOG; live Sanity usage snapshot 04.12.2026. Этот файл сохраняет историческое имя, но является текущим единым реестром.

### Подтверждено завершённым / опубликованным
- **Sanity API remediation:** основные изменения публичных reads, CDN, SSR data reuse, single-flight, tags и route exclusions опубликованы. Это статус внедрения, а не доказательство измеренной экономии.
- **SSR:** основные публичные страницы, каталоги и карточки оборудования/растений опубликованы; raw HTTP SSR/SEO regression ранее проходил для BG/RU/EN.
- **SEO image optimization:** PR #580 опубликован; exact merge-SHA CI, Preview и Production SSR/SEO regression прошли.
- **Legacy URL:** Washingtonia redirect опубликован PR #583; BG/RU/EN Production checks подтвердили redirect на текущий slug. GSC recrawl ещё не подтверждён.
- **Контент:** статья Rain Bird опубликована BG/RU/EN; локализованные ссылки на неё добавлены в описания 85 активных Rain Bird товаров и проверены read-back/Production sample. Статья о капельном поливе кустарников/живых изгородей/маслин/пальм опубликована, BG/RU/EN routes проверены.
- **Irrigation assistant:** whole-polygon sequential algorithm выпущен PR #551; поток приостановлен после завершения. Не возобновлять без новой задачи/обнаруженной ошибки.
- **Каталог equipment:** SSR карточек оборудования опубликован PR #543; основные редакторские группы уже закрыты: клапаны 17/17, короба/гидранты/ключи 7/7, форсунки 26/26, комплекты 12/12, дождеватели 20/20.

### Открыто — текущие рабочие пункты

0. **P1 category SSR product seed — RELEASED AND ACCEPTANCE PASSED:** PR #585 merged into `main` as `89f940859338d9e65bcf7e570e9e07ecc6c37334`; Cloudflare Pages Production deployment `da8d7c9d-439f-4ef8-9e2c-919f9c6c1726` succeeded from that exact SHA. Exact-main Blog/Studio and full SSR/SEO CI passed. Preview acceptance covered seed hydration reuse, 20-card pagination, category-scope navigation, client-side filtering/sorting, independent search and cart display. Production raw HTML confirms version-1 seed on plants (60 scoped products) and controllers (24 scoped products); rendered page size remains 20. Live 300-second cache expiry/refill and causal Sanity API savings remain unmeasured.
1. **P0 Sanity usage evidence:** latest snapshot dated 04.12 for project `bxvcy0qs`: month-to-date direct API 14 / CDN 39,477; daily 04.12 currently direct 4 / CDN 2,372 (current UTC day is partial). Previous daily values: 01.12 direct 0 / CDN 21,080; 02.12 direct 1 / CDN 3,715; 03.12 direct 9 / CDN 12,310. These are aggregate metered counters only; they do not attribute requests to routes/tags or distinguish blocked attempts. Cloudflare Workers Observability queries for subrequests/cache requests/invocations/logs/traces returned zero event rows for the queried 30-day period. Obtain complete UTC-day Sanity and Cloudflare Pages Functions measurements and a usable request-level attribution path before claiming savings.
2. **P1 интерактивное QA:** ограниченный Preview smoke уже проверял hydration, навигацию меню→категория и переключение BG/RU/EN. Полный desktop/mobile QA для Header/mobile menu, каталога растений/оборудования, поиска, product detail, cart и irrigation assistant, включая console/network errors, остаётся открытым. Не расходовать Browser Use credits без разрешения владельца; доступная альтернатива — согласованный браузерный сеанс владельца или доступный Firecrawl browser.
3. **P1 SEO post-release:** после PR #580 проверить OG/Twitter preview в Facebook/Telegram/Viber/WhatsApp; визуально проверить прозрачные PNG на JPG-конверсию; выполнить Google Rich Results / Schema Markup Validator для Product и BlogPosting. Технический release gate закрыт, эти постпроверки — нет.
4. **P1 Google Shopping:** Merchant Center не создан (последнее подтверждение владельца); согласовать владельца аккаунта, домен, доставку/возвраты/коммерческие условия; затем проектировать и подключать feed. Автоматический feed и диагностика Merchant Center не начинались.
5. **P1 GSC:** после Washingtonia redirect отслеживать recrawl; `maslina-3` остаётся 404 и не имеет доказанного соответствия активному товару — не перенаправлять наугад. Полный исходный список 11 URL стороннего аудита не восстановлен; запросить исходный export, не выдумывать оставшиеся URL.
6. **P2 targeted image resizing:** на `develop` обновлены Irrigation Assistant thumbnail (160 px) и ValveServiceCrosslink (640 px), тесты добавлены; Production release/read-back и реальные response bytes ещё не подтверждены.
7. **P2 Manager Web Push:** код, D1 migration 0017 и VAPID опубликованы; authenticated subscription lifecycle и реальное получение/нажатие Android/Chrome не проверены. Нет durable per-event Push delivery status в D1; решение о его добавлении отдельно не принято.
8. **P2 Local SEO / Core Web Vitals:** локальные профили/контакты/география не приведены к финальному проверенному состоянию; CWV baseline mobile/desktop и Network waterfall после последних изменений не сняты. Широкую оптимизацию не возобновлять до измерений.
9. **P2 controller descriptions:** не начинать редактуру до сверки актуального inventory (в дорожной карте сохраняется расхождение 23/24; более поздняя выборка cross-link упоминает 22 контроллера, но это другой scope и не закрывает reconciliation). Не продолжать plant-description pilot — он остановлен владельцем.

### GitHub / release hygiene
- Контрольный снимок после первой партии документационных исправлений (2026-12-04): `main` `02042eef27d579c2793059baac2bcbae03a4ea2e`; `develop` `b95d3d7c37990828b3d69bfa7254314c31d07446`; GitHub compare — 66 commits ahead / 0 behind. Ahead count включает сохранённую историю и интеграционные коммиты; не трактовать его как число изменённых файлов или незавершённых задач. Следующий документальный closeout создаёт новые commits, поэтому перед релизом refs и compare нужно проверить повторно.
- Открытые PR, найденные в GitHub 2026-12-04: #528 и #529 — исторические альтернативные irrigation PR, superseded PR #551; не объединять без отдельного решения. PR #585 закрыт после merge в Production и не является открытым follow-up.
- Branch protection / rulesets для `main` не подтверждены через интеграцию; проверить в GitHub Settings с авторизованным администратором.
- **PR #585 — завершённый Production release:** category SSR seed объединён в `main`; точный Pages deployment, merge-SHA CI и raw HTTP/SSR smoke подтверждены в актуальных записях выше. GSC recrawl и неразрешённые URL остаются отдельными открытыми задачами, а не статусом PR #585.

### Ближайший порядок
1. Закончить сопоставимое измерение Sanity + Cloudflare за полные UTC дни 02–03.12; текущие цифры 03.12 частичные.
2. Провести полное интерактивное QA и зафиксировать точные device/browser сценарии.
3. Закрыть SEO image post-checks и GSC recrawl follow-up.
4. Подготовить Merchant Center prerequisites и отдельный план feed.
5. Проверить Android/Chrome Web Push.
6. Снять CWV/Network baseline; только затем принимать решение о следующей оптимизации.
7. После согласования inventory решить судьбу контроллеров и редакторского прохода.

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

## 2026-12-01 — PR #576 merged and released to Production; roadmap status supersedes earlier checkpoints

- PR [#576](https://github.com/omaraandrey-dev/florial/pull/576) was merged from `develop` to `main` with the owner's explicit approval.
- Merge commit: `235e935859b976478d4252f5228019021ef5fea6`. Live GitHub comparison confirms `main` and `develop` are identical at this commit (0 ahead / 0 behind).
- Cloudflare Pages Production deployment `d7f4feb3-abcb-462f-ac8b-292c64633a81` succeeded from that exact commit; production aliases include `florial-bg.com` and `www.florial-bg.com`.
- PR #576 releases the static Header identity (site name and logo metadata no longer fetched from Sanity) and route-scoped category-index SSR data. It complements the earlier static Header menu conversion and public published-read/CDN work. No Sanity content/schema, D1, DNS, Production secrets or Cloudflare settings were changed by this release.
- **Sanity API stabilization status:** Phase 0 baseline/attribution remains partial; Phase 1 inventory is complete; Phase 2 public published reads and Header/category request-scope changes are implemented and released; Phase 3 request tagging is implemented and CI-verified but actual tag attribution/automated monitoring remain open; Phase 4 automated regression and raw HTTP SSR/SEO checks passed, while broad browser QA and controlled volume measurement remain open; Phase 5 release is complete, with post-release verification pending; Phase 6 service/blog SSR seed reuse is released through PR #559.
- Latest aggregate Sanity snapshot available for 2026-12-01: direct API requests 0, API CDN requests 9,839 (month-to-date). This is an aggregate counter only: it does not identify tags/routes, expose blocked attempts, or prove savings.
- Comparable Cloudflare Production baseline for the complete UTC day 2026-11-30, before PR #576: 3,532 Pages Functions requests / 7,119 subrequests / 0 errors. The 2026-12-01 figures previously recorded were partial-day and must not be compared as full-day results.
- Owner-selected measurement window remains **2026-12-02 to 2026-12-03**. Compare complete UTC days, Sanity direct API and CDN counters, request-level attribution if an export becomes available, and Cloudflare Production Pages Functions separately. Do not claim causal reduction from aggregate counters alone.
- Interactive Preview smoke previously confirmed hydration, menu-to-category navigation and BG/RU/EN language switching for the tested category route. It was not exhaustive device/browser QA; mobile menu spot-check and catalogue/search/product/cart/irrigation-assistant functional coverage remain open. Console errors were not captured.
- Older entries below that say PR #576 is open/unmerged or release approval is pending are historical checkpoints and are superseded by this release record.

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

## 2026-12-01 — Header navigation: RELEASED TO PRODUCTION

- PR #573 merged into `main` as `b74062ca371ac681297f52148016fa6391d3f7a6`.
- Header plants, irrigation equipment and services menus now use fixed BG/RU/EN link definitions. Plant menu preserves all 16 current non-root categories; equipment menu preserves all 10 current direct children of the all-irrigation root; both root links remain first.
- Services menu has six fixed links: all services, landscape architect, gardener, irrigation systems engineer, lawn specialist and engineer-focused irrigation equipment delivery.
- Dynamic menu props and the two client fallback category-list queries used only for Header navigation were removed. Catalogue SSR category data and page-level service data remain available for catalogue/About/Home content.
- Exact-head CI `46621304565` passed: 622/622 tests, app/Pages type-check, lint, website build, Pages route manifest, read-only migration dry-run and Studio type-check/build.
- Production deployment `b16498f9-ea2a-46ad-aea6-02ae659f80ab` succeeded from the exact merge commit. Interactive browser/hydration QA remains a separate open verification item.
- **RESOLVED — separate branch issue:** `develop` now contains Production `main` via two-parent merge `1ad090806b36aface4b61e118d5ea1e8d96273a4`; at sync compare was 25 ahead / 0 behind. Previous develop history and a recovery ref are preserved; no force-push/reset/rebase.

---

## 2026-12-01 — Header navigation: static menu conversion

- In progress: replace Sanity-generated Header menu entries for plants, irrigation equipment and services with fixed localized definitions.
- Plants menu mirrors the currently published plant category tree; equipment menu mirrors current top-level irrigation equipment categories. Future categories remain available through their catalogue root pages but do not silently enter Header.
- Services menu has six fixed links, including the four specialist direction pages and separate engineer delivery page.
- Implementation is isolated to Header/App menu wiring and regression tests. Catalogue SSR/category data and homepage category/service sections remain dynamic and unchanged.
- Pending exact-head CI, PR review, merge and Production verification.

---

## 2026-12-01 — PR #568 released to Production

- PR #568 merged into `main` as `e7a89563e2c44f5335eb694d960d557320e3fe9d`; `develop` was fast-forward synchronized to this commit.
- Cloudflare Pages Production deployment `fb6a8b35-1518-4158-a9cf-d8bf9ce38353` succeeded from the exact merge SHA at 2026-12-01 09:12:26 UTC.
- Exact pre-merge `develop` head `45116e66773b921bbfac7e4264106b2909ae3aa2`: validation `46441944813` passed; full SSR/SEO regression `46441945079` passed. Ready-PR quick smoke was skipped as configured; prior Draft smoke passed.
- Two-tier SSR CI is now released. Public delivery-zone tariffs use published Sanity API CDN; checkout/order validation remains Live API.
- **Still open in the Sanity stabilization workstream:** fresh post-reset Request Logs/usage attribution and measured Production request profile. No measured savings are claimed.
- **Still open:** interactive browser/hydration QA for navigation, catalogue, search, product details, cart and irrigation assistant. Raw HTTP regression does not cover these interactions.

---

## 2026-11-30 — CI integration and delivery-tariff CDN checkpoint

- **CI integration:** two-tier Draft quick smoke / Ready full SSR regression is now on `main` and synchronized `develop`. Exact synchronized `develop` head `cae0b5a8927d193210aa254e0a6bf09f526e172c` passed `validate` (`46428652500`) and full SSR/SEO (`46428652502`); Cloudflare Pages Preview check succeeded.
- Quick smoke was correctly skipped on this Ready-PR event (`46428652275`); earlier Draft smoke passed (`46417665295`). The `BASE_SHA` guard prevents Production fallback.
- `develop` includes `main` with merge commit `cae0b5a8927d193210aa254e0a6bf09f526e172c`; compare is 94 ahead / 0 behind.
- PR #568 is open, Ready and mergeable but not merged. Public delivery tariffs use Sanity CDN on develop; checkout/order validation remains Live. No Production release.
- **Open:** explicit owner release approval; fresh post-reset Sanity Request Logs and usage attribution; interactive browser/hydration QA. No measured Sanity API savings are claimed.

---

## 2026-11-30 — Branch synchronization and delivery tariff CDN checkpoint

## 0. GitHub Actions — двухуровневая SSR/SEO проверка (2026-11-30)

- **Реализовано на develop:** быстрый representative smoke для Draft PR и полный динамический regression для Ready PR, последующих коммитов Ready PR и Production push.
- Полный охват маршрутов сохранён; быстрый smoke не выполняет прямые Sanity inventory queries. Ожидаемая нагрузка quick smoke — около 40–45 HTTP запросов, не фактическая метрика API/Functions.
- Документация: [Two-tier SSR validation](../operations/GITHUB_ACTIONS_TWO_TIER_SSR_2026-11-30.md).
- **Открыто:** выполнить quick smoke на точном Preview, затем full regression на Ready PR, объединить PR #568 в main и проверить Production deployment.

- `main` = `7587431a9b03a1e443fdfb725201014a6fc63938`; `develop` includes it through merge commit `2bd63860471c63b83d98f63d1927e1d24b517823`. GitHub compare: develop ahead 43, behind 0. No force-push or history rewrite; pre-sync develop tree preserved.
- Additional sequential documentation commits have landed on `develop` since the merge. `main` remains an ancestor with zero commits missing from `develop`; the ahead count is intentionally left dynamic and should be read from GitHub compare.
- PR #566 was merged into main and Production deployment `b7a43e9c-4784-4ac2-835a-837a72687153` succeeded from exact main SHA. The branch synchronization itself did not trigger a Production deployment.
- Public delivery tariffs now use Sanity API CDN on develop only; checkout/order validation remains Live. Exact-head CI/Preview and Production release remain pending.
- Main SHA validation run `46390965796` failed 3/620 legacy Header/SSR assertions (tests 200, 572, 575); full SSR/SEO regression `46390965706` passed. No exact merge-commit CI result available yet.

---

## 1.3 Regular Header seed and Portfolio menu — IMPLEMENTED, PREVIEW VERIFIED, MEASURED

- Header Portfolio now contains five fixed localized links: all blog articles first, then the landscape project, irrigation system cost, palms and olive tree. Header no longer fetches recent blog posts on the client or includes menu-only blog records in either SSR seed.
- Homepage BlogSection latest/pinned posts, the /blog index and article detail reads remain unchanged. Services, category projections, productCount, site settings and logo remain in the shared Header seed.
- Header cache namespace bumped from shell-v3 to shell-v4. Preview runtime commit `67ad271cacf468d30deeb6c67684b1f0d9b65aa4`; deployment `https://60d7bb2b.florial.pages.dev` confirms no menu-only blog data in the BG/RU/EN SSR seed.
- **Measured seed JSON:** BG 119,015 bytes (−865 / −0.72% vs prior Preview); RU 119,015 (−846 / −0.71%); EN 119,015 (−692 / −0.58%). This measures only the serialized Header seed.
- Validation run `46275219030` passed (620/620 tests, app/Pages type-check, lint, website and Studio builds); full SSR/SEO run `46275219071` passed against Preview for BG/RU/EN and all tested public route groups.
- The removed blog projection was nested in the existing combined production GROQ request; total Header seed CDN call count remains two. **Open:** Sanity Request Logs after 2026-12-01 reset and interactive browser/hydration QA. No Production release; PR #566 remains Draft.

# Florial — единый реестр дорожных карт и текущих приоритетов

**Срез:** 01.12.2026  
**Репозиторий:** `omaraandrey-dev/florial`  
**HEAD после Production-релиза PR #576:** `main` = `develop` = `235e935859b976478d4252f5228019021ef5fea6` (проверено live GitHub compare: identical).  
**Production runtime release:** PR #559, commit `90bcdec0126f7d64d8594c1df848c9f567cafb3d`; Cloudflare Pages deployment `1918801c-fb73-4be3-9c41-25f33329ee90` — success. Более поздние коммиты до начала этой синхронизации содержали только документацию.  
**Назначение:** единственная актуальная сводка всех самостоятельных дорожных карт. Подробные планы сохраняют технические детали и историю; при расхождении текущего статуса приоритет имеет этот реестр. Исторические индексы с датой 23.11 и более ранние не удаляются и не считаются актуальной точкой входа.

## 2026-12-01 — PR #576: release gate in progress

- PR #576 is Ready, open and mergeable. Validation checkpoint HEAD `e0b13d4108f85a4072287ea60b63dbf87151a679`; documentation closeout commit `4668f1120f46d3c06f60d870efcd3297aaf6c67c`; Production `main` remains `77d1789da91887a7b6329692041d0f08fae6d1af`. GitHub compare at the validation checkpoint: `develop` 84 ahead / 0 behind; `main` is an ancestor.
- Exact validation and full SSR/SEO regression passed (runs 46653144647 and 46653144635). The Draft-only quick smoke was skipped because the PR is Ready.
- Runtime-bearing Preview source `6f385719c2fd629b75b90d235925a785e11babd7` deployed successfully at `https://71c192b7.florial.pages.dev`. A later docs-only Preview for HEAD `e0b13d4108f85a4072287ea60b63dbf87151a679` was queued (`5c05e8ac`) and had not completed at last check.
- Interactive browser QA was attempted read-only but blocked by Browser Use `insufficient_credits`; it remains incomplete.
- Sanity Dec 1 aggregate: 0 direct API / 9,839 CDN. Cloudflare Pages Functions baseline now captured: Nov 30 full UTC day Production 3,532 requests / 7,119 subrequests / 0 errors; Dec 1 partial at query time 1,959 / 3,692 / 0. Full details and limitations are recorded in CHANGELOG/CURRENT_STATE.
- Request Logs/query-tag attribution remain required for measured Sanity savings. Cloudflare metrics are aggregate operational data, not causal evidence for PR #576.
- **No merge or Production release:** explicit owner approval is required after browser QA and final exact-head release checks.

---

## 1. Текущий приоритет — проверка результата последнего релиза

### 1.1 Sanity API usage stabilization — RELEASED, измерение эффекта открыто

Подробный план: [Sanity API usage stabilization](SANITY_API_USAGE_STABILIZATION_ROADMAP_2026-11-27.md).

- PR #559 объединён в Production 29.11.2026; runtime commit `90bcdec0126f7d64d8594c1df848c9f567cafb3d`.
- Cloudflare Pages Production deployment `1918801c-fb73-4be3-9c41-25f33329ee90` успешен.
- После релиза ветки последовательно синхронизировались; последнее актуальное состояние проверено через GitHub: `main` является предком `develop`, `develop` не отстаёт от `main`. Точное число ahead меняется при документационных коммитах; проверять compare непосредственно перед каждым релизом. Не выполнять force-push или автоматическое выравнивание.
- В релиз вошли повторное использование SSR-данных, сокращение повторных публичных Sanity reads, single-flight для параллельных запросов карточек товаров и исключение статических ресурсов из Pages Functions.
- Последний снимок Sanity 29.11: monthly API Requests 253,868/250,000; API CDN Requests 133,703/1,000,000. Дневной API 0 / CDN 4,470 — смешанное окно до и после деплоя, не нормализованный post-release показатель.
- **30.11 — DEVELOP ONLY; CI/PREVIEW VERIFIED:** публичное отображение тарифов доставки на `IrrigationSupportPage` использует опубликованный API CDN после решения владельца. Exact-head Blog/Studio validation `46410937076` passed (620/620 tests plus app/Pages and Studio type-check/build, lint and website build); full SSR/SEO regression `46410937018` passed against Preview `https://839b9b2f.florial.pages.dev` (deployment `839b9b2f-7fe4-4215-b7fb-540a6680971c`, runtime source `d2fb95a1a63dde9ad14941849713d0adc12c159d`). PR #568 remains Draft; `main` does not yet contain this migration. Checkout/order validation remains Live. Fresh Sanity Request Logs and usage attribution remain open; no measured savings claimed.
- **Открыто:** после сброса лимита 01.12 выгрузить Request Logs; разделить прямые API success/blocked, API CDN, query tags и маршруты. Не делать вывод о снижении по агрегатам одного неполного дня.
- **Открыто:** получить первый полный UTC-день Cloudflare Pages Functions после Production release и сравнить Production с его собственным baseline. Preview не смешивать с Production.
- **Открыто:** интерактивная браузерная проверка hydration, навигации, каталога, поиска, карточки товара и корзины; отдельно проверить количество запросов после hydration. Raw HTTP SSR smoke не заменяет browser QA.

### 1.2 Cloudflare Pages Functions — статические исключения выпущены

Подробности: [Sanity API stabilization roadmap](SANITY_API_USAGE_STABILIZATION_ROADMAP_2026-11-27.md) и [Cloudflare request-limit remediation](../operations/CLOUDFLARE_PAGES_FUNCTIONS_REQUEST_LIMIT_REMEDIATION_2026-11-28.md).

- `public/_routes.json` исключает статические файлы из запуска Functions, включая вложенные ресурсы Manager.
- На Preview за одинаковое частичное окно 00:00–07:00 UTC запросы снизились 94,519 → 76; subrequests 141,939 → 95. Это Preview-only сигнал.
- Падение Production 7,500 → 487 в том же сравнении нельзя приписывать исправлению: Production-код в том окне не менялся.
- **Открыто:** полный post-release Production день и отдельная атрибуция трафика.

## 2. SSR публичных страниц и каталога — этапы 1–10 RELEASED

Подробный план: [SSR Content v1](SSR_CONTENT_V1_ROADMAP_2026-11-24.md).

- Главная, каталог услуг и детали услуг, блог и статьи, оборудование и категории, товары оборудования, каталог растений и карточки растений, контакты, About — выпущены.
- Full Production raw first-response SSR/SEO regression ранее прошёл для BG/RU/EN: 60 растений, 17 категорий растений, 54 категории оборудования, 275 товаров оборудования, 25 услуг, 19 статей, Contacts и About; sitemap 1,384 URL; noindex routes 9/9.
- PR #559 включал последующие изменения чтения и SSR data reuse; его точные CI/Preview и Production deployment отражены в [Sanity roadmap](SANITY_API_USAGE_STABILIZATION_ROADMAP_2026-11-27.md).
- **Открыто:** browser hydration/interaction QA. Не менять `createRoot` на `hydrateRoot` до отдельного анализа рисков и согласования.
- **Открыто:** redirect-map audit и ранее записанные GSC noindex/canonical anomalies — read-only перепроверка ориентировочно 23.12.2026. Они не блокируют текущие задачи.

## 3. SEO Florial — семь этапов

Подробный план: [SEO remediation roadmap](SEO_AUDIT_REMEDIATION_ROADMAP_2026-11-23.md).

| Этап | Направление | Статус на 29.11.2026 |
|---|---|---|
| 1 | Индексация, noindex, canonical, Production HTML | Production выборки показывали корректные index/follow и self-canonical; исторические GSC URL Inspection anomalies ожидают повторной read-only проверки около 23.12. Не блокирует работу. |
| 2 | Google Rich Results / Schema.org | Владелец ранее подтвердил успешную общую Rich Results проверку; отдельный артефакт в GitHub не сохранён. Для Google Shopping остаются отдельные подтверждения, см. раздел 4. |
| 3 | GA4 ecommerce | Интеграция опубликована; приём событий наблюдается. Реальные события проверяются при обычном посещении с согласием; не создавать заказ специально без согласования. |
| 4 | SEO-поля и контент Sanity | Частично выполнено. Следующий проход — read-only аудит опубликованных значений и frontend fallback. Новые Sanity writes — только по точному списку IDs/fields и отдельному разрешению. Редактура описаний растений остановлена владельцем. |
| 5 | GSC opportunities | Предварительный desktop анализ выполнен за 24.10–20.11: 392 impressions, 10 clicks, CTR 2.55%, average position 22.9. Выборка мала; повторить примерно 23.12 на последних 28 финализированных днях. |
| 6 | Local SEO | Read-only аудит выполнен 23.11; уточнение владельца 29.11 зафиксировано: юридический адрес компании и адрес садового центра — разные назначения, оба корректны. Remediation профилей/listings и контактных данных не начиналась и требует отдельного плана/approval. |
| 7 | Core Web Vitals | В SEO-плане не начато; измерения относятся к отдельной performance roadmap. |

### Адреса и физические локации — подтверждённое правило

- **Юридический / зарегистрированный адрес компании:** гр. Несебър, ул. „Черно море“ №28, България.
- **Адрес садового центра Florial в Несебре:** ул. „Хан Крум“, 8230 Несебър, до магазин Janet.
- **Садовый центр Florial в Равде:** отдельная действующая физическая локация; публичный Maps адрес — Чешме тарла, 8238 Равда.
- Это не противоречие и не ошибка NAP: юридический адрес фирмы не подменяет адрес, куда приезжают покупатели. Не переносить „Черно море“ №28 на карточку садового центра и не заменять юридический адрес на „Хан Крум“.
- Часы Несебра, распределение телефонов по точкам, service areas и официальные связанные web/social properties остаются отдельными вопросами Local SEO. Для Равды владелец подтвердил ежедневные часы 09:00–17:00.
- Не менять Google Business Profile, внешние каталоги, сайт или Sanity в рамках read-only аудита.

## 4. Google Shopping — техническая подготовка частично готова, запуск не начат

Подробный план: [Google Shopping roadmap](GOOGLE_SHOPPING_SEO_ROADMAP_2026-11-18.md).

- Product Offer builder и серверная/клиентская parity реализованы и опубликованы; актуальные code/runtime evidence — в roadmap и CHANGELOG.
- **Открыто:** сохранить отдельные Google Rich Results Test / Schema Markup Validator результаты на репрезентативных Production страницах оборудования и растений; проверить актуальный sitemap report и URL Inspection.
- Merchant Center Florial, по последнему подтверждению владельца 18.11, ещё не зарегистрирован. Перед созданием требуется согласовать владельца аккаунта, домен и коммерческие правила.
- Автоматический товарный feed, подключение Merchant Center и диагностика товаров **не начинались**.
- Не придумывать GTIN, MPN, SKU вариантов, рейтинги, отзывы, доставку, возврат или наличие. Учитывать ограничения текущей модели Sanity и фактических предложений.

## 5. Manager Web Push — код выпущен, реальная приёмка открыта

Подробный план: [Manager Push roadmap](MANAGER_PUSH_NOTIFICATIONS_ROADMAP_2026-11-21.md).

- Реализация, Production migration 0017, VAPID configuration и исправление сетевого TypeError опубликованы.
- **Открыто:** Owner self-test и реальная Android/Chrome проверка subscribe, сохранения подписки, получения push, перехода по клику, unsubscribe/re-subscribe.
- Не создавать реальные Production orders/leads ради тестирования без согласованного безопасного сценария.

## 6. Производительность — широкая оптимизация ПРИОСТАНОВЛЕНА

Подробный план: [Performance optimization roadmap](../ROADMAP_PERFORMANCE_OPTIMIZATION.md).

- Предыдущие изменения изображений, JS split и route-level улучшения не дают права заявлять новые Core Web Vitals улучшения без сопоставимого измерения.
- Следующий допустимый шаг после отдельного решения — baseline Network waterfall и Lighthouse mobile/desktop для homepage/category/product/search/service в BG/RU/EN; CrUX использовать при наличии.
- Не менять Header, Footer, глобальную оболочку, кэширование HTML или Cloudflare settings без отдельного согласования.

## 7. Инженерный помощник полива — завершённая задача, ПРИОСТАНОВЛЕН

- Утверждённый whole-polygon sequential solver выпущен PR #551, merge commit `97d4188abeeaaa7842a9924e1e30eccc20e3202e`; Production deployment `09ab6446-e488-42a0-967f-0f7e0f05e44b` успешен.
- Алгоритм: 3504-PC rotor pass → безопасное сокращение избыточных роторов → R-VAN на остаточном непокрытом → strip patterns → общая проверка покрытия/overspray/Head-to-Head.
- Поток приостановлен после завершения. Открытые PR #528 и #529 — старые альтернативные реализации 3504-PC, superseded PR #551; **не возобновлять и не объединять** без отдельного решения владельца.
- Не расширять задачу до гидравлических расчётов или новых семейств дождевателей без отдельного задания.

## 8. Другие самостоятельные продуктовые потоки

- Manager Plants и Services & Leads — самостоятельные дорожные карты; не считать закрытыми этим индексом. См. `docs/ROADMAP_MANAGER_PLANTS.md` и `docs/ROADMAP_SERVICES_AND_LEADS.md`.
- Product description refresh: форсунки 26/26, готовые комплекты 12/12 и дождеватели 20/20 опубликованы; контроллеры требуют устранения расхождения inventory 23 vs 24 до редакторской работы; описания растений остановлены владельцем.
- Drop Wix — отдельный проект и не является архитектурой Florial.

## 9. Рекомендуемая последовательность дальнейшей работы (актуально на 03.12.2026)

См. новый контрольный статус в начале файла. Очерёдность: (1) полные сутки Sanity + Cloudflare usage; (2) интерактивное QA; (3) SEO image post-checks и GSC recrawl; (4) Merchant Center prerequisites/feed plan; (5) Android/Chrome Push QA; (6) CWV baseline; (7) inventory reconciliation контроллеров. Не начинать новые широкие оптимизации до измерений и не менять Production без согласования владельца.


## 10. Правила актуализации реестра

- Обновлять этот файл после каждого существенного этапа и синхронно обновлять профильную дорожную карту.
- В CHANGELOG фиксировать релиз/значимые документационные интеграции; в TECHNICAL_PASSPORT — долговременные архитектурные решения и подтверждённые факты; в OPEN_QUESTIONS — только реальные незакрытые вопросы.
- START_HERE всегда должен ссылаться на последнюю датированную версию реестра.
- Не переписывать исторические аудиты так, будто они были созданы сегодня; добавлять датированные addenda, которые явно supersede прежние выводы.
- Не объявлять Preview/CI/Production/browser QA успешными без соответствующего артефакта.
