# Florial — Sanity data efficiency and image delivery optimization roadmap

**Created:** 2026-12-08  
**Priority:** P1 performance / Sanity CDN transfer efficiency  
**Status:** IMPLEMENTATION IN PROGRESS — owner-approved develop-only changes; Production release remains a separate approval gate  
**Repository:** omaraandrey-dev/florial  
**Development branch:** develop  
**Production branch:** main  
**Sanity project:** bxvcy0qs  
**Primary evidence window:** 2026-12-06 through 2026-12-07 UTC  
**Excluded diagnostic window:** 2026-12-01 through 2026-12-05 UTC

> This is the portable technical task specification and cross-chat handoff for the Sanity over-fetching workstream. Every new chat or AI agent continuing this task must read this file first, then follow the current repository instructions and verify the live branch heads. Update the status and work log here after each completed phase. Chat history is not the source of truth.

---

## 1. Purpose

Find and eliminate unnecessary data transferred from Sanity to Florial, with priority on image CDN traffic. The task is broader than adding image compression parameters: it must determine why some image requests still transfer original or unexpectedly large files, whether the browser or crawlers request multiple variants unnecessarily, and whether GROQ responses contain fields or records that the consuming page does not need.

The goal is to reduce unnecessary Sanity image bytes and avoidable query payloads without degrading:

- image quality, responsive rendering, accessibility or SEO;
- BG/RU/EN localization and page content;
- catalogue filters, sorting, pagination, search and category navigation;
- product prices, stock and order-time server validation;
- service/blog content, Manager authorization or other business rules;
- the separation of the production and plants Sanity datasets.

This workstream complements, but does not replace, the broader [Sanity API usage stabilization roadmap](SANITY_API_USAGE_STABILIZATION_ROADMAP_2026-11-27.md). That roadmap remains authoritative for direct API usage, published reads, caching, request tagging and broader API stabilization. This document focuses on image delivery, transferred bytes, response payload size and avoidable repeated reads.

## 2. Scope and exclusions

### In scope

1. Sanity image CDN requests: original URLs, transformed URLs, response sizes, format, width/height, quality, status and repeat patterns.
2. Public HTML and DOM image references: img src, srcset, sizes, preload links, CSS/background images, OG/Twitter metadata, JSON-LD, sitemap/RSS where image URLs are emitted, and serialized SSR/hydration JSON.
3. Image URL construction and call sites across client components, Pages Functions, SSR, email/PDF outputs where relevant to public Sanity image traffic.
4. Image variants that are too large for their display slot, including crawler behavior and format negotiation.
5. GROQ query projections and response payloads: fields, nested objects, record counts, datasets, query tags/identifiers, repeated reads and route-level consumption.
6. Cache and duplicate-request behavior where it affects the same image or query being fetched more than necessary.
7. Controlled before/after measurement using Sanity Request Logs, browser Network/HAR evidence and Cloudflare metrics where available.

### Out of scope unless separately approved

- Sanity document content, image assets, schemas, published data or dataset changes.
- Sanity plan upgrades.
- Cloudflare Production settings, secrets, bindings, DNS or D1 changes.
- Changes to checkout/order validation, authoritative price/stock checks, Manager permissions or authenticated reads.
- Global conversion of every image to JPG. Transparency and image format must be preserved where required.
- Broad redesign or changes to Header, navigation, Footer, routing or global page behavior.
- Changes to the Studio-only 44×44 px preview in studio/components/KitComponentPreview.tsx. This is an owner-approved exception and remains untouched.
- Blocking search engines or AI crawlers as a substitute for fixing unnecessarily large image responses.
- Any runtime implementation or Production release solely on the basis of an unverified hypothesis.

The present authorization covers preparation of this roadmap and read-only analysis. Runtime code changes, Sanity writes, Cloudflare configuration changes and Production release require separate approval for the specific implementation scope.

## 3. Evidence baseline and confidence

### 3.1 Sanity Request Logs archive

Analyzed file: bxvcy0qs-2026-12-01-2026-12-08.ndjson.gz. The archive contains 64,499 records dated 2026-12-01 through 2026-12-07 UTC; despite the filename, it contains no 2026-12-08 records.

The owner subsequently clarified the measurement decision: use **only 6–7 December 2026 UTC** as the clean control window because no Florial site work or testing was performed on those two days. Exclude 1–5 December from root-cause attribution. The earlier 4–7 December calculation is superseded for this workstream; it remains only as historical context in the 8 December work log and must not be used as the active baseline.

The archive SHA-256 is `d419ffd2324e6aad4e6dc2c94edc991da150c1fc6fbbd648496c048401a5b624`. The archive contains 64,499 records dated 2026-12-01 through 2026-12-07 UTC and no 2026-12-08 records.

Recalculation of the archive for **6–7 December only**:

