# Static Header navigation — 2026-12-01

## Owner-approved scope

Replace Sanity-driven Header menu generation for plants, irrigation equipment and services with fixed, source-controlled localized link lists, following the existing Portfolio menu pattern. Keep the catalogue, Sanity datasets, page data loading, homepage featured content, BlogSection, routes, Header layout, Footer and all live content unchanged.

## Verified published destinations

### Plants

Read-only Sanity Production query against project `bxvcy0qs`, dataset `plants`, perspective `published` returned 17 category documents in current `sortOrder` (including the `rastenia` root). The existing Header mapped every result except `rastenia`, so the static menu preserves all 16 remaining categories, including nested subcategories:

1. `palmi-yuki`
2. `maslini`
3. `tsitrusi`
4. `darveta-i-hrasti`
5. `tsvetya-i-rozi`
6. `ekzotichni-rasteniya`
7. `soliteri-edrorazmerni`
8. `igol_listni`
9. `shirokolistni-darveta`
10. `rasteniya-zhiv-plet`
11. `tsaftyashti-hrasti`
12. `mnogogodishni-tsvetya`
13. `sezonni-tsvetya`
14. `pochvopokrivni`
15. `dekorativni-trevi`
16. `interiorni-rasteniya`

The fixed menu also includes the root `/category/rastenia` link first. The 16 category links preserve the current Header's complete flat list and ordering, including conifers, broadleaf trees, hedges, flowering shrubs, perennial/seasonal flowers, ground covers and ornamental grasses.

### Irrigation equipment

Read-only Sanity Production query against dataset `production`, perspective `published`, returned ten direct children of `vsichko-za-polivane`, in current Header `sortOrder` / Bulgarian name tie-break order:

1. `controllers`
2. `sprinklers`
3. `nozzles`
4. `shahti`
5. `klapani`
6. `trabi-fitingi-aksesoari`
7. `drugi-komponenti-za-polivane`
8. `gotovi-komplekti-za-polivane`
9. `filtri-regulatori-nalyagane`
10. `kapkovo-napoyavane`

The fixed menu also includes `/category/vsichko-za-polivane`.

### Services

The fixed menu contains `/services`, the four existing service-direction pages:

- `/services/category/landshaften-arhitekt`
- `/services/category/gardinar`
- `/services/category/polivni-sistemi`
- `/services/category/trevni-ploshti`

and the existing delivery page `/services/dostavka-poliv`. The first item is the required “All services” link.

## Implementation

- `src/components/Header.tsx` owns fixed BG/RU/EN menu entries for plants, irrigation equipment and services.
- The Header no longer accepts Sanity category/service arrays or maps live Sanity data to produce navigation links.
- `src/App.tsx` no longer passes those arrays or the now-unused Header navigation callbacks.
- The full catalogue category tree remains in App state and the shared SSR seed for category routing. Page-level service records remain available for About/Home service cards. The Header no longer receives either dataset. Two client fallback category-list requests used only to populate Header menus were removed; normal catalogue/page data loading remains.
- Existing Portfolio links, About, Contacts, search, cart, language controls and Header visual structure are preserved.
- No Sanity writes, schema changes, Cloudflare settings, D1, Resend, DNS or secrets were changed.

## Verification

- PR #573 merged into `main` as `b74062ca371ac681297f52148016fa6391d3f7a6`.
- Exact-head CI run `46621304565` passed: 622/622 tests, app/Pages type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and build.
- Cloudflare Pages Production deployment `b16498f9-ea2a-46ad-aea6-02ae659f80ab` succeeded from the exact merge SHA; build and deploy stages passed at 2026-12-01 09:57:54 UTC.
- Production homepage HTML was opened and rendered. Specialist destinations are confirmed in App route handling and sitemap; interactive browser/hydration QA remains unverified.
