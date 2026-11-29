# Production rollout checkpoint — 2026-11-29

- PR #559 merged to `main` as `90bcdec0126f7d64d8594c1df848c9f567cafb3d`.
- Cloudflare Pages Production deployment `1918801c-fb73-4be3-9c41-25f33329ee90` succeeded from the exact merge SHA. Deployment completed at 2026-11-29 08:57:27 UTC; Production aliases include `https://florial-bg.com` and `https://www.florial-bg.com`.
- **Pre-release reference:** in the 00:00–07:00 UTC comparison, Production recorded 487 Pages Functions requests; Preview recorded 76 after the route manifest (versus 94,519 before), with Preview subrequests 95 after versus 141,939 before. Do not treat Preview changes as Production savings.
- **Post-release usage:** the immediate post-deployment Cloudflare GraphQL query returned no adaptive invocation rows for the queried interval. A full-day post-release Production count is therefore **not yet confirmed**. Obtain the first complete UTC-day Analytics totals and compare with Production's own pre-release baseline.
- Static-asset bypass via `public/_routes.json` is now included in the Production build. SSR HTML, `/api/*`, sitemap and services RSS remain eligible for Functions; static assets bypass Functions. Existing security headers are preserved and tested.
- No Cloudflare settings, secrets, bindings, DNS or plan were changed during this release.

---

# Cloudflare Pages Functions request-limit remediation — 2026-11-28

## Current status

**Static-route remediation is deployed to Preview and verified; Production remains unchanged.** Draft PR #559 remains open and unmerged.

- Latest code-bearing `develop` commit: `5a715ea96abcebc39af1ffb6fc52a617c59a59b2`; subsequent `develop` commits are documentation-only and Cloudflare correctly skips their Preview builds with `skip_reason=path_config`.
- Current `main` / Production code SHA: `541223d7e8b01094223d53a140c139a99222952b`.
- Latest successful Preview: `caff3dff-0a84-4bab-b52c-da14f324dbaf`, URL https://caff3dff.florial.pages.dev, exact source SHA `5a715ea96abcebc39af1ffb6fc52a617c59a59b2`.
- Blog/Studio validation run `46236851069` passed: application/Pages Functions type-check, lint, website tests/build, route-manifest validation, read-only migration dry-run, Studio type-check and build.
- Full SSR/SEO raw first-response regression `46236851149` passed against that exact Preview in BG/RU/EN, including all current route families, 404/noindex checks, contacts/Header/About and sitemap.
- The 29 Nov Cloudflare Analytics comparison and Sanity usage snapshot are recorded below. Request-path attribution and fresh Sanity Request Logs remain open.
- No Production deployment or live-service data/schema changes were made.


## Cloudflare usage evidence

Read-only Cloudflare Analytics API data for Pages Functions:

| Date (UTC) | Preview requests | Production requests | Total |
|---|---:|---:|---:|
| 2026-11-25 | 90,628 | 12,571 | 103,199 |
| 2026-11-26 | 134,774 | 6,212 | 140,986 |
| 2026-11-27 | 80,636 | 11,564 | 92,200 |
| 2026-11-28* | 119,130 | 7,520 | 126,650 |

* 28 November was incomplete at query time; hourly data was available only through 07:00 UTC, so do not treat this as a final daily total. Analytics is delayed and does not yet measure the effect of the route-manifest deployment.

The Cloudflare warning states a 100,000 incoming Workers/Pages Functions request daily limit, resetting at 2026-11-29 00:00 UTC. The Preview worker accounted for approximately 94% of the available 28 November total.

Script names in the account analytics were:
- `pages-worker--21633031-preview`
- `pages-worker--21633031-production`

The Analytics aggregation available through the connected account exposes date, script and invocation status, but not request URL, path, user-agent or referrer. No usable historical Logs Explorer dataset or log destination was found. Exact external source attribution is therefore **not established**.

## Post-reset measurements and verification — 2026-11-29