| Measure | Observed |
|---|---:|
| All Sanity log records | 9,878 |
| Total response bytes across all records | 659,907,006 bytes (659.91 MB decimal) |
| Image CDN requests | 2,330 |
| Image response bytes | 603,321,065 bytes (603.32 MB decimal) |
| Image requests with w parameter | 2,255 |
| Image requests without w parameter | 75 |
| Bytes for images without w | 70,680,744 bytes (70.68 MB) |
| Image responses over 300 KB (all) | 337 |
| Transformed image responses over 300 KB | 286 |
| Untransformed image responses over 300 KB | 51 |
| Bytes transferred by all 337 responses | 456,910,172 bytes (456.91 MB) |
| Bytes transferred by 286 transformed responses | 390,093,934 bytes (390.09 MB) |
| Bytes transferred by 51 untransformed responses | 66,816,238 bytes (66.82 MB) |
| Image responses over 1 MB (all) | 160 |
| Transformed image responses over 1 MB | 142 |
| Untransformed image responses over 1 MB | 18 |
| Bytes transferred by all 160 responses | 357,541,068 bytes (357.54 MB) |
| Bytes transferred by 142 transformed responses | 310,836,031 bytes (310.84 MB) |
| Bytes transferred by 18 untransformed responses | 46,705,037 bytes (46.71 MB) |
| Unique image URLs | 1,913 |
| Distinct source image assets identified from URL paths | 488 |
| Repeated exact image URLs | 276 URLs / 693 requests |
| Maximum distinct URL variants for one source asset | 17 |
| Requests where requested w equals source filename width | 563 |

The 300 KB figure is an existing optimization target, not proof that every image type and role can always meet it. Measure by image role and format; do not destroy quality or transparency to force a universal threshold. The 563 requests at source width already have a `w` transform; they are not unparameterized originals. Their suitability must be judged against the rendered slot and actual response format/bytes.

Image requests by day:

| UTC date | Requests | Image bytes | No-w requests | No-w bytes | >300 KB | >1 MB |
|---|---:|---:|---:|---:|---:|---:|
| 2026-12-06 | 1,227 | 393.82 MB | 59 | 55.94 MB | 230 | 112 |
| 2026-12-07 | 1,103 | 209.50 MB | 16 | 14.74 MB | 107 | 48 |

All 75 image requests without `w` in the control window were attributed by User-Agent to crawler classes: GPTBot 35, Googlebot 27 and Reflectionbot 13. This does not prove why each crawler requested the URL, nor does it identify the referring page. It does mean these 75 requests must not be described as ordinary customer image downloads.

The 6–7 December image responses had 2,329 status-200 responses and one status-0 response. The archive does not include complete request headers, so it cannot prove the `Accept` negotiation or explain why Sanity returned a particular format or byte size.

The same control window contains 7,511 `apicdn/query` requests (55,288,761 response bytes). The most frequent query identifiers are:

| GROQ identifier | Requests | Observed query family / scope |
|---|---:|---|
| `7ecb8fe8dfb60457` | 1,252 | SSR product document lookup; 336 distinct `$slug` values |
| `fa5e6ffb60c2824f` | 1,036 | SSR equipment category list, dataset `production` |
| `96974adcf2b06d55` | 1,035 | SSR plant category list, dataset `plants` |
| `aeb1d747170eeeb8` | 659 | SSR content document lookup, dataset `production` |
| `5f921b359723b4b4` | 648 | SSR equipment category tree |
| `f847efb8b45f5cb4` | 374 | SSR equipment category selection with product counts |

These are counts of query-template executions, not proof that the same document was fetched repeatedly or that caching is absent. The exact query text, parameters, tags and caller must be checked before assigning a cause.

### 3.2 Existing Production image optimization

PR #592 introduced the shared Sanity CDN URL builder and was merged into Production. Its runtime commit is 72d38419ea5f685392b69187dfb9e8df5dc0abf6. Exact-main validation runs 47358575325 and 47358575408 passed; Cloudflare Pages deployment 1de47423-83e5-48b4-b2a6-c17e313f67bd succeeded from that runtime commit. The later documentation-only main commit is 930cc2d3827d79a249b7088d970acd990a3553b6; verify current refs before continuing.

Verified source files on main:

- src/lib/sanityImageUrl.mjs — shared URL builder. It normalizes Sanity image URLs with w, fit=max, auto=format and q=75; caps width at 1600 px and removes existing fm/h parameters.
- src/lib/sanityImage.ts — responsive image props. Current candidate widths are 160, 240, 320, 480, 640, 720, 800, 960, 1200 and 1600 px, capped by known source width; caller supplies sizes and preferred width.
- SEO/social/JSON-LD image URLs use the shared builder with a 1200 px target. Ordinary page images retain format negotiation; do not replace this with blanket JPG conversion.

PR #592 normalized URL construction across SSR, client, SEO/JSON-LD, Manager, email and PDF paths. GROQ projections that return asset URLs and Sanity documents/assets themselves were not changed by that PR.

### 3.3 Live HTML evidence and an unresolved discrepancy

A 5 December read-only Production check recorded in PR #597 inspected seven routes:

- /
- /category/vsichko-za-polivane
- /category/rastenia
- /product/rain-bird-100-pga-9v
- /product/evropeyska-vetriloobrazna-palma
- /services/avtomatichno-napoyavane
- /blog/kapkovo-napoyavane-hrasti-zhivi-ogradi-maslini-palmi

The seven snapshots contained 140 Sanity CDN image URL references after deduplication within each page. Every inspected URL included w, fit=max, auto=format and q=75. Cross-page duplicates were not removed. This is a limited HTML/DOM URL sample, not a full-site audit and not a Network byte measurement.

A later ad-hoc chat check appeared to find untransformed Sanity URLs inside the plants category SSR seed. That claim conflicts with the documented 5 December seven-route check. It is **not accepted as a confirmed defect** until the same exact Production response, exact script payload, parsed URL list and code commit are reproducibly captured and compared. Do not implement a seed rewrite solely on the basis of that earlier chat result.

### 3.4 Measurement limitations

