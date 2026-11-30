# Florial — two-tier SSR/SEO validation policy (2026-11-30)

## Purpose
Reduce repeated full-site raw-HTTP regression work on intermediate Draft PR commits without removing complete release coverage.

## Draft PR — quick smoke
- Workflow: `.github/workflows/ssr-quick-smoke.yml`
- Runner: `scripts/smoke-quick-ssr.mjs`
- Runs only while the PR is Draft and relevant runtime/smoke paths are in the PR diff.
- Resolves the latest runtime-bearing ancestor and checks whether it belongs to the PR rather than the base branch.
- If the PR has no runtime-bearing commit and therefore no Preview, the HTTP smoke is explicitly skipped. It must never use Production or a Preview alias as a fallback.
- When a Preview exists, the workflow waits for the Cloudflare Pages check on that exact runtime SHA and derives the Preview deployment URL from that check.
- Covers representative BG/RU/EN first responses: homepage, plant/equipment categories, one product of each type, services directory/detail, blog index/article, contacts, About, robots, sitemap and noindex routes.
- Discovers representative detail routes from server-rendered index HTML; it performs no direct Sanity inventory queries.
- Retries transient network and HTTP 429/502/503/504 failures up to three attempts. Content/SEO assertions are not retried.

## Ready PR — full regression
- Workflow: `.github/workflows/ssr-seo-regression.yml`
- Runs on relevant Ready PR open/reopen, transition to Ready, and every later synchronize event while the PR is not Draft.
- Job-level condition prevents full regression from running on Draft commits.
- Uses the exact runtime-bearing Preview for PRs and tests the exact current PR checkout.
- Retains complete dynamic SSR/SEO route inventory and BG/RU/EN coverage.
- Workflow-only/docs-only changes do not independently trigger the full raw-HTTP suite; use manual dispatch for an explicitly selected exact Preview or Production URL when appropriate.

## Production push
- Full SSR/SEO regression remains automatic after relevant runtime-bearing pushes to `main`.
- It uses Production only after the Cloudflare Pages check for the exact pushed SHA succeeds.
- Documentation-only and workflow-definition-only commits do not independently trigger the full raw-HTTP suite.

## Safety and correctness
- No direct Sanity inventory calls are added to the quick smoke.
- No application runtime, Sanity documents/schema, D1, Cloudflare configuration/secrets, DNS, Resend, checkout or order behavior is changed.
- The quick smoke does not replace local tests, type-check, lint, builds, Studio validation or full regression.
- Existing focused manual smoke workflows remain available.
- PR path filters apply to the complete PR diff. Latest-runtime-bearing SHA selection remains necessary when docs commits follow runtime commits.
- Missing/failed exact Pages Preview is a hard failure when a runtime-bearing PR commit exists; never substitute a different deployment or Production.

## Expected request reduction
The previous full regression inventory contained 1,384 sitemap URLs. The quick smoke covers representative route groups and completed in 44 HTTP requests in the isolated validation run. This is an observed HTTP request count for that run, not a measurement of Sanity API requests or Cloudflare Pages Functions usage. Provider usage must be measured separately from fresh request/usage logs.

## Verification sequence
1. Draft PR with runtime change: quick smoke runs on exact Preview; full regression is skipped.
2. Further Draft runtime commit: quick smoke reruns; superseded runs are cancelled.
3. Draft PR with no runtime-bearing commit: smoke explicitly skips; Production fallback is forbidden.
4. Ready PR with runtime changes: full regression runs against exact current PR SHA and its exact Preview.
5. New commit on Ready runtime PR: full regression reruns against the new SHA.
6. Relevant push to main: full regression checks Production after the exact Pages deployment succeeds.

## Current implementation
- Isolated implementation PR: [#569](https://github.com/omaraandrey-dev/florial/pull/569).
- A first isolated Draft run revealed that a workflow-only PR could otherwise resolve the base branch's Production deployment. The quick workflow was corrected to detect the absence of a PR runtime commit and skip rather than fall back to Production.
- Verified quick smoke on exact Preview for PR #568 runtime SHA: 44 HTTP requests, 1,384 unique sitemap URLs, all representative BG/RU/EN groups passed.
- Verified full SSR/SEO regression on Ready PR #568 head `6ce7d629732327db1ca7930bed08e2eb18b02339`: exact Cloudflare Pages deployment check and complete regression succeeded.
- PR #569 merged into `main` as `9244ea16e741744ad243aa6b02798240faa7bd2f`. Post-merge GitHub validation and Cloudflare Pages deployment both succeeded.
- Because the merge contains no application runtime changes, the Production full-regression path filter did not run. The Ready-PR full SSR/SEO regression had passed on exact Preview for PR #568.
- No measured Sanity API or Pages Functions savings are claimed.
