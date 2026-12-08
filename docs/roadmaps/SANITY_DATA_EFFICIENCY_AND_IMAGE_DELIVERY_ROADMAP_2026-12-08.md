# Florial — Sanity data efficiency and image delivery optimization roadmap

**Created:** 2026-12-08  
**Priority:** P1 performance / Sanity CDN transfer efficiency  
**Status:** ANALYSIS IN PROGRESS — no runtime changes authorized by this document  
**Repository:** omaraandrey-dev/florial  
**Development branch:** develop  
**Production branch:** main  
**Sanity project:** bxvcy0qs  
**Primary evidence window:** 2026-12-04 through 2026-12-07 UTC  
**Excluded diagnostic window:** 2026-12-01 through 2026-12-03 UTC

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

The owner explicitly excluded 1–3 December from root-cause analysis because Florial work and testing were taking place during those days. Do not attribute their request spikes to normal visitor behavior or use them to infer remaining Production defects. The working evidence window for this task is 4–7 December only.

Recalculation of the archive for 4–7 December:

| Measure | Observed |
|---|---:|
| Image CDN requests | 4,559 |
| Image response bytes | 791,459,541 bytes (791.46 MB decimal) |
| Requests with w or h parameter | 4,443 |
| Bytes for requests with w or h | 689,462,681 bytes (689.46 MB) |
| Requests without w or h | 116 |
| Bytes without w or h | 101,996,860 bytes (102.00 MB) |
| No-query-string requests within that group | 114 |
| Bytes for no-query-string requests | 101,995,701 bytes |
| Query-string requests without w/h | 2 |
| Bytes for those two requests | 1,159 bytes |
| Transformed requests over 300 KB | 360 |
| Bytes transferred by those 360 requests | 480,177,785 bytes (480.18 MB) |
| Transformed requests over 1 MB | 174 |

The 300 KB figure is an existing optimization target, not proof that every image type and role can always meet it. Measure by image role and format; do not destroy quality or transparency to force a universal threshold.

Image requests by day:

| UTC date | Requests | Image bytes | No-query requests | No-query bytes |
|---|---:|---:|---:|---:|
| 2026-12-04 | 1,876 | 92.69 MB | 18 | 9.52 MB |
| 2026-12-05 | 353 | 95.45 MB | 21 | 21.79 MB |
| 2026-12-06 | 1,227 | 393.82 MB | 59 | 55.94 MB |
| 2026-12-07 | 1,103 | 209.50 MB | 16 | 14.74 MB |

The 4 December bucket includes traffic both before and after the PR #592 image runtime deployment at 14:52 UTC. It is not a clean post-release day. Any before/after analysis must split 4 December at the deployment time or use later complete UTC days.

The 116 no-size requests had these observed User-Agent groups:

- Googlebot-Image: 49 requests, approximately 30.23 MB.
- GPTBot: 35 requests, approximately 31.65 MB.
- Reflectionbot: 24 requests, approximately 32.21 MB.
- Other/browser or missing classification: 8 requests, approximately 7.90 MB.

Request Logs do not contain the complete request headers needed to prove the Accept format negotiation for each client. User-Agent attribution is useful but not proof of why Sanity returned a particular format or byte size.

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

For transformed image responses above 300 KB:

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
1. Preserve the owner-selected analysis window: 4–7 December only. Exclude 1–3 December from root-cause conclusions.
2. Split 4 December at the PR #592 Production deployment time (14:52 UTC).
3. Recalculate image totals, transformed/no-size counts, response-size percentiles, status distribution and User-Agent groups from the original NDJSON.GZ.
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
1. Extract all 116 no-w/h image requests from the 4–7 December archive.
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
1. Analyze all 360 transformed responses above 300 KB; prioritize the 174 responses above 1 MB.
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
1. Inventory Sanity Request Log query tags and groqQueryIdentifier values for 4–7 December.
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

**Status:** NOT STARTED — requires separate owner approval.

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

## 8. Current status at creation

| Phase | Status | Notes |
|---|---|---|
| 0 — Evidence baseline | PARTIALLY COMPLETE | Archive 4–7 Dec recalculated; 4 Dec contains pre/post PR #592 traffic; reproducible report script and fresh logs still needed |
| 1 — No-size image mapping | NOT STARTED | 116 requests / 102.00 MB require asset and route attribution |
| 2 — Large transformed images | NOT STARTED | 360 responses >300 KB / 480.18 MB; 174 >1 MB |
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
