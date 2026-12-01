## 2026-12-01 — focused category-index SSR smoke added

- Draft quick-smoke workflow now runs both `scripts/smoke-quick-ssr.mjs` and `scripts/smoke-header-ssr-seed.mjs` against the exact Pages Preview URL.
- The focused Header runner checks BG/RU/EN category-index payloads contain only category data and that contacts pages do not receive that payload.
- The workflow path filter includes its own workflow file so later workflow changes can trigger the Draft quick-smoke job.
- The focused runner now checks category, product and About routes receive the category-index seed, while homepage, services, blog and contacts do not; all seven route classes are checked in BG/RU/EN. It validates the category payload locale, category arrays and absence of unrelated fields.
- The quick-smoke workflow supports both Draft PR events and manual `workflow_dispatch`. Manual runs require the exact deployment-specific `https://<deployment>.florial.pages.dev` Preview URL; aliases and Production URLs are rejected.
- The expanded route matrix passed on exact PR HEAD `6ddca29082c754d8b76cc7b755ad7aa878c312e4` in [run 46649801042](https://github.com/omaraandrey-dev/florial/actions/runs/46649801042), against the deployment-specific Preview `https://05ff1c9b.florial.pages.dev`. All seven route classes passed in BG/RU/EN (21 HTTP requests). The earlier run 46633545205 covers only the previous, narrower check.

---

# Florial — two-tier SSR/SEO validation policy (2026-11-30)

## Purpose

Reduce repeated full-site raw-HTTP regression work on intermediate Draft PR commits without removing the complete release gate.

## Workflow policy

### Draft PR — quick smoke

- Workflow: `.github/workflows/ssr-quick-smoke.yml`
- Runner: `scripts/smoke-quick-ssr.mjs`
- Runs only while the PR is Draft.
- Resolves the latest runtime-bearing ancestor and waits for the Cloudflare Pages check for that exact SHA.
- Tests the exact Preview URL derived from the completed Pages check; it never substitutes Production or a Preview alias.
- Covers representative BG/RU/EN first responses: homepage, plant/equipment category, one product of each type, services directory/detail, blog index/article, contacts, About, robots, sitemap and noindex routes.
- Discovers representative detail routes from the rendered category/index HTML. It does not make direct Sanity inventory queries.
- Retries only transient network/429/502/503/504 failures, up to three attempts; content/SEO failures are not retried.

### Ready PR — full regression

- Workflow: `.github/workflows/ssr-seo-regression.yml`
- Runs on ready PR open/reopen, transition to Ready, and every later synchronize event while the PR is not Draft.
- The job-level condition prevents a full run on Draft commits.
- Continues to resolve the exact runtime-bearing ancestor for Pages Preview while testing the exact current PR checkout.
- Retains the complete dynamic route inventory and all BG/RU/EN checks.
- No full coverage was removed from the release gate.

### Production push

- The full SSR/SEO regression remains automatic after a relevant push to `main`.
- It uses Production only after the Cloudflare Pages check for the pushed SHA completes successfully.
- Documentation-only commits and workflow-definition-only changes do not independently trigger the full raw-HTTP suite; workflow changes can be tested with manual dispatch.

## Safety and correctness

- No direct Sanity inventory calls are added to the quick smoke.
- No D1, Sanity documents/schema, Cloudflare configuration/secrets, DNS, Resend, checkout or order behavior is changed.
- The quick smoke does not replace `blog-studio.yml`, local tests, type-check, lint, builds or the full regression.
- Existing manual focused smoke workflows remain available.
- PR path filters are evaluated against the complete PR diff. The latest-runtime-bearing SHA selection remains required for documentation-only commits added to a runtime PR.
- A failed or missing exact Pages deployment is a hard failure; the smoke must not fall back to a different deployment.

## Verification sequence

1. Draft PR: quick smoke runs; full SSR job is skipped.
2. Draft PR receives another commit: quick smoke reruns for the latest head; superseded quick runs are cancelled.
3. PR becomes Ready: full regression runs against the exact current head and its exact Preview.
4. New commit on Ready PR: full regression reruns against the new head.
5. After merge to `main`: full regression runs against Production after the exact Pages deployment succeeds.

## Expected request reduction

The full regression previously checked 1,384 sitemap URLs plus inventory-derived route groups. The quick smoke checks a small representative subset (roughly 40–45 HTTP requests, depending on cache reuse and route discovery). This is an expected reduction in smoke HTTP requests, not a measured reduction in Sanity API or Cloudflare Functions usage. Those require fresh provider usage/request logs and must be measured separately.

## Current status

- Implemented on `develop`; included in integration PR #568.
- Exact workflow execution and Quick smoke result: pending after the final workflow/script commit.
- Ready-PR full regression: pending after the Draft quick smoke passes and the PR is marked Ready.
- Production merge and deployment: pending exact-head CI/Preview validation and owner-authorized release.


## 2026-11-30 — branch synchronization closeout

- The policy file on `main` includes the explicit `BASE_SHA` ancestry check. The synchronized `develop` workflow uses that same guard and skips when the PR has no runtime-bearing revision outside the base branch; it never falls back to Production.
- Exact pre-sync `develop` head `6ce7d629732327db1ca7930bed08e2eb18b02339`: quick smoke run `46417665295` passed on the Draft event; later Ready-PR `validate` run `46418816169` and full SSR/SEO run `46418815945` passed. The new merge commit requires fresh exact-SHA checks.
- PR #568 is open and Ready; it has not been merged to `main`. No Production release is authorized by this branch synchronization.
