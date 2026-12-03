# 2026-12-03 — commit-aware PR validation gate and documentation batching

## Exact-head verification after gate hardening

- Source/configuration head: `623d9ed438e9878082866d44a2a9047ac93feed2`.
- Blog/Studio validation run [47072949032](https://github.com/omaraandrey-dev/florial/actions/runs/47072949032) succeeded: website tests, app/Pages type-check, lint, website build, route manifest, read-only migration dry-run, Studio type-check and Studio build all passed.
- Full SSR/SEO regression run [47072949033](https://github.com/omaraandrey-dev/florial/actions/runs/47072949033) succeeded against the exact runtime-bearing Preview ancestor.
- Quick smoke run [47072949021](https://github.com/omaraandrey-dev/florial/actions/runs/47072949021) was skipped because this PR is Ready for review; the workflow is Draft-only by design.
- Pages deployment record `fa8c9cd3-f060-4075-81fe-2741eb22270a` for this CI-only commit is skipped with `path_config`; no Preview build ran.
- Dedicated docs-only synchronize acceptance passed on head `b3e9868e1116036a5afec4bd5dd91581c2265d55`: Blog/Studio gate [47073392563](https://github.com/omaraandrey-dev/florial/actions/runs/47073392563) succeeded while `validate` was skipped; full SSR/SEO gate [47073392631](https://github.com/omaraandrey-dev/florial/actions/runs/47073392631) succeeded while `full-regression` was skipped. Quick smoke [47073392586](https://github.com/omaraandrey-dev/florial/actions/runs/47073392586) was skipped because the PR was Ready for review.
- Cloudflare Pages docs-only deployment `d8456354-01c0-4b5c-9024-9e25fb9f8831` is `is_skipped=true`, `skip_reason=path_config`. This completes the docs-only gate acceptance without running a Preview build.

## Gate correctness refinement

- Reuse checks the named expensive job in a prior run for the same PR and exact latest relevant commit: `validate`, `full-regression` or `quick-smoke`.
- Only an in-progress or successful validation job is reusable. A workflow shell with a skipped job, or a failed/cancelled/timed-out validation, does not count as evidence; the gate starts validation again.
- The GitHub Actions API must return the matching job state. API failures fail closed and run validation.

## Implemented policy

- Added scripts/ci/should-run-workflow.mjs, a fail-closed change gate shared by Blog/Studio validation, full SSR/SEO regression and Draft quick smoke.
- Newly opened/reopened PRs and PRs moved to Ready for review evaluate the complete PR diff. A code-bearing synchronize commit starts the applicable validation.
- For docs-only synchronize updates, the gate finds the latest commit in that PR touching the workflow's relevant paths and checks whether that exact commit already has a run for the same PR. If so, the existing validation remains authoritative and no repeated build/sweep starts. If a batched push contains code followed by docs and no run exists for the latest relevant code commit, validation still runs.
- The gate has its own lightweight concurrency group. Expensive validation jobs have separate concurrency groups, so a docs-only update cannot cancel an in-progress code validation. A later code-bearing update still cancels superseded PR validation.
- GitHub API lookup or git inspection errors fail closed and run validation. Manual workflow_dispatch always runs. The gate uses contents: read and actions: read only.
- Blog/Studio also ignores docs/** and Markdown-only pushes. Full SSR/SEO watches its own workflow and the shared gate script on PR and main push. Draft quick smoke uses the same gate.
- D1 migration validation intentionally remains triggered by docs/migrations/** and migration test files; these are executable migration artefacts. Production Studio deployment remains limited to Studio source/workflow paths.

## Cloudflare Pages Preview

- Live florial Pages configuration was checked read-only on 2026-12-03. Preview branch include is develop; configured path includes are runtime/build inputs, not docs/**.
- A documentation-only deployment record was confirmed skipped with is_skipped=true and skip_reason=path_config. No Cloudflare Pages setting was changed because existing watch paths already suppress docs-only Preview builds.
- GitHub PR path filters evaluate the cumulative PR diff, so a docs-only head commit on a PR that already contains code can still create a workflow event. The commit-aware gate prevents that event from starting heavy jobs.

## Documentation and commit hygiene

- Update related Changelog, roadmap, Open Questions and operational entries in one editing pass and create one coherent documentation commit per completed task/session.
- For a documentation-only integration PR, prefer Squash Merge so Production history contains one consolidated record. Do not rewrite or force-push existing branch history.
- The lightweight gate may still appear in Actions for a PR whose cumulative diff contains code; the expensive build/regression job is skipped when the latest relevant code commit already has a run.

## Validation evidence — 2026-12-03

- Blog and Studio validation passed on PR head 129e74a584d9a7365e7a9aaf72f9000833445c48: run 47071442481 (all validation/build steps succeeded).
- Full SSR/SEO regression passed on the runtime/configuration head c0a984a274d63fe3e4f27b8708aaafbe3d7f00ec: run 47071202124.
- A later PR synchronize event produced run 47071442407: the lightweight gate succeeded and the full-regression job was skipped because the applicable prior full regression had passed. This confirms the full sweep is not repeated for an update that adds no new SSR-relevant change.
- Draft quick smoke was skipped on run 47071442488 because the PR was Ready for review, as designed.
- Cloudflare Pages Preview deployment for PR head 129e74a584d9a7365e7a9aaf72f9000833445c48 (deployment 74cbea52-dc5d-4dab-85ba-481c7fdfe933) was skipped with is_skipped=true and skip_reason=path_config.
- The next documentation-only synchronize update is being used to verify that Blog/Studio and SSR heavy jobs are skipped while their lightweight gates remain successful.

## Acceptance and limitations

- Code changes retain the same comprehensive tests/build and full SSR/SEO coverage; no tests or route coverage are removed.
- Suppression requires evidence of a prior run for the exact latest relevant code commit and same PR. If evidence cannot be established, the gate runs validation.
- Exact-head workflow evidence is pending the PR's first run on this configuration.

---

# Final CI correction and release evidence — 2026-11-29

- The full SSR/SEO workflow previously timed out when the current PR head was documentation-only and Cloudflare correctly skipped a new Preview deployment.
- `.github/workflows/ssr-seo-regression.yml` now resolves the latest runtime-bearing ancestor using the checked-out commit history. It waits for the Cloudflare Pages check on that runtime-bearing SHA, while the regression scripts execute from the current exact PR checkout.
- Exact PR head `b61f746afacf1ec6179f87c22faffc68daf55436`: Blog/Studio validation run `46244767165` success; full SSR/SEO regression run `46244767156` success. The regression selected runtime source `5a715ea96abcebc39af1ffb6fc52a617c59a59b2` and Preview `https://caff3dff.florial.pages.dev`.
- PR #559 merged to Production as `90bcdec0126f7d64d8594c1df848c9f567cafb3d`; Pages deployment `1918801c-fb73-4be3-9c41-25f33329ee90` succeeded.
- This correction avoids unnecessary Pages deployments for documentation-only commits and prevents false CI failures; it does not weaken the runtime-bearing deployment check.

---

# GitHub Actions CI consolidation — 2026-11-28

## Scope and baseline

This change reduces duplicate GitHub Actions runs and notification volume without suppressing failures or weakening the main validation suite.

- Working branch: `develop`
- Integration PR: #559 (Draft; not merged)
- Production branch: `main` — unchanged
- Baseline commit before CI changes: `9354efcc14f33a0c746324869cf109fa24e55fe8`

On the baseline PR commit, GitHub Actions created 12 workflow runs. One completed successfully and 11 failed. The main Blog and Studio validation run `46124032979` reported 610/617 passing tests (7 failures). The full SSR/SEO regression run `46124145409` failed because the blog-article raw HTTP check received the SPA shell instead of the expected server-rendered article marker. These are real validation failures and are not being hidden by this consolidation.

## Implemented workflow policy

### Automatic PR / Production validation

1. `blog-studio.yml` remains the comprehensive application validation: type-check, lint, all website tests, website build, migration syntax/dry-run and Sanity Studio type-check/build. Its PR trigger no longer runs for metadata-only `edited` events and now ignores Markdown-only changes (`**/*.md`) on PR and push. Any code/config/workflow change still triggers it; a mixed code + Markdown change still triggers it.
2. `ssr-seo-regression.yml` remains the single automatic raw-HTTP SSR/SEO suite. Its runner `scripts/smoke-ssr-regression.mjs` already covers homepage, services directory/details, blog index/articles, plant catalogue/products, equipment catalogue/products, contacts, header seed, About and SEO surface in BG/RU/EN.
3. Both main PR validation workflows use concurrency groups that cancel superseded runs for the same Pull Request. Push-to-main and manual runs are not cancelled by this policy.
4. `validate-d1-migration.yml` runs automatically only when `docs/migrations/**` or `tests/*migration*.test.py` changes, or when manually dispatched. The workflow YAML itself is deliberately excluded from the path list: GitHub evaluates PR path filters against the complete PR diff, so including the workflow file would rerun D1 validation on every subsequent PR synchronization until merge. Workflow-definition changes can be checked with manual `workflow_dispatch`. It runs the five SQLite migration regression scripts directly with Python; duplicate npm install, lint, website build and esbuild checks were removed because the main validation workflow already covers the application build and type checks.

### Manual focused diagnostics

The following focused workflows remain in the repository and retain `workflow_dispatch`, but no longer start automatically on every PR or main push:

- `sanity-studio.yml` (Studio validation; the comprehensive Blog and Studio workflow already builds Studio)
- `about-ssr-smoke.yml`
- `homepage-ssr-smoke.yml`
- `blog-index-ssr-smoke.yml`
- `blog-articles-ssr-smoke.yml`
- `service-detail-ssr-smoke.yml`
- `services-directory-ssr-smoke.yml`
- `plant-catalog-ssr-smoke.yml`
- `equipment-product-ssr-smoke.yml`
- `equipment-catalog-ssr-smoke.yml`
- `equipment-ssr-preview-smoke.yml`

Their checks are represented in the full SSR/SEO regression suite. Manual workflows remain available when an engineer needs an isolated diagnosis. The production Studio deployment workflow `deploy-sanity-studio.yml` is unchanged.

## Verification status

- Workflow source changes are committed on `develop` / Draft PR #559. A follow-up refinement at commit `0fa98715adb0beb9abe582c7da7a574337fc9b24` also makes the comprehensive app workflow skip Markdown-only changes, preventing documentation-only commits from generating another full validation email. Production branch `main` was not changed.
- Post-change exact commit: `900eab9fc38a199e00f764686bbdcc5905cd71b2`.
- Post-change automatic runs: 3 (down from 12 on baseline commit `9354efcc14f33a0c746324869cf109fa24e55fe8`):
  - Blog and Studio validation `46126385821` — **failure**.
  - Full SSR/SEO regression `46126385836` — **failure**.
  - D1 migration validation `46126385819` — **success**. This run was expected because the D1 workflow file itself changed in this commit; subsequent ordinary site-only changes should not match its migration path filter.
- The application validation log contains seven failing tests: three About SSR seed/middleware assertions, two content-route performance/product-CDN assertions, one product-detail cache assertion, and one Sanity client/tagging assertion. Several assertions expect old source fragments after refactors; each must be reconciled with the current implementation before changing either code or test expectations. No test was skipped or suppressed by the CI consolidation.
- The full SSR/SEO workflow resolved the exact successful Pages Preview deployment `https://ef0dd56a.florial.pages.dev` for commit `900eab9fc38a199e00f764686bbdcc5905cd71b2`. The deployment stages (queue, initialize, clone, build, deploy) all reported success. However, the homepage raw-HTTP smoke made 24 attempts and received HTTP 200 without `data-florial-ssr-homepage="v1"`; the suite stopped at homepage and did not reach services or blog checks.
- Therefore the earlier baseline blog-article SSR failure is **not yet revalidated** by this run. The new homepage SSR failure is a separate open issue.
- The baseline commit had 12 runs: 1 success and 11 failures. The post-consolidation commit had 3 runs: 1 success and 2 failures. This confirms fewer workflow runs, not a passing CI.
- No merge to `main`, Production deployment, Cloudflare settings/secrets change, Sanity write, D1 migration/data write, or DNS change was performed. The Preview deployment is a normal branch preview and is not Production.

## Follow-up actions

1. Reconcile the seven failing assertions against the current source and determine which tests are stale versus which implementation contracts are broken. Do not weaken or remove coverage merely to make CI green.
2. Investigate why the exact successful Preview deployment returned the homepage without its SSR marker; then rerun the full SSR/SEO suite and confirm the blog article route is reached.
3. Verify on a later ordinary site-only commit that D1 migration validation is skipped, and verify on a later migration-path commit that it runs.
4. Keep PR #559 Draft and do not merge or deploy Production without the owner's explicit release approval.

## Acceptance criteria

- A normal code PR runs one comprehensive application validation and, for SSR/content/runtime changes, one full SSR/SEO regression.
- A new commit on the same PR cancels its superseded in-progress PR validation runs.
- D1 migration tests run only for migration SQL/test changes or manual dispatch.
- Individual route smoke workflows remain manually runnable.
- Production push validation and Studio deployment remain protected and are not cancelled by PR concurrency.


---

## 2026-11-30 addendum — two-tier SSR/SEO validation

The follow-up two-tier policy is implemented on develop and supersedes the earlier single-full-regression-per-PR trigger policy above:

- Draft PR commits run the representative quick smoke from `scripts/smoke-quick-ssr.mjs` via `.github/workflows/ssr-quick-smoke.yml`.
- Ready PRs, subsequent Ready-PR commits, relevant Production pushes and manual dispatch retain the full dynamic suite via `.github/workflows/ssr-seo-regression.yml`.
- Full route coverage is preserved. The quick smoke discovers one published plant product, equipment product, service and article from SSR index HTML and makes no direct Sanity inventory queries.
- The quick workflow waits for the exact Preview deployment associated with the latest runtime-bearing ancestor. Missing/failed deployment is a hard failure.
- Exact workflow validation is pending; implementation and acceptance sequence are documented in [GITHUB_ACTIONS_TWO_TIER_SSR_2026-11-30.md](GITHUB_ACTIONS_TWO_TIER_SSR_2026-11-30.md).