- Request Logs provide responseSize, URL, status, domain, endpoint, tags and User-Agent, but do not by themselves prove which visible page caused each image request.
- The 5 December HTML inspection verifies URL parameters, not actual transfer bytes.
- Earlier browser inspection was blocked from reading transferSize/encodedBodySize because of cross-origin timing restrictions (TAO). A suitable HAR/browser Network capture or other reliable byte measurement is still required.
- Sanity aggregate usage counters do not identify individual routes, image assets or response bytes.
- GA4 access was not available during the previous analysis; do not substitute Sanity requests for visitor/session counts.
- Keep Sanity CDN bytes, Sanity API CDN query responses, direct API usage and Cloudflare Pages Functions requests as separate metrics.

## 4. Technical requirements

### 4.1 Image URL contract

For every public Sanity image URL, establish and test:

1. The URL is produced by the shared helper or a documented, justified exception.
2. A size constraint is present where appropriate. A public original URL without w/h must be identified and either fixed or explicitly exempted with a reason.
3. The requested dimensions are appropriate to the rendered slot, source dimensions and device pixel ratio. Do not automatically offer 1600 px candidates for a 100 px thumbnail without evidence that the candidate can be selected or is needed.
4. sizes accurately describes the rendered layout. Verify src, srcset, sizes and preload together.
5. fit=max, q=75 and auto=format behavior remains consistent with the shared helper unless an evidence-backed image-role requirement justifies a different setting.
6. Transparent PNGs and other images requiring alpha are visually preserved. Do not force JPG globally.
7. OG/Twitter/JSON-LD image constraints remain appropriate for crawlers and social platforms.
8. Non-Sanity URLs are not rewritten by the Sanity helper.
9. The Studio 44×44 px KitComponentPreview exception remains unchanged.

### 4.2 Oversized transformed image contract

For image responses above 300 KB, first separate transformed and untransformed responses:

- identify exact asset, URL parameters, source filename dimensions, response bytes, date/time, User-Agent and route/referrer where available;
- group repeated requests for the same asset and transform;
- determine whether size is caused by source format, image content, source dimensions, selected width, format negotiation or a crawler requesting a large srcset candidate;
- capture actual response Content-Type and request Accept where possible;
- test representative JPEG, PNG with transparency and other formats separately;
- decide per image role: thumbnail, catalogue card, product hero/gallery, service/blog image, homepage hero, OG/social preview or document/PDF image.

Do not assume q=75 guarantees a small PNG. Do not assume auto=format returns WebP/AVIF for every crawler. Confirm the actual response Content-Type and bytes before changing format policy.

### 4.3 SSR, hydration and metadata contract

Audit all image references emitted by public routes, including:

- img src and srcset;
- sizes;
- link rel=preload / imageSrcSet;
- CSS background-image URLs;
- SSR and hydration JSON scripts;
- OG/Twitter metadata;
- Product, Service and BlogPosting JSON-LD;
- sitemap/RSS image locations;
- client-side payloads and fallback objects.

For each route sample, parse the final response body and produce a machine-checkable inventory of Sanity image URLs. Compare references in the visible DOM with references in serialized data. A raw asset URL in JSON is not automatically a download; prove whether it is requested by a browser/crawler and whether it is redundant.

### 4.4 GROQ and payload efficiency contract

For each high-volume query tag / groqQueryIdentifier:

- capture the actual GROQ projection from the exact code commit;
- identify dataset, route, caller (SSR, browser, Manager, CI), request count and response bytes;
- map each returned field to the component or server behavior that consumes it;
- identify unused fields, duplicate projections, unnecessarily broad arrays and repeated document reads;
- measure response payload size and request frequency before proposing a reduction;
- preserve the required dataset split (production vs plants), localization, category scope, SEO metadata, price/stock display and page behavior.

Do not label a large seed as over-fetching only because the visible first page shows 20 cards. The category seed may intentionally include the scoped catalogue needed for filters, sorting, pagination or category navigation. Prove which fields and records are unnecessary before reducing it.

For the homepage, the current source query requests category collections, up to 8 featured plants, up to 20 featured equipment items, active services, pinned posts and up to 10 latest posts in two dataset queries cached for 60 seconds. Determine which returned collections and fields are consumed by SSR and React hydration before proposing a smaller projection. Do not infer that a collection is unused from one component alone.

### 4.5 Duplicate request and cache contract

- Detect repeated identical image URL requests within one page/session and repeated requests for the same Sanity query.
- Separate intentional responsive variants from duplicate fetches.
- Check whether preload and img use the same selected candidate.
- Check React hydration and route transitions for duplicate reads.
- Check cache key, dataset, query tag, TTL and cache behavior without weakening freshness or order correctness.
- The category-products Cache API TTL is 300 seconds by source/tests; a live expiry/refill proof remains a separate open measurement item in the broader Sanity API roadmap.
- Do not assume a 300-second TTL applies to all Sanity requests or image CDN objects.

## 5. Work plan and phase gates

### Phase 0 — Evidence freeze and reproducible baseline

**Status:** PARTIALLY COMPLETE — archive parsed; exact source-to-request mapping remains open.

Tasks:
1. Preserve the owner-selected control window: 6–7 December UTC only. Exclude 1–5 December from root-cause attribution because site work/testing occurred during those days.
2. Recalculate image totals, transformed/no-size counts, response-size distribution, status distribution and User-Agent groups from the original NDJSON.GZ; the active baseline is recorded in section 3.1.
3. Keep the 5 December seven-route HTML inspection as a separate read-only HTML check, not as part of the log control window.
4. Export a fresh complete Request Logs window after the next available period, ideally full UTC days after the image release; retain archive name, export time and exact dates.
5. Build a reproducible script or notebook that emits the same aggregate CSV/JSON summary from an NDJSON.GZ file.
6. Keep Production and Preview traffic separate wherever attribution is possible.

