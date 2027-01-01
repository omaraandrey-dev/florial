## 2027-01-01 — Blog editorial scope completed; PR #603 integrated

- PR [#603](https://github.com/omaraandrey-dev/florial/pull/603) merged into `main` as `690825c020ee206ffcd2e1485e5237a123f5a95d`. It is a documentation-only record of the 2026-12-30 Sanity Production update to `etapi-landshaften-proekt-nesebar`.
- The final editorial reconciliation of all 21 published blog articles is complete. The approved 2027-01-01 corrections to `kiparis-totem`, `rozi-sympathy` and `landshaften-proekt-nesebar` were published, backed up and read back from Sanity Production.
- The editorial review roadmap is closed. SEO title/description length tuning and public rendered-page/cache-visible QA remain separate follow-ups; see `docs/AI/OPEN_QUESTIONS.md`.
- No code, Sanity schema, D1, Cloudflare setting/secret, DNS or Production deployment was changed by PR #603. The documentation reconciliation and read-only SEO length audit were integrated through PRs [#604](https://github.com/omaraandrey-dev/florial/pull/604) and [#605](https://github.com/omaraandrey-dev/florial/pull/605), followed by status-reference cleanup in PRs [#606](https://github.com/omaraandrey-dev/florial/pull/606) and [#607](https://github.com/omaraandrey-dev/florial/pull/607). `main` and `develop` were verified identical after integration; use the live branch HEAD as the current SHA.

## 2026-12-29 — Blog corrections released to Production

- PR [#599](https://github.com/omaraandrey-dev/florial/pull/599) merged into `main`: `0459bc819b718ffe98c54747d82c32cb748d14fe`.
- Cloudflare Pages Production deployment `18dd0484-8b97-4636-b264-1c0db193796d` succeeded from the exact merge commit and is attached to `https://florial-bg.com`.
- Blog and Studio validation [52632806866](https://github.com/omaraandrey-dev/florial/actions/runs/52632806866) passed on the exact merge SHA: **665/665 tests**, app/Pages type-check, lint, website build, route manifest, read-only migration validation, Studio type-check/build.
- Full Production SSR/SEO regression and image-seed smoke [52632806297](https://github.com/omaraandrey-dev/florial/actions/runs/52632806297) passed against `https://florial-bg.com`: 21 blog articles and all other BG/RU/EN route groups, 1,390 sitemap URLs and 636 SSR image URL references.
- Both `main` and `develop` are synchronized at the merge commit. No cache purge or unrelated infrastructure/data changes.
- Three long blog articles remain for semantic BG/RU/EN editorial review; see `OPEN_QUESTIONS.md`.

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
- No Production merge/deployment or Sanity/D1/Cloudflare settings/DNS writes. Cache HIT/MISS is not directly exposed by current telemetry; post-release Request Logs are still required to measure actual savings.

## 2026-12-28 — Owner-approved 24-hour public Sanity cache policy implemented on develop

- `functions/_middleware.ts` now uses a 24-hour Cache API TTL for successful published public SSR reads: Category Index v6, Category Products v2, product/category/service detail, homepage, blog, services directory, contacts and About data.
- Missing product/service/blog/category documents retain a 60-second negative TTL so newly published or restored routes do not remain missing for a full day.
- Sitemap and services RSS edge caches now use `s-maxage=86400`. HTML page cache headers remain short and separate; this change targets the underlying published Sanity data cache.
- `functions/api/orders.ts` remains on direct Live Sanity API and validates current submitted prices; plant variant out-of-stock validation remains Live. No checkout freshness or order behavior was weakened.
- Focused regression coverage added/updated in `tests/sanity-public-endpoint-caching.test.mjs`; CI/Preview validation passed (662/662 tests and full SSR/SEO smoke). See the validation record above.
- Develop-only. No Production merge/deploy, Sanity/D1 writes, Cloudflare settings/secrets or DNS changes. Cache HIT/MISS remains unmeasured; post-release Sanity Request Logs are needed to quantify savings.

## 2026-12-28 — Category Index Cache API audit

- Source verified: Category Index v6 and Category Products v2 use Cloudflare Cache API with TTL 300 seconds and same-isolate in-flight deduplication.
- No runtime HIT/MISS telemetry is emitted. Cloudflare Workers Observability usage for 2026-12-21–2026-12-28 UTC returned zero events.
- Next bounded task: prepare explicit opt-in, Preview-only cache diagnostics; do not change Production, cache TTL, keys or query semantics.
- See the [Sanity traffic roadmap](../roadmaps/SANITY_TRAFFIC_AND_PREVIEW_CLEANUP_ROADMAP_2026-12-28.md).

## 2026-12-28 — product-detail query projection optimization

- Phase 3 implementation is on `develop`: browser product detail GROQ projections now request only fields consumed by ProductPage and nested cards; equipment query also includes the already-consumed `vatIncluded` field.
- CI [run 52287929398](https://github.com/omaraandrey-dev/florial/actions/runs/52287929398) passed **661/661 tests**, type-check, lint, website build, Pages route manifest, read-only migration dry-run and Studio type-check/build.
- Preview deployment `a214c5dc-5ad9-4d0c-8c17-6fba92d45d87` succeeded from runtime commit `64e8e6eb30970bb3a5fdd0c5c8e9463c3311354f`; URL `https://a214c5dc.florial.pages.dev`.
- Browser hydration/Network verification and measured Sanity response-byte reduction remain pending. Full SSR regression was skipped by path filter because only the browser loader changed.
- PR #598 remains open/unmerged; no Production release. See the [Sanity traffic roadmap](../roadmaps/SANITY_TRAFFIC_AND_PREVIEW_CLEANUP_ROADMAP_2026-12-28.md).

## 2026-12-28 — product-detail query audit

- Phase 3 read-only audit completed and recorded in the [Sanity traffic roadmap](../roadmaps/SANITY_TRAFFIC_AND_PREVIEW_CLEANUP_ROADMAP_2026-12-28.md).
- Important correction: the compact SSR identity seed causes one browser detail query by exact `_id`; it does not repeat two slug lookups.
- Full product data should not be copied into every SSR response without measuring incremental bytes: SSR product requests are far more frequent than browser detail reads, and most browser detail requests are from recognized crawlers.
- Next safe candidates: trim browser query fields proven unused by ProductPage; reuse the Category Index seed instead of dereferencing category translations again; separately evaluate combining optional related-content queries.
- No Phase 3 runtime code changes were made. PR #598 remains open/unmerged; Production unchanged.

## 2026-12-28 — Phase 2 implementation and validation

- Public SSR image-seed normalization is implemented on `develop` and verified by GitHub Actions + exact Cloudflare Preview; it is **not in Production**.
- PR #598 is open, clean/mergeable and not merged: https://github.com/omaraandrey-dev/florial/pull/598.
- Live Preview: `https://f570a57d.florial.pages.dev` (runtime commit `41e1e8665a0c270fdd78ebe90c11f4bdf02d04a3`).
- Full SSR/SEO and image-seed smoke passed: run [52285363564](https://github.com/omaraandrey-dev/florial/actions/runs/52285363564); 636 URL references checked across seven public SSR seeds and BG/RU/EN.
- Website and Studio validation passed: run [52285363658](https://github.com/omaraandrey-dev/florial/actions/runs/52285363658); 657/657 tests plus type-check, lint, builds, route manifest and read-only migration dry-run.
- No Production merge/deploy was performed. Interactive browser QA remains pending; Firecrawl cooldown through 2027-01-04, use only from 2027-01-05.

## 2026-12-28 — Sanity traffic and Preview cleanup workstream reopened

- Owner authorized execution of the bounded roadmap on `develop`; Production release remains a separate approval gate.
- New portable plan: [Sanity traffic, Preview cleanup and data-efficiency roadmap](../roadmaps/SANITY_TRAFFIC_AND_PREVIEW_CLEANUP_ROADMAP_2026-12-28.md). Read it before continuing this workstream.
- The obsolete Preview deployment `3f31220c-5ec6-4e9b-ae18-79cc09361d4b` (branch `feat/ssr-blog-articles-v1`, source commit `0b9c23b2bb3af420457e35e22f2205cf5315b737`) was deleted on 2026-12-28. Cloudflare GET for that deployment now returns 404.
- Production deployment `382c42fa-df5d-436f-bd64-afbcff05f1ba` remains successful from `main` commit `becdf8930e540244510f5534628206a246923ad3`, alias `https://florial-bg.com`.
- The Git branch remains in GitHub; only the exact obsolete Preview deployment was removed. The Preview alias HTTP response and effect on subsequent Sanity logs remain to be observed.
- The previous 2026-12-10 optimization pause is superseded for the bounded work described in the new roadmap. Do not use Firecrawl before 2027-01-05. Runtime changes remain develop-only; no Production release is authorized.

## Актуальный рабочий статус — Sanity optimization and performance standard (10.12.2026)

- PR #597 объединён в `main`: оптимизирована доставка Sanity SSR image seeds и адаптивных image candidates; GROQ category-tree queries объединены через request-scoped Category Index v5 reuse. `develop` синхронизирован с Production `main` по содержимому после PR #597.
- Текущий `main`: `becdf8930e540244510f5534628206a246923ad3`. `develop` до документационных обновлений: `69c5116e287eec5864d84f25f3144c8abed52c6a`; текущий HEAD всегда получать непосредственно из GitHub перед новой задачей. Перед каждой новой задачей повторно получить live refs.
- CI подтверждение PR #597: 652/652 tests, type-check, lint, website build, Pages route manifest, read-only migration checks, Studio type-check/build; Preview и SSR/SEO regression подтверждены в CHANGELOG.
- Фактическая экономия Sanity API/CDN пока не доказана: необходимы новые Request Logs после достаточного периода наблюдения. Не выдавать потенциальное сокращение запросов за измеренную экономию.
- Постоянный стандарт аудита производительности: [PERFORMANCE_OPTIMIZATION_AUDITOR.md](PERFORMANCE_OPTIMIZATION_AUDITOR.md). Применять для новых задач производительности и технических работ, где важны скорость, объём данных, API usage или надёжность.
- Performance baseline частично выполнен через Firecrawl/CDP: зафиксированы transfer bytes, TTFB/FCP/load, Brotli/cache headers, SSR roots и объём JSON seeds. LCP/INP/CLS/TBT и стабильные медианы ещё не измерены. Подробности: [Production performance baseline](../audits/2026-12-10-performance-baseline-firecrawl.md). По решению владельца дальнейшая оптимизация приостановлена до накопления нескольких полных дней Sanity Request Logs и повторного анализа. Runtime-код и Production не менять. Firecrawl не использовать до 05.01.2027; подробности: [решение о паузе и мониторинге](../audits/2026-12-10-sanity-observation-pause.md).

> **Irrigation workstream completion notice (2026-11-27):** PR [#551](https://github.com/omaraandrey-dev/florial/pull/551) is merged into `main` as `97d4188abeeaaa7842a9924e1e30eccc20e3202e`. Cloudflare Pages Production deployment `09ab6446-e488-42a0-967f-0f7e0f05e44b` succeeded from that exact commit. The live algorithm is whole-polygon and sequential: 3504-PC rotors first, a rotor-only removal pass that preserves rotor coverage, R-VAN for residual uncovered areas, exact 1 m / 2 m directional strip patterns last, then a distinct whole-layout optimization pass and final global mixed-family Head-to-Head / coverage / overspray / clearance checks. Main-polygon rotor/R-VAN placement is not split into independent rectangles. The current algorithm, implementation map, limits, regression matrix and release evidence are documented in [the whole-polygon sequential layout specification](../engineering/IRRIGATION_ASSISTANT_WHOLE_POLYGON_SEQUENTIAL_LAYOUT_V1.md). **This workstream is paused after completion; do not make further solver changes without a new owner task or observed issue.**
# Florial — START HERE

## Текущее состояние и проверка изображений (05.12.2026)

- At the start of this read-only follow-up, `main` was `930cc2d3827d79a249b7088d970acd990a3553b6` and `develop` was `0d00f53e6187125a34c4925fe90ceb77f846b085` (6 commits ahead / 0 behind / no file differences; retained history only). The subsequent audit closeout added documentation-only records to `develop`; at closeout, the delta from `main` consists of five documentation files (`START_HERE`, `CURRENT_STATE`, `OPEN_QUESTIONS`, `TECHNICAL_PASSPORT`, `CHANGELOG`) and no runtime/test/configuration changes. Fetch live refs before the next task.
- Production image runtime: PR #592 commit `72d38419ea5f685392b69187dfb9e8df5dc0abf6` passed exact-main Blog/Studio validation (run 47358575325) and full SSR/SEO regression (run 47358575408). Cloudflare Pages deployment `1de47423-83e5-48b4-b2a6-c17e313f67bd` succeeded from that exact commit on 2026-12-04 14:52 UTC. The latest successful canonical Production deployment is `713d23eb-293d-4d7e-b866-08d644af8580`, from `48fa8a4ddde7e0245de6c67b5eed523c3fa27781`; the later documentation-only main commit `930cc2d...` was skipped by Pages `path_config`, so no new runtime deployment was expected.
- Read-only live HTML spot-check on 2026-12-05: 7 routes returned HTTP 200 — `/`, `/category/vsichko-za-polivane`, `/category/rastenia`, `/product/rain-bird-100-pga-9v`, `/product/evropeyska-vetriloobrazna-palma`, `/services/avtomatichno-napoyavane`, and `/blog/kapkovo-napoyavane-hrasti-zhivi-ogradi-maslini-palmi`. Across these page snapshots, the sum of per-page-deduplicated Sanity CDN image URL references was 140 (cross-page duplicates are not removed). Every inspected Sanity image URL included `w`, `fit=max`, `auto=format`, and `q=75`; no nonconforming URL was found in this sample.
- This is HTML/DOM URL verification, not browser Network byte measurement. Actual image response sizes, the 300 KB acceptance target, whole-site raw-original request count, and causal CDN savings remain unverified.
- Sanity project `bxvcy0qs` usage snapshot on 2026-12-05: month-to-date API CDN Requests 44,623; direct API Requests 14. Daily history (CDN / direct): Dec 1 21,080 / 0; Dec 2 3,715 / 1; Dec 3 12,310 / 9; Dec 4 6,296 / 4; Dec 5 1,222 / 0. Dec 5 is partial; the usage tool's last-recorded timestamp is 00:00 UTC. Dec 4 includes both pre- and post-image-deployment traffic. These aggregate counters do not identify image URLs, routes, tags, or response bytes and must not be treated as proof of savings.
- The connected Sanity tools expose aggregate usage snapshots/history but no Request Logs download action. Sanity's self-serve documentation says the export is available in Manage → Usage → Request logs, covering up to the last 7 days through the day before download, capped at 1 GB, with one new export every 24 hours. A fresh NDJSON.GZ export is required to analyze `body.responseSize`, image URL parameters, status and tags.
- No runtime code, Sanity content/schema, D1, Cloudflare configuration/secrets, DNS, Resend, or Production resources were changed during this follow-up. No code defect was identified that justifies an unmeasured runtime change.

---


Единая точка входа для ChatGPT, Claude, Gemini и разработчиков. Актуальность кода и документации определяется GitHub: `develop` — единая ветка развития, `main` — Production; фактическое состояние сервисов проверяется отдельно.

## Исторический checkpoint Production release и состояния репозитория (04.12.2026)

Последний runtime-релиз оптимизации изображений Sanity — PR [#592](https://github.com/omaraandrey-dev/florial/pull/592), commit `72d38419ea5f685392b69187dfb9e8df5dc0abf6`. Следующий PR [#594](https://github.com/omaraandrey-dev/florial/pull/594) зафиксировал документацию релиза и был объединён в `main` commit `48fa8a4ddde7e0245de6c67b5eed523c3fa27781`. Cloudflare Pages Production deployment `713d23eb-293d-4d7e-b866-08d644af8580` успешно завершился с этого последнего main commit. Перед текущим documentation-only обновлением `main` и `develop` совпадали на SHA `48fa8a4ddde7e0245de6c67b5eed523c3fa27781`.

Sanity CDN image URLs нормализуются общей функцией: `w` (до 1600 px), `fit=max`, `auto=format`, `q=75`; OG/JSON-LD используют 1200 px. Read-only Production spot-check шести страниц подтвердил HTTP 200 и трансформированные URL для всех 101 наблюдавшихся Sanity CDN image resources. Все проверенные изображения загрузились. Из-за TAO браузер не предоставил фактические `transferSize` / `encodedBodySize`; целевой вес 300 KB, нулевые оригиналы по всему сайту и фактическая экономия CDN остаются **не подтверждены**. Следующий этап — получить сопоставимые полные UTC-дневные Sanity Request Logs и Network response bytes.

По решению владельца миниатюра 44×44 px в `studio/components/KitComponentPreview.tsx` остаётся без изменений; это ограничено Studio и не входит в публичную оптимизацию.

## Порядок чтения
1. [AI_INSTRUCTIONS.md](../../AI_INSTRUCTIONS.md)
2. [WORK_PROTOCOL.md](WORK_PROTOCOL.md)
3. [MASTER_SPEC.md](MASTER_SPEC.md)
4. [TECHNICAL_PASSPORT.md](../TECHNICAL_PASSPORT.md)
5. [CHANGELOG.md](../../CHANGELOG.md), начиная с верхних записей
6. [OPEN_QUESTIONS.md](OPEN_QUESTIONS.md)
7. Исходники, тесты и профильные документы по задаче

## Подтверждённое различие адресов Florial (29.11.2026)
- Юридический адрес компании: гр. Несебър, ул. „Черно море“ №28, България.
- Адрес садового центра в Несебре: ул. „Хан Крум“, 8230 Несебър (до магазин Janet).
- Это два разных корректных адреса с разным назначением; не считать их расхождением и не подменять один другим. В Равде действует отдельный садовый центр.

## Источники истины
| Объект | Источник |
|---|---|
| Код и документация | GitHub: `develop` — текущая разработка; `main` — стабильная Production-версия |
| Товары, растения, категории, услуги, контент | Опубликованные документы Sanity |
| Схемы Sanity | Studio source + фактически опубликованная схема |
| Заказы и Manager | Cloudflare D1 |
| Применённые миграции | Живой D1 migration ledger |
| Публикация | Cloudflare Pages deployment |
| Email-доставка | Resend и фактический тест |
| История | CHANGELOG.md |

## Ветки разработки и релиза
- `develop` — единственная постоянная ветка развития всего Florial. Все новые задачи и изменения ведутся последовательно здесь.
- `main` — стабильная Production-ветка; Cloudflare Pages Production публикует из неё.
- Релиз выполняется PR `develop → main` после точной проверки CI, Preview, smoke и согласования владельца.
- Обычные task-specific ветки не создавать. Существующие открытые PR — временные переходные исключения; сначала завершить текущие задачи, затем работать только через `develop`.
- Старые refs не удалять и не восстанавливать массово.
- [Branch hygiene](../operations/BRANCH_HYGIENE.md) — обязательная схема веток.

## Архитектура
GitHub + Sanity + Cloudflare Pages/Functions + Cloudflare D1 + Resend. Supabase исключён из действующего проекта. Исторические SQL/документы сохранены в [archive/supabase](../archive/supabase/README.md), выполнять их нельзя. Legacy-переменные `SUPABASE_*` / `VITE_SUPABASE_*`, если сохранены в Cloudflare Pages, являются намеренно оставленными неактивными резервными переменными по подтверждению владельца; не считать их интеграцией, не перепроверять, не читать, не изменять и не удалять.

## Исторические инструкции
Корневой AI_INSTRUCTIONS, START HERE, Technical Passport и Changelog — актуальные документы. Файлы `docs/ИНСТРУКЦИЯ(2)_FLORIAL_АКТУАЛЬНАЯ_*_rev*.md` — исторические снимки, не конкурирующие источники. Последний снимок перед новой системой: [rev74](../%D0%98%D0%9D%D0%A1%D0%A2%D0%A0%D0%A3%D0%9A%D0%A6%D0%98%D0%AF%282%29_FLORIAL_%D0%90%D0%9A%D0%A2%D0%A3%D0%90%D0%9B%D0%AC%D0%9D%D0%90%D0%AF_11-11-2026_rev74.md).

## Текущая готовность и ветки
- **Единый реестр дорожных карт (актуализирован 04.12.2026):** [ROADMAP_STATUS_INDEX_2026-11-29.md](../roadmaps/ROADMAP_STATUS_INDEX_2026-11-29.md) — текущая cross-workstream сводка; историческое имя файла сохранено для совместимости ссылок. Последний контрольный срез — 04.12.2026; перед работой сверять живой GitHub и профильные roadmaps.
- [CURRENT_STATE.md](CURRENT_STATE.md) — краткий актуальный handoff.
- [Repository release readiness](../operations/REPOSITORY_RELEASE_READINESS_2026-11-18.md) — точный CI/Production baseline.
- [Branch hygiene](../operations/BRANCH_HYGIENE.md) — правила использования main и старых веток.

- **SEO Audit (23.11.2026):** [comprehensive findings](../audits/2026-11-23-comprehensive-seo-audit.md), [remediation roadmap](../roadmaps/SEO_AUDIT_REMEDIATION_ROADMAP_2026-11-23.md), [installed Agent Skill and Florial guardrails](SEO_AUDIT_SKILL.md).
## Срочная активная задача — Sanity API usage (27.11.2026)

- **P0: остановить аномальный расход Sanity Live API и исключить повторение.** Единая переносимая дорожная карта, текущий статус, этапы, критерии приёмки и журнал работ: [SANITY_API_USAGE_STABILIZATION_ROADMAP_2026-11-27.md](../roadmaps/SANITY_API_USAGE_STABILIZATION_ROADMAP_2026-11-27.md). Любой новый чат/ИИ должен начать с этого документа при продолжении данной задачи.
- **P1: аудит избыточных данных и изображений Sanity.** Отдельное переносимое ТЗ, этапы исследования/исправления, критерии приёмки и handoff для нескольких чатов: [SANITY_DATA_EFFICIENCY_AND_IMAGE_DELIVERY_ROADMAP_2026-12-08.md](../roadmaps/SANITY_DATA_EFFICIENCY_AND_IMAGE_DELIVERY_ROADMAP_2026-12-08.md). Начинать с него при анализе лишних image CDN bytes, oversized transformed images, SSR/GROQ payloads и повторных reads. Контрольный период Request Logs — 06–07.12 UTC; 01–05.12 исключены владельцем из root-cause анализа.


## GitHub Actions CI policy (2026-11-28)

- [CI consolidation and verification status](../operations/GITHUB_ACTIONS_CI_CONSOLIDATION_2026-11-28.md) — one comprehensive app validation, one full SSR/SEO regression, migration-only D1 checks, manual focused smoke workflows and PR concurrency cancellation.

## Cloudflare Pages Functions request-limit remediation (2026-11-28)

- [Cloudflare Pages Functions request-limit investigation and remediation](../operations/CLOUDFLARE_PAGES_FUNCTIONS_REQUEST_LIMIT_REMEDIATION_2026-11-28.md) — Preview request usage, root middleware/static asset invocation cause, `_routes.json` exclusions, Preview build filters and post-reset verification steps. Production remains unchanged.

## Профильные документы
- **Irrigation engineer / lawn designer:** [CURRENT — whole-polygon sequential layout](../engineering/IRRIGATION_ASSISTANT_WHOLE_POLYGON_SEQUENTIAL_LAYOUT_V1.md) — rotors → residual R-VAN → residual 1 m / 2 m strips, mixed-family Head-to-Head and one global validation; [perimeter-first implementation guide](../engineering/IRRIGATION_ASSISTANT_PERIMETER_FIRST_IMPLEMENTATION_V1.md) — historical R-VAN geometry, mixed/balanced zones, pipe routes and BOM; [L-shape rectangular-zone layout v1](../engineering/IRRIGATION_ASSISTANT_L_SHAPE_RECTANGULAR_ZONES_V1.md) — historical per-rectangle solver; [balanced zones + owner PDF handoff](../engineering/IRRIGATION_ASSISTANT_BALANCED_ZONES_AND_ORDER_PDF_V1.md) — checkout snapshot, D1 event persistence, owner email/PDF and verification boundaries; [Rain Bird 3504-PC geometric layout v1](../engineering/IRRIGATION_ASSISTANT_3504PC_GEOMETRIC_LAYOUT_V1.md) — historical rectangle-stage baseline, superseded for the current sequential whole-polygon algorithm.
- Plant editor UX: [role-based workflow and interface rules](../manager/PLANT_EDITOR_UX.md).
- **Sanity API request spike (27.11.2026):** [remediation audit](../audits/2026-11-27-sanity-api-request-spike-remediation.md) — PRs #553, #554 and #555 are merged into `main` and deployed to Production. PR #555 moved the remaining public category/blog `queryDocument()` lookup to the shared published API-CDN helper while preserving the 300-second positive and 60-second negative cache TTLs. Production deployment from merge commit `a2778551f3334d33af74f38cded0692e607f860f` succeeded; raw HTTP checks confirmed the homepage, plant catalogue and blog article. Sitemap/RSS `cf-cache-status: HIT` was confirmed in Preview; Production edge HIT remains unconfirmed. The 2026-11-27 Sanity usage snapshot still reports 253,866 monthly direct API requests and 39,073 requests in the daily bucket; daily granularity does not isolate post-PR #555 traffic.
Manager: [FLORIAL_MANAGER_ARCHITECTURE](../FLORIAL_MANAGER_ARCHITECTURE.md); [Seller Orders quick guides (RU/BG)](../manager/SELLER_ORDERS_QUICK_GUIDES.md); [Manager Web Push rollout roadmap](../roadmaps/MANAGER_PUSH_NOTIFICATIONS_ROADMAP_2026-11-21.md); checkout: [CHECKOUT_SETUP](../../CHECKOUT_SETUP.md); content: [SERVICE_CONTENT_PLAYBOOK](../SERVICE_CONTENT_PLAYBOOK.md); performance: [ROADMAP_PERFORMANCE_OPTIMIZATION](../ROADMAP_PERFORMANCE_OPTIMIZATION.md); Google Shopping / SEO visibility: [GOOGLE_SHOPPING_SEO_ROADMAP_2026-11-18](../roadmaps/GOOGLE_SHOPPING_SEO_ROADMAP_2026-11-18.md) — обязательный план для всех последующих чатов по этой задаче; D1 migrations: [docs/migrations](../migrations/0013_manager_product_audit.sql).

При любом конфликте разделять ожидаемое поведение, фактическую реализацию и live-состояние. Ожидаемое поведение определяется последним явным решением владельца и `MASTER_SPEC.md`; Production-реализация проверяется по `main`, текущая разработка — по точному commit `develop`; live-состояние — непосредственно в соответствующем сервисе. Код показывает, что реализовано, но не доказывает, что это правильно. Существенные расхождения документации и кода перечислять в итоговом отчёте с источниками, фактическим поведением, требованием и статусом. Не исправлять их без определения ожидаемого поведения и необходимых полномочий; неопределённость выносить владельцу. Полный порядок: [WORK_PROTOCOL — приоритет требований, кода и документации](WORK_PROTOCOL.md#приоритет-требований-фактического-кода-и-документации).


## Irrigation engineer assistant — bounded resumption

The owner resumed the bounded lawn-layout work on 2026-11-22. PR #473 delivered the perimeter-first R-VAN layout and cart BOM; PRs #476/#477 added balanced mixed zones and the owner-only order PDF. The current implementation and limitations are documented in the engineering guides above. This does **not** authorize the broader historical Rain Bird 3500 stage-8 roadmap; that work remains paused until separately approved. The historical pause record remains available at [PAUSED_WORK_IRRIGATION_ENGINEER_ASSISTANT_2026-11-16.md](PAUSED_WORK_IRRIGATION_ENGINEER_ASSISTANT_2026-11-16.md).


## Current CI validation policy

- Draft/Ready PR SSR validation is defined in [two-tier SSR validation](../operations/GITHUB_ACTIONS_TWO_TIER_SSR_2026-11-30.md).
- Draft PR: representative quick smoke; Ready PR and Production push: full dynamic SSR/SEO regression.
