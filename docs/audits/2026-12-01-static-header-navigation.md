# Static Header navigation — 2026-12-01

## Owner-approved scope

Replace Sanity-driven Header menu generation for plants, irrigation equipment and services with fixed, source-controlled localized link lists, following the existing Portfolio menu pattern. Keep the catalogue, Sanity datasets, page data loading, homepage featured content, BlogSection, routes, Header layout, Footer and all live content unchanged.

## Verified published destinations

### Plants

Read-only Sanity Production query against project `bxvcy0qs`, dataset `plants`, perspective `published` returned the eight direct children of `plants-root`, in current `sortOrder`:

1. `palmi-yuki`
2. `maslini`
3. `tsitrusi`
4. `darveta-i-hrasti`
5. `tsvetya-i-rozi`
6. `ekzotichni-rasteniya`
7. `soliteri-edrorazmerni`
8. `interiorni-rasteniya`

The fixed menu also includes the root `/category/rastenia` link. Nested subcategories remain reachable through their parent category pages and are not promoted into this top-level menu.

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

and the existing delivery page `/services/dostavka-poliv`.

## Implementation

- `src/components/Header.tsx` owns fixed BG/RU/EN menu entries for plants, irrigation equipment and services.
- The Header no longer accepts Sanity category/service arrays or maps live Sanity data to produce navigation links.
- `src/App.tsx` no longer passes those arrays or the now-unused Header navigation callbacks.
- Existing application category/service state and SSR seed remain in place for catalogue and page functionality; this is not a removal of Sanity catalogue loading.
- Existing Portfolio links, About, Contacts, search, cart, language controls and Header visual structure are preserved.
- No Sanity writes, schema changes, Cloudflare settings, D1, Resend, DNS or secrets were changed.

## Verification

- Pending exact-head GitHub Actions validation, Preview/SSR regression, PR review, Production merge and deployment verification.