Deliverables:
- baseline summary with exact UTC range and formulas;
- per-day image request/byte breakdown;
- list of no-size requests and large transformed responses;
- evidence limitations and source archive checksum.

Exit criteria:
- another analyst can rerun the calculation and reproduce the same counts and byte totals;
- no 1–3 December work spikes are used as evidence of normal Production behavior.

### Phase 1 — Map all un-sized image requests to source and route

**Status:** NOT STARTED.

Tasks:
1. Extract all 75 image requests without w from the 6–7 December control window.
2. Group by exact asset URL, date/time, User-Agent, status, responseSize and referer.
3. Map each asset to its Sanity dataset/document or public asset usage where possible; do not infer document identity from a filename alone.
4. Search the exact Production code commit for the asset hash and all image URL emission paths.
5. Inspect HTML/DOM/SSR payloads for the routes that expose each asset.
6. Compare the 5 December seven-route sample with the earlier conflicting plants-category observation using the same raw response and deterministic parser.
7. Determine whether requests originate from current HTML, old cached HTML, metadata, sitemap/RSS, external backlinks, crawler cache or an unknown source.

Deliverables:
- one row per distinct un-sized asset with source mapping and evidence;
- route/caller attribution or explicit “unknown”;
- list of proven defects, documented exceptions and unresolved cases.

Exit criteria:
- every high-byte no-size asset is mapped or explicitly remains unattributed;
- the earlier SSR seed discrepancy is resolved or retained as unknown;
- no source change is proposed without a reproducible current defect.

### Phase 2 — Diagnose transformed images above 300 KB

**Status:** NOT STARTED.

Tasks:
1. Analyze the 286 transformed responses above 300 KB; prioritize the 142 transformed responses above 1 MB. Track the 51 untransformed responses above 300 KB and 18 above 1 MB under Phase 1.
2. Group by unique asset + transform URL + User-Agent and identify repeated downloads.
3. Identify source format and dimensions from the Sanity asset filename and, where possible, response headers.
4. Capture actual Content-Type and Accept for representative browser, Googlebot-Image, GPTBot, Reflectionbot, ClaudeBot and other relevant clients.
5. Determine whether large responses are acceptable for their role or are oversized.
6. Check whether auto=format selects an efficient format for each tested client; test transparency separately.
7. Produce per-role response-size distributions (median, p75, p95, maximum).

Deliverables:
- ranked large-image asset report;
- response format and dimensions evidence;
- recommendation per role, not a blanket conversion rule.

Exit criteria:
- each high-volume asset has a reasoned disposition: acceptable, resize candidate, format candidate, duplicate candidate or needs more evidence;
- no format change is recommended without visual and response-byte verification.

### Phase 3 — Responsive image sizing, srcset and preload audit

**Status:** NOT STARTED.

Tasks:
1. Audit src/lib/sanityImage.ts candidate generation and all call sites.
2. Inventory actual sizes values and rendered slot widths on mobile/tablet/desktop.
3. Compare candidate widths with CSS slot size and device pixel ratio.
4. Inspect preload links against the actual img srcset/sizes selection.
5. Test whether crawlers request several candidates for one asset and why.
6. Define appropriate candidate sets per component role; avoid one broad candidate list if it produces unnecessary large candidates.
7. Add tests for candidate ceilings, source-width capping, query parameter preservation/normalization and non-Sanity passthrough.

Deliverables:
- component-to-image-role matrix;
- current vs proposed srcset/sizes table;
- regression test plan.

Exit criteria:
- every changed component has a documented slot size and candidate policy;
- no duplicate preload/img transfer is observed in the tested browser scenarios;
- desktop and mobile image quality remains acceptable.

### Phase 4 — SSR payload and GROQ over-fetch audit

**Status:** NOT STARTED.

Tasks:
1. Inventory Sanity Request Log query tags and groqQueryIdentifier values for 6–7 December.
2. Rank query tags by request count and response bytes.
3. Retrieve the exact query source and caller for each high-volume tag.
4. Map every projected field to its consumers.
5. Measure serialized SSR seed size by route and locale.
6. Audit homepage combined seed, category product seed, product detail, service directory/detail, blog index/article and About page separately.
7. Identify fields/records that can be removed without changing UI, SEO, filtering, sorting, pagination or route navigation.
8. Distinguish query-response over-fetch from image CDN transfer: asset->url returns a URL; it does not itself download the image bytes.
9. Do not modify published Sanity content or schema.

Deliverables:
- query inventory by tag, dataset, caller, count, bytes and source file;
- field-consumer map;
- route seed payload size report;
- prioritized, evidence-backed reduction candidates.

Exit criteria:
- each proposed field or record reduction has a consumer-level proof;
- required category scope, product variants, SEO fields and localized content are preserved;
- query payload reductions are measurable in Preview.

### Phase 5 — Repeated reads and cache behavior

**Status:** NOT STARTED.

Tasks:
1. Find identical query tags repeated within the same route/session and across route transitions.
2. Distinguish cold-cache misses, expected cache expiry, concurrency and duplicate effects.
3. Verify client-side completed-result and in-flight caches.
4. Inspect Cloudflare Cache API keys, dataset isolation, TTL and response cache headers.
5. Capture Preview-only telemetry if needed and separately approved; do not add unapproved Production instrumentation.
6. Compare Sanity upstream calls with Pages Functions requests and subrequests; keep the metrics separate.