### Cloudflare Pages Functions Analytics

Read-only GraphQL Analytics, grouped by date/script, comparing the same first seven UTC hours:

| Window | Preview requests | Production requests | Combined |
|---|---:|---:|---:|
| 2026-11-28 00:00–07:00 UTC (before route-manifest deployment) | 94,519 | 7,500 | 102,019 |
| 2026-11-29 00:00–07:00 UTC (after route-manifest deployment) | 76 | 487 | 563 |

- Preview invocations decreased by 99.92% (94,519 → 76); Preview subrequests decreased from 141,939 to 95.
- Production decreased from 7,500 to 487, but no Production code was deployed; do not attribute that change to the develop-only route-manifest fix.
- The combined 99.45% decrease is not a clean causal estimate: overall traffic can vary, and the Analytics grouping does not expose path, user-agent or referrer. The Preview-specific decrease is consistent with the route-manifest fix, but exact request-source attribution remains open.
- The 29 Nov window above is only the first seven hours, not a full-day total. After the CI raw SSR suite, the latest available 29 Nov aggregation shows 1,545 Preview + 494 Production = 2,039 requests; 1,469 Preview invocations occurred during the CI smoke window. This is about 2.0% of the 100,000/day account limit and includes test traffic. Continue monitoring through the complete UTC day.

### Static asset follow-up

The original extension exclusions used root-only patterns such as `/*.js` and `/*.webmanifest`. The Manager also serves nested static resources, so the manifest now additionally excludes:

- `/manager/manifest.webmanifest`
- `/manager/sw.js`

`/manager/icons/*` was already excluded. Tests now protect both nested paths and the global security-header rule in `public/_headers`. Exact Preview HTTP checks returned HTTP 200 with the expected manifest, JavaScript and PNG content types. The Vite build validator and routing tests passed.

### Exact-head verification

- Preview deployment `caff3dff` succeeded from `5a715ea96abcebc39af1ffb6fc52a617c59a59b2`.
- Blog/Studio validation `46236851069`: success.
- Full SSR/SEO regression `46236851149`: success. It used native Node fetch against the exact Preview and verified the first HTTP response without JavaScript execution. It passed homepage, services (26 links per locale), service details (25 per locale), blog index/articles (19 per locale), plants (60 products + 17 categories per locale), equipment (54 categories + 275 products per locale), contacts, Header seed, About, robots, sitemap (1,384 unique canonical URLs), and non-indexable routes.
- The earlier docs-only Preview skip no longer blocks this exact-head workflow: the runtime-input commit created a Preview and the regression resolved that exact deployment successfully. The later documentation-only commit `fab12cfe` was correctly skipped by Cloudflare with `skip_reason=path_config`; the latest code-bearing Preview remains `caff3dff`.

### Sanity usage snapshot

The Sanity snapshot returned for 29 Nov reports API Requests `0` and API CDN Requests `887` at `lastRecorded=2026-11-29T00:00:00Z`. Monthly totals are API Requests `253,868 / 250,000` and API CDN Requests `130,120 / 1,000,000`. Treat the daily values as the last recorded boundary snapshot, not a live hourly meter. The monthly direct API allowance remains exceeded until the next monthly reset; use fresh Request Logs after 1 Dec to assess successful request traffic and the effect of PR #559.

### Remaining work

- Keep PR #559 Draft; do not merge or deploy to Production without explicit owner approval.
- Monitor a complete Cloudflare UTC day and preserve the Preview/Production distinction.
- After the Sanity monthly reset on 1 Dec, retrieve fresh Request Logs and compare direct API Requests versus API CDN Requests by query tag/route/status.
- Keep request-path attribution open until a usable path/user-agent/referrer data source is available.
- Do not change `fail_open`, plan, DNS, bindings, secrets or Production settings as part of this remediation.


## Root cause identified in repository configuration

At the pre-fix `develop` code head:

