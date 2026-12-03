# Drip irrigation for shrubs and hedges — published to Production (2026-12-03)

## Result

Prepared the existing owner-created Sanity draft as a complete three-language Florial blog article, then published it after explicit owner approval. Production publication and public routes were verified.

- Sanity project: `bxvcy0qs`
- Dataset: `production`
- Document ID: `drafts.043bf436-207e-4d0c-b1f1-492ab00ad3e5`
- Slug: `kapkovo-napoyavane-hrasti-zhivi-ogradi-maslini-palmi`
- BG title: `Капково напояване за храсти, жив плет, маслини и палми`
- RU title: `Капельный полив кустарников, живых изгородей, олив и пальм`
- EN title: `Drip irrigation for shrubs, hedges, olives and palms`
- Published status: `isPublished=true`, `publishedAt=2026-12-03T00:00:00.000Z`

## Content and localization

- Reworked the original Russian source into a practical article about drip irrigation for hedges, shrubs, flower beds, olives and palms.
- Prepared full Bulgarian, Russian and English versions, including title, short description, SEO title, SEO description, cover ALT and body.
- Each locale has 35 Portable Text blocks, including four category/product-group images and 17 link annotations.
- Retained the owner's original cover asset: `image-71d517c35f0125533295e4e607b8460f4b3424ee-1200x896-jpg`.
- Added internal category links for drip irrigation, Rain Bird dripline, fittings, filters and pressure regulators. RU/EN internal links preserve locale with `?lang=ru` / `?lang=en`.
- Added links to the existing Florial services for automated drip irrigation, irrigation design and automatic irrigation installation. All category and service destination URLs were freshly fetched and returned HTTP 200.
- Added official Rain Bird links to the XFD product page, XFS Copper Shield product page and XF design/installation/maintenance guide.

## Technical editorial corrections

The original draft contained claims that were too broad to publish as general specifications. The rewrite:
- Removed the unqualified statement that a line provides uniform irrigation up to 50 m. Maximum lateral length depends on emitter flow, spacing, inlet pressure, elevation and system layout; Rain Bird publishes model-specific tables.
- Removed the unsupported general service-life claim of 20–30 years.
- Clearly distinguishes XFD as an on-surface dripline and XFS/XFS-CV as products for subsurface applications.
- Attributes 120-mesh filtration and the approximately 0.58–4.1/4.14 bar operating range to the relevant Rain Bird XF product families, rather than presenting them as universal settings for all drip systems.
- Explains that hedge layout may use one or two lines depending on planting width and density; it does not prescribe two lines for every hedge.
- Replaces the blanket claim that southern Bulgaria normally needs no winterization with manufacturer-guided preparation for freezing conditions. It cautions against arbitrary compressed-air pressure.

Manufacturer sources:
- XFD: https://www.rainbird.com/products/xfd-surface-dripline
- XFS: https://www.rainbird.com/products/xfs-subsurface-dripline-copper-shieldtm-technology
- XF design / installation / maintenance guide: https://www.rainbird.com/sites/default/files/media/documents/2022-02/d40024c-xf-series-dripline-design-installation-and-maintenance-guide-011022.pdf

## Verification

- Draft was read back from Sanity after editing.
- 35 body blocks and four image blocks were confirmed in each locale.
- All 17 link annotations per locale were read back; internal BG/RU/EN links point to the corresponding locale.
- The new slug was checked for collision before editing; no matching document existed.
- Sanity document validation returned `valid`. The validator reported `complete=false` because custom validation callbacks (including the custom slug uniqueness callback) were not executed. Its built-in slug uniqueness check did run.
- Sanity published-perspective readback confirmed `isPublished=true`, the publication timestamp and all three localized titles.
- Live Production BG/RU/EN article routes all returned HTTP 200 with localized content and `robots=index, follow`.
- The public blog index returned HTTP 200, displayed 21 publications and included the new article card linking to the BG route.
- The validator remains incomplete for custom callbacks; built-in slug uniqueness validation ran, and the slug was separately checked for collisions before publication.

## Backup and rollback

Pre-edit draft snapshot:
`docs/backups/sanity/2026-12-03-drip-irrigation-shrubs-article-before-edit.json`

Backup commit: `488cd7258fcac91a7f5d5b8dea21665d40d967c5`.

The original cover asset was retained. The draft body/localization fields were rewritten; rollback can restore the pre-edit `title`, `slug`, `tags` and `translations.bg` values from the backup, and remove the newly created RU/EN translation objects. The edited draft was published as the same document ID without changing the original cover asset.

## Systems unchanged

No application code, Sanity schema, Cloudflare Pages, Cloudflare D1, Resend, DNS or Production deployment was changed. Publication was completed only after the owner's explicit approval.


## Publication and Production verification (2026-12-03)

- Owner explicitly authorized publication in the follow-up conversation.
- Before publishing, the draft was re-read and its revision was guarded during the final metadata patch and publish operation. The final draft was set to `isPublished=true` and `publishedAt=2026-12-03T00:00:00.000Z`.
- Sanity publish operation succeeded: draft ID `drafts.043bf436-207e-4d0c-b1f1-492ab00ad3e5` became published ID `043bf436-207e-4d0c-b1f1-492ab00ad3e5`.
- Published-perspective readback confirms `isPublished=true`, the expected slug, timestamp and localized BG/RU/EN titles.
- Live Production page fetches (fresh fetch, not cached) returned HTTP 200 for:
  - BG: `https://florial-bg.com/blog/kapkovo-napoyavane-hrasti-zhivi-ogradi-maslini-palmi`
  - RU: `https://florial-bg.com/blog/kapkovo-napoyavane-hrasti-zhivi-ogradi-maslini-palmi?lang=ru`
  - EN: `https://florial-bg.com/blog/kapkovo-napoyavane-hrasti-zhivi-ogradi-maslini-palmi?lang=en`
- Each locale returned its expected language, localized SEO/Open Graph metadata, article content and `robots=index, follow`.
- The public `/blog` index returned HTTP 200, displayed 21 publications and included the new article card linking to the BG article route.
- No code deployment was required: the article is Sanity-managed content. No Cloudflare Pages deployment, Sanity schema change, D1, Resend, DNS or configuration change was made.
- The schema validator reported `valid` but `complete=false`; custom validation callbacks were skipped. Built-in slug uniqueness validation ran, and a separate slug collision query was completed before editing. This limitation is retained in the release record.