Deliverables:
- repeated-read matrix;
- confirmed duplicate callsites;
- cache evidence and unresolved telemetry gaps.

Exit criteria:
- each repeated request pattern is classified as intentional, cache miss, concurrency, route revalidation or confirmed defect;
- no cache policy weakens authoritative validation or required freshness.

### Phase 6 — Prioritized remediation proposal

**Status:** NOT STARTED.

For each confirmed issue, prepare a small change proposal containing:

- evidence and reproduction;
- exact source file/function and route;
- expected request/byte reduction, with calculation and assumptions;
- quality, SEO, accessibility, privacy and business risks;
- tests and Preview acceptance;
- rollback approach;
- whether any Sanity/Cloudflare live service action is required.

Rank by measured bytes or requests saved, confidence, risk and implementation cost. Do not bundle unrelated changes. Present the proposed code changes to the owner and obtain approval before implementation.

### Phase 7 — Implementation and Preview acceptance

**Status:** IN PROGRESS — owner approved the first develop-only runtime batch on 2026-12-10; Production remains a separate approval gate.

Implementation rules:
- begin from the live HEAD of develop, not a remembered SHA;
- use the existing develop branch and normal integration workflow;
- avoid new long-lived task branches;
- do not modify Sanity documents/schema or Production configuration;
- add regression tests for each confirmed defect;
- run exact-commit tests, type-check, lint, build and required SSR/SEO regression;
- deploy a deployment-specific Preview and verify BG/RU/EN;
- capture raw HTML, DOM and browser Network/HAR evidence;
- verify image bytes and query payload sizes, not only URL strings;
- verify catalogue filters, sorting, pagination, search, product details, service/blog content and cart remain correct.

Exit criteria:
- all relevant CI passes on the exact source commit;
- Preview behavior and network evidence meet the agreed acceptance criteria;
- owner reviews the exact diff and approves Production integration.

### Phase 8 — Production release and post-release measurement

**Status:** NOT STARTED — requires separate owner approval.

Tasks:
1. Integrate through the approved develop → main PR.
2. Verify exact merge SHA and CI.
3. Obtain explicit owner approval before merge/Production release.
4. Verify Cloudflare Pages Production deployment from the exact SHA.
5. Run safe read-only Production smoke across representative routes and locales.
6. Capture a fresh Request Logs export covering complete UTC days after deployment.
7. Compare normalized image requests/bytes, oversized response distribution, query-tag counts and response bytes against a comparable baseline.
8. Keep Preview and Production metrics separate.
9. Do not attribute savings to a code change if the measurement windows are partial or materially different.

Exit criteria:
- exact Production deployment is verified;
- no un-sized public image requests remain except documented exceptions, or every remaining one has a proven external/intentional origin;
- transformed image response-size distribution meets the owner-approved per-role targets;
- query payload reductions and repeated-read reductions are measured;
- no functional, SEO, accessibility or visual regression is detected;
- the measured outcome and limitations are recorded in CHANGELOG, Technical Passport, OPEN_QUESTIONS and this roadmap.

## 6. Global acceptance criteria

The workstream is complete only when all applicable criteria below have evidence:

1. **Original-image requests:** all public un-sized Sanity image requests in the measurement window are attributed. Unexplained requests are not silently treated as fixed.
2. **Transformed image bytes:** response bytes are measured by role, format and client class. The 300 KB target is evaluated with p50/p75/p95 and documented exceptions; do not use only an average.
3. **Responsive selection:** src, srcset, sizes and preload are consistent; no unnecessary duplicate fetch is observed in tested browser sessions.
4. **Serialized payloads:** public SSR/hydration JSON contains only required data and does not expose untransformed image URLs where transformed URLs are required for the same public use.
5. **GROQ efficiency:** every proposed projection reduction is linked to fields actually consumed; dataset boundaries and required business behavior remain unchanged.
6. **Repeated reads:** confirmed duplicates are eliminated or documented as necessary; cache behavior is evidenced, not inferred from source alone.
7. **Functionality:** BG/RU/EN pages, catalogue, search, filters, sorting, pagination, product/service/blog pages, checkout and Manager boundaries remain correct.
8. **Measurement integrity:** before/after comparisons use complete and comparable UTC windows, separate Production from Preview, and separate image CDN bytes from API CDN query bytes and Cloudflare Functions counts.
9. **Documentation:** the roadmap, CHANGELOG, Technical Passport and OPEN_QUESTIONS reflect the verified result and unresolved limits.

## 7. Cross-chat operating protocol

Every new chat or AI agent must:

1. Fetch the live main and develop HEADs and list open PRs.
2. Read AI_INSTRUCTIONS.md, docs/AI/START_HERE.md, docs/AI/WORK_PROTOCOL.md, docs/AI/MASTER_SPEC.md, docs/TECHNICAL_PASSPORT.md, CHANGELOG.md and docs/AI/OPEN_QUESTIONS.md.
3. Read this roadmap and the broader Sanity API usage stabilization roadmap.
4. Verify the exact source files and current deployment state relevant to the current phase.
5. Read the latest status and work log in this file before repeating any investigation.
6. State which phase is being continued, what evidence is already available and what remains unknown.
7. Send useful progress messages during long investigations.
8. Update this roadmap after each completed phase with date, exact commit, evidence, outcome and remaining items.
9. Do not repeat completed checks unless a new commit, deployment, log export or discrepancy makes them necessary.
10. Do not change runtime code, Sanity, Cloudflare or Production without the owner's explicit approval for that scope.

### Handoff template for a new chat

