# Product legacy slug redirect audit — 2026-12-03

## Decision

Implement one narrowly confirmed permanent redirect:

- `/product/washingtonia` → `/product/ventlieva-palyma-vashintoniya` (HTTP 301).
- Also normalize the legacy plural route `/products/washingtonia` to the canonical singular `/product/` route if it is requested.
- Preserve the complete query string, including `lang=ru` and `lang=en`.
- Do not redirect unknown product slugs or route all 404s to the homepage.
- Do not create redirects for Brahea armata or Buddha's hand: both old-looking slugs currently serve valid, indexable product pages with self-canonical URLs.

## Evidence checked

### Published Sanity catalog (read-only)

Project `bxvcy0qs`, published perspective:

- `plants` contains 60 active products; `production` contains 275 active equipment products.
- Current Washingtonia document: `_id=a2f17ef5-bafd-4e41-ae5a-97126b640ad2`, name `Вашингтония`, product type `palm`, slug `ventlieva-palyma-vashintoniya`.
- A separate legacy record `_id=palm-washingtonia` still has slug `washingtonia`; the old live route nevertheless currently renders the site's 404 response. The redirect intentionally points to the current named product document.
- Brahea document `_id=palm-brahea` retains slug `brahea-armata`.
- Buddha's hand document `_id=citrus-buddha` retains slug `rakat-na-buda`.

No Sanity documents or schemas were changed.

### Live Production HTML (read-only, 2026-12-03)

- `/product/washingtonia`: page title is “Страницата не е намерена”, robots `noindex, nofollow`, self-canonical; this is the confirmed retired URL requiring 301.
- `/product/ventlieva-palyma-vashintoniya`: product page, robots `index, follow`, self-canonical.
- `/product/brahea-armata`: product page, robots `index, follow`, self-canonical.
- `/product/rakat-na-buda`: product page, robots `index, follow`, self-canonical.

### Google Search Console (read-only inspection)

Property: `sc-domain:florial-bg.com`.

- Washingtonia old URL was last crawled 2026-11-26 and reported “Excluded by noindex tag”; current live HTML still returns 404/noindex.
- Brahea and Buddha's hand were last crawled 2026-11-24 and 2026-11-23 respectively and still show the old indexed inspection result “Excluded by noindex tag” with Google-selected canonical `/product/washingtonia`. Their current live HTML is now indexable with correct self-canonical. These GSC records are stale relative to the live page and need recrawling; do not redirect these valid pages.
- Product-page Search Analytics returned 241 page URLs for 2025-12-01 through 2026-11-30. Compared with 335 active published product slugs across the two datasets, only two page paths did not match an active slug: `maslina-3` and `tsvetok-bordo`.
- GSC inspection says `tsvetok-bordo` is “Submitted and indexed”; it is not a redirect target.
- `maslina-3` is excluded by noindex and Google selected `/product/washingtonia` as canonical. No exact matching active Sanity product slug was found. There are several distinct active olive products, so mapping `maslina-3` to any one of them would be guesswork. Keep it as 404/noindex until its historical identity is established.

## Scope and remaining GSC work

This change repairs the one confirmed retired product URL; it does not claim all 11 reported GSC noindex exclusions have been individually mapped or resolved. Reinspect the affected URLs after the Production deployment and request recrawling in Search Console for the retired URL and the now-indexable Brahea/Buddha pages. Investigate `maslina-3` separately if its historical target can be proven.

## Implementation

- `src/lib/productSlugRedirects.mjs`: frozen allow-list of confirmed legacy product slug mappings.
- `functions/_middleware.ts`: execute the product redirect before product lookup/not-found handling; use a 301 and retain the original query string.
- `tests/product-slug-redirects.test.mjs`: known mapping, canonical route normalization, unknown/malformed slug safety, middleware 301/query preservation.


## Production release verification — 2026-12-03

- PR #583 merged to `main` as `2a6b309b0df1d2c095af9c8cd8bd900c29fe2797`.
- Cloudflare Pages Production deployment `ec30449b-be4d-4a86-a4e9-f4a350ea0737` completed successfully from that exact commit.
- Production requests for the old Washingtonia URL were checked in BG/RU/EN. The final URL is the current slug, all query parameters are retained, localized page metadata is correct, and the destination returns `index, follow` with self-canonical. Firecrawl reports the final response after following the redirect; exact 301 status and query preservation were asserted on Preview by the CI smoke using `redirect: 'manual'`.
- Unknown product URLs remain 404 with `noindex, nofollow`.
- GSC URL Inspection still returns its prior crawl records (Washingtonia 2026-11-26; Brahea 2026-11-24; Buddha's hand 2026-11-23). These are not evidence of a failed deployment; Google has not yet refreshed the crawl snapshots. Recrawl follow-up remains open.
- The current GSC connector provides URL Inspection but does not expose a request-indexing action.
- Branches `main` and `develop` were synchronized at the release merge commit before this documentation-only closeout.
