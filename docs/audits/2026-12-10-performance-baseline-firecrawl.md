# Florial — Production performance baseline (Firecrawl)

**Date:** 2026-12-10  
**Scope:** Read-only Production measurement after PR #597 release; no runtime or infrastructure changes.  
**Repository:** `omaraandrey-dev/florial`  
**Production:** `main` commit `becdf8930e540244510f5534628206a246923ad3` (verified in the preceding audit)  
**Method:** Firecrawl browser interaction with Chromium DevTools Protocol (CDP); Browser Use was not used.

## 1. Method and limits

Controlled mobile profile:

- Viewport: 390 × 844 CSS px; device scale factor 2.
- CPU throttling: 4×.
- Network: 150 ms emulated latency; 200,000 B/s download (about 1.6 Mbit/s); 93,750 B/s upload (about 0.75 Mbit/s).
- Browser cache disabled for the four-route transfer sample.
- One run per route in this checkpoint. These are observations, not medians or a statistically stable benchmark.
- Resource transfer bytes come from CDP `Network.loadingFinished.encodedDataLength`; resource groups are based on CDP request type.
- TTFB includes the deliberately imposed network latency and must not be interpreted as unthrottled origin latency.

LCP, INP, CLS and TBT were **NOT MEASURED**. The early LCP observer did not return a usable entry in this Firecrawl session; CLS/INP/TBT are not inferred as zero. No field Core Web Vitals claim is made. A repeated multi-run baseline and a separate field-data source remain necessary.

## 2. Controlled mobile route sample

All four routes returned HTTP 200 and rendered the expected localized title/H1 in the sampled session.

| Route | Requests | Total transfer | HTML | JS | CSS | Images | FCP | TTFB* | Load |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| `/` | 18 | 446,494 B | 35,468 B | 165,315 B | 15,353 B | 230,089 B | 848 ms | 150 ms | 2,681 ms |
| `/category/rastenia` | 21 | 507,199 B | 45,200 B | 182,815 B | 15,706 B | 254,864 B | 2,108 ms | 518 ms | 4,439 ms |
| `/category/vsichko-za-polivane` | 35 | 424,351 B | 81,939 B | 183,265 B | 15,744 B | 137,416 B | 3,272 ms | 659 ms | 4,285 ms |
| `/product/rain-bird-100-pga-9v` | 16 | 262,949 B | 19,824 B | 185,717 B | 15,602 B | 21,053 B | 1,592 ms | 224 ms | 2,390 ms |

`*` TTFB is under the emulated 150 ms latency profile. Totals include other resource types (XHR/Ping etc.); columns are not intended to sum to total because the table omits small resource groups.

The initial JavaScript remains the dominant non-image transfer on the category and product routes (about 183–186 KB in these captures). The earlier Production build warning remains relevant: `index-Dd0EGzRA.js` was 551.97 kB minified / 165.04 kB gzip. Route-level lazy chunks are present.

## 3. Live response headers and cache

CDP verified Brotli (`content-encoding: br`) for HTML, JavaScript and CSS.

- Hashed JS/CSS chunks: `Cache-Control: public, max-age=31536000, immutable`; Cloudflare `CF-Cache-Status: HIT`.
- SSR HTML: `CF-Cache-Status: DYNAMIC`; homepage and product responses use `s-maxage=60`, category response uses `s-maxage=30`, with stale-while-revalidate.
- No broad HTML caching change is proposed. Prices, stock, localization and other route-specific content require the existing cache policy to be preserved until separately audited.

## 4. SSR markup and hydration

Live DOM inspection found two distinct patterns:

- Homepage: after client readiness, `#root` is hidden and contains about 242,718 bytes of SSR markup; visible `#app-root` contains about 117,840 bytes of React-rendered markup. The homepage also has a 152,723-byte `florial-homepage-ssr-data` JSON seed.
- Sampled plant/equipment category, product, service and blog routes: `#root` is visible and `#app-root` is empty.

Code confirms this is an intentional homepage handoff, not an accidental duplicate mount: `src/main.tsx` mounts React into `#app-root` on the homepage, and `src/lib/homepageHandoff.mjs` hides the server root only after the required client sections are ready. Do not remove or alter this mechanism without a separate SSR/SEO and first-paint design.

The homepage browser sample made 32 image requests for 32 unique image URLs; duplicate image URL network transfers were not observed. Duplicate image elements across the hidden SSR root and visible app root therefore did **not** produce duplicate network downloads in this sample.

## 5. SSR JSON seed sizes

Live Production script contents:

