# Rain Bird brand article — draft editorial update

Date: 2026-12-03  
Sanity project/dataset: `bxvcy0qs` / `production`  
Document: `drafts.4e042cc2-5eb8-4d33-8b7f-3e220c1c3cea`  
Draft slug: `rain-bird-istoriya-na-markata`  
Status: published to Production Sanity and verified live on florial-bg.com.

## Scope

- Reworked the owner's existing Rain Bird brand article draft in place.
- Preserved the document ID and original cover asset: `image-19176d8a2677114c677c11b48fdb8f466bed801d-1280x853-png`.
- Set the Bulgarian root title and a unique Bulgarian slug.
- Completed all three `translations.bg / ru / en` objects: title, short description, 32 Portable Text blocks, cover ALT, SEO title and SEO description.
- Applied the Humanizer editorial rules: removed repetitive promotional claims, varied sentence rhythm, retained supported facts and avoided unsupported specifications or guarantees.
- Kept the new article focused on Rain Bird's history, philosophy and product families. An existing published article at `rain-bird-oborudvane` already covers equipment selection and product kits, so the new draft avoids reproducing that guide.

## Content and internal links

Each locale has 32 Portable Text blocks:
- Rain Bird's origins in 1933 and the first horizontal-action impact sprinkler;
- The Intelligent Use of Water™ philosophy;
- the manufacturer's published product and patent figures;
- controllers, solenoid valves, sprinklers/nozzles and drip irrigation;
- equipment selection considerations;
- Florial's design, installation and sprinkler service links.

Each locale includes four existing category image blocks and four category links:
- Controllers: `/category/controllers`, category `587a2ee3-8152-4193-bff1-dfd3838f12c5`, asset `image-96fb45bd932636c49078e5240b3d9326679f9e36-1254x1254-png`.
- Valves: `/category/klapani`, category `65742b44-11c2-43ae-9551-e91eb675dc93`, asset `image-617cbabe98b2806578a9cb370ed3921afa5384d9-767x618-png`.
- Sprinklers: `/category/sprinklers`, category `de7ecefe-0a25-41ed-8146-ce475efb2378`, asset `image-03d8e1d6d7213a385e65c0cdebb61f722b040e43-691x774-png`.
- Drip irrigation: `/category/kapkovo-napoyavane`, category `e577ef6b-d164-488f-b2f0-29ff7e8e7e9b`, asset `image-048aeb8ad4cb9c4afcc493e7c7742945b8de793c-1037x1024-png`.

Each locale ends with three links to verified active services:
- Design: `/services/proektirane-sistemi-avtomatichno-napoyavane-nesebar`, service `ddb0b366-4198-4049-b947-680df47f8c6b`.
- Installation: `/services/montaj-avtomatichni-polivni-sistemi-nesebar`, service `7ead4133-8f63-4381-bafe-493499fff5b8`.
- Sprinkler installation/repair/replacement: `/services/montazh-podmyana-remont-razpruskvachi-nesebar`, service `8a4ec08b-e064-4d85-8d97-52837afe6d6f`.

All four category routes and all three service routes were checked in Sanity Production. The three services have `isActive=true`.

## Fact checking

The following Rain Bird company facts were checked against official manufacturer sources:
- Founded in 1933; first horizontal-action impact sprinkler and its early patent history.
- More than 4,000 products, presence in more than 130 countries and more than 450 patents.
- The Intelligent Use of Water™ as the company's guiding philosophy.

Official sources:
- https://www.rainbird.com/corporate/rain-bird-how-your-future-grows
- https://www.rainbird.com/corporate/press-releases/rain-birdr-corporation-celebrates-90-years-pioneering-irrigation

## Backup and verification

- Full pre-edit Sanity snapshot: `docs/backups/sanity/2026-12-03-rain-bird-brand-article-before-edit.json`.
- Backup commit on `develop`: `1d0f133c16e51bade9a03b857f58b19087000d18`; file was read back from GitHub and the original draft ID/revision were present.
- Sanity writes used revision guards. The cover asset and document ID were preserved.
- Final Sanity read-back confirms 32 blocks and four category images in each locale, localized image ALT fields, four category links and three active service links in each locale.
- Sanity validation status: valid. The validator reports `complete=false` because custom slug `isUnique` callbacks are not executed by this validation tool; built-in validation and slug uniqueness checks ran.
- Publication approved by the owner on 2026-12-03. The Sanity draft was published, then the required blog visibility fields were set to `isPublished=true` and `publishedAt=2026-12-03T00:00:00.000Z`, and the resulting revision was published with an optimistic revision guard.
- Final Sanity published-perspective read-back confirms published document ID `4e042cc2-5eb8-4d33-8b7f-3e220c1c3cea`, `isPublished=true`, `publishedAt` set, and 32 text blocks + 4 category images in each BG/RU/EN locale. No draft remains.
- Live Production verification (Firecrawl fresh fetch, `maxAge=0`): article route returned HTTP 200 in BG, RU (`?lang=ru`) and EN (`?lang=en`); language and localized title/description metadata matched each locale; `robots=index, follow`; the original cover and all four category images rendered; category links and three service links were present.
- Live blog index returned HTTP 200 and listed the new article; it reports 20 publications after the addition.
- The three service URLs all returned HTTP 200. Sanity's published lookup by the exact sprinkler-service slug returned only two matching documents, while the live sprinkler-service URL resolves with the expected title/content. Treat the Sanity lookup discrepancy as an unresolved data-query mismatch; do not claim that all three exact service IDs were confirmed published.
- No application code, schema, Cloudflare configuration, D1 data, Resend configuration or Cloudflare Pages deployment was changed. The content became live through Sanity publication alone.