- Roadmap: docs/roadmaps/SANITY_DATA_EFFICIENCY_AND_IMAGE_DELIVERY_ROADMAP_2026-12-08.md
- Current phase:
- Current main SHA:
- Current develop SHA:
- Open PRs relevant to this task:
- Evidence/log archive and UTC range:
- Completed work since previous handoff:
- Exact files/functions inspected:
- Confirmed findings:
- Hypotheses not yet confirmed:
- Tests/Preview/Production checks:
- Next single task:
- Owner approvals still required:

## 8. Status snapshot at roadmap creation (historical; superseded by Section 10)

| Phase | Status | Notes |
|---|---|---|
| 0 — Evidence baseline | PARTIALLY COMPLETE | 6–7 Dec control window recalculated; reproducible report script and fresh comparable logs still needed |
| 1 — No-size image mapping | NOT STARTED | 75 image requests without w / 70.68 MB require asset and route attribution |
| 2 — Large transformed images | NOT STARTED | 286 transformed responses >300 KB / 390.09 MB; 142 transformed >1 MB / 310.84 MB. Untransformed responses are tracked separately in Phase 1. |
| 3 — Responsive srcset/preload | NOT STARTED | Candidate widths and sizes require component-level review |
| 4 — GROQ/SSR payload | NOT STARTED | Query inventory and consumer mapping required |
| 5 — Duplicate reads/cache | NOT STARTED | Needs request and browser evidence |
| 6 — Remediation proposal | NOT STARTED | Must follow confirmed findings |
| 7 — Preview implementation | BLOCKED ON OWNER APPROVAL | No runtime changes authorized by roadmap creation |
| 8 — Production release/measurement | BLOCKED ON OWNER APPROVAL | No Production changes authorized |

## 9. Work log

### 2026-12-08 — roadmap created

- Re-read the current project instructions, start guide, work protocol, master specification and relevant roadmap records.
- Confirmed GitHub main HEAD: 930cc2d3827d79a249b7088d970acd990a3553b6.
- Confirmed GitHub develop HEAD before this documentation update: 4fa8edd35efd09775931f7fc7605bc482203f7bf.
- Confirmed open documentation PR #597 targets main from develop.
- Recalculated the supplied Sanity Request Logs archive for 4–7 December only. The exact figures are recorded in section 3.1.
- Reconciled the prior chat claim about untransformed URLs in the plants category seed with the 5 December documented seven-route Production audit. The discrepancy remains to be reproduced; no raw-seed defect is confirmed.
- No runtime code, Sanity data/schema, Cloudflare settings/secrets, D1, DNS, Resend or Production resources were changed.


### 2026-12-10 — owner-selected control window corrected to 6–7 December

- The owner clarified that only 2026-12-06 and 2026-12-07 are suitable for root-cause analysis: no Florial site work or testing was performed on those dates. The previous 2026-12-04–2026-12-07 baseline is superseded; 1–5 December are excluded from root-cause attribution. The 5 December HTML inspection remains a separate read-only check and is not part of the log window.
- Reparsed the original archive `bxvcy0qs-2026-12-01-2026-12-08.ndjson.gz`; SHA-256 `d419ffd2324e6aad4e6dc2c94edc991da150c1fc6fbbd648496c048401a5b624`. Control window: 9,878 records, 659,907,006 total response bytes; 2,330 image requests / 603,321,065 bytes; 75 image requests without `w` / 70,680,744 bytes; 337 responses >300 KB / 456,910,172 bytes; 160 >1 MB / 357,541,068 bytes.
- All 75 no-`w` image requests are crawler-attributed in the available User-Agent field: GPTBot 35, Googlebot 27, Reflectionbot 13. This does not prove route attribution or request cause.
- 7,511 `apicdn/query` calls returned 55,288,761 bytes. Leading query identifiers and counts are recorded in section 3.1; repeated query templates must not be equated with repeated retrieval of one document or absence of caching.
- No runtime code, Sanity data/schema, Cloudflare configuration, D1, DNS, Resend or Production resource was changed by this correction. Phase 1 asset-to-route mapping and Phase 2 large-response analysis remain open.


## 10. Read-only audit findings — 2026-12-10

### 10.1 Corrected large-response classification

A second-pass parse of the same archive confirmed that the earlier label “337 transformed image responses >300 KB” was incorrect. **337 is the count of all image responses >300 KB**, including both transformed and untransformed requests:

- 286 transformed responses >300 KB: 390,093,934 bytes (390.09 MB).
- 51 untransformed responses >300 KB: 66,816,238 bytes (66.82 MB).
- 160 total responses >1 MB: 142 transformed / 310,836,031 bytes (310.84 MB), and 18 untransformed / 46,705,037 bytes (46.71 MB).
- 75 no-w image requests: 70,680,744 bytes (70.68 MB); 73 unique asset URLs (42 in plants, 31 in production). Two exact URLs were each requested twice.
- The 563 requests where requested w equals the source filename width account for 141,485,039 bytes (141.49 MB). This is a candidate for role/slot review, not automatically a defect.

### 10.2 Crawler share of image traffic

User-Agent classification attributes 1,414 image requests and 547,831,684 bytes to crawler families — **90.8% of the 603,321,065 image-response bytes** in the control window. The 75 no-w requests are all crawler-attributed (GPTBot 35, Googlebot 27, Reflectionbot 13). This is a UA-based attribution, not verified identity; do not block crawlers as a substitute for correcting oversized or raw URLs.

### 10.3 No-size URL mapping and SSR seed source