- Homepage: `florial-homepage-ssr-data` — 152,723 bytes. Contains 54 equipment categories, 17 plant categories, 3 featured plants, 12 featured equipment records, 26 services, 2 pinned posts and 10 latest posts.
- Plant category: `florial-category-products-ssr-data` — 165,537 bytes for 60 products; category-index seed — 91,208 bytes.
- Equipment category: `florial-category-products-ssr-data` — 607,444 bytes for 275 products; category-index seed — 91,208 bytes.
- The equipment category document's decoded body size was about 744,663 bytes in the same sample. The HTML transfer itself was Brotli-compressed; do not confuse decoded document/seed size with transferred bytes.

The full product set is intentionally larger than the first visible page because the client uses it for filtering, sorting, priority grouping and pagination. Do not reduce product count without a separate behavior-preserving design.

## 6. Confirmed redundant product seed fields

The live equipment product seed was broken down by serialized field. The largest fields included translations (168,862 B), `categories` (42,397 B), `imageUrl` (37,082 B), `categoryIds` (35,165 B), short descriptions (33,116 B), `categoryTranslations` (32,658 B), `imageAltRu` (25,768 B), and `seo` (24,032 B).

A field-by-field invariant check against the accompanying Category Index established:

| Invariant | Equipment | Plants |
|---|---:|---:|
| `categoryIds` exactly equals `categories[]._id` | 275/275 | 60/60 |
| `slugValue` exactly equals `slug.current` | 275/275 | 60/60 |
| `categoryTranslations` exactly equals the indexed category translations for `categoryId` | 275/275 | 60/60 |
| Primary `categoryId` exists in Category Index and in the product's `categories` array | 275/275 | 60/60 |

The three repeated fields account for about **75,603 bytes** in the equipment product JSON and **8,619 bytes** in the plants product JSON in this sample (uncompressed JSON serialization). This is a measured payload opportunity, not a claimed network-byte saving.

Relevant code evidence:

- `functions/_middleware.ts`: `fetchCategoryProducts` currently projects `categoryIds`, `slugValue`, `categoryTranslations`, and `categories[]->{_id}`; category SSR builders consume some server-side fields before the JSON seed is emitted.
- `src/App.tsx`: `readCategoryProductsSeed` parses the seed; the client uses the outer descendant `categoryIds` for loaded category scope.
- `src/pages/CategoryPage.tsx`: client priority grouping reads `product.categoryId` and `product.categories[]._id`; the category label first reads `categoryTranslations` and then falls back to the already loaded `allCategories` index.
- `src/types.ts`: the client `Product` interface has `categories`, `slug`, and optional `categoryTranslations`; it does not declare per-product `categoryIds` or `slugValue`.

**Candidate implementation, not yet authorized or applied:**

1. First, retain the current GROQ projection and SSR builders, but strip the three proven redundant fields from the browser JSON seed only after server-side CollectionPage/SSR work is complete. This can reduce browser seed bytes without changing the Sanity query response.
2. In a separate step, consider removing the redundant fields from the GROQ projection itself. That requires refactoring server-side category builders to use `categories[]._id` and `slug.current`, then updating exact SSR smoke assertions. Category label fallback should resolve through the Category Index. Validate BG/RU/EN, filtering, sorting, priority grouping, pagination, product links, and plant sale variants before accepting.
3. Do not remove the localized product `translations`, image fields, sale variants, prices, stock status or H1/SEO fields based on this sample. Their client/SSR roles are material.

## 7. Sanity and Cloudflare usage boundary

Sanity aggregate usage history for 2026-12-03 through 2026-12-09 reports 35,025 API CDN requests and 44 direct API requests. These are project-wide totals, not route-specific or query-specific. The 2026-12-10 daily point cannot be attributed to the post-PR #597 deployment window; exact post-release savings remain **NOT CONFIRMED**. New complete UTC-day Sanity Request Logs after a sufficient observation period are still required.

Previously inspected Cloudflare Pages Functions baseline for 2026-12-03 through 2026-12-09: 22,477 successful requests, 18 client disconnects, 0 errors, 46,066 subrequests; daily P95 CPU 30.7–55.6 ms and P99 46.8–76.8 ms. The post-release 2026-12-10 14:00–14:40 UTC sample contained only 33 invocations / 96 subrequests / 0 errors and is too small for a before/after conclusion.

## 8. Checkpoint conclusion

- **Verified:** Brotli delivery; long-lived immutable cache HITs for hashed static assets; dynamic SSR HTML; route status and the sampled transfer sizes; homepage handoff behavior; category seed sizes; exact repeated-field invariants.
- **Not measured:** LCP, INP, CLS, TBT, field Core Web Vitals, stable multi-run medians, browser interaction latency and actual post-PR #597 Sanity savings.
- **No changes made:** no runtime code, Sanity documents/schemas, Cloudflare settings/secrets, D1, DNS, Resend or Production configuration.
- **Next approval gate:** owner review of the proposed develop-only redundant seed-field reduction. Production release remains a separate approval.