1. `functions/_middleware.ts` is a root-level Pages middleware and runs before the request is handled.
2. The middleware eventually calls `context.next()` for static files, but that happens after the Function invocation has already occurred. Returning a static response does not avoid the invocation.
3. No project-owned `_routes.json` existed in the repository root, `public/` or `functions/`. With a root middleware and no explicit route exclusions, static asset requests were eligible to invoke Pages Functions.
4. The handler had special bypass branches for some individual paths, but those branches still ran inside the middleware and therefore did not save the invocation.
5. `public/_headers` already applies the same security headers to static assets, so static requests can bypass middleware without losing those headers.

This is the confirmed configuration/code-level cause of unnecessary Function invocations. The exact proportion of the 119,130 Preview requests attributable to static assets is not yet measured. External traffic to Preview URLs may also contribute.

## Changes applied

### Cloudflare Pages project settings — verified read-after-write

- Preview deployment setting changed to custom.
- Preview branch allowlist restricted to `develop`.
- Preview build path filters now include runtime/build inputs: `src/*`, `functions/*`, `public/*`, `index.html`, package manifests and Vite/PostCSS/Tailwind/TypeScript configuration.
- Production branch remains `main`; Production deployments remain enabled.
- No Production deployment, DNS, secrets, bindings or D1 settings were changed.

The filter behavior was verified in Cloudflare deployment records:
- Preview for code-bearing commit `86ed15a` deployed successfully.
- Later test-only, validator-script-only and workflow-only commits `7cceada`, `b716c71` and `83cb44d` were skipped with `skip_reason=path_config`.
- This confirms that non-runtime commits no longer create unnecessary Preview builds.

### Repository changes on develop

- `public/_routes.json`: includes application routes while excluding static bundles, scripts, stylesheets, images, fonts, documents, manifests and other static asset extensions.
- Dynamic HTML routes remain eligible for SSR.
- `/api/*`, `/sitemap.xml` and the services RSS XML route remain eligible for Pages Functions.
- HTML and XML are deliberately not globally excluded.
- `tests/pages-functions-routing.test.mjs`: protects the route-manifest rules and critical dynamic routes.
- `scripts/validate-pages-routes.mjs`: verifies that Vite copies the manifest unchanged into `dist/_routes.json`.
- `.github/workflows/blog-studio.yml`: runs the built-manifest validation after `npm run build`.

The manifest has been deployed to Preview and the CI build-copy validation passed.

## SSR and quota relationship

Cloudflare project configuration reports `fail_open=true` for both Preview and Production. When the daily Functions limit is exceeded, Cloudflare may bypass Function execution according to the configured failure mode. That is a strong explanation for the missing SSR marker observed in Preview while the limit was exhausted, but the exact request-level failure event has not been captured.

Do not change `fail_open` or upgrade the plan as a substitute for reducing unnecessary invocations.

## Next steps

1. After the 2026-11-29 00:00 UTC reset, run raw HTTP checks against the deployed Preview for BG/RU/EN: homepage, services, blog, category/product, Manager shell, API route behavior, sitemap and RSS.
2. Confirm that static assets are served successfully with the existing security headers and do not invoke Pages Functions.
3. Compare Cloudflare hourly/daily Preview and Production request counts after Analytics catches up. Record the measurement window and data lag; do not claim savings before the comparison.
4. Check that SSR markers return again once the quota resets. If not, continue middleware/route diagnosis separately.
5. If Preview traffic remains unusually high after static-asset bypass, investigate external requests to Preview aliases. Historical path/user-agent attribution is unavailable in the current account data; any persistent logging/Logpush setup requires a separate cost/retention review.
6. Keep PR #559 Draft and do not merge or deploy to Production without the owner's separate release approval.

## Safety record

No Sanity documents/schemas, D1 data/schema, Production deployment, DNS, secrets or bindings were changed. The Cloudflare project settings change was limited to Preview branch/build-path selection. No paid plan upgrade was performed.