- All 73 unique no-size image URLs were resolved to published Sanity sanity.imageAsset documents across the plants and production datasets. 72 assets have document references; one is the hardcoded Florial logo asset referenced from code.
- The largest sampled plant assets (including the Washingtonia product image) appear untransformed inside the live florial-category-products-ssr-data block on /category/rastenia. Two sampled large equipment assets appear in the same seed block on /category/vsichko-za-polivane.
- The live florial-category-index-ssr-data block contains 70 category image references (54 equipment categories and 17 plant categories, one category without an image); these are raw Sanity URLs.
- Code path: fetchCategoryIndexSeed() in functions/_middleware.ts projects raw category imageUrl values and serializes the seed with serializeInlineJson. fetchCategoryProducts() projects raw product imageUrl; the plants projection additionally includes raw mainImageUrl and galleryImageUrls. The same raw data is serialized into florial-category-products-ssr-data.
- Visible image elements are normalized through getSanityImageProps / the shared image URL builder, but the JSON seed is not normalized. The 7/7 largest sampled plant assets and 2/2 sampled equipment assets were found in the corresponding live category seed. Request Logs do not contain usable referers, so exact per-request route attribution for all 75 remains unproven. The seed is a confirmed raw-URL exposure and a strong likely source of crawler downloads.

### 10.4 Live SSR payload sizes and consumer boundary

Read-only Production HTML inspection:

- /category/rastenia: 60 products; product seed 130,235 characters; 41 gallery URLs; 161 image references / 99 unique; category-index seed 66,580 characters.
- /category/vsichko-za-polivane: 275 products; product seed 504,618 characters; 273 image references / 139 unique; category-index seed 66,580 characters; full HTML snapshot 666,767 characters.
- A product detail route also carries the 66,580-character category-index seed with 70 category image references.
- The full category product set is larger than the initial 20 displayed cards because the client uses it for filtering, sorting and pagination. Do not drop product records without proving the interaction contract.
- src/components/Header.tsx uses static menu definitions and stable branding; it does not need Sanity category data for its menus. However, src/App.tsx still initializes global category state from the category-index seed, and product breadcrumbs/category filtering/search consume category data. A route-specific/minimal seed is a candidate, not a safe blind deletion.
- The equipment product seed’s largest serialized fields are translations (~131.1 KB), category refs (~41.1 KB), categoryIds (~34.1 KB), imageUrl (~27.7 KB), categoryTranslations (~25.6 KB), descriptions (~20.3 KB), SEO (~16.0 KB) and localized image ALT fields (~44 KB combined). Several fields overlap between server rendering and client hydration; a separate client-seed projection should be considered after field-consumer tests.

### 10.5 GROQ query overlap and cache boundary

Control-window query inventory:

- Category index category-tree-v5: production 1,036 calls / 9.54 MB; plants 1,035 calls / 4.27 MB.
- Equipment product category tree product-category-tree-v1: 648 production calls / 2.99 MB. fetchEquipmentProductCategoryTree() is called for equipment product SSR structured data; its projection is a subset of the production category-index fields.
- Category page tree category-tree-v4: 374 calls / 2.86 MB (260 production, 114 plants). It overlaps the category-index projection and is called by fetchCategoryProducts().
- These three paths account for 3,093 category-tree/index query calls in the two-day window. They are a concrete consolidation candidate. Before implementation, preserve the production externalImageUrl fallback and verify all tree consumers.
- Live Sanity read-only check: all 54 production and 17 plants categories have slugs; all 60 active plants products have product types included in the category-index allowlist. This supports, but does not by itself prove, equivalence of the projections.
- Equipment product-detail query: 1,252 calls / 12.85 MB across 336 distinct slugs (maximum 11 calls per slug; median 3). This is not evidence that one product is being fetched 1,252 times.
- Browser product-detail queries add 220 equipment calls / 5.01 MB and 63 plants calls / 0.67 MB; possible SSR/client duplication remains to be evaluated.
- querySanityData() uses Cloudflare Cache API match/put and an in-flight map. Cache code is confirmed; Production/Preview HIT/MISS ratio is not. Do not claim caching is absent or effective from aggregate request counts alone.
- 141 same-asset/same-transform combinations appear with alternate query-parameter ordering across 317 requests. This is a potential CDN cache-key fragmentation issue; actual cache impact is not established.

### 10.6 Next steps and authorization boundary

1. Prepare a narrow runtime change on develop to normalize image URLs in serialized category-index and category-product seeds, with tests that reject raw Sanity image URLs in those JSON blocks. Do not modify Sanity documents/assets.
2. Design route-specific/minimal category-index seeds and a client-only product seed projection; preserve breadcrumbs, search, filters, sorting, pagination, variant images, accessibility and SEO.
3. Consolidate the three category-tree query paths only after consumer-equivalence tests; preserve the production external-image fallback.
4. Capture actual response Content-Type and transfer bytes for the largest PNGs under browser and crawler-like Accept headers. Do not force fm=webp or alter assets until format negotiation is measured.
5. Audit the 141 query-order variants and the 283 browser product-detail reads as secondary items.

No runtime source/tests, Sanity data/schema, Cloudflare configuration/secrets, D1, DNS, Resend or Production resources were changed in this read-only phase. Runtime implementation and Preview validation remain subject to a separately scoped owner approval; Production release remains a separate approval gate.


## 11. Implementation log — 2026-12-10: first image-delivery remediation batch

