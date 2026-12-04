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


## Follow-up read-only verification — 2026-12-03 (later session)

This section supersedes only the earlier GSC/live snapshots where the newer evidence below differs. No Sanity, code, Cloudflare or Production settings were changed during this follow-up.

### Re-inspected GSC examples and current live pages

Property: `sc-domain:florial-bg.com`.

| URL | Latest GSC inspection | Current live Production check | Assessment |
|---|---|---|---|
| `/product/washingtonia` | Still “Excluded by noindex”; last crawl 2026-11-26 | The route now resolves to the current Washingtonia product page through the released redirect; destination is index/follow | Google crawl snapshot is stale; request recrawl in GSC |
| `/product/brahea-armata` | Still “Excluded by noindex”; last crawl 2026-11-24; Google-selected canonical is `/product/a44120` | HTTP 200, product content, `index, follow` | Current page is live/indexable; old GSC record and canonical selection need recrawl/re-evaluation; do not redirect |
| `/product/rakat-na-buda` | Still “Excluded by noindex”; last crawl 2026-11-23; Google-selected canonical is `/product/washingtonia` | HTTP 200, product content, `index, follow` | Current page is live/indexable; old GSC record needs recrawl/re-evaluation; do not redirect |
| `/product/fitting-01311?lang=en` | “Excluded by noindex”; last crawl 2026-11-10; Google canonical not returned | HTTP 200, English product title/content, `index, follow` | Stale GSC snapshot; current page is indexable |
| `/product/kavkazka-ela` | “Excluded by noindex”; last crawl 2026-11-10; Google-selected canonical is `/product/a44120` | BG, RU and EN routes each HTTP 200 with localized title/content and `index, follow` | Stale GSC snapshot; current localized pages are indexable |
| `/product/kavkazka-ela?lang=ru` | “Excluded by noindex”; last crawl 2026-11-10; Google canonical not returned | HTTP 200, Russian product page, `index, follow` | Stale GSC snapshot |
| `/product/kavkazka-ela?lang=en` | “Excluded by noindex”; last crawl 2026-11-13; Google canonical not returned | HTTP 200, English product page, `index, follow` | Stale GSC snapshot |
| `/product/ispanska-ela` | “Submitted and indexed”; last crawl 2026-11-11 | Published product slug exists in Sanity | No current exclusion shown |
| `/product/a44120` | “Submitted and indexed”; last crawl 2026-11-30 | HTTP 200, Rain Bird 1804 product, `index, follow` | No current exclusion shown |
| `/product/rain-bird-100-pga-9v` | “Submitted and indexed”; last crawl 2026-11-28 | Published product slug exists in Sanity | Earlier 2026-11-19 noindex observation is superseded by this later GSC inspection |
| `/product/tsvetok-bordo` | “Submitted and indexed”; last crawl 2026-11-05 | Previously verified as a published/indexable page | Not a redirect target |
| `/product/maslina-3` | “Excluded by noindex”; last crawl 2026-11-28; Google-selected canonical is `/product/washingtonia` | HTTP 404, not-found title, `noindex, nofollow` | A real retired/missing URL; target remains unknown |

### Sanity cross-check (read-only)

Published exact-slug matches were confirmed for:
- `fitting-01311`: equipment product ID `18feb961-af94-4e09-b38f-a02bf3957eab`.
- `kavkazka-ela`: plant product ID `plant-dfa442af-261b-4f3a-b0c3-71686132a7e2`.
- `ispanska-ela`: plant product ID `plant-3b1f30e9-51e5-4020-847d-bdea5a403dec`.
- `a44120`: equipment product ID `a84929ff-e088-437c-bb33-f8ec9b2817f3`.
- `rain-bird-100-pga-9v`: equipment product ID `064ded5c-2865-487f-883c-f6b61c5a7606`.

No exact `maslina-3` slug exists in raw Sanity reads of either `plants` or `production`. The published `plants` dataset contains several distinct olive products (including `maslina-bonsay-4`, `maslina-bonzay-mini`, `maslina-ob`, `edrorazmerna-maslina`, `olea-europaea`, and `edrorazmerna-maslina-soliter`). GitHub code/documentation search also returned no `maslina-3` historical mapping. This is insufficient evidence to choose a redirect target. Keep `maslina-3` as 404/noindex until an exact historical identity is found.

### Limits and next action

- The earlier Search Analytics inventory returned 241 product page URLs for 2025-12-01 through 2026-11-30; it is a performance URL inventory, not a complete export of Google's Page indexing exclusions.
- Historical conversation context preserves six example URLs from a wider 333-page GSC noindex report (updated 2026-11-09): `fitting-01311?lang=en`, `kavkazka-ela?lang=en`, `ispanska-ela`, `kavkazka-ela?lang=ru`, `kavkazka-ela`, and `a44120`. A separate 2026-11-19 observation named `rain-bird-100-pga-9v`, which is now indexed. These examples are not proof of the complete third-party list of 11.
- The exact original 11-URL list has not been recovered from the available conversation context or repository search. Do not invent the missing entries.
- The connected GSC integration supports URL Inspection but does not expose a Page indexing issue URL export or a request-indexing action. The owner can provide the original report/export or request recrawls manually in Search Console.
- No Sanity documents/schemas were written. No code, Cloudflare settings/secrets, DNS, D1, Resend or Production deployment changed in this follow-up.