- Owner approved implementation in the existing `develop` branch; no new task branch was created. Runtime commit: `3c1f4927e0112cc268a8f4a8b6c99920bb4ece3b`.
- Files changed: `functions/_middleware.ts`, `src/lib/sanityImage.ts`, `src/lib/sanityImageUrl.mjs`, `tests/sanity-seo-image-url.test.mjs`, `tests/category-products-ssr-seed.test.mjs`.
- Category-index seed category images and category-product seed main/product/gallery images are now transformed to 640px URLs before JSON serialization. Product data and all gallery choices are retained for client-side sale-variant image selection and catalogue filters/sorting/pagination.
- Responsive candidate widths now stop at 2× preferred slot width, capped by original asset width and 1600px. Regression tests were added.
- Cloudflare Pages Preview deployment check succeeded for runtime commit `3c1f4927e0112cc268a8f4a8b6c99920bb4ece3b`: deployment ID `9628da45-3d00-4429-8690-d612f68c92b5`, URL https://9628da45.florial.pages.dev.
- Exact runtime commit full SSR/SEO regression passed: run 48522252580 on `3c1f4927e0112cc268a8f4a8b6c99920bb4ece3b`. Final-head Blog/Studio validation passed: run 48522818362 on `6519a259ad00ea0803613d8b8f534793a7d7f6ab` (TypeScript, lint, 651/651 tests, website build, Pages route manifest, migration syntax/read-only dry-run, Studio type-check/build).
- Preview deployment `9628da45-3d00-4429-8690-d612f68c92b5` was inspected on six category routes (plants/equipment × BG/RU/EN). All six had the requested locale and no Sanity CDN image URL without `w`. BG product seeds: plants 60 products / 161 image refs; equipment 275 / 273 refs. Category-index seed: 71 category records / 70 image refs. All seed Sanity URLs had width transforms; original dimensions were not exceeded, maximum 640px.
- Preview script lengths: plants product seed 137,641 chars; equipment product seed 517,176 chars; category-index seed 69,800 chars. These are HTML payload character counts, not transferred image bytes.
- Read-only browser interaction on BG plants category confirmed hydration, filter panel/controls, sort-by-price reordering, 20 products per page and four-page pagination; no runtime errors. Equipment category browser inspection confirmed the correct irrigation-equipment grid and parameterized image `src`/`srcSet`; no runtime errors.
- Browser Resource Timing on equipment Preview recorded 31 Sanity image resources; 20 product-card images selected `w=480` at a rendered width of about 266px; small category thumbnails selected `w=160`.
- `transferSize`, `encodedBodySize` and `decodedBodySize` remained zero because cross-origin timing authorization (TAO) was unavailable. Actual response bytes/CDN savings and sale-variant image switching remain unverified.
- Next: interactive Preview catalogue checks, browser Network/HAR, then separate GROQ/query/cache work. Production release remains a separate owner approval gate.
- No `main` or Production changes; no Sanity content/schema, Cloudflare settings/secrets, D1, DNS or Resend writes.
- Next: exact-SHA CI completion; Preview inspection of category seeds and Network requests in BG/RU/EN; verify catalog variant image selection, filters, sorting and pagination. Only then move to GROQ/query or cache investigations.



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



## 13. GROQ category-tree reuse — implementation on develop (2026-12-10; CI/Preview verified)

### Scope implemented

- Added request-scoped `CategoryIndexSeed` promise reuse with `WeakMap<Request, Promise<CategoryIndexSeed>>`. The SSR handler and final `onRequest` injection now request the same promise for the same `Request` object.
- Replaced the category-tree v4 read in `fetchCategoryProducts()` with the matching `plantCategories` or `equipmentCategories` array from Category Index v5.
- Replaced the equipment product-category-tree v1 read with the production category array from the same shared seed.
- Added `slugValue` to both v5 projections so the existing category SSR and equipment breadcrumb consumers retain their expected field. Bumped the Cache API namespace from v5 to v6 so a pre-existing cached v5 response cannot omit the new field.
- Preserved the separate category-product GROQ query and its projection. Product/category records, filtering, ordering, variants, SEO, category detail queries and browser catalogue fetch paths were not intentionally changed.
- Added regression assertions for request-scoped reuse, plant/equipment category selection, equipment product breadcrumb data, later JSON seed injection and removal of both legacy query paths.

### Validation and measurement status

- **Code review:** final implementation diff reviewed; legacy v4/v1 query paths are absent from middleware.
- **CI:** full SSR/SEO regression run `48529453679` passed against runtime commit `8eafe227c712ed7e28d3b95f35bffcd8612de6a3`. Blog/Studio validation run `48530191338` passed on final test head `356d6ed8e8f8d7521209fcfe6c2f2e08b41fda7c`: 652/652 tests, TypeScript, lint, website build, Pages route manifest, read-only migration checks, Studio type-check and build.
- **Preview:** deployment `59f12e9d-0e3c-49bf-a426-9fc60e23f652` succeeded. Raw SSR/SEO smoke passed for BG/RU/EN plant categories, equipment categories, plant product routes and equipment product routes. Browser-level interactive hydration/filter/sort/pagination after this consolidation was not separately exercised.
- **Live Sanity:** no writes; published data equivalence was established in the read-only audit in section 12.
- **Savings:** not yet measured. The 1,022 requests / 5.852 MB from 6–7 Dec remain the theoretical candidate baseline, not realized savings.
- **Production:** unchanged; this implementation does not authorize merge to `main` or Production release.

### Separate follow-ups retained

About-page root-category lookups, category-detail SSR/client overlap, GROQ product projection reduction, Cache API HIT/MISS instrumentation, image response-byte measurement and Washingtonia redirects remain separate work items.
