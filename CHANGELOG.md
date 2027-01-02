## 2027-01-01 — Read-only blog SEO length reconciliation

- Queried the live Sanity Production published perspective for all 21 blog documents and measured the actual renderer fields `translations.*.seoTitle` and `translations.*.seoDescription` used by `src/lib/blog.ts` (main).
- Screening result: 11 localized descriptions exceed 160 characters and two localized titles exceed 60 characters. Description candidates: `kak-raboti-avtomatichnata-polivna-sistema` (BG 197 / RU 198 / EN 207), `kapkovo-napoyavane-hrasti-zhivi-ogradi-maslini-palmi` (BG 164), `maslina-sredizemnomorie` (EN 165), `nov-vnos-palmi-2025` (BG 198 / RU 179 / EN 212), `polivane-na-treva-razprskvachi-dyuzhi` (EN 168), `rain-bird-istoriya-na-markata` (BG 163 / EN 168).
- Title candidates: `avtomatika-za-polivane-rain-bird-kontroleri` (EN 63) and `polivane-na-treva-razprskvachi-dyuzhi` (BG 64).
- Character limits are screening guidelines, not a prediction of Google snippet truncation; pixel width and search intent need editorial review. No Sanity writes were made. Any text changes require a separate exact-scope owner approval and verified pre-change backups.

## 2027-01-01 — PR #603 integrated; published blog editorial scope closed

- PR [#603](https://github.com/omaraandrey-dev/florial/pull/603) was merged into `main` using a merge commit: `690825c020ee206ffcd2e1485e5237a123f5a95d`.
- The PR records the approved Sanity Production publication of `blogPost-etapi-landshaften-proekt-nesebar` (slug `etapi-landshaften-proekt-nesebar`), its verified backup, unified contacts, shared BG/RU/EN inline image and outstanding public-render QA limitation.
- The final 2027-01-01 editorial control pass is also complete: the 21 published Sanity Production blog articles have been reconciled; the last approved corrections for `kiparis-totem`, `rozi-sympathy` and `landshaften-proekt-nesebar` are published and backed up. Details and exact revisions are in the adjacent 2027-01-01 entry below.
- `OPEN_QUESTIONS.md` is now reconciled: the three long-article comparisons are closed. SEO title/description length tuning and public rendered-page/cache-visible QA remain separate follow-ups.
- This is a documentation-only integration. No frontend code, Sanity schema/data, D1, Cloudflare settings/secrets, DNS or Production deployment was changed by PR #603.
- The remaining documentation reconciliation was integrated through PR [#604](https://github.com/omaraandrey-dev/florial/pull/604) (`29994ec26921c9ebbef918d12755559ad86c54b6`); the subsequent read-only SEO length audit was integrated through PR [#605](https://github.com/omaraandrey-dev/florial/pull/605) (`6ac7a052180eb4429ea794ec7ba1af5ea398729d`). `main` and `develop` were fast-forward synchronized after each integration.

## 2026-12-30 — Article 3 landscape-project editorial update published

- Updated and published Sanity Production document `blogPost-etapi-landshaften-proekt-nesebar` (slug `etapi-landshaften-proekt-nesebar`); final published revision: `AfAWD4LX6orDJ3ln98lKCY`.
- Rewrote the Bulgarian article and aligned/enriched Russian and English with the same technical coverage: concept sketch, master plan, setting-out plan, planting plan/dendroplan, plant schedule, 3D visualisation, site measurement, functional zoning, plant placement, cost documentation and implementation.
- Removed the obsolete Khan Krum / Janet address. Unified contact details across BG/RU/EN: +359 876 777 902 and omaraandrey@gmail.com.
- Reused the Bulgarian inline sketch image in the RU and EN versions: `image-ca422dbbb9682c5e464b7d42b2ff10f567a5b394-640x468-jpg`; localized ALT text retained. Existing cover image, slug, SEO fields and service CTA links were preserved.
- Created and verified a complete pre-change snapshot in GitHub branch `backup/blog-etapi-landshaften-proekt-nesebar-2026-12-30`, file `docs/backups/sanity/2026-12-30-blog-etapi-landshaften-proekt-nesebar-before-edit.json` (backup commit `dfba4825586b99bc06d3442fd8d9ed2d13b3601d`).
- Published readback verified the unchanged slug, all three localized titles, three matching inline image references, three copies of the phone and email, and absence of the old address and old 179×131 image. No frontend, schema, API, D1, Cloudflare configuration, DNS or secrets were changed.
- Public rendered-page/browser QA and cache-visible verification remain pending; no claim is made about visual rendering.

## 2027-01-01 — Blog editorial control pass: three final corrections published

- Completed the final read-only reconciliation of the three remaining findings across published Sanity Production articles. All writes below were explicitly approved by the owner.
- **`blogPost-kiparis-totem`** (`kiparis-totem`): localized remaining BG references to “Кипарис Тотем”; corrected the BG care/benefits headings; corrected the Russian typo “Сортът” to “Сорт”; removed three unrelated BG blocks (`brt`, `buj`, `bum`). The previously confirmed garden-centre address block was preserved exactly. BG body count changed from 47 to 44 only because those three blocks were removed; RU/EN counts remain 33.
- **`blogPost-rozi-sympathy`** (`rozi-sympathy`): corrected the actual renderer fields `translations.bg.coverAlt`, `translations.ru.coverAlt`, `translations.en.coverAlt` to “Продажба на рози от сорта Sympathie”, “Продажа розы сорта Sympathie” and “Sympathie Climbing Roses”. The existing cover asset and all body content were preserved (16 body items per locale).
- **`blogPost-landshaften-proekt-nesebar`** (`landshaften-proekt-nesebar`): added two matching internal links to the existing RU and EN CTA blocks. “ландшафтный дизайн” / “landscape design” links to `/services/landshaften-dizain`; “озеленение садов” / “garden landscaping” links to `/services/ozelenyavane`. BG CTA links were unchanged; body counts remain 46/36/36 (BG/RU/EN).
- Full pre-change raw JSON backups for all three documents were created from the exact source revisions and re-read with byte-for-byte content equality:
  - `backups/sanity/2027-01-01-blogPost-kiparis-totem.json` on `backup/sanity/2027-01-01-blogPost-kiparis-totem` (source revision `lteIC3OhwOVWTrtfoxYeTQ`).
  - `backups/sanity/2027-01-01-blogPost-rozi-sympathy.json` on `backup/sanity/2027-01-01-blogPost-rozi-sympathy` (source revision `AfAWD4LX6orDJ3ln9BiHUu`).
  - `backups/sanity/2027-01-01-blogPost-landshaften-proekt-nesebar.json` on `backup/sanity/2027-01-01-blogPost-landshaften-proekt-nesebar` (source revision `lteIC3OhwOVWTrtforjJWy`).
- Drafts were created with optimistic revision guards, inspected before publication, then all three were published. Fresh Sanity Production raw readback confirmed the exact approved content, unchanged slugs and cover asset references, and no remaining drafts for these IDs. Published revision returned by the readback: `AfAWD4LX6orDJ3ln9Bxple`.
- No Sanity schema, frontend code, D1, Cloudflare settings/secrets, DNS or cache purge was changed. Public rendered-page/cache-visible QA was not performed; the public content cache may delay display.
- No merge/PR to `main` and no Production code deployment.

## 2027-01-01 — Blog article `prodavane-traven-chim` editorial corrections published

- Updated the existing Sanity Production blog document `blogPost-prodavane-traven-chim` (`prodavane-traven-chim`) after explicit owner approval.
- Corrected only two Bulgarian H2 labels for terminology consistency:
  - `bg-22`: “Доставка и полагане на рулонния тревен чим”.
  - `bg-45`: “Какво влияе върху цената на рулонния тревен чим?”
- Added `cover.altRu` = “Рулонный газон в Несебре” and `cover.altEn` = “Rolled turf lawn in Nessebar” to the raw Sanity cover object. A later renderer audit confirmed that `src/lib/blog.ts` reads `translations.*.coverAlt` for the displayed cover ALT; those three localized `coverAlt` fields were already populated and were left unchanged. The added `cover.altRu/altEn` values are not consumed by the current blog renderer.
- Preserved all other fields and content, including the BG cover ALT, all 66 body blocks in each BG/RU/EN locale, the cover image asset, slug, prices, internal links, inline image assets/ALT and published date. Pre-publish comparison confirmed that only the two approved BG body blocks and the two cover ALT fields differed from the backup.
- Complete pre-change raw Sanity document backup (source revision `4wsk3P4LWpbmPrrSds85Io`) was saved and re-read/verified in GitHub branch `backup/blog-prodavane-traven-chim-2027-01-01`, file `backups/sanity/2027-01-01-blogPost-prodavane-traven-chim.json`.
- Sanity draft was created from the verified published revision, checked against the backup, and published with revision guard. Published revision: `DCiK9rM0OwzwUCtJKMMPJm`. Fresh Production readback confirmed `isPublished: true`, unchanged slug and cover asset, exact four approved values, and 66 body blocks per locale.
- No Sanity schema, frontend code, API, D1, Cloudflare setting/secret, DNS or cache purge was changed. Public rendered-page visibility was not checked; the public content cache may delay display.
- Documentation-only record on `develop`; no merge/PR to `main` and no Production code deployment.

## 2027-01-01 — Sympathie rose blog article corrected and published

- Updated and published Sanity Production document `blogPost-rozi-sympathy` (slug `rozi-sympathy`; URL `/blog/rozi-sympathy`) in BG/RU/EN.
- Owner confirmed the cultivar is the red Sympathie rose and the price of **12.50 EUR** is current. Updated all three localized bodies to describe the red flowers only; retained the confirmed price in all locales.
- Removed three unrelated irrigation/misting link blocks from the Bulgarian body. Removed the unsupported “limited quantities” urgency claim from BG/RU/EN because stock status was not separately confirmed.
- Standardized cultivar spelling to `Sympathie` in titles, SEO titles and relevant body/image ALT text. Rewrote BG/RU/EN SEO descriptions and short descriptions so they accurately describe a red climbing rose and its use on arches, pergolas, walls and fences, without promising care advice that the article does not contain.
- The raw cover object already had `cover.altRu` and `cover.altEn`; a later renderer audit confirmed that displayed blog-cover ALT comes from `translations.*.coverAlt` in `src/lib/blog.ts`. The three `translations.*.coverAlt` values were subsequently corrected to use the exact cultivar spelling `Sympathie` (see the 2027-01-01 control-pass entry below). Each localized article body retains its own two inline images with locale-specific ALT; no unnecessary `altRu`/`altEn` fields were added to those body image objects.
- Preserved the public slug, cover and inline image assets, valid rose-category and planting-service links, and all unrelated body content.
- Created and re-read the complete pre-change Sanity JSON backup at `backups/sanity/2027-01-01-blogPost-rozi-sympathy.json` on branch `backup/blog-rozi-sympathy-2027-01-01`. Source published revision: `rOW11EP0h6V5YhExSRTKve`.
- Published revision: `AfAWD4LX6orDJ3ln9BiHUu`. Fresh Sanity Production `published` readback confirmed `isPublished: true`, unchanged slug, 16 body items per locale, corrected red-colour copy and price, removal of the three unrelated BG blocks and unsupported stock claims, and populated BG/RU/EN cover ALT.
- No frontend, schema, API, D1, Cloudflare settings/secrets, DNS, cache purge or Production deployment was changed. Public rendered-page/cache-visible QA was not performed.

## 2027-01-01 — Detailed garden landscape-project article audited (read-only)

- Audited published Sanity Production document `52238416-ea46-4ba0-aa25-31c8b46ed6b8`, slug `podroben-landshaften-proekt-gradina`, published revision `AfAWD4LX6orDJ3ln98Erxo`.
- Reviewed BG/RU/EN title, short description, SEO title/description, cover ALT, all Portable Text blocks, image captions/ALT, headings and internal-link annotations.
- All three locales contain 42 body items (26 text blocks and 16 inline images), six H2 sections, and four identical internal links. All 16 inline images have BG/RU/EN ALT values; localized cover ALT and SEO fields are populated. SEO descriptions are 110/110/122 characters (BG/RU/EN), within the 160-character guideline.
- The article consistently distinguishes 38 planting positions on the planting plan from 32 plant species in the plant schedule. The three localized bodies cover the same project scope: site/master plan, setting-out drawing, planting plan and plant schedule, selected-area visualisations, irrigation drawings, installation guidance and project-to-implementation caveat.
- All four internal destinations were verified as published Sanity documents: the landscape-design service and three related blog articles. No broken destination was found in the Sanity published inventory.
- Editorial finding requiring owner review before any content change: BG `модулната баня` is translated as RU `модульной ванной` and EN `modular bathroom`. The RU phrase is unnatural and may misidentify the site facility; the intended object should be confirmed from the source plan before proposing exact RU/EN replacements. No other clear translation or content defect was established in this read-only pass.
- No Sanity write or backup was performed because no change was authorized; no frontend, schema, D1, Cloudflare, DNS, cache or deployment change was made. Public rendered-page/cache-visible QA was not performed.

## 2027-01-01 — Palm and landscape-project blog editorial read-back completed

- Re-read published Sanity Production documents `blogPost-nov-vnos-palmi-2025` (slug `nov-vnos-palmi-2025`, revision `LtPyN36JxI5SIUpVnhe2RC`) and `blogPost-etapi-landshaften-proekt-nesebar` (slug `etapi-landshaften-proekt-nesebar`, revision `AfAWD4LX6orDJ3ln98lKCY`).
- Palm article: confirmed 53 Portable Text blocks, six inline images and 16 internal-link annotations in each locale; all six images have BG/RU/EN ALT values and all localized cover ALT / title / SEO fields are present. Linked categories, blog articles and planting service were checked in their respective Sanity datasets. No content write was made.
- Landscape-project stages article: confirmed 62 Portable Text blocks, one inline image with locale-specific ALT and two internal links in each locale; localized cover ALT, title, SEO title, description and short description are present. Both linked service documents were confirmed active. No content write was made.
- Palm SEO descriptions are 198/179/212 characters (BG/RU/EN), exceeding the 160-character guideline. This remains a separate non-critical SEO-length follow-up; no SEO fields were changed.
- These read-only checks close the three long-form editorial comparisons previously listed in `docs/AI/OPEN_QUESTIONS.md`; the owner had already confirmed the other two articles as reviewed during this sequence.
- No frontend, Sanity schema, D1, Cloudflare settings/secrets, DNS, cache purge or Production deployment was changed.

## 2027-01-01 — Olive blog article Bulgarian wording corrected and published

- Updated and published only one localized Portable Text span in Sanity Production document `blogPost-maslina-sredizemnomorie` (slug `maslina-sredizemnomorie`; URL `/blog/maslina-sredizemnomorie`).
- In Bulgarian body block `bg-053`, changed the linked phrase from `ландшафтно проектиране и проектиране на градини` to `ландшафтно проектиране и планиране на градини`.
- Preserved the link annotation and destination `/services/landshaften-dizain`, all other spans in the block, and all RU/EN content.
- Created and re-read the complete pre-change Sanity JSON backup: `docs/backups/sanity/2027-01-01-blog-maslina-sredizemnomorie-before-edit.json` on branch `backup/blog-maslina-sredizemnomorie-2027-01-01`. Backup contains root metadata and all 79 body blocks for BG/RU/EN. Source revision: `LtPyN36JxI5SIUpVnhPu66`.
- Published revision: `DCiK9rM0OwzwUCtJKMKlm2`. Fresh Sanity Production `published` readback confirmed the exact corrected phrase, preserved link annotation, unchanged slug, published state and 79 body blocks in each locale.
- No frontend, schema, D1, Cloudflare settings/secrets, DNS, cache purge or other Sanity documents were changed.

## 2027-01-01 — Rolled turf blog article corrections published

- Updated and published Sanity Production document `blogPost-kupete-travna-plosht` (slug `kupete-travna-plosht`) in the approved limited scope.
- Bulgarian article title changed to `Купете качествен рулонен тревен чим в Слънчев бряг` in both the document title and BG translation title.
- Corrected the Russian sentence in the delivery/handling section (`ru-038`) to: `Дёрн остаётся живым материалом: его не следует надолго оставлять свёрнутым на солнце, где он может перегреваться.`
- Owner confirmed the engineering source requirement of 3.5 bar at 3 m³/h, rolled-turf dimensions/weight/pallet specifications, and overnight delivery schedule. Existing published article data was retained; no unsupported values were introduced.
- Created and re-read the full pre-change JSON backup at `docs/backups/sanity/2027-01-01-blog-kupete-travna-plosht-before-edit.json` on branch `backup/blog-kupete-travna-plosht-2027-01-01`; source published revision `4wsk3P4LWpbmPrrSdsLAZ6`.
- Published revision: `AfAWD4LX6orDJ3ln9BbAF6`. Fresh Sanity Production readback confirmed title and Russian correction; confirmed `isPublished: true`, unchanged slug, 76 body blocks per locale, five images per locale, and preserved cover asset/ALT.
- No frontend, schema, API, D1, Cloudflare, DNS, secret or cache changes. Public page rendering/cache-visible content was not separately verified.

## 2027-01-01 — Cypress Totem blog article corrected and published

- Updated and published Sanity Production document `blogPost-kiparis-totem` (slug `kiparis-totem`; URL `/blog/kiparis-totem`) in BG/RU/EN.
- Removed the unsupported 30 m mature-height claim from all three locales and replaced it with cultivar-specific wording that explains mature height varies by growing conditions and the individual specimen.
- Corrected BG moisture from “high” to moderate, consistent with RU/EN and the published generic Cypress plant record.
- Aligned cone-maturation wording across BG/RU/EN to approximately two years.
- Removed the obsolete historical 100 BGN price reference from all three locales.
- Removed the unrelated BG link to the yucca/palm category.
- Preserved the BG garden-centre address block exactly as published; the owner confirmed it is a valid Florial garden-centre address. Preserved contact details, slug, cover, image references, localized image ALT and SEO fields.
- Created and re-read the complete pre-change Sanity JSON backup at `docs/backups/sanity/2027-01-01-blog-kiparis-totem-before-edit.json` on branch `backup/blog-kiparis-totem-2027-01-01`. Source published revision: `dzOtcRORnq12IBirRDrNhn`.
- Published revision: `lteIC3OhwOVWTrtfoxYeTQ`. Fresh Sanity Production published readback confirmed the corrected BG/RU/EN text, removal of obsolete price and irrelevant category link, and preservation of the garden-centre address, image assets and ALT.
- No code, schema, API, D1, Cloudflare settings/secrets, DNS or cache purge was changed. Public page rendering/cache-visible content was not separately verified.

## 2026-12-31 — Irrigation installation blog SEO descriptions shortened and published

- Updated and published only the localized SEO description fields on Sanity Production document `blogPost-etapi-montazh-avtomatichna-polivna-instalatsiya` (slug `etapi-montazh-avtomatichna-polivna-instalatsiya`; URL `/blog/etapi-montazh-avtomatichna-polivna-instalatsiya`).
- Replaced the BG/RU/EN descriptions with approved versions, reducing their lengths from 170/167/178 characters to 156/152/158 characters respectively.
- Preserved the article body, localized titles, SEO titles, short descriptions, slug, cover and all image ALT values, image references, and internal links.
- Created and re-read the complete pre-change Sanity JSON backup in `docs/backups/sanity/2026-12-31-blog-etapi-montazh-avtomatichna-polivna-instalatsiya-before-seo-description.json` on `develop`. Backup source revision: `4wsk3P4LWpbmPrrSds42Sk`.
- Published revision: `AfAWD4LX6orDJ3ln9A9HTS`. A fresh Sanity Production `published` readback confirmed all three exact descriptions and the unchanged slug and cover asset/ALT.
- No frontend, schema, API, D1, Cloudflare settings/secrets, DNS or cache purge was changed. Public page rendering and cache-visible metadata were not separately verified.

## 2026-12-30 — Misting-system blog article corrected and published in BG/RU/EN

- Updated and published Sanity Production blog document `blogPost-sistema-magluvane-terasa-besedka` (slug `sistema-magluvane-terasa-besedka`; URL `/blog/sistema-magluvane-terasa-besedka`).
- Removed the unsupported guaranteed 4–5°C cooling claim and aligned BG/RU/EN wording: the system can provide a noticeable cooling effect, with actual performance depending on temperature, humidity, airflow and installation conditions.
- Preserved the demonstration-system information and confirmed configuration: eight nozzles and a 15 bar pump, plus filter, connecting fittings/hoses and cyclic timer. Clarified that the 220 V outlet and 20–40 litre water container requirements apply to this demonstration configuration.
- Removed the historical BGN 500 price, its price-specific included-scope list and the unconfirmed no-hidden-fees/turnkey statements. Replaced them with an individual-quotation explanation in all three locales.
- Removed the obsolete Han Krum / Janet street address. Preserved the contact phone and email, service-area information, cover and inline images, localized image ALT, slug and existing internal links.
- Created and re-read the complete pre-change JSON backup on branch `backup/blog-misting-article-2026-12-30`: `docs/backups/sanity/2026-12-30-blog-sistema-magluvane-terasa-besedka.json`. Backup source revision: `dzOtcRORnq12IBirRDs426`.
- Sanity draft patch succeeded and the document was published. Published revision: `AfAWD4LX6orDJ3ln98fpmC`. A fresh `published` perspective readback confirmed the BG/RU/EN edits, retained image references and localized cover ALT, preserved internal links, and absence of the old price, cooling claim and address.
- No schema, frontend, API, D1, Cloudflare settings/secrets, DNS or cache purge was changed. Public-page cache expiry / live visual rendering was not separately verified.

## 2026-12-29 — RU/EN SEO keywords completed for sprinkler and solenoid-valve services

- Updated and published two previously identified Sanity Production service documents, limited to the missing localized SEO keyword arrays:
  - Sprinkler installation/replacement/repair/adjustment: `montazh-podmyana-remont-razpruskvachi-nesebar` (`8a4ec08b-e064-4d85-8d97-52837afe6d6f`): added five RU keywords and five EN keywords.
  - Solenoid-valve installation/repair/cleaning/replacement: `montazh-remont-elektromagnitni-klapani` (`d6dd1e83-f504-45a2-83de-974e144669e8`): added five RU keywords and five EN keywords.
- Preserved existing Bulgarian SEO keywords, localized names/descriptions/meta titles/meta descriptions, slugs, content, images, references and all other fields. No schema, frontend, API, D1, Cloudflare setting or secret was changed.
- Created complete pre-change JSON backups and re-read/parsed them successfully in GitHub branch `backup/service-seo-keywords-2026-12-29`:
  - `backups/sanity/2026-12-29-service-montazh-podmyana-remont-razpruskvachi-nesebar.json` (source revision `Cq0WfbdWfPjjye8LFnNjzV`)
  - `backups/sanity/2026-12-29-service-montazh-remont-elektromagnitni-klapani.json` (source revision `qvVg1luYRxJZnxaWi0wVbV`)
- Sanity draft validation reported both documents valid with no markers; validation was incomplete only because custom slug callbacks are not run by this beta validator. Both drafts were published successfully.
- Re-read the Sanity Production published perspective and verified all five RU and five EN keywords on each document, with original BG keyword arrays unchanged.
- No live page smoke or cache purge was performed. Existing service detail cache may delay visible updates for up to its configured 24-hour TTL.
- The two SEO-keyword follow-ups from the earlier 2026-12-29 service localisation audit are now complete. The separate `dostavka-poliv` content gap remains unresolved because no Bulgarian source description exists; no content was invented or added.

## 2026-12-29 — RU/EN localisation audit and completion for remaining service pages

- Audited the 25 published service documents other than the landscape-design page, checking localized names/descriptions, Hero, advantages, process steps, lead forms, SEO keywords, primary/Hero image ALT, gallery ALT and image-bearing content-block ALT against the live Sanity Production documents and the current service-detail projection in `src/lib/routeData/serviceDetails.ts`.
- Created and re-read pre-change JSON backups for all seven services in GitHub branch `backup/service-localisations-2026-12-29`:
  - `backups/sanity/2026-12-29-service-avtomatichno-napoyavane.json`
  - `backups/sanity/2026-12-29-service-zasazhdane-na-lavandula.json`
  - `backups/sanity/2026-12-29-service-zasazhdane-na-iglolistni-rasteniya.json`
  - `backups/sanity/2026-12-29-service-ozelenyavane.json`
  - `backups/sanity/2026-12-29-service-rulonna-treva.json`
  - `backups/sanity/2026-12-29-service-remont-i-poddrazhka.json`
  - `backups/sanity/2026-12-29-service-zasazhdane-na-rasteniya.json`
- Updated and published five Sanity Production documents:
  - `avtomatichno-napoyavane` (`04c7ab3b-1888-41cb-9917-6b9014cd1ac3`): RU/EN lead forms (title, submit label, success message, five fields and placeholders), RU/EN SEO keywords, primary-image and Hero-image ALT.
  - `zasazhdane-na-lavandula` (`4ee02515-24f2-42b7-8fc7-e98d5e75ffcf`): RU/EN ALT for the existing primary image.
  - `zasazhdane-na-iglolistni-rasteniya` (`d978a193-d607-419c-97fb-8906a8e9a3ff`): RU/EN ALT for the one gallery image that lacked localized ALT.
  - `remont-i-poddrazhka` (`f308f26a-b12c-4975-93f5-6089144ceab6`): RU/EN translations for four advantages and four process steps; RU/EN lead forms (title, submit label, success message, five fields and placeholders); RU/EN SEO keywords; primary-image, Hero-image and all five gallery-image ALT values.
  - `zasazhdane-na-rasteniya` (`cfdbf22c-a7d9-480b-b88b-d1529a9389ef`): RU/EN lead forms (title, submit label, success message, five fields and placeholders) and RU/EN ALT for all five image-bearing content blocks.
- Two audited services required no Sanity writes: `ozelenyavane` and `rulonna-treva`. Their image-bearing content blocks already contain RU/EN `translations.imageAlt` values consumed by the current service-detail query/UI; empty `image.altRu/altEn` fields are not missing rendered translations. The conifer service's content block has no image asset, so no ALT was fabricated.
- Preserved Bulgarian source content, descriptions, short descriptions, existing localized text, CTA, slugs, image assets, gallery/content-block keys, references, field names and required flags. No Sanity schema, frontend code, API, D1, Cloudflare setting or secret was changed.
- Post-publication Sanity Production queries verified RU/EN descriptions, Hero, advantages/steps where present, all five translated form fields for each updated form, SEO keywords added, and RU/EN ALT for every existing image in the approved scope. Stable root/source fields and image asset references for updated documents were compared against the pre-change backups and remained unchanged.
- Published revisions: automatic irrigation `rrimNiVcixHc9ncyHhqRMM`; lavender planting `rrimNiVcixHc9ncyHhqbJI`; conifer planting `rrimNiVcixHc9ncyHhqRMM`; irrigation repair/maintenance `1sLKYqEfD5ZnejlxV8LuDw`; planting service `1sLKYqEfD5ZnejlxV8LuDw`.
- Live page smoke was not completed. Service detail browser/SSR caches are configured for 24 hours, so updated published content may not appear immediately in already cached responses. No Production cache purge was performed.
- Follow-up findings outside the seven-document approval were left unchanged: `montazh-podmyana-remont-razpruskvachi-nesebar` (`8a4ec08b-e064-4d85-8d97-52837afe6d6f`) and `montazh-remont-elektromagnitni-klapani` (`d6dd1e83-f504-45a2-83de-974e144669e8`) have RU/EN descriptions but no RU/EN SEO keyword arrays; these need a separate exact-scope approval. `dostavka-poliv` (`9e4efe1b-e434-4cfe-a646-1cc9d9c93bce`) has no source description in BG or RU/EN, so there is no source text to translate; its content requires a separate owner decision.


## 2026-12-29 — Localisation completion: landscape design service

- Updated and published the existing Sanity Production service document `c7d2c120-6024-4876-b240-ff6585df91e4` (`landshaften-dizain`).
- Added RU/EN translations for all four advantages and all four process steps.
- Added RU/EN lead-form content: title, submit label, success message and five localized field definitions/placeholders. Preserved technical field names, required flags and the Bulgarian root form.
- Added RU/EN ALT text to the existing primary image. The image asset, all 13 gallery items and their existing BG/RU/EN ALT texts were preserved.
- Existing CTA, descriptions, SEO, slug, references and all unrelated document fields were left unchanged. No schema, frontend, API, D1, Cloudflare setting or secret was changed.
- Pre-change JSON backup saved and re-read successfully in GitHub branch `backup/sanity-landshaften-dizain-2026-12-29`, file `backups/sanity/2026-12-29-landshaften-dizain.json`; backup source revision: `y2TDpG5qG8p5QpVOSxSVtG`.
- Sanity draft validation and publication succeeded. Published revision: `dzOtcRORnq12IBirRDdDxE`; published document was re-queried and all requested RU/EN fields were verified.
- Live page smoke was not completed: the public page could not be fetched by the available web checker. Production SSR service data uses a 24-hour Cache API TTL, so an already cached HTML response may continue showing the previous content until expiry. No Production cache purge was performed.

## 2026-12-29 — Blog category and historical-price corrections released to Production

- Read-only audit covered all 21 currently published blog posts in Sanity Production. All BG/RU/EN titles, summaries, SEO fields and cover ALT were present; inline image ALT values were present in each localized body. Three long articles remain for a separate editorial comparison; no broad rewrite was performed.
- Added `kapkovo-napoyavane-hrasti-zhivi-ogradi-maslini-palmi` and `rain-bird-istoriya-na-markata` to the curated irrigation direction in both `src/pages/BlogPage.tsx` and `functions/_lib/blogIndexHtml.mjs`. Added regression coverage in `tests/blog-index-ssr.test.mjs` for both articles and client/SSR parity.
- Updated and published three approved Sanity Production documents: `blogPost-kiparis-totem` (historical BG 100 BGN label and removal of unmatched BG-only contact heading); `blogPost-sistema-magluvane-terasa-besedka` (historical BG 500 BGN installed-price/scope labels and duplicate legacy text cleanup); `blogPost-landshaften-proekt-nesebar` (removal of unmatched BG-only “Контакт” heading).
- Complete pre-change Sanity JSON backups are stored in `docs/backups/sanity/2026-12-29/`. Sanity validation: 3 valid / 0 invalid; custom slug callbacks were skipped by the beta validator. All three documents were published and re-read. No current EUR prices were invented.
- PR [#599](https://github.com/omaraandrey-dev/florial/pull/599) merged into `main` as `0459bc819b718ffe98c54747d82c32cb748d14fe`.
- Cloudflare Pages Production deployment `18dd0484-8b97-4636-b264-1c0db193796d` completed successfully from that exact commit; the deployment is attached to `https://florial-bg.com`.
- Exact merge-SHA Blog and Studio validation [run 52632806866](https://github.com/omaraandrey-dev/florial/actions/runs/52632806866) passed: **665/665 tests**, application/Pages Functions type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and build.
- Exact merge-SHA full Production SSR/SEO regression and image-seed smoke [run 52632806297](https://github.com/omaraandrey-dev/florial/actions/runs/52632806297) passed against `https://florial-bg.com`: BG/RU/EN homepage, 25 service details, 21 blog articles, 59 plant products and 17 plant categories per locale, 54 equipment categories, 275 equipment products per locale, Contacts/About, robots and 1,390 sitemap URLs. Image-seed normalization passed for 636 URL references across BG/RU/EN.
- `main` and `develop` are synchronized at `0459bc819b718ffe98c54747d82c32cb748d14fe` (0 ahead / 0 behind). No force-push, history rewrite, cache purge, schema change, D1 change or Cloudflare settings/secrets/DNS change.
- Remaining editorial follow-up: compare full RU/EN semantic coverage against BG for `landshaften-dizain-proekt-zasazhdenie`, `landshaften-proekt-nesebar` and `etapi-landshaften-proekt-nesebar`.

## 2026-12-29 — PR #598 released to Production

- PR [#598](https://github.com/omaraandrey-dev/florial/pull/598) merged into `main`; merge commit: `0ad96d9662dd777ca0ece74f679ce7057c01db3c`.
- Cloudflare Pages Production deployment `33cf3051-66b8-4593-b0ad-ae9cd9a32de0` completed successfully from that exact commit and is attached to the Production alias `https://florial-bg.com`.
- Post-merge Blog and Studio validation [run 52514833140](https://github.com/omaraandrey-dev/florial/actions/runs/52514833140) passed: 664/664 tests, application/Pages type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and build.
- Full Production SSR/SEO regression and SSR image-seed smoke [run 52514833155](https://github.com/omaraandrey-dev/florial/actions/runs/52514833155) passed against `https://florial-bg.com`: BG/RU/EN homepage, 25 service details, 21 blog articles, 59 plant products + 17 plant categories per locale, 54 equipment categories, 275 equipment products per locale, Contacts/About, robots and 1,390 sitemap URLs. The image-seed smoke checked 636 references across seven SSR seed types; all Sanity CDN URLs were normalized and non-Sanity URLs preserved.
- `main` and `develop` were fast-forward synchronized to `0ad96d9662dd777ca0ece74f679ce7057c01db3c`.
- The 24-hour public Sanity data cache policy is now in Production. Checkout still validates submitted prices against Live Sanity API; no Sanity documents/schema, D1 data/schema, Cloudflare settings/secrets or DNS were changed.
- **Post-release measurement pending:** collect at least seven full UTC days of Sanity Request Logs after deployment and compare CDN GROQ request counts/response bytes by tag and dataset with the previous baseline. Cache API HIT/MISS is not directly exposed by current telemetry; do not infer its ratio from Request Logs alone.
- Interactive browser QA remains pending until Firecrawl becomes available from 2027-01-05; the Production raw-HTTP SSR/SEO and image-seed smoke passed. No Browser Use was performed.

## 2026-12-28 — browser-side public Sanity cache TTL aligned to 24 hours

- Updated `src/lib/routeData/productDetails.ts`: full public product details now remain in the in-memory SPA cache for 24 hours. The slug-to-product-ID routing cache intentionally remains 30 seconds so renamed/deactivated slugs are rechecked promptly.
- Updated `src/lib/routeData/search.ts`: public equipment and plant search results use a 24-hour in-memory cache.
- Updated `src/lib/blog.ts`: blog index, slug-list, article-detail and related-article caches use one 24-hour TTL.
- Updated `src/lib/routeData/serviceDetails.ts`: public service details use a 24-hour in-memory cache.
- Missing blog articles and services use a 60-second negative cache; successful published documents use 24 hours, and failed requests are evicted.
- Updated `src/pages/IrrigationAssistantPage.tsx`: public irrigation-assistant product catalogue cache uses 24 hours.
- These browser caches are module-memory caches for the current SPA runtime; they are not persisted across a full browser reload or a new tab. No localStorage/IndexedDB cache was introduced.
- On `develop`, server-side Cache API policy in `functions/_middleware.ts` uses 24 hours for positive public content/catalogue results and 60 seconds for negative lookups. Production `main` remains on the previous 300-second Sanity data TTL until PR #598 is separately approved and merged; HTML response caching remains separate.
- Checkout validation in `functions/api/orders.ts` remains an uncached direct Live Sanity API read and continues validating current product prices and plant variants before creating the order. No checkout code was changed.
- Regression coverage updated in `tests/sanity-client-read-cache.test.mjs` to assert the 24-hour browser cache policy and the intentionally short identity TTL.
- Blog and Studio validation [52301180180](https://github.com/omaraandrey-dev/florial/actions/runs/52301180180) passed: **664/664 tests**, application/Pages Functions type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and build.
- Preview deployment `4a298112-9509-4863-86a6-5adba4a9934e` succeeded from runtime commit `602ce7f72d0f23ca21ad7f89a1ebfef0a986c88d`: `https://4a298112.florial.pages.dev`.
- Full SSR/SEO regression workflow [52301180162](https://github.com/omaraandrey-dev/florial/actions/runs/52301180162) completed, but its full-regression job was skipped by the path filter because this phase changed only browser-side cache logic and did not change SSR middleware/renderers; no SSR regression pass is claimed for this phase.
- All changes are on `develop` / PR #598. No Production merge/deployment, Sanity write, D1 change, Cloudflare setting/secret or DNS change.
- Measurement limitation: in-memory browser caches reduce repeated SPA-navigation reads but reset on full reload. The shared server Cache API TTL is the primary cross-request reuse mechanism. Actual Sanity request/byte reduction must be measured after a separately approved Production release.

## 2026-12-28 — 24-hour public Sanity cache rollout verified on develop

- - CI [Blog and Studio validation run 52295010752](https://github.com/omaraandrey-dev/florial/actions/runs/52295010752) passed on test/documentation head `b65a241c1d61df74defb95b5f31d42119a03943f`: **662/662 tests**, TypeScript, ESLint, website build, Pages route manifest, migration syntax/read-only dry-run, Studio TypeScript and Studio build.
- Full SSR/SEO regression [run 52294748073](https://github.com/omaraandrey-dev/florial/actions/runs/52294748073) passed on runtime head `093f3ba1877995a7f048608d958f2ba9151d3ccb`; it checked BG/RU/EN homepage, 25 service routes, 21 blog articles, 59 plant products + 17 plant categories per locale, 54 equipment categories and 275 equipment products per locale, contacts/About, robots and 1,390 sitemap URLs.
- Exact Preview deployment `54249271-9731-4119-8e45-3783d68748af` succeeded: `https://54249271.florial.pages.dev`, runtime commit `093f3ba1877995a7f048608d958f2ba9151d3ccb`.
- PR #598 remains open/unmerged. Production deployment `382c42fa-df5d-436f-bd64-afbcff05f1ba` was re-read and remains successful on `main` `becdf8930e540244510f5534628206a246923ad3`.
- Runtime changes remain on develop/Preview only. Cache HIT/MISS is not directly observable through current telemetry; quantify upstream Sanity request reduction from at least seven full UTC days of Request Logs after a separately approved Production release.
- No Production merge/deployment, Sanity/D1 writes, Cloudflare settings/secrets or DNS changes.

## 2026-12-28 — 24-hour public Sanity data caching on develop

- Added `PUBLIC_SANITY_CACHE_TTL_SECONDS = 24 * 60 * 60` in `functions/_middleware.ts` and applied it to successful published SSR reads: category index/products, product detail, category/service documents, homepage, blog index/article/related posts, services directory, contacts and About data.
- Preserved a 60-second negative cache for missing documents and empty blog article lookups.
- Updated sitemap and services RSS Cache API freshness from 300 seconds to 86,400 seconds.
- Kept HTML response caching separate and short. Kept `functions/api/orders.ts` on direct Live Sanity API for current-price comparison and plant variant out-of-stock validation.
- Cache-policy regression tests passed in CI: 662/662 tests, type-check, lint, website/Studio builds and full SSR/SEO Preview smoke. Production remains unchanged; no Sanity/D1/Cloudflare configuration or DNS writes.

## 2026-12-28 — product-detail GROQ projection optimization on develop

- Narrowed browser-side equipment and plant detail translation projections to fields consumed by ProductPage; related content, related product and kit-component translations now request only the rendered fields.
- Category dereferences no longer repeat full translations; fallback breadcrumb fields remain. Removed unused plant detail metadata (`isFeatured`, `plantDetails.availabilityNote`, `sourcePageUrl`).
- Added missing `vatIncluded` to the equipment browser detail projection to match the existing ProductPage consumer.
- Added `tests/product-detail-query-projection.test.mjs`.
- Validation [run 52287929398](https://github.com/omaraandrey-dev/florial/actions/runs/52287929398): 661/661 tests, app/Pages type-check, lint, website build, Pages route manifest, read-only migration checks, Studio type-check/build passed.
- Preview `https://a214c5dc.florial.pages.dev` succeeded from runtime commit `64e8e6eb30970bb3a5fdd0c5c8e9463c3311354f`. PR #598 remains open/unmerged. No Production, Sanity, D1, Cloudflare settings/secrets or DNS changes. Byte savings are not yet measured.

## 2026-12-28 — product-detail query economics audited

- Re-counted December 19–25 request tags: SSR product queries 7,983 / 69.633 MB; browser detail queries 799 / 15.223 MB; optional related queries 588 / 1.620 MB.
- Confirmed browser detail requests use exact dataset + `_id` from the SSR identity seed; the two slug lookups are already avoided on direct SSR product routes.
- Recognized crawlers account for 70.0% of equipment detail calls and 72.6% of plant detail calls. A full detail seed in every SSR response is not recommended without measuring its incremental cost.
- Recorded safe query-projection and related-query optimization candidates in the roadmap. No Phase 3 runtime code was changed.

## 2026-12-28 — public SSR image seed normalization implemented on develop

- Added `functions/_lib/ssrImageSeeds.mjs` and normalized Sanity CDN image URLs in blog index/article, homepage, contacts, About, services directory and service detail hydration seeds.
- Preserved non-Sanity URLs, content, alt/caption/link fields and payload structures; existing category seed transforms were not changed.
- Added unit tests and live Preview smoke `scripts/smoke-ssr-image-seeds.mjs`; full regression workflow now checks seven SSR seed types in BG/RU/EN.
- PR #598 remains open and unmerged. Exact Preview `https://f570a57d.florial.pages.dev`; runtime commit `41e1e8665a0c270fdd78ebe90c11f4bdf02d04a3`.
- Validation passed: 657/657 tests, app/Pages Functions type-check, lint, build, Pages route manifest, read-only migration dry-run, Studio type-check/build, full SSR/SEO smoke and 636 live SSR image URL checks. Runs: [52285363564](https://github.com/omaraandrey-dev/florial/actions/runs/52285363564), [52285363658](https://github.com/omaraandrey-dev/florial/actions/runs/52285363658).
- No Production release, Sanity/D1 writes, Cloudflare settings/secrets or DNS changes.

## 2026-12-28 — obsolete Sanity Preview removed; traffic optimization roadmap reopened

- Owner authorized the bounded Sanity traffic/data-efficiency workstream on `develop`; Production release remains a separate approval gate.
- Added [Sanity traffic, Preview cleanup and data-efficiency roadmap](docs/roadmaps/SANITY_TRAFFIC_AND_PREVIEW_CLEANUP_ROADMAP_2026-12-28.md), covering Preview hygiene, SSR image payload normalization, product-detail read reuse, cache telemetry, direct API attribution and post-release measurement.
- Deleted only Cloudflare Pages Preview deployment `3f31220c-5ec6-4e9b-ae18-79cc09361d4b` (`feat/ssr-blog-articles-v1`, source commit `0b9c23b2bb3af420457e35e22f2205cf5315b737`). Delete API succeeded; subsequent GET returned HTTP 404.
- Verified Production deployment `382c42fa-df5d-436f-bd64-afbcff05f1ba` remained successful from `main` commit `becdf8930e540244510f5534628206a246923ad3`, alias `https://florial-bg.com`.
- The Git branch and PR history were retained. No source code, Sanity data/schema, D1, Cloudflare settings/secrets, DNS, or Production resource changed.
- The old Preview alias HTTP response and post-removal Sanity traffic effect remain unverified/pending.

## 2026-12-10 — Sanity observation pause after PR #597

- По решению владельца следующая волна оптимизации приостановлена до накопления нескольких полных дней Sanity Request Logs после Production-развёртывания PR #597.
- Следующий шаг — повторно изучить Request Logs, сравнить API CDN, Live API и image requests/bytes с предыдущим периодом и только затем решать, нужны ли дальнейшие изменения. Экономия Sanity после PR #597 пока не доказана.
- До повторного анализа runtime-код, Sanity-запросы и Production не менять; оптимизационные PR не создавать и не объединять.
- Firecrawl лимиты исчерпаны; не использовать до 04.01.2027 включительно. Возобновлять использование не ранее 05.01.2027 при наличии доступных лимитов.
- Подробности и критерии возобновления: `docs/audits/2026-12-10-sanity-observation-pause.md`. Baseline: `docs/audits/2026-12-10-performance-baseline-firecrawl.md`.
- Документационная фиксация בלבד; runtime и live services не менялись.

## 2026-12-10 — Firecrawl Production performance baseline (read-only)

- Added [Firecrawl/CDP Production performance baseline](docs/audits/2026-12-10-performance-baseline-firecrawl.md) on `develop`: controlled mobile route transfer samples, Brotli/cache headers, SSR root and JSON seed sizes, field-level seed breakdown, Sanity usage and Cloudflare Functions measurement boundaries.
- Confirmed exact repeated-field invariants on all 275 equipment and 60 plant products: per-product `categoryIds` duplicates `categories[]._id`; `slugValue` duplicates `slug.current`; `categoryTranslations` duplicates the Category Index translation for `categoryId`. The three fields total about 75,603 B equipment / 8,619 B plants in uncompressed JSON.
- The report explicitly marks LCP/INP/CLS/TBT and stable multi-run medians as NOT MEASURED; no field Core Web Vitals or post-PR #597 Sanity savings are claimed.
- Updated START_HERE and OPEN_QUESTIONS. Documentation-only changes on `develop`; no runtime, Sanity data/schema, Cloudflare settings, D1, DNS, Resend or Production changes.

---

## 2026-12-10 — Performance & Optimization Auditor standard adopted

- Owner adopted `docs/AI/PERFORMANCE_OPTIMIZATION_AUDITOR.md` as the permanent standard for Florial performance audits and relevant technical optimization work.
- The standard requires a reproducible before/after baseline, evidence-backed findings with file/line references, Sanity and Cloudflare usage analysis, mobile/network testing, regression checks, and explicit distinction between measured and unmeasured results.
- Preserves Florial architecture and approval gates: no unapproved schema/data, new service, Production configuration, or `main` release changes.
- Updated `docs/AI/START_HERE.md` to point to the standard and supersede the stale pre-merge PR #597 status with the verified post-merge state.
- Documentation-only change on `develop`; no runtime code, Sanity, D1, Cloudflare configuration, or Production resources changed.

## 2026-12-10 — GROQ category-tree consolidation implemented on develop (CI/Preview verified; measurement pending)

- Owner-approved develop-only change reuses one Category Index v5 promise per Pages `Request` across category SSR, equipment product breadcrumb enrichment and the later category-index JSON seed injection.
- Removed the separate `category-tree-v4` and `product-category-tree-v1` GROQ query paths from `functions/_middleware.ts`. Added `slugValue` to both v5 category projections for existing SSR consumers. Bumped the Cache API namespace to v6 so older cached v5 objects cannot omit the new field.
- Kept category-product GROQ, product projections, product ordering, variants, category detail query, SEO and browser catalogue behavior unchanged by design.
- Added regression coverage for request-scoped reuse and the category/product SSR consumers. Full SSR/SEO regression run `48529453679` passed on runtime commit `8eafe227c712ed7e28d3b95f35bffcd8612de6a3`; Preview deployment `59f12e9d-0e3c-49bf-a426-9fc60e23f652` passed raw BG/RU/EN SSR smoke.
- Final Blog and Studio validation run `48530191338` passed on head `356d6ed8e8f8d7521209fcfe6c2f2e08b41fda7c`: 652/652 tests, type-check, lint, website build, Pages route manifest, read-only migration checks, Studio type-check and build.
- The 1,022 calls / 5.852 MB from 6–7 Dec remain a potential baseline reduction only; new Sanity Request Logs are required before claiming realized savings.

---

## 2026-12-10 — GROQ category-tree reuse audit (read-only)

- Analyzed the clean 6–7 Dec Request Logs by query identifier and matched query groups to middleware callers.
- Identified overlapping category-index v5, category-tree v4 and equipment product-category-tree v1 requests. v4 + v1 total 1,022 calls / 5.852 MB in the control window and are candidates for reuse of v5 data already fetched on those routes.
- Verified live published Sanity category projections: zero differences across 54 production and 17 plants category records for consumer-relevant fields. Confirmed no slugless categories, no external-only production category images, and all 60 plants products fall within the v5 productType allowlist.
- Recorded the proposed request-scoped seed reuse implementation in the roadmap. No runtime GROQ, Sanity content or schema changes were made.

## 2026-12-10 — Sanity SSR image seed and responsive delivery remediation (develop; Preview/CI validation in progress)

- Owner approved a develop-only runtime change. Runtime commit: [3c1f4927e0112cc268a8f4a8b6c99920bb4ece3b](https://github.com/omaraandrey-dev/florial/commit/3c1f4927e0112cc268a8f4a8b6c99920bb4ece3b).
- `functions/_middleware.ts` now transforms category-index seed image URLs and category-product seed `imageUrl`, `mainImageUrl`, and `galleryImageUrls` to Sanity CDN display URLs at 640px before JSON serialization. All product records and gallery choices are retained; non-Sanity URLs remain unchanged by the shared builder.
- `src/lib/sanityImage.ts` now builds responsive candidates up to 2× the slot's preferred width, bounded by the source width and 1600px ceiling. This preserves high-density display variants while preventing tiny slots from advertising 1600px candidates.
- Added regression tests for candidate-width bounds and transformed category hydration-seed image fields.
- Cloudflare Pages Preview check for the runtime commit completed successfully: deployment `9628da45-3d00-4429-8690-d612f68c92b5` (deployment-specific URL: https://9628da45.florial.pages.dev).
- Exact runtime-commit full SSR/SEO regression passed: run [48522252580](https://github.com/omaraandrey-dev/florial/actions/runs/48522252580) on `3c1f4927e0112cc268a8f4a8b6c99920bb4ece3b`.
- Final-head Blog/Studio validation passed: run [48522818362](https://github.com/omaraandrey-dev/florial/actions/runs/48522818362) on `6519a259ad00ea0803613d8b8f534793a7d7f6ab`: TypeScript, lint, 651/651 tests, website build, Pages route manifest, migration syntax/read-only dry-run, Studio type-check and build.
- Preview HTML was checked read-only for plant and equipment categories in BG/RU/EN (six routes). All six had the expected locale and zero Sanity image URLs without a width parameter. Parsed BG seeds: plants 60 products / 161 image references; equipment 275 products / 273 references; category-index 71 category records / 70 image references. All Sanity URLs in these seed fields were transformed; widths remained within source dimensions and 640px.
- Read-only browser interaction on the Bulgarian plants category confirmed hydration, 20 cards per page, 80 products / 4 pages, working filter-panel expansion, search/type/winter-hardiness controls and pagination. Changing sort to ascending price reordered the grid to the lowest-priced plants; no runtime errors were observed. Product-card `src`, `srcSet` and `currentSrc` were transformed Sanity URLs.
- A separate Bulgarian equipment-category browser check confirmed the equipment H1, 20 irrigation-equipment products and parameterized image `src`/`srcSet` URLs; no runtime errors were observed. Browser resource timing saw 31 Sanity image entries; all 20 product-card images selected `currentSrc` with `w=480` at a rendered width of about 266px. Small category thumbnails selected `w=160`.
- The browser's `PerformanceResourceTiming` returned zero for `transferSize`, `encodedBodySize` and `decodedBodySize` on Sanity CDN resources because cross-origin timing data is unavailable (TAO). Therefore actual image bytes and CDN savings remain unmeasured.
- Preview seed script sizes: plants product seed 137,641 characters; equipment product seed 517,176; category-index seed 69,800. These are Preview observations, not byte-transfer measurements.
- Browser Network/HAR candidate selection and actual image response bytes remain unmeasured; no CDN savings are claimed.
- No changes to `main`, Production, Sanity documents/schema, Cloudflare settings/secrets, D1, DNS or Resend. Production release remains a separate approval gate.

## 2026-12-10 — Sanity SSR raw-image exposure and category query overlap mapped (read-only)

- Mapped all 75 no-w image requests in the 6–7 December control window to 73 unique published Sanity imageAsset documents (42 plants / 31 production); 72 have document references and one is the hardcoded Florial logo.
- Confirmed raw Sanity image URLs are serialized in florial-category-index-ssr-data and florial-category-products-ssr-data by functions/_middleware.ts. Live Production HTML samples contain the largest logged raw plant/equipment asset URLs in the corresponding category seeds. Request Logs lack referers, so exact attribution for every request remains unproven.
- Crawler User-Agent families account for 1,414 image requests / 547,831,684 bytes (90.8% of control-window image bytes).
- Corrected >300 KB classification: 337 total responses = 286 transformed / 51 untransformed; 160 >1 MB = 142 transformed / 18 untransformed. The earlier table label that called all 337 responses transformed was inaccurate.
- Measured live category seed payloads: plants 60 products / 130,235 chars; equipment 275 products / 504,618 chars; category-index seed 66,580 chars / 70 image references.
- Identified three overlapping category-tree query paths: v5 index 2,071 calls, product-category-tree-v1 648, category-tree-v4 374. Cache API implementation exists; runtime HIT/MISS remains unverified.
- Documentation and read-only Sanity queries only. No runtime source/tests, Sanity documents/schema, Cloudflare settings/secrets, D1, DNS, Resend or Production resources changed.

## 2026-12-10 — Sanity log baseline corrected to owner-selected 6–7 December window

- Owner clarified that only 2026-12-06 and 2026-12-07 UTC are clean control days because no Florial site work or testing was performed on those dates. The initial 2026-12-04–2026-12-07 baseline in the 08.12 entry is historical and superseded for root-cause analysis; 2026-12-01–2026-12-05 are excluded.
- Reparsed `bxvcy0qs-2026-12-01-2026-12-08.ndjson.gz`; SHA-256: `d419ffd2324e6aad4e6dc2c94edc991da150c1fc6fbbd648496c048401a5b624`. Control window: 9,878 records / 659,907,006 response bytes; 2,330 image CDN requests / 603,321,065 bytes; 75 image requests without `w` / 70,680,744 bytes; 337 image responses >300 KB / 456,910,172 bytes; 160 >1 MB / 357,541,068 bytes.
- All 75 no-`w` image requests were crawler-attributed by User-Agent: GPTBot 35, Googlebot 27, Reflectionbot 13. This does not establish route/referrer or cause.
- 7,511 `apicdn/query` calls returned 55,288,761 bytes. The leading GROQ identifiers and counts are recorded in the Sanity image/data efficiency roadmap. Query-template counts do not prove repeated retrieval of one document or absence of caching.
- Corrected the active roadmap and current status documentation. The 05.12 live HTML spot-check remains a separate check and is not included in the log control window.
- Documentation-only correction on `develop`; no runtime code/tests, Sanity data/schema, Cloudflare settings/secrets, D1, DNS, Resend or Production resources changed. PR #597 remains open and unmerged.
## 2026-12-08 — Sanity data efficiency and image delivery roadmap

- Added the portable technical specification and cross-chat roadmap: [SANITY_DATA_EFFICIENCY_AND_IMAGE_DELIVERY_ROADMAP_2026-12-08.md](docs/roadmaps/SANITY_DATA_EFFICIENCY_AND_IMAGE_DELIVERY_ROADMAP_2026-12-08.md).
- Recalculated the supplied Sanity Request Logs archive for the owner-selected 2026-12-04–2026-12-07 UTC window only (2026-12-01–2026-12-03 excluded from root-cause analysis): 4,559 image requests / 791.46 MB; 116 requests without w/h / 102.00 MB; 360 transformed responses over 300 KB / 480.18 MB; 174 transformed responses over 1 MB.
- The 2026-12-04 daily bucket contains both pre- and post-PR #592 traffic; the deployment boundary is 14:52 UTC. Do not use it as a clean post-release day.
- Reconciled the chat's earlier apparent untransformed plants-category SSR seed finding with the 2026-12-05 seven-route Production HTML audit (140 inspected image URL references, all containing w, fit=max, auto=format and q=75). The earlier discrepancy remains unconfirmed and must be reproduced before any runtime change.
- This is a documentation-only roadmap creation on develop. No runtime code/tests, Sanity data/schema, Cloudflare settings/secrets, D1, DNS, Resend or Production resources were changed. No implementation or Production release is authorized by this record.

---

## 2026-12-05 — Sanity image delivery follow-up (read-only verification)

- At the start of the read-only follow-up, GitHub reported `main` `930cc2d3827d79a249b7088d970acd990a3553b6` and `develop` `0d00f53e6187125a34c4925fe90ceb77f846b085` (6 commits ahead / 0 behind / no file differences). The five documentation-only audit records were then committed on `develop`; no runtime, test or configuration files were changed.
- Confirmed PR #592 runtime image URL normalization is deployed and its exact-main Blog/Studio and full SSR/SEO workflows passed. Cloudflare Pages deployment `1de47423-83e5-48b4-b2a6-c17e313f67bd` succeeded from runtime SHA `72d38419ea5f685392b69187dfb9e8df5dc0abf6`; latest canonical Production deployment remains `713d23eb-293d-4d7e-b866-08d644af8580` from `48fa8a4ddde7e0245de6c67b5eed523c3fa27781`.
- Read-only live HTML/DOM check: seven routes returned HTTP 200; 140 Sanity CDN image URL references were counted after per-page deduplication. All inspected URLs included `w`, `fit=max`, `auto=format`, and `q=75`; no nonconforming URL was found in this sample.
- Sanity usage snapshot 2026-12-05: MTD CDN 44,623; direct API 14. Daily CDN/direct: Dec 1 21,080/0; Dec 2 3,715/1; Dec 3 12,310/9; Dec 4 6,296/4; Dec 5 1,222/0 (partial; last recorded 00:00 UTC). Aggregate totals do not establish image-byte savings; Dec 4 spans both pre- and post-deployment traffic.
- Actual image response bytes, the 300 KB target, whole-site raw-original request count and causal CDN savings remain open pending a fresh Sanity Request Logs export. The connected Sanity tools expose usage aggregates but not the log export; the self-serve export is in Manage → Usage → Request logs.
- No runtime code or live service configuration/data was changed.

---

## 2026-12-05 — rule for reconciling code, requirements and documentation

- Added a canonical conflict-resolution policy to `docs/AI/WORK_PROTOCOL.md`: expected behavior is governed by the latest explicit owner decision and `MASTER_SPEC.md`; actual implementation is verified against the exact code commit (`main` for Production, `develop` for active development); live state is verified in the relevant service.
- Clarified that code is evidence of what is implemented, not automatic proof that the implementation is correct. Documentation/code discrepancies must be reported with exact sources, actual behavior, expected requirement and a status classification; changes require an established expected behavior and appropriate owner authorization.
- Added short mandatory references in `AI_INSTRUCTIONS.md` and `docs/AI/START_HERE.md`; clarified the role of `docs/AI/MASTER_SPEC.md`.
- Historical records remain historical; any old pending/review checkpoint for PR #592 is explicitly marked as superseded by the later merged/deployed release record.
- Documentation-only change on `develop`, based on the verified synchronized starting point `e7f07574ef287b8298561e5b4094fc4838ef056f`. No runtime code, Sanity, D1, Cloudflare configuration/secrets, DNS, Resend or Production deployment changes.

---

## 2026-12-04 — Post-PR #594 documentation checkpoint and Sanity image audit

## 2026-12-04 — PR #590 and PR #592 merged; Sanity CDN remediation deployed

- PR [#590](https://github.com/omaraandrey-dev/florial/pull/590) merged first into `main` as `8acbdd13c3cb2e26cc0e1a5bc902e9eda42bac1f`; it reconciles the project instructions and roadmap documentation (8 documentation files).
- PR [#592](https://github.com/omaraandrey-dev/florial/pull/592) merged next into `main` as `72d38419ea5f685392b69187dfb9e8df5dc0abf6`; it applies the shared Sanity CDN URL builder across SSR, client, SEO/JSON-LD, Manager, email and PDF image paths, with fixed `q=75`, `fit=max`, `auto=format`, and a maximum width of 1600 px. OG/JSON-LD use 1200 px. GROQ `asset->url` projections and Sanity assets/documents were not changed.
- Exact merge-SHA GitHub Actions: Blog and Studio validation [run 47358575325](https://github.com/omaraandrey-dev/florial/actions/runs/47358575325) passed; full SSR/SEO regression [run 47358575408](https://github.com/omaraandrey-dev/florial/actions/runs/47358575408) passed. GitHub combined status API returned no separate status records; the two workflow runs themselves completed with conclusion `success`.
- Cloudflare Pages Production deployment [1de47423-83e5-48b4-b2a6-c17e313f67bd](https://dash.cloudflare.com/) completed successfully from exact `main` SHA `72d38419ea5f685392b69187dfb9e8df5dc0abf6`; Production aliases include `https://florial-bg.com` and `https://www.florial-bg.com`.
- `develop` was synchronized with Production `main` by merge commit `30100d822ec8b30dc4ee6ffdd1ad261b89ebb914`, with `main` as its second parent. GitHub compare reports `develop` 73 commits ahead / 0 behind and no changed files relative to `main`; the ahead count is retained commit history, not unmerged file changes.
- Remaining acceptance: browser Network checks on representative product/service/blog/category/plant pages, recording actual image response bytes, then compare complete post-release UTC-day Sanity CDN logs. The 300 KB per-image target and near-zero raw-original request count are not yet proven. No Sanity writes, D1 changes, Cloudflare settings/secrets, DNS or Resend changes were made.

## 2026-12-04 — project instruction and roadmap reconciliation

- Reconciled contradictory branch guidance: `develop` is the sole normal development branch; temporary task branches require an explicit owner-approved exception. Corrected the general instruction that incorrectly said to work in a separate branch.
- Removed PR #543 from transitional-exception wording; GitHub confirms it was merged on 2026-11-25 as `7465914b61f859768b073d1f678f9d22161e9ba6`.
- Corrected stale PR #585/GSC status: #585 is the merged category SSR Production release. Its exact-main CI, raw HTTP/SSR checks and Cloudflare Pages deployment `da8d7c9d-439f-4ef8-9e2c-919f9c6c1726` from `89f940859338d9e65bcf7e570e9e07ecc6c37334` are verified.
- Updated the current branch snapshot: `main` `02042eef27d579c2793059baac2bcbae03a4ea2e`; `develop` `b95d3d7c37990828b3d69bfa7254314c31d07446`; 66 ahead / 0 behind. The ahead count is not a task/file count.
- Clarified the irrigation solver documentation: pre-R-VAN rotor-only removal is distinct from the post-strip whole-layout optimizer and final global validation. Fixed the Sanity heading typo in WORK_PROTOCOL.
- Documentation-only changes on `develop`; no runtime code, Sanity, D1, Cloudflare configuration/secrets, DNS, Resend or Production deployment changes. Branch protection was not changed.

---

## 2026-12-04 — TTL live-verification boundary and latest usage checkpoint

- Source/test status is unchanged: `functions/_middleware.ts` uses Cloudflare Cache API `caches.default` with key `/__edge-cache/sanity/{dataset}/category-products-v2/{categoryId}` and stores the response with `Cache-Control: public, max-age=300`. This is code verification, not an elapsed-time live expiry result.
- Cloudflare Workers Observability read-only queries were run for the previous 30 days against `events.workersSubrequests`, `events.workersCacheRequests`, `events.workersInvocations`, `logs.workersLogs` and `logs.traces`. All returned zero event rows for the queried period. Therefore there is currently no usable per-request subrequest/cache hit/miss trace for this Pages project through the connected telemetry surface.
- Sanity project `bxvcy0qs` usage snapshot dated 2026-12-04: month-to-date API CDN Requests 39,477; direct API Requests 14. Daily history for 2026-12-04 currently reports CDN 2,372 / direct API 4. The current UTC day is partial; the counters are aggregate and not attributable to the category seed or a specific route.
- **Conclusion:** a read-only 300-second wait-and-refill experiment cannot be called proven without observing the cache hit/miss or the corresponding Sanity subrequest. No causal API savings are claimed.
- To prove the TTL safely, the next technical step is temporary, Preview-only diagnostic instrumentation (no Production route/configuration change), then remove it after the test. This requires an explicitly scoped code change; it has not been added.
- Production deployment for runtime PR #585 remains independently verified: Pages deployment `da8d7c9d-439f-4ef8-9e2c-919f9c6c1726`, success, exact `main` SHA `89f940859338d9e65bcf7e570e9e07ecc6c37334`.

---

## 2026-12-04 — post-merge CI and Production HTTP/SSR spot-check

- Exact Production merge-SHA CI completed successfully: Blog/Studio validation [run 47329861753](https://github.com/omaraandrey-dev/florial/actions/runs/47329861753) and full SSR/SEO regression [run 47329861563](https://github.com/omaraandrey-dev/florial/actions/runs/47329861563).
- Read-only Firecrawl Production smoke: homepage `/` returned HTTP 200; plants category `/category/rastenia` returned HTTP 200; equipment overview `/category/vsichko-za-polivane` returned HTTP 200; controllers `/category/controllers` returned HTTP 200. The guessed path `/category/kontroleri` returned 404 and is not a valid route; it is not treated as a defect.
- Cloudflare Pages Production deployment was independently verified through the Cloudflare API: deployment `da8d7c9d-439f-4ef8-9e2c-919f9c6c1726`, environment `production`, final deploy stage `success`, created `2026-12-04T11:57:48Z`, source branch `main`, exact commit `89f940859338d9e65bcf7e570e9e07ecc6c37334`; production aliases include `https://florial-bg.com`.
- Production raw HTML contains one `florial-category-products-ssr-data` JSON script on both tested category pages. Parsed payloads: plants — version 1, locale bg, dataset plants, slug rastenia, 17 category IDs, 60 products; controllers — version 1, locale bg, dataset production, slug controllers, 5 category IDs, 24 products. The larger seed is the scoped source dataset; the UI page size remains 20.
- Cloudflare Pages Production deployment was independently verified through the Cloudflare API: deployment `da8d7c9d-439f-4ef8-9e2c-919f9c6c1726`, environment `production`, final deploy stage `success`, created `2026-12-04T11:57:48Z`, source branch `main`, exact commit `89f940859338d9e65bcf7e570e9e07ecc6c37334`; production aliases include `https://florial-bg.com`.
- No Production forms, cart writes, orders or emails were submitted. No Sanity/D1/configuration writes were made.

---

## 2026-12-04 — PR #585 released to Production; category SSR seed acceptance recorded

- Owner explicitly approved the release. PR [#585](https://github.com/omaraandrey-dev/florial/pull/585) was squash-merged from `develop` to `main`; Production merge commit: `89f940859338d9e65bcf7e570e9e07ecc6c37334`.
- The merged scope includes the versioned SSR category-products JSON seed, locale/dataset/category validation and client reuse, missing-category-scope fetches, `category-products-v2` cache TTL **300 seconds**, 20-card page size, and the related targeted image-resize fixes and documentation already present in the integration PR.
- Exact pre-merge PR-head CI on `b4f1809d4949e752b3ddc45cb2c225de03626e7f`: Blog/Studio validation [run 47319522436](https://github.com/omaraandrey-dev/florial/actions/runs/47319522436) passed; full SSR/SEO regression [run 47319522264](https://github.com/omaraandrey-dev/florial/actions/runs/47319522264) passed; quick smoke [run 47319522411](https://github.com/omaraandrey-dev/florial/actions/runs/47319522411) was skipped by its configured condition (not failed).
- Exact Preview acceptance against `https://fa52049d.florial.pages.dev`: plant category rendered 20 cards from the versioned SSR seed; pagination showed cards 21–40 (2/4); equipment controllers rendered 20 cards and category-scope navigation to “Autonomous controllers” rendered 10. No duplicate full product-list fetch was observed on initial hydration or that scope transition.
- Client-side filtering and price sorting worked without additional Sanity CDN query requests; the “Palms” filter returned 18 items. Search returned 131 Rain Bird matches and made its separate expected production/plants CDN requests. Empty cart state rendered correctly; no order was placed.
- Preview navigation measurement: decoded HTML body 173,716 bytes; encoded body 23,219 bytes; transferSize 23,519 bytes. Treat these as a sampled Preview navigation measurement, not Production traffic savings.
- **Cache evidence boundary:** code and regression tests confirm the category-products cache TTL is 300 seconds, with fallback and in-flight deduplication. A live wait-and-expiry/refill test across the full 300-second interval was not performed. HTML response cache `s-maxage=30, stale-while-revalidate=60` is a separate layer.
- No measured Sanity API savings are claimed. Request-level tag attribution, comparable complete Production UTC-day counters and causal savings remain open. Search/cart/order-time validation remain independent.
- Post-merge exact-main-SHA CI is running: Blog/Studio [run 47329861753](https://github.com/omaraandrey-dev/florial/actions/runs/47329861753) and full SSR/SEO [run 47329861563](https://github.com/omaraandrey-dev/florial/actions/runs/47329861563). Their final conclusions and the Cloudflare Pages Production deployment must be recorded only after they complete and the deployed commit is verified.
- After squash merge, `develop` was synchronized to `main` without force-push via merge commit `2947aa03c4181e380e3dd251cc25534df33432c6`; its tree matched the Production tree before documentation closeout.
- No Sanity documents/schema, D1 data/schema, Cloudflare settings/secrets, DNS or Resend configuration were changed as part of this release or acceptance.

---

## 2026-12-04 — category SSR product seed integrated into develop (Preview acceptance pending)

- PR [#587](https://github.com/omaraandrey-dev/florial/pull/587) was merged into `develop` at `6f96516cdd239d89fa483d0d25b84ab321a8cd58` on 2026-12-04 10:39 UTC. Duplicate PR #586, which incorrectly targeted `main`, was closed without merge.
- Cloudflare Pages Preview deployment `fa52049d-baa1-416d-a160-182e24643657` succeeded from that exact merge commit: https://fa52049d.florial.pages.dev. This is a Preview only; `main` and Production were not changed.
- At documentation update, `develop` HEAD is `d4594054f01696266af39a583a04367e6bbea6df`; `main` remains `0b777e2045fcc300e46526d01a7b31f1b4264058`. GitHub compare: develop 26 commits ahead / 0 behind; the ahead count includes retained branch history and other develop work, not 26 commits from this task.
- Blog and Studio validation for the PR head `07fa5908001d52dd931c5de5dd6f057593a46fe7`, run [47316738875](https://github.com/omaraandrey-dev/florial/actions/runs/47316738875), passed: 646/646 tests, application/Pages type-check, lint, website build, route manifest, migration checks, Studio type-check and build. This is PR-head CI evidence, not a merge-SHA CI claim.
- The failed quick-smoke run [47316738842](https://github.com/omaraandrey-dev/florial/actions/runs/47316738842) belonged to duplicate PR #586 (base `main`), not merged PR #587. It timed out waiting for a Cloudflare Pages check on runtime-bearing commit `77f8f8f9006a4c38a9c8a338f0ab386a2bb8faab`; no HTTP smoke steps ran. PR #587 targeted `develop`, so the PR quick-smoke workflow (configured for PRs targeting `main`) did not run for it.
- Implementation on `develop`: versioned locale/dataset/category-scoped `florial-category-products-ssr-data` seed; validated React initialization and loaded category-scope tracking; category-scoped fetches for uncovered scopes; Sanity category-product cache TTL 300 seconds; rendered category page size remains 20. Search, cart and order-time price validation remain independent.
- **Still open before release acceptance:** raw HTTP checks against the exact Preview in BG/RU/EN; confirm seed payload and 20 rendered cards; interactive browser/Network verification that a valid seed suppresses the initial `browser.catalog.*` request and that out-of-scope navigation, filtering, sorting, search and cart still work; capture HAR/HTML size. No measured API savings or payload-size reduction is claimed.
- No Production merge/deployment, Sanity document/schema writes, D1 changes, Cloudflare settings/secrets/DNS changes or Resend changes.

---
## 2026-12-03 — unified roadmap status refresh

- Updated `docs/roadmaps/ROADMAP_STATUS_INDEX_2026-11-29.md` on `develop` as the current cross-workstream control register; its historical filename is retained to avoid breaking links.
- Recorded live Sanity project `bxvcy0qs` usage snapshot on 03 Dec: month-to-date direct API 9 and API CDN 35,963; daily history: Dec 1 direct 0 / CDN 21,080; Dec 2 direct 1 / CDN 3,715; Dec 3 direct 8 / CDN 11,168. Dec 3 is partial and the counters are aggregate only; request-level attribution, blocked/failed split and measured causal savings remain unconfirmed.
- Reconciled open work: broad browser QA, Sanity/Cloudflare full-day measurement, SEO image post-checks, GSC recrawl and unresolved `maslina-3`, Merchant Center/feed, Manager Android/Chrome Push acceptance, CWV baseline, targeted image-resize Production verification, and controller inventory reconciliation.
- Confirmed PR #585 is documentation-only GSC follow-up awaiting owner review; old irrigation PRs #528/#529 remain superseded alternatives to released PR #551 and were not merged.
- Documentation-only update on `develop`; no runtime code, Sanity content/schema, D1, Cloudflare configuration/secrets, DNS, Resend or Production deployment changed.

---

## 2026-12-03 — drip irrigation for shrubs article published to Production

- Owner approved publication. Sanity project `bxvcy0qs`, dataset `production`; published document ID: `043bf436-207e-4d0c-b1f1-492ab00ad3e5`; slug: `kapkovo-napoyavane-hrasti-zhivi-ogradi-maslini-palmi`.
- Published timestamp: `2026-12-03T00:00:00.000Z`; Sanity published-perspective readback confirms `isPublished=true` and the BG/RU/EN localized titles.
- Live Production verification: the BG article route and RU/EN routes using `?lang=ru` / `?lang=en` all returned HTTP 200. All three expose `robots=index, follow`, localized metadata and localized article body.
- The public blog index returned HTTP 200, reports 21 publications, and includes the new article card linking to the canonical BG route.
- The original cover image and all prepared content, images and localized internal links were retained. No application code, schema, Cloudflare configuration, D1, Resend or DNS changes were made.
- The Sanity validator returned `valid`, but `complete=false` because custom validation callbacks were not executed; built-in slug uniqueness validation ran and a separate pre-publication slug collision query found no match.
- Detailed preparation and publication evidence: `docs/audits/2026-12-03-drip-irrigation-shrubs-article.md`.

- Reworked the existing owner-created draft into full BG/RU/EN article versions: “Капково напояване за храсти, жив плет, маслини и палми” / “Капельный полив кустарников, живых изгородей, олив и пальм” / “Drip irrigation for shrubs, hedges, olives and palms”.
- Sanity document: `drafts.043bf436-207e-4d0c-b1f1-492ab00ad3e5`; slug `kapkovo-napoyavane-hrasti-zhivi-ogradi-maslini-palmi`. The original cover image was retained.
- Each locale has 35 Portable Text blocks, four category images, localized SEO metadata and 17 link annotations. Links cover drip irrigation, Rain Bird dripline, fittings, filters/pressure regulators and Florial drip irrigation/design/installation services. RU/EN internal links preserve locale.
- Technical statements were checked against Rain Bird's XFD/XFS product specifications and XF installation guide. Removed unsupported general claims about 50 m uniformity and 20–30-year service life; distinguished surface XFD from subsurface XFS; made filtration, pressure and winterization guidance model- and site-specific.
- Sanity readback confirmed all three locale bodies, image blocks and links. Schema validator returned valid, with incomplete custom callback checks (including custom slug uniqueness); the built-in slug uniqueness check ran. The slug was separately checked for an existing collision and none was found.
- **Not published:** `isPublished=false`, `publishedAt=null`. No live article URL or blog-index update is claimed. Awaiting owner approval to publish.
- Pre-edit backup: `docs/backups/sanity/2026-12-03-drip-irrigation-shrubs-article-before-edit.json` (commit `488cd7258fcac91a7f5d5b8dea21665d40d967c5`). Full audit: `docs/audits/2026-12-03-drip-irrigation-shrubs-article.md`.
- No application code, Sanity schema, Cloudflare, D1, Resend, DNS or Pages deployment changes.

## 2026-12-03 — Rain Bird brand-story cross-links added to product descriptions (Sanity Production)

- Added one short, localized closing paragraph with an inline link to the Rain Bird brand/history article to the end of all three rich-description locales (BG/RU/EN) for 85 active Rain Bird products.
- Scope: 26 nozzle products (spray and R-VAN), 20 sprinklers (static and rotor), 22 controllers and 17 solenoid valves. Other Rain Bird products and all unrelated brands were left unchanged.
- Localized links preserve the visitor's language: BG `/blog/rain-bird-istoriya-na-markata`, RU `?lang=ru`, EN `?lang=en`. The anchor copy was edited in the Humanizer style and adapted naturally to each language.
- The change was append-only: existing descriptions, technical claims, product names, specifications, prices, stock, SEO fields, images, references and schema were not rewritten.
- All 85 published Sanity documents were read back and verified to contain the expected link at the end of each BG/RU/EN description. No drafts remained after publication.
- Live Production pages returned HTTP 200 and rendered the link in sample pages for a nozzle, rotor sprinkler, controller and 9 V valve; RU and EN rendering was also checked on the nozzle page.
- Rollback manifest: `docs/backups/sanity/2026-12-03-rain-bird-product-article-link-before-edit.json`. Because this was append-only, rollback consists of removing the three uniquely keyed appended Portable Text blocks per product; original content was not overwritten.
- No application code, Sanity schema, Cloudflare configuration, D1, Resend or Pages deployment was changed.

## 2026-12-03 — Rain Bird brand article published in BG/RU/EN

- Published the new Rain Bird brand/history article in Sanity Production: `blogPost` ID `4e042cc2-5eb8-4d33-8b7f-3e220c1c3cea`, slug `rain-bird-istoriya-na-markata`.
- Set the blog visibility fields required by the live blog queries: `isPublished=true`, `publishedAt=2026-12-03T00:00:00.000Z`.
- Live article verified HTTP 200 in Bulgarian, Russian and English; localized title/description metadata, `index, follow`, category imagery/links and service links were confirmed. The blog index also lists the new article (20 posts).
- No application code, schema, Cloudflare configuration or Pages deployment was changed. Detailed evidence and the remaining service-record lookup discrepancy are in `docs/audits/2026-12-03-rain-bird-brand-article-draft.md`.

## 2026-12-03 — GSC product URL follow-up audit (read-only)

- Re-inspected historical noindex examples in `sc-domain:florial-bg.com` and checked current Production pages. The GSC noindex snapshots for `fitting-01311?lang=en`, `kavkazka-ela` (BG/RU/EN), `brahea-armata` and `rakat-na-buda` are stale relative to current HTTP 200 product pages with `index, follow`. `ispanska-ela`, `a44120`, `rain-bird-100-pga-9v` and `tsvetok-bordo` show indexed status in GSC.
- The old Washingtonia GSC snapshot remains stale after the deployed redirect. `maslina-3` remains a genuine 404/noindex URL with no exact historical Sanity or repository mapping; no redirect was guessed.
- The exact original third-party list of 11 URLs remains unavailable. Six examples from a wider historical 333-page GSC report and one separate Rain Bird example are documented, but must not be presented as the full 11.
- Detailed evidence and all crawl dates/IDs: `docs/audits/2026-12-03-product-slug-redirect-audit.md`. Read-only only; no Sanity, code, Cloudflare or Production changes.

## 2026-12-03 — verified legacy Washingtonia product URL redirect (released to Production)

- PR [#583](https://github.com/omaraandrey-dev/florial/pull/583) merged into `main` as `2a6b309b0df1d2c095af9c8cd8bd900c29fe2797`; `develop` was fast-forward synchronized to the same commit. Final branch comparison: identical, 0 ahead / 0 behind.
- Cloudflare Pages Production deployment `ec30449b-be4d-4a86-a4e9-f4a350ea0737` completed successfully from the exact merge commit; production aliases `https://florial-bg.com` and `https://www.florial-bg.com` are attached.
- Exact-head CI for PR head `5f251bca9ab1ae1d209796e3786e1f7df7f267d3`: full SSR/SEO regression [run 47095652017](https://github.com/omaraandrey-dev/florial/actions/runs/47095652017) passed; Blog/Studio validation [run 47095651970](https://github.com/omaraandrey-dev/florial/actions/runs/47095651970) passed. The draft-only quick smoke was skipped by its configured condition.
- Preview deployment `https://60abb3c6.florial.pages.dev` succeeded from runtime-bearing commit `1b0f320a7dcc1a8f02e77d9ac3def737776c5c15`. Full SSR/SEO regression used this exact Preview and verified 177 current plant routes, three locale-preserving legacy redirects, 51 category routes, 275 equipment products per locale, sitemap and all other route groups.
- Production verification after deployment: requests to `/product/washingtonia` in BG/RU/EN resolve to `/product/ventlieva-palyma-vashintoniya`; query parameters are retained, destination HTML is localized, `index, follow` and self-canonical. Unknown product URL remains HTTP 404 with `noindex, nofollow`. Firecrawl followed the redirects and reported final HTTP 200; the exact HTTP 301 status and query preservation were separately asserted by the Preview smoke using manual redirect handling.
- Published Sanity data was read-only. No Sanity documents/schema, D1, Cloudflare settings/secrets, DNS or Resend resources were changed.
- GSC still returns the previous crawl snapshot for Washingtonia (last crawl 2026-11-26) and old snapshots for Brahea/Buddha's hand. Current Production HTML is verified, but Google has not yet refreshed those crawl records. Recrawl remains a post-release action. `maslina-3` remains unmapped pending proof of its historical product identity; no speculative redirect was added.
- Detailed audit and scope: `docs/audits/2026-12-03-product-slug-redirect-audit.md`.


---

## 2026-12-03 — targeted Sanity image resizing in small UI components (develop)

- Owner-approved targeted follow-up to the existing image-delivery work; this does not resume the paused broad performance-optimization roadmap.
- Irrigation Assistant automation-product thumbnails now pass Sanity image URLs through `resizeSanityImageForDisplay(..., 160)` instead of requesting the original asset.
- ValveServiceCrosslink now requests its 1536×1024 Sanity image at a maximum display width of 640 px, retaining Sanity automatic format negotiation and the existing lazy-loading behavior.
- Added regression assertions to `tests/sanity-seo-image-url.test.mjs` for both component call sites.
- The Florial logo / default OG fallback in `index.html` and `src/lib/seo.ts` is intentionally unchanged.
- Validation and integration status: pending exact-develop-head CI and Preview checks. No Production deployment or live network-byte reduction is claimed.

## 2026-12-03 — Sanity SEO image URL optimization (released to Production)

- PR [#579](https://github.com/omaraandrey-dev/florial/pull/579) was squash-merged into `develop` as `b65c32b6d175c399c05fe7fd904ff0b530cc9421`; the standard release PR [#580](https://github.com/omaraandrey-dev/florial/pull/580) was squash-merged into Production `main` as `5f47cc12c763469026112b44852353ac7c397c23`.
- Cloudflare Pages Production deployment `f6cf77e1-47da-4e75-996d-3547ae88bed3` completed successfully from that exact merge commit. Production alias release is confirmed; no rollback was needed.
- Exact merge-SHA Blog/Studio validation [run 47088631126](https://github.com/omaraandrey-dev/florial/actions/runs/47088631126) passed: application/Pages type-check, lint, 635/635 tests, website build, Pages route manifest, migration syntax/read-only dry-run, Studio type-check and Studio build.
- Exact merge-SHA full Production SSR/SEO regression [run 47088631173](https://github.com/omaraandrey-dev/florial/actions/runs/47088631173) passed against the Production deployment. Exact Preview regression [run 47088314012](https://github.com/omaraandrey-dev/florial/actions/runs/47088314012) also passed against `https://ce656ea5.florial.pages.dev`.
- Full SSR coverage passed for homepage, services directory/details, blog index/articles, plant products/categories, equipment categories/products, contacts, About, robots, sitemap and non-indexable routes in BG/RU/EN. Production regression verified 19 published blog articles, 25 service details, 60 plant products + 17 plant categories per locale, 54 equipment categories per locale and 275 equipment products per locale; all reported checks passed.
- CI initially found and we corrected a real blog OG image URL mismatch plus two stale SSR expectations; the final exact-head and Production checks passed. Ordinary SSR images remain responsive and use `auto=format`; OG/Twitter and Product/Service/BlogPosting JSON-LD use fixed Sanity JPG URLs. OG dimensions are emitted only when reliable; Florial logo fallback (1547×581) is retained.
- `develop` was synchronized with the new Production main through merge commit `61a6c4bb868c384c7e868b2f4faf44098f1dd96f` without force-push. The documentation closeout now records this release.
- No Sanity documents/schema, Cloudflare settings/secrets, D1 data/schema, DNS, Resend, Manager upload limits or other Production resources were changed.
- Still open as post-release acceptance: verify social previews in Facebook/Telegram/Viber/WhatsApp; inspect transparent PNG OG previews because JPG may flatten alpha; validate Google Rich Results; collect comparable Sanity request logs. No measured traffic savings are claimed.

---



## 2026-12-03 — PR #577 merged; final branch and documentation reconciliation

- PR [#577](https://github.com/omaraandrey-dev/florial/pull/577) is merged into Production `main`. Merge commit: `2bc4342308b275d444e9b372978c95c56e63cb1b`.
- Pre-closeout `develop` head was `d37b77c2785620b336a36de7a9ff30140ab4d602`; it contained the Production merge through the synchronization commit. The five-file documentation closeout described here was committed afterward on `develop`; no force-push, reset, rebase or history rewrite was used.
- At the pre-closeout comparison, GitHub reported `develop` 15 commits ahead / 0 behind `main`, with **no changed files**. That 15-commit difference was retained branch history, not pending source changes. The subsequent five-file documentation closeout is the intentional diff for the final integration PR.
- Before the documentation closeout, core documentation blob checks confirmed identical content on both branches for `AI_INSTRUCTIONS.md`, `docs/AI/START_HERE.md`, `docs/AI/OPEN_QUESTIONS.md`, `CHANGELOG.md`, `docs/operations/BRANCH_HYGIENE.md`, the roadmap index and the Sanity API stabilization roadmap. The five files listed in this closeout are the deliberate documentation updates to integrate.
- Exact merge-SHA CI passed: Blog/Studio validation [run 47073687988](https://github.com/omaraandrey-dev/florial/actions/runs/47073687988) and full SSR/SEO regression [run 47073687973](https://github.com/omaraandrey-dev/florial/actions/runs/47073687973). The Draft-only quick smoke was skipped as intended for a Ready PR.
- Dedicated docs-only synchronize acceptance passed: [Blog/Studio gate run 47073392563](https://github.com/omaraandrey-dev/florial/actions/runs/47073392563) and [SSR/SEO gate run 47073392631](https://github.com/omaraandrey-dev/florial/actions/runs/47073392631); both lightweight workflows succeeded and skipped their expensive validation jobs because the latest relevant code had already passed.
- Cloudflare Pages skipped the docs/CI-only merge commit with `path_config`; no new Production build or deployment was expected or created. The latest successful Production deployment remains PR #576 deployment `d7f4feb3-abcb-462f-ac8b-292c64633a81`, from commit `235e935859b976478d4252f5228019021ef5fea6`.
- No runtime application code, Sanity documents/schema, D1 schema/data, Cloudflare settings/secrets, DNS or Resend configuration changed in PR #577. No Production deployment is claimed for this documentation/CI-only release.
- **Remaining roadmap work is separate:** obtain comparable full-UTC-day Sanity usage and request-level attribution for the 2–3 December measurement window; complete broad interactive browser QA when an approved browser session is available; verify repository branch-protection settings with an authorized administrator. Do not claim measured API savings from aggregate counters alone.
- The old open irrigation PRs #528 and #529 are not part of this integration and were not merged or modified.

---

## 2026-12-03 — reduce documentation and CI noise
- Dedicated documentation-only synchronize acceptance passed on head `b3e9868e1116036a5afec4bd5dd91581c2265d55`: Blog/Studio gate run [47073392563](https://github.com/omaraandrey-dev/florial/actions/runs/47073392563) succeeded and `validate` was skipped; full SSR/SEO gate run [47073392631](https://github.com/omaraandrey-dev/florial/actions/runs/47073392631) succeeded and `full-regression` was skipped. Draft quick smoke was skipped as intended for a Ready PR.
- Cloudflare Pages record `d8456354-01c0-4b5c-9024-9e25fb9f8831` for the same docs-only head is skipped with `path_config`; no Preview build ran. The docs-only CI acceptance is complete.
- Exact-head CI after gate hardening passed on `623d9ed438e9878082866d44a2a9047ac93feed2`: Blog/Studio validation run [47072949032](https://github.com/omaraandrey-dev/florial/actions/runs/47072949032) passed all tests, type-checks, lint and both builds; full SSR/SEO run [47072949033](https://github.com/omaraandrey-dev/florial/actions/runs/47072949033) passed. Draft quick smoke was skipped because the PR is Ready for review.
- Cloudflare Pages Preview record for `623d9ed438e9878082866d44a2a9047ac93feed2` was skipped (`is_skipped=true`, `skip_reason=path_config`); CI-only changes do not trigger a site build.
- Dedicated docs-only PR synchronize acceptance subsequently passed (runs 47073392563 and 47073392631); both lightweight gates succeeded and skipped the expensive validation jobs as intended.
- Hardened the commit-aware gate to inspect the actual expensive validation job for the exact relevant commit and PR. Only a successful or currently running validation is reusable; failed, cancelled, timed-out or skipped jobs trigger a retry. GitHub API failures still fail closed and run validation.

- Added a fail-closed commit-aware gate for Blog/Studio validation, full SSR/SEO regression and Draft quick smoke. Docs-only PR synchronize updates no longer cancel or repeat an existing validation for the latest relevant code commit; a new code commit or missing prior run still starts validation.
- Lightweight gate jobs are not cancellation-concurrent; documentation events cannot cancel an earlier gate. Only expensive validation jobs use per-PR cancel-in-progress concurrency, so docs-only updates cannot cancel code checks and newer code updates still supersede old checks.
- Blog/Studio now ignores docs/** and Markdown-only pushes. Full SSR/SEO watches its own workflow and the shared gate helper. Manual workflow dispatch remains available and always runs.
- Cloudflare Pages live settings were checked read-only: Preview is limited to develop, build watch paths exclude docs/**, and a docs-only deployment was skipped with skip_reason=path_config. No Cloudflare setting was changed.
- Documentation policy: batch related updates into one coherent commit; use Squash Merge for documentation-only integration PRs; do not rewrite historical branch commits.
- Blog/Studio validation passed (run 47071442481); full SSR/SEO passed (run 47071202124). A later full-regression event successfully skipped the heavy job after the lightweight gate confirmed an existing passing run (47071442407). A documentation-only follow-up is being used to verify the complete skip behavior. No app runtime, Sanity, D1, DNS, secrets or Production configuration changes are included.

---

## 2026-12-01 — PR #576 merged and released to Production; roadmap status supersedes earlier checkpoints

- PR [#576](https://github.com/omaraandrey-dev/florial/pull/576) was merged from `develop` to `main` with the owner's explicit approval.
- Merge commit: `235e935859b976478d4252f5228019021ef5fea6`. Live GitHub comparison confirms `main` and `develop` are identical at this commit (0 ahead / 0 behind).
- Cloudflare Pages Production deployment `d7f4feb3-abcb-462f-ac8b-292c64633a81` succeeded from that exact commit; production aliases include `florial-bg.com` and `www.florial-bg.com`.
- PR #576 releases the static Header identity (site name and logo metadata no longer fetched from Sanity) and route-scoped category-index SSR data. It complements the earlier static Header menu conversion and public published-read/CDN work. No Sanity content/schema, D1, DNS, Production secrets or Cloudflare settings were changed by this release.
- **Sanity API stabilization status:** Phase 0 baseline/attribution remains partial; Phase 1 inventory is complete; Phase 2 public published reads and Header/category request-scope changes are implemented and released; Phase 3 request tagging is implemented and CI-verified but actual tag attribution/automated monitoring remain open; Phase 4 automated regression and raw HTTP SSR/SEO checks passed, while broad browser QA and controlled volume measurement remain open; Phase 5 release is complete, with post-release verification pending; Phase 6 service/blog SSR seed reuse is released through PR #559.
- Latest aggregate Sanity snapshot available for 2026-12-01: direct API requests 0, API CDN requests 9,839 (month-to-date). This is an aggregate counter only: it does not identify tags/routes, expose blocked attempts, or prove savings.
- Comparable Cloudflare Production baseline for the complete UTC day 2026-11-30, before PR #576: 3,532 Pages Functions requests / 7,119 subrequests / 0 errors. The 2026-12-01 figures previously recorded were partial-day and must not be compared as full-day results.
- Owner-selected measurement window remains **2026-12-02 to 2026-12-03**. Compare complete UTC days, Sanity direct API and CDN counters, request-level attribution if an export becomes available, and Cloudflare Production Pages Functions separately. Do not claim causal reduction from aggregate counters alone.
- Interactive Preview smoke previously confirmed hydration, menu-to-category navigation and BG/RU/EN language switching for the tested category route. It was not exhaustive device/browser QA; mobile menu spot-check and catalogue/search/product/cart/irrigation-assistant functional coverage remain open. Console errors were not captured.
- Older entries below that say PR #576 is open/unmerged or release approval is pending are historical checkpoints and are superseded by this release record.

---

## 2026-12-01 — PR #576 interactive Preview smoke completed

- A read-only interactive browser session was completed against Preview `https://71c192b7.florial.pages.dev` (not Production). The page hydrated and rendered its Header and main content; the irrigation controllers category rendered with its category navigation.
- The visible language selector changed the category page to Russian and back to English. Confirmed Russian URL `/category/controllers?lang=ru`, document language `ru`, H1 `Контроллеры и программаторы для автоматического полива`; confirmed English URL `/category/controllers?lang=en`, document language `en`, H1 `Controllers and Programmers for Automatic Irrigation`.
- The interactive run also navigated from the homepage/menu to the irrigation controllers category. No forms were submitted and no cart/order data was changed. One automated menu interaction was reported as intercepted by an overlay and required a programmatic click workaround; treat this as an automation caveat requiring owner-side mobile menu spot-check, not as a confirmed user-facing defect.
- Browser console errors were **not captured** by the browser session; do not claim a clean console. Hydration and visible interaction smoke passed, but this is not exhaustive device/browser QA.
- Browser Use's separate integration remains credit-blocked; the interactive check above used the available Firecrawl browser session. Sanity request-level attribution remains unavailable from the current connector, so actual request savings are still unmeasured.

---

## 2026-12-01 — PR #576 exact-head CI and Preview HTTP verification

- Current `develop` HEAD at verification start: `de1f60eb670d751b7ab56c95179b1aeb781e78dd`; Production `main`: `77d1789da91887a7b6329692041d0f08fae6d1af`. PR [#576](https://github.com/omaraandrey-dev/florial/pull/576) remains open, Ready for review, mergeable, 86 commits ahead / 0 behind; no merge or Production release.
- Exact-HEAD GitHub Actions: validation [46655404838](https://github.com/omaraandrey-dev/florial/actions/runs/46655404838) **success**; full SSR/SEO regression [46655404821](https://github.com/omaraandrey-dev/florial/actions/runs/46655404821) **success**; quick smoke [46655404867](https://github.com/omaraandrey-dev/florial/actions/runs/46655404867) skipped by the configured Draft-only condition for a Ready PR.
- Runtime-bearing Preview [https://71c192b7.florial.pages.dev](https://71c192b7.florial.pages.dev) is confirmed deployed successfully from `6f385719c2fd629b75b90d235925a785e11babd7`; deployment ID `71c192b7-35bc-4c8d-867d-d48890f6d3cb`. Read-only HTTP checks returned 200 for BG homepage/category/About, RU and EN homepage/About/category routes. Locales are query-based (`?lang=ru` / `?lang=en`), not path prefixes.
- Raw HTML inspection confirmed static Header logo identity, no `florial-header-ssr-data`, homepage combined seed on homepage, and `florial-category-index-ssr-data` on category pages with only `language`, `equipmentCategories`, `plantCategories`. No interactive browser/hydration QA was performed; Browser Use previously returned `insufficient_credits`.
- A separate Pages deployment for documentation-only HEAD `de1f60eb670d751b7ab56c95179b1aeb781e78dd` (ID `81afe631-af41-450e-a4d4-7d40ff5a9b69`) is **skipped** with `skip_reason=path_config`; it is not a failed build and the runtime-bearing Preview above remains the tested deployment.
- Sanity Request Logs/request attribution are not exposed by the currently available Sanity connector actions; only aggregate usage counters are available. Measured API savings therefore remain unproven until request-level attribution and an approved Production release.
- No application source/tests, Sanity documents/schema, D1, Cloudflare settings/secrets, DNS, Resend or Production resources were changed. This update is documentation-only. Release gate remains explicit owner approval for `develop → main`.

---

## 2026-12-01 — Cloudflare Pages Functions baseline captured (read-only)

- Cloudflare GraphQL Analytics dataset `pagesFunctionsInvocationsAdaptiveGroups` is available for this account and returned daily Pages Functions metrics. This is separate from Sanity's metered usage counters.
- Full UTC day 2026-11-30, Production script `pages-worker--21633031-production`: 3,532 requests; 7,119 subrequests; 0 errors.
- Full UTC day 2026-11-30, Preview script: 14,871 requests; 24,215 subrequests; 0 errors (14,860 + 11 requests; 24,203 + 12 subrequests, split by success/clientDisconnected).
- Full UTC day 2026-11-29, Production: 2,692 requests; 5,151 subrequests; 0 errors (2,690 + 2; 5,150 + 1).
- Full UTC day 2026-11-28, Production: 7,520 requests; 12,649 subrequests; 0 errors.
- 2026-12-01 is partial at query time: Production 1,959 requests / 3,692 subrequests; Preview 21,334 requests / 34,898 subrequests. Do not compare a partial day with full days or attribute the Nov 30–Dec 1 changes to PR #576, which is not in Production.
- The full-day 2026-11-30 Production figures are a pre-PR-#576 reference point, not a causal before/after proof. Continue collecting full UTC days after any approved release and compare like-for-like periods.
- Source query grouped by date, Pages script, invocation status and usage model; no Cloudflare settings or resources were modified.

---

## 2026-12-01 — Sanity usage snapshot after monthly reset (aggregate only)

- Project `bxvcy0qs`, month-to-date snapshot: direct API requests 0; API CDN requests 9,839. Daily history: 2026-11-27 39,074 / 17,246; 2026-11-28 1 / 70,897; 2026-11-29 0 / 14,936; 2026-11-30 1 / 13,680; 2026-12-01 0 / 9,839 (direct / CDN).
- These are metered aggregate totals. They do not expose query tags/routes, do not prove absence of blocked attempts, and cannot establish causal savings. Sanity Request Logs / request attribution remain outstanding.

---

## 2026-12-01 — PR #576 release-gate work resumed

- Current repository state checked live: `develop` HEAD `e0b13d4108f85a4072287ea60b63dbf87151a679`; Production `main` HEAD `77d1789da91887a7b6329692041d0f08fae6d1af`. PR [#576](https://github.com/omaraandrey-dev/florial/pull/576) is open, Ready for review, mergeable, base `main`, head `develop`; no merge or Production release performed.
- The current PR HEAD's `validate` run [46653144647](https://github.com/omaraandrey-dev/florial/actions/runs/46653144647) and `full-regression` run [46653144635](https://github.com/omaraandrey-dev/florial/actions/runs/46653144635) both completed successfully. The Ready-PR `quick-smoke` job was skipped by the configured Draft-only condition.
- The full PR diff (16 files) was re-read. It contains the Header static brand identity, category-index SSR route scoping, regression tests, the focused smoke runner/workflow changes and documentation. No new code changes were made in this checkpoint.
- Cloudflare Pages API confirms the successful Preview deployment `71c192b7` was built from runtime-bearing source commit `6f385719c2fd629b75b90d235925a785e11babd7`. A newer Preview deployment `5c05e8ac` for the documentation-only HEAD `e0b13d4108f85a4072287ea60b63dbf87151a679` is queued and has not completed.
- Interactive Browser Use QA was attempted read-only against the deployment-specific Preview but the Browser Use service returned `insufficient_credits`; no browser interaction was performed. Raw HTTP/SSR CI is not a substitute for this QA. Continue when Browser Use credits are available.
- Sanity usage snapshot for 2026-12-01 reports month-to-date `apirequests=0`, `apicdnrequests=9839`; daily history: Nov 27 39,074 direct / 17,246 CDN; Nov 28 1 / 70,897; Nov 29 0 / 14,936; Nov 30 1 / 13,680; Dec 1 0 / 9,839. These are aggregate metered counters only. They do not attribute requests to routes/tags or prove blocked attempts/savings; Request Logs/attribution are still required.
- **Release gate remains open:** explicit owner approval is required before merging `develop → main` and releasing Production. Do not merge automatically merely because CI is green. No Sanity writes, D1 changes, Cloudflare settings/secrets, DNS, Resend or Production actions were made.

---

## 2026-12-01 — PR #576 final source audit and validation after logo ALT correction

- PR [#576](https://github.com/omaraandrey-dev/florial/pull/576) remains Ready for review, open and mergeable; it has not been merged. Production release still requires explicit owner approval.
- Final source-bearing revision: `6f385719c2fd629b75b90d235925a785e11babd7` (localized logo ALT correction); final checked PR branch checkpoint: `db1b0b46c9dbccafa8ce44a0d124d3e29364f470`. At this checkpoint `develop` was 80 commits ahead of `main`, 0 behind; the PR diff contained 16 files.
- Exact-head validation [run 46652563489](https://github.com/omaraandrey-dev/florial/actions/runs/46652563489) passed: 625/625 tests, application/Pages Functions type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and Studio build.
- Exact-head full SSR/SEO regression [run 46652563693](https://github.com/omaraandrey-dev/florial/actions/runs/46652563693) passed against deployment-specific Preview `https://71c192b7.florial.pages.dev`, built from runtime-bearing revision `6f385719c2fd629b75b90d235925a785e11babd7`. It covered all route groups and locales; the 21-request category-index boundary smoke passed across seven route classes in BG/RU/EN.
- The Ready-PR quick smoke [run 46652563633](https://github.com/omaraandrey-dev/florial/actions/runs/46652563633) was skipped by the configured Draft-only condition; this is expected, not a failure.
- Final diff review confirmed: Header identity is static; Content Lake queries for site name/logo metadata are removed; the logo image remains on Sanity CDN; category-index data is route-scoped; equipment `production` and plants `plants` remain separate Sanity dataset queries; static menu links are preserved. Logo ALT is localized in BG/RU/EN and does not repeat the brand name.
- Still open: interactive browser/hydration QA; measured Sanity API savings after an approved Production release using Request Logs/usage attribution; explicit owner approval for merge and Production release. No Sanity writes, D1 changes, Cloudflare settings/secrets, DNS, Resend or Production actions were performed.

---

## 2026-12-01 — PR #576 final release-gate checkpoint

- PR [#576](https://github.com/omaraandrey-dev/florial/pull/576) is Ready for review, open, unmerged and reported mergeable. No Production merge/deployment has occurred.
- Exact validation checkpoint HEAD: a00cf4e750a3370c9612313b542d4b3ef37e7928. Production main is 76 commits behind develop and is an ancestor (0 commits ahead of develop).
- Exact-head validation [run 46651706550](https://github.com/omaraandrey-dev/florial/actions/runs/46651706550) passed: 624/624 tests, application/Pages Functions type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and Studio build.
- Exact-head full SSR/SEO regression [run 46651706276](https://github.com/omaraandrey-dev/florial/actions/runs/46651706276) passed against deployment-specific Preview https://05ff1c9b.florial.pages.dev, built from runtime-bearing revision 18a3246f8d5ffb68e538ec559278c97adaa3297a. It covered homepage, services and 25 service details, blog and 19 articles, 60 plants/17 plant categories, 54 equipment categories/275 products, contacts, About, robots, 1,384 sitemap URLs and noindex routes in BG/RU/EN.
- The same full regression passed the focused category-index boundary smoke: 21 HTTP requests across seven route classes in BG/RU/EN. Category/product/About receive the category-index seed; homepage/services/blog/contacts do not.
- Quick-smoke run [46651706192](https://github.com/omaraandrey-dev/florial/actions/runs/46651706192) was skipped because the PR is Ready rather than Draft; this is expected under the two-tier workflow.
- The PR changes 16 files. Header brand name and localized logo metadata are static; the logo image itself remains on Sanity CDN. Header no longer queries Content Lake for site name/logo metadata. Category-index SSR data is route-scoped; page-specific catalogue and service data remain available where consumed.
- No Sanity writes, D1 changes, Cloudflare settings/secrets, DNS, Resend or Production changes were made.
- Still open: interactive browser/hydration QA (do not spend Browser Use credits without owner approval); measured Sanity API savings (measure only after an approved Production release using Request Logs/usage attribution); explicit owner approval for develop → main merge and Production release. No merge or Production deployment is authorized by this checkpoint.

---


## 2026-12-01 — Header identity and category-index loading separated


- Current PR: [#576](https://github.com/omaraandrey-dev/florial/pull/576), develop → main; PR is Ready for review, open, unmerged and reported mergeable.
- Exact current PR HEAD: 5ed3eeb1a4da40a35ccbff3b5351dbcb1227c644. Production main remains 77d1789da91887a7b6329692041d0f08fae6d1af; GitHub compare confirms develop is 73 commits ahead and 0 behind, with main as the merge base/ancestor.
- Latest runtime-bearing revision resolved by the full-regression workflow: 18a3246f8d5ffb68e538ec559278c97adaa3297a; the exact deployment-specific Preview was https://05ff1c9b.florial.pages.dev.
- Exact current-HEAD validation [run 46650699361](https://github.com/omaraandrey-dev/florial/actions/runs/46650699361) passed: 624/624 tests, application/Pages Functions type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and Studio build.
- Exact current-HEAD full SSR/SEO regression [run 46650699410](https://github.com/omaraandrey-dev/florial/actions/runs/46650699410) passed. It verified BG/RU/EN homepage, services and 25 service details, blog and 19 articles, 60 plants/17 plant categories, 54 equipment categories/275 products, contacts, About, robots, 1,384 sitemap URLs and noindex routes. The focused category-index route-boundary smoke passed 21 HTTP requests across seven route classes and all three locales.
- Quick-smoke check [run 46650699331](https://github.com/omaraandrey-dev/florial/actions/runs/46650699331) was skipped because PR #576 is Ready rather than Draft; this is the configured two-tier workflow behavior, not a failed check. An expanded standalone quick smoke previously passed on earlier PR HEAD 90c8a73f4c2bbf8a76bc37458ca16dc0e3d06393 (run 46649977444); the current full regression independently covers the expanded category-index boundaries.
- Code scope: Header brand name and localized logo metadata are static; the logo file itself remains served from Sanity CDN. Header no longer queries Sanity for site identity/logo metadata. Category-index SSR seed is limited to About/category/product routes; homepage keeps its combined seed; services/blog/contacts do not receive the category-index seed. Page-specific catalogue/service data remains available where consumed.
- No Sanity writes, D1 changes, Cloudflare settings/secrets, DNS, Resend or Production changes were made.
- Still open: interactive browser/hydration QA (not performed; do not spend Browser Use credits without owner approval); measured Sanity API savings (only measurable after an approved Production release using Request Logs/usage attribution); explicit owner approval for develop → main merge and Production release. No merge or Production deployment is authorized by this checkpoint.

---

## 2026-12-01 — Expanded category-index SSR route-boundary smoke

- Extended `scripts/smoke-header-ssr-seed.mjs` to validate BG/RU/EN category, product and About routes receive the category-index seed, while homepage, services, blog and contacts do not. The test validates seed language, category arrays, productCount and excludes unrelated fields.
- Added a manual `workflow_dispatch` path to `.github/workflows/ssr-quick-smoke.yml`; it requires an exact deployment-specific Cloudflare Pages Preview URL and does not fall back to Production.
- The previous successful run 46633545205 covered the earlier, narrower check only. Expanded route matrix passed on exact PR HEAD `6ddca29082c754d8b76cc7b755ad7aa878c312e4` in [run 46649801042](https://github.com/omaraandrey-dev/florial/actions/runs/46649801042), against Preview `https://05ff1c9b.florial.pages.dev` (21 HTTP requests, seven route classes in BG/RU/EN).
- No application runtime, Sanity data/schema, Cloudflare configuration, D1 data/schema, Resend, DNS or Production files were changed.

---


- PR #576 implements a static Florial brand identity in Header: the site name and localized logo ALT/TITLE are code-owned; Header no longer receives siteSettings or requests the logo/site name from Sanity.
- The official logo is referenced by its fixed asset URL and transformed through the existing image helper. The image itself is still served by Sanity's CDN; this is not a Sanity Content Lake/GROQ query.
- The former shared Header SSR payload is replaced with a category-index-only payload. It is injected only on /about, /category/*, /product/* and /products/*; homepage uses its own combined content seed. Other routes do not receive the category-index payload.
- About remains in scope because AboutPage reads category images. Homepage service fallback is restricted to the homepage; page-specific service data remains separate.
- PR #576 was marked Ready for review to run the complete release-gate checks; it remains open and unmerged. Validated code/test head: 9ff7313a719075e1c9f24904090e274fe08a9c1b. Ten documentation-only commits followed the validated code/test head. GitHub compare 9ff7313a719075e1c9f24904090e274fe08a9c1b...97510d8c3bf5e34f144dc12496536833a4964b96 confirms exactly four changed files (CHANGELOG.md, docs/TECHNICAL_PASSPORT.md, docs/AI/CURRENT_STATE.md and docs/AI/OPEN_QUESTIONS.md), with no source or test changes. The checkpoint develop HEAD was 97510d8c3bf5e34f144dc12496536833a4964b96; Production main was 77d1789da91887a7b6329692041d0f08fae6d1af and remained its ancestor. Subsequent documentation-only commits on develop updated only these shared records; no runtime or test files changed.
- Exact PR integration validation run [46643743016](https://github.com/omaraandrey-dev/florial/actions/runs/46643743016) passed: 624/624 tests, application/Pages Functions type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and Studio build.
- Full SSR/SEO regression run [46643742756](https://github.com/omaraandrey-dev/florial/actions/runs/46643742756) passed against the exact Preview https://05ff1c9b.florial.pages.dev, built from runtime-bearing ancestor 18a3246f8d5ffb68e538ec559278c97adaa3297a. It passed homepage, services, 25 service details, blog index/19 articles, 60 plants/17 plant categories, 54 equipment categories/275 equipment products, contacts, About, robots, sitemap (1,384 URLs) and noindex checks in BG/RU/EN.
- Current-head quick smoke [46633545205](https://github.com/omaraandrey-dev/florial/actions/runs/46633545205) passed, including the focused page-scoped category-index seed step. The focused smoke confirmed BG/RU/EN category payloads contain only category data and contacts receive no category-index seed.
- No Production merge/deployment, Sanity write, D1 change, Cloudflare configuration/secret change, DNS or Resend action occurred. Sanity API usage savings remain unmeasured and require post-release Request Logs/usage attribution.

---

## 2026-12-01 — develop/main reconciliation completed

- Reconciled Production `main` into the permanent `develop` branch with a two-parent merge commit: `1ad090806b36aface4b61e118d5ea1e8d96273a4`.
- Merge parents: previous `develop` `63793bf90841cad525bcab9192f63caa6c1b7e0e`; Production `main` `77d1789da91887a7b6329692041d0f08fae6d1af`. GitHub compare after synchronization: `develop` ahead 25 / behind 0; `main` is an ancestor of `develop`.
- Recovery ref preserved: `backup/develop-pre-reconciliation-2026-12-01` at the pre-sync develop SHA. No force-push, reset, rebase or history rewrite.
- Conflict resolution: use the final Production `src/App.tsx` and `src/components/Header.tsx` as the authoritative implementation; this preserves `shellServices` for About/Home page cards while keeping the static Header independent of Sanity category/service menu arrays. The develop-only static-navigation regression test was retained and adapted to the final `*_MENU_ITEMS` implementation.
- PR #575 closed as merged by the two-parent synchronization commit. Superseded Draft PR #572 closed without merging; its regression test remains in `develop`.
- Exact reconciliation validation: GitHub Actions run [46627787867](https://github.com/omaraandrey-dev/florial/actions/runs/46627787867) succeeded — 625/625 tests, app/Pages type-check, lint, website build, route manifest, read-only migration dry-run, Studio type-check and build.
- Cloudflare Pages Preview deployment `8e16aa86-b085-47ad-b205-6471876cb35c` succeeded from exact develop merge SHA; URL: https://8e16aa86.florial.pages.dev. This confirms build/deploy, not interactive browser QA or full raw-HTTP SSR regression.
- Cloudflare Pages project read-only configuration confirms Production branch `main` and Preview branch include `develop`. Production configuration was not changed.
- GitHub branch-protection endpoint returned 403 for this integration; repository rulesets endpoint returned an empty list. Effective branch protection settings therefore remain **NOT CONFIRMED** and must be checked by an authorized repository administrator in GitHub Settings.
- No Production `main` changes, Sanity writes, D1 changes, Cloudflare settings/secrets changes, DNS or Resend actions occurred.

---

## 2026-12-01 — Static Header navigation released to Production

- PR [#573](https://github.com/omaraandrey-dev/florial/pull/573) merged into `main` as `b74062ca371ac681297f52148016fa6391d3f7a6`.
- `src/components/Header.tsx` now owns fixed BG/RU/EN menu definitions for plants, irrigation equipment and services. The plants list preserves all 16 current non-root plant categories; the equipment list preserves all 10 current direct children of the all-irrigation category. Both root catalogue links remain first.
- Services menu is a fixed six-link sequence: all services, landscape design → landscape architect, landscaping → gardener, irrigation systems → irrigation engineer, roll turf → lawn specialist, and engineer-focused irrigation equipment delivery.
- Removed dynamic category/service arrays from Header props and removed the two client fallback category-list requests used only for Header menu population. The shared page-service projection remains for About/Home page cards; catalogue category SSR data and homepage content seeds remain unchanged.
- Exact-head GitHub Actions run `46621304565` succeeded: 622/622 tests, application/Pages Functions type-check, lint, website build, Pages route manifest, read-only migration dry-run, Studio type-check and Studio build.
- Cloudflare Pages Production deployment `b16498f9-ea2a-46ad-aea6-02ae659f80ab` succeeded from exact merge SHA `b74062ca371ac681297f52148016fa6391d3f7a6`; build and deploy stages passed at 2026-12-01 09:57:54 UTC. Production aliases: `https://florial-bg.com` and `https://www.florial-bg.com`.
- The Production homepage was opened and its Bulgarian content rendered. Specialist routes were verified against the existing App route handling and sitemap; interactive browser/hydration QA was not performed, and the web crawler could not independently open those route URLs.
- No Sanity documents/schemas, D1, Cloudflare settings/secrets, DNS, Resend, Footer or global Header layout were changed.

---

## 2026-12-01 — Header navigation switched to fixed menu definitions

- Replaced Sanity-driven Header menu entries for plants, irrigation equipment and services with explicit localized BG/RU/EN definitions in `src/components/Header.tsx`.
- Plant menu keeps the complete current 16 non-root category links plus “All Plants”; equipment menu keeps the 10 current direct child categories plus “All irrigation equipment”.
- Services menu is now a fixed six-link sequence: all services, landscape design → landscape architect, landscaping → gardener, irrigation systems → irrigation engineer, roll turf → lawn specialist, and engineer-focused irrigation equipment delivery.
- Removed dynamic category/service props from the Header and removed the client fallback category-list requests that existed only to populate those menu entries. The shared page-service projection remains for the service cards used by AboutPage/HomePage when a full page seed is unavailable; catalogue category data and homepage content seeds remain unchanged.
- All category/service destinations use existing published slugs/routes. No Sanity documents/schemas, D1, Cloudflare settings/secrets, DNS, Resend, Footer or global Header layout were changed.

---

## 2026-12-01 — PR #568 Production release and branch synchronization

- PR [#568](https://github.com/omaraandrey-dev/florial/pull/568) merged into `main` on 2026-12-01 as merge commit `e7a89563e2c44f5335eb694d960d557320e3fe9d`.
- Exact pre-merge `develop` head `45116e66773b921bbfac7e4264106b2909ae3aa2`: Blog/Studio validation run `46441944813` passed; full SSR/SEO regression run `46441945079` passed. The Ready-PR quick smoke was correctly skipped (`46441944850`); the earlier Draft smoke passed (`46417665295`).
- Cloudflare Pages Production deployment `fb6a8b35-1518-4158-a9cf-d8bf9ce38353` succeeded from the exact merge commit `e7a89563e2c44f5335eb694d960d557320e3fe9d` on 2026-12-01 09:12:26 UTC. Deployment URL: https://fb6a8b35.florial.pages.dev; production aliases are managed by Pages.
- Public delivery-zone tariff display now uses the published Sanity API CDN; checkout/order validation remains on the direct Live API. No Sanity content/schema, D1, Cloudflare settings/secrets, DNS or Resend changes were made.
- `develop` was fast-forward synchronized to the new `main` merge commit without force-push, rebase or history rewrite.
- No measured Sanity API savings are claimed. Fresh post-reset Request Logs/usage attribution and interactive browser/hydration QA remain open.

---

## 2026-11-30 — develop/main synchronization and exact-head verification

- **Branch sync:** `develop` contains current Production `main` through two-parent merge commit `cae0b5a8927d193210aa254e0a6bf09f526e172c` (parents: pre-sync develop `6ce7d629732327db1ca7930bed08e2eb18b02339` and main `25d1906e47b19e9f39176096d003a3f66bc0af2b`). GitHub compare: 94 commits ahead, 0 behind. No force-push, rebase, reset or history rewrite.
- **Exact merge-head checks:** `validate` run [46428652500](https://github.com/omaraandrey-dev/florial/actions/runs/46428652500) passed; full SSR/SEO regression run [46428652502](https://github.com/omaraandrey-dev/florial/actions/runs/46428652502) passed; Cloudflare Pages Preview check completed successfully for the same commit.
- **Quick smoke:** run `46428652275` was skipped because PR #568 was already Ready (not Draft). This is the configured two-tier behavior, not a failure. The earlier Draft quick smoke run `46417665295` passed. The workflow on develop includes the `BASE_SHA` ancestry guard and never substitutes Production for a missing Preview.
- **PR #568:** open, Ready for review, mergeable, base `main`, head `cae0b5a8927d193210aa254e0a6bf09f526e172c`. It remains unmerged; no Production release has occurred.
- **Remaining scope in PR #568:** public delivery-tariff display in `src/pages/IrrigationSupportPage.tsx` now reads from the published Sanity CDN; its regression test is in `tests/sanity-live-api-tagging.test.mjs`. Checkout/order validation remains on Live API. Other PR changes are documentation/status updates.
- **Safety boundary:** no Production merge/deployment, Sanity write, D1 change, Cloudflare settings/secrets change, DNS change or Resend action was performed by this synchronization.
- **Still open:** owner decision before any `develop → main` release; post-reset Sanity Request Logs/usage attribution; interactive browser/hydration QA. CI/Preview validation of the synchronized head is complete. HTTP smoke counts are not Sanity API usage measurements.

---

## 2026-11-30 — validation checkpoint and roadmap status reconciliation

## 2026-11-30 — two-tier SSR/SEO CI implementation (develop)

- Added a representative BG/RU/EN quick SSR smoke for Draft PRs. It derives one plant product, one equipment product, one service and one blog article from published server-rendered index pages; checks homepage, categories, details, contacts, About, robots, sitemap and noindex routes without direct Sanity inventory queries.
- Added `.github/workflows/ssr-quick-smoke.yml`; it waits for the exact Cloudflare Pages Preview associated with the latest runtime-bearing ancestor and runs only while the PR is Draft.
- Updated `.github/workflows/ssr-seo-regression.yml`: full regression is gated to Ready PRs, subsequent commits to Ready PRs, Production pushes and manual dispatch. Tests/workflow-only paths no longer independently trigger the full suite; quick-smoke file is excluded from full-suite triggers.
- Full dynamic SSR/SEO coverage remains intact for the release gate. No application runtime, Sanity data/schema, D1, Cloudflare configuration/secrets, DNS, checkout or order behavior changed in this CI task.
- Implementation is on develop and included in PR #568. Quick workflow execution, Ready-PR full validation and Production release are pending exact-head verification. No measured Sanity API or Pages Functions savings are claimed.

- Re-verified GitHub: main 7587431a9b03a1e443fdfb725201014a6fc63938 remains an ancestor of develop.
- At the documentation-closeout checkpoint before this update, develop was 614c8c5036f5bb865b32941ae22f1f7e50733f43 (ahead 68 / behind 0 versus main). A comparison from the validated code/test head e33599b66c4b69816e189acdc3b50fffe68d0c50 confirms the 12 intervening commits changed documentation files only; no source or test files changed. This closeout adds further documentation-only commits, so query GitHub for the live HEAD.
- Confirmed the three stale SSR seed test assertions are already corrected. Exact code/test head e33599b66c4b69816e189acdc3b50fffe68d0c50 passed Blog/Studio validation run 46410937076 (620/620 tests and all build/type/lint checks) and full SSR/SEO run 46410937018.
- Re-verified Cloudflare Preview deployment 839b9b2f-7fe4-4215-b7fb-540a6680971c (success, runtime source d2fb95a1a63dde9ad14941849713d0adc12c159d) and current Production deployment b7a43e9c-4784-4ac2-835a-837a72687153 (success, main source 7587431a9b03a1e443fdfb725201014a6fc63938).
- Read-only Sanity Usage API snapshot for 2026-11-30: API Requests 253,868 / 250,000; API CDN Requests 147,482 / 1,000,000. Direct API zero daily counts after quota exhaustion are not interpreted as proof of zero attempts.
- Reconciled the Sanity API stabilization roadmap status board and refreshed CURRENT_STATE, TECHNICAL_PASSPORT and OPEN_QUESTIONS. No runtime code, tests, Sanity content/schema, D1, Cloudflare configuration/secrets or Production deployment changed in this documentation update.
- Remaining: fresh Request Logs after the 2026-12-01 reset, interactive browser QA, and explicit owner approval for any Production release. PR #568 remains Draft/open.

---
## 2026-11-30 — SSR seed test correction and exact-head validation (PR #568)

- **Test correction on develop:** updated `tests/homepage-ssr-seed.test.mjs` so it checks the homepage `BlogSection` SSR seed reuse without requiring menu-only blog records in Header. Updated `tests/sanity-header-ssr-seed.test.mjs` to inspect only the actual `<Header />` props, while explicitly keeping the homepage `initialBlogPosts` flow separate. No application runtime code was changed by this correction.
- **Exact-head Blog/Studio validation passed:** GitHub Actions run `46410937076`, commit `e33599b66c4b69816e189acdc3b50fffe68d0c50`; 620/620 tests passed, plus application/Pages type-check, lint, website build, route-manifest validation, migration syntax/dry-run, Studio type-check and Studio build.
- **Exact-head full SSR/SEO regression passed:** run `46410937018`, same PR head `e33599b66c4b69816e189acdc3b50fffe68d0c50`. It resolved runtime-bearing source `d2fb95a1a63dde9ad14941849713d0adc12c159d` and Preview deployment `839b9b2f-7fe4-4215-b7fb-540a6680971c` (`https://839b9b2f.florial.pages.dev`, success). BG/RU/EN raw HTTP SSR/SEO regression passed across homepage, services, 25 service details, 19 blog articles, 60 plants, 17 plant categories, 54 equipment categories, 275 equipment products, contacts, Header seed, About, robots, sitemap (1,384 URLs) and noindex routes.
- **Delivery tariff CDN validation:** `IrrigationSupportPage` CDN implementation and `browser.delivery.zones` regression assertion are included in the validated head; checkout/order validation in `functions/api/orders.ts` remains Live. No measured reduction in Sanity requests is claimed.
- PR [#568](https://github.com/omaraandrey-dev/florial/pull/568) is Draft and open for validation/review only. `main` remains `7587431a9b03a1e443fdfb725201014a6fc63938`; no merge, Production deployment, Sanity writes, D1 changes or Cloudflare configuration/secrets changes occurred. Interactive browser/hydration QA remains unperformed.

---

## 2026-11-30 — main/develop synchronized; delivery tariff CDN remains develop-only

- **Branch synchronization completed:** `main` HEAD `7587431a9b03a1e443fdfb725201014a6fc63938` is now an ancestor of `develop`. Merge commit: `2bd63860471c63b83d98f63d1927e1d24b517823`; parents are previous develop `7ddd18b18c9716c0931121010a87093a992c316f` and main `7587431a9b03a1e443fdfb725201014a6fc63938`. Post-merge GitHub compare: develop ahead 43, behind 0.
- The merge commit deliberately preserves the exact pre-sync develop tree (`ed22e263d79fae5dbd941877aaea65fb61264ed2)); no source, tests, data, Sanity, D1, Cloudflare configuration or Production files were changed by the synchronization. Six runtime/test files from the main-side merge were verified byte-identical on both branches before sync; main-side documentation content was present in develop, with newer develop-specific roadmap/status updates retained.
- PR #567 was superseded by this merge commit and is closed; no force-push, reset, rebase, branch deletion or Production deployment was performed.
- **Production state remains unchanged by this sync:** main remains the deployed Production branch. Its latest known deployment is `b7a43e9c-4784-4ac2-835a-837a72687153`, source commit `7587431a9b03a1e443fdfb725201014a6fc63938`, status success.
- **Delivery tariff CDN change:** the owner-approved change remains on develop only: `src/pages/IrrigationSupportPage.tsx` uses the published API CDN; checkout/order validation in `functions/api/orders.ts` remains Live. Exact-head CI/Preview validation and Production release are not yet confirmed.
- **CI evidence boundary:** GitHub Actions run `46390965796` for main commit `7587431a9b03a1e443fdfb725201014a6fc63938` failed 3 of 620 tests (tests 200, 572, 575; stale homepage/Header SSR seed assertions); full SSR/SEO regression run `46390965706` succeeded. No Actions run/status was returned for merge commit `2bd63860471c63b83d98f63d1927e1d24b517823` at the time of this entry. Do not claim exact-merge CI success.

---

## 2026-11-30 — Public delivery tariffs moved to Sanity API CDN (develop)

- Changed `src/pages/IrrigationSupportPage.tsx` to use the existing published `sanityClient` (`useCdn: true`) for public delivery-zone tariffs. The query, fields, sorting, localization, loading/error/empty states and request tag `browser.delivery.zones` are unchanged.
- Owner confirmed delivery tariffs change roughly annually or less often; a short CDN propagation delay is acceptable. The published API CDN is therefore the correct read path for this informational page.
- Updated `tests/sanity-live-api-tagging.test.mjs`: the support-page request is no longer classified as a direct Live API callsite; a regression assertion now requires the published CDN client and preserves the request tag. Authenticated Manager category operations remain on Live API.
- Checkout/order validation in `functions/api/orders.ts` is unchanged and remains authoritative on the Live API. No Sanity documents/schema, D1, Cloudflare settings/secrets, Header, menu, Footer or Production were changed.
- Code commit: `d2fb95a1a63dde9ad14941849713d0adc12c159d`; regression-test commit: `c8ea1cb7cf89dc49c1744d21ba3640215f5a1835`. CI/Preview validation is pending for the updated develop head; no measured request savings or Production release is claimed.

---

## 2026-11-29 — Curated Portfolio menu and removal of Header blog seed (develop)

- Replaced automatically loaded recent blog cards in the Header Portfolio submenu with five fixed links: the full blog index first, followed by the landscape project, irrigation cost, palm garden and olive garden articles. BG/RU/EN labels use the existing localized URL helper.
- Removed the Header-only blog list from the non-homepage SSR seed and from the homepage-derived Header prop. The homepage BlogSection still receives its own latest/pinned article data; the /blog index and article pages are unchanged.
- Removed the nested blogPost GROQ projection from fetchHeaderSeed(); bumped its production Cache API namespace from shell-v3 to shell-v4 to prevent stale payload reuse.
- **Request-count boundary:** the blog projection was a field inside the existing combined production GROQ request, not a separate Sanity request. This change removes that subquery and its returned records, but does not reduce the two upstream CDN request calls used by the shared Header seed (production + plants). Actual usage impact remains unmeasured. Sanity live read verification was blocked by the current API Requests quota; the four article slugs were confirmed against the public published blog index/article links.
- No Sanity documents/schema, homepage BlogSection data, routes, Header layout, Cloudflare settings/secrets, D1 or Production were changed.
- **Preview measurement:** BG Header seed JSON 119,015 bytes versus the previous Preview 119,880 (−865 / −0.72%); RU 119,015 versus 119,861 (−846 / −0.71%); EN 119,015 versus 119,707 (−692 / −0.58%). This is the seed JSON payload only, not a reduction in Sanity API request count.
- **CI passed on PR head `3d80f2d0d5b8dac3d639d8853aa83a017592b607`:** Blog/Studio validation run `46275219030` (620/620 tests, application/Pages type-check, lint, website build, Pages route manifest, Studio type-check/build); full SSR/SEO regression run `46275219071` passed against Preview `https://60d7bb2b.florial.pages.dev` for BG/RU/EN and all tested public route groups. Preview runtime-bearing source was `67ad271cacf468d30deeb6c67684b1f0d9b65aa4`.
- Interactive browser/hydration QA was not run. PR #566 remains Draft; main and Production are unchanged.

---

## 2026-11-29 — Header seed cache versioning and live payload measurement

- **Cache correction:** the Preview was returning the previous broad Header seed despite the compact GROQ projection in source. The Header production-seed cache key was still shell-v2; changed it to shell-v3 so the candidate no longer reuses the old projection entry.
- **Live Preview:** Cloudflare Pages deployment b8f3eb48-9a7a-46d5-aeae-e2368e9746e4, source commit 73ff350f17382506c3dfdfec009a1d5d706613ef, successful. Live SSR response now contains no service imageAlt/imageAltEn/imageAltRu fields and no blog cover/publishedAt/tags fields.
- **Measured Header seed JSON (BG /contacts):** Production baseline 130,735 UTF-8 bytes; Preview 119,880 bytes; reduction 10,855 bytes (8.30%). The same Preview smoke reports RU 119,861 bytes and EN 119,707 bytes. This is payload-size reduction, not fewer GROQ requests.
- **Regression strengthened:** scripts/smoke-header-ssr-seed.mjs now asserts the removed fields are absent in live HTML and prints seed/full-HTML byte counts for BG/RU/EN. The static regression test expects cache namespace shell-v3.
- **Exact current PR-head CI:** Blog/Studio validation run 46269769639 — success, 620/620 tests, application/Pages and Studio type-checks, lint and both builds; full SSR/SEO regression run 46269769777 — success against https://b8f3eb48.florial.pages.dev for all route groups/locales.
- **Still open:** post-reset Sanity Request Logs / API usage attribution after 2026-12-01; interactive browser hydration/navigation/cart QA. Browser Use could not start because the connected Browser Use project has insufficient credits; no top-up was requested or performed. Raw HTTP smoke is not interactive browser QA.
- PR #566 remains Draft for owner review. main remains 87eb382445723de8951fcc58695a4d19a3a00c4c; no Production deployment, Sanity content/schema write or Cloudflare settings/secrets change was made.

---

## 2026-11-29 — compact non-homepage Header SSR payload (develop)

- Reduced the regular non-homepage Header SSR seed's active-service projection to fields consumed by the shared shell; removed the unused service image ALT triplet from both the middleware query and the matching browser fallback query. The service image URL and all menu/homepage fields remain.
- Reduced the three regular Header blog entries to `_id`, `slug` and the requested localized title with Bulgarian fallback. Cover, caption, tags, publication date and teaser description are no longer fetched solely for the Header menu.
- Kept the homepage's separate `latestPosts` projection unchanged. Equipment/plant category projections, including `productCount`, are unchanged.
- Added a focused regression test for both compact projections and the fallback parity.
- Code/test commits are on `develop`. Blog/Studio validation run `46267236784` passed on code/test head `d6de2ec7124d3e05d7df8747b47ff26c28983c4a` (620/620 tests, app/Pages type-check, lint, website build, Studio type-check/build and read-only checks). Full SSR/SEO regression run `46267236786` passed against Preview `https://621258c3.florial.pages.dev`, built from runtime-bearing commit `b3c4df790bc3a26041cd83811c0ed81fd40e8d6f`. After documentation closeout, both workflows also passed on current PR head `bbd87c305d1cb84275760a9d8f2db8007da8c07c`: validate run `46267506697` and full-regression run `46267506717`. Payload-byte and post-release Sanity usage measurement remain open; query count is unchanged. No Sanity content/schema, Header UI, Production or Cloudflare configuration was changed.

---

## 2026-11-29 — unified roadmap and address-role documentation synchronization

- Added [the unified roadmap status index](docs/roadmaps/ROADMAP_STATUS_INDEX_2026-11-29.md) as the current cross-workstream source of status and priorities. Updated START_HERE and the active roadmap summaries to point to it.
- Reconciled current status for Sanity API stabilization / PR #559, Cloudflare Pages Functions static exclusions, SSR Content v1, SEO, Google Shopping, Manager Web Push, irrigation solver and paused performance work. Historical dated records remain intact.
- Owner reconfirmed the address roles: registered company address — Cherno More St №28, Nessebar; customer-facing garden-centre address — Han Krum St, Nessebar (near Janet); Ravda is a separate active garden-centre location. The earlier apparent address discrepancy is resolved.
- Updated OPEN_QUESTIONS, CURRENT_STATE, TECHNICAL_PASSPORT and Local SEO audit addendum. No runtime code, Sanity documents/schemas, D1, Cloudflare settings/secrets, Google profiles or Production data were changed.
- Documentation changes are being prepared on the existing `develop` branch for the normal `develop → main` review/release flow. No merge or Production deployment is claimed by this entry.

---

## 2026-11-29 — PR #559 Production release and first post-release measurement

- **Release:** PR #559 merged into `main` with merge commit `90bcdec0126f7d64d8594c1df848c9f567cafb3d`. At runtime release, `develop` was fast-forward synchronized to `90bcdec0126f7d64d8594c1df848c9f567cafb3d`. Documentation-only PRs #561 and #562 then merged; `main` and `develop` remain synchronized. These documentation-only commits did not change runtime code or trigger a Production deployment.
- **Cloudflare Pages Production:** deployment `1918801c-fb73-4be3-9c41-25f33329ee90`, status `success`, exact source SHA `90bcdec0126f7d64d8594c1df848c9f567cafb3d`, branch `main`. Build completed at 2026-11-29 08:57:17 UTC; deploy completed at 08:57:27 UTC. Production aliases include `https://florial-bg.com` and `https://www.florial-bg.com`.
- **Pre-release Preview evidence:** Pages Functions requests 94,519 → 76 in the same 00:00–07:00 UTC window (28 Nov before / 29 Nov after route-manifest deployment), Preview subrequests 141,939 → 95. This is Preview-only and not a Production savings claim.
- **Sanity pre-release sample (read-only, before Production deployment):** monthly API Requests 253,868; API CDN Requests 131,233. 29 Nov daily history then showed API Requests 0 and API CDN Requests 2,000.
- **Sanity first post-release sample (read-only, 29 Nov):** monthly API Requests 253,868; API CDN Requests 133,703. 29 Nov daily history showed API Requests 0 and API CDN Requests 4,470. The CDN counter rose by 2,470 between the two samples, but the interval/traffic exposure is not normalized; do not interpret this as a per-user rate or proven savings. No new direct API usage was recorded in the daily counter. The monthly direct API allowance remains exceeded until the next reset.
- **Production public-page inspection:** homepage BG/RU/EN, services directory and detail, blog index and article, plant catalogue/product detail, equipment catalogue and contacts returned the expected localized content through public page inspection. The full automated raw HTTP SSR/SEO regression passed on the matching Preview. A separate automated raw HTTP Production marker suite and interactive browser/hydration QA were not run; do not claim them as passed.
- **Separate content discrepancy found during Production inspection:** `/contacts` currently displays the Nessebar address as Han Krum / near Janet. This differs from the previously owner-confirmed official address Cherno More 28. No Sanity content was changed; verify and correct only under a separate explicit content approval.
- **Next measurement:** obtain Cloudflare Pages Functions Analytics for the first complete post-release UTC day and compare equivalent periods; after 2026-12-01 reset, export Sanity Request Logs and separate successful direct API, blocked direct API and API-CDN requests. Preserve the route/tag/time breakdown.
- No Sanity content/schema, D1 data/schema, Cloudflare settings/secrets, DNS, order records or email behavior were changed by this release.

## 2026-11-29 — Owner authorized release preparation for PR #559

- **OWNER DECISION:** The owner explicitly approved the first release option: lift the prior documentation-file hold for this PR and proceed toward integrating the verified Sanity/SSR and Cloudflare Pages Functions improvements into `main`. PR #409 itself remains untouched.
- **Verified code-bearing revision:** `5a715ea96abcebc39af1ffb6fc52a617c59a59b2`; successful Preview `caff3dff-0a84-4bab-b52c-da14f324dbaf` (`https://caff3dff.florial.pages.dev`).
- **Exact PR-head checks after CI correction:** Blog/Studio validation run `46244369423` — success; full SSR/SEO regression run `46244369392` — success. The regression resolved the latest runtime-bearing ancestor `5a715ea` and tested the exact current PR checkout against the corresponding successful Preview.
- **CI correction:** `.github/workflows/ssr-seo-regression.yml` now resolves the latest runtime-bearing ancestor for docs/workflow-only PR head commits, avoiding false timeouts when Cloudflare correctly skips a new Preview deployment. This behavior was exercised successfully by run `46244369392`.
- **Release readiness boundary:** owner authorization is granted; final merge is pending completion of documentation closeout, current-head check review and Production release verification. Browser interaction/hydration QA remains explicitly unverified. Sanity usage attribution remains pending fresh Request Logs after the December 1 monthly reset.
- No Sanity content/schema, D1 data/schema, Cloudflare settings/secrets, DNS, orders, emails or Production environment were changed during this preparation.

## 2026-11-29 — Cloudflare Pages Functions post-reset verification (develop / PR #559)

- **Pages Functions requests, same UTC window (00:00–07:00):** Preview fell from 94,519 on 28 Nov (before the route-manifest deployment) to 76 on 29 Nov (after deployment), a 99.92% reduction in Preview invocations. Preview subrequests fell from 141,939 to 95. Production was 7,500 → 487, but no Production code was deployed, so that Production change is not attributed to the develop fix. Combined requests were 102,019 → 563; this aggregate comparison is affected by traffic variation and is not a per-path attribution.
- **Static route follow-up:** explicitly excluded `/manager/manifest.webmanifest` and `/manager/sw.js`, which are nested static resources not covered by root-only `/*.webmanifest` and `/*.js` patterns. Added routing and built-manifest regression assertions; global security headers in `public/_headers` remain protected.
- **Exact Preview:** Cloudflare Pages deployment `caff3dff-0a84-4bab-b52c-da14f324dbaf` succeeded from `5a715ea96abcebc39af1ffb6fc52a617c59a59b2`.
- **CI:** Blog/Studio validation `46236851069` passed; full raw first-response SSR/SEO regression `46236851149` passed against the exact Preview. Coverage includes homepage, services, 25 service details, 19 blog articles, 60 plants, 17 plant categories, 54 equipment categories, 275 equipment products, contacts, Header seed, About, sitemap (1,384 unique URLs), robots and non-indexable routes in BG/RU/EN.
- **Post-smoke Cloudflare count:** latest available 29 Nov aggregation after the raw SSR suite: 1,545 Preview + 494 Production = 2,039 Pages Functions requests (1,469 Preview requests during the CI smoke window). This is about 2.0% of the 100,000/day account limit; it includes test traffic and is not a full-day total.
- **Sanity usage snapshot (29 Nov):** API Requests 0 and API CDN Requests 2,000 in the 29 Nov daily history point; monthly API Requests 253,868/250,000 and API CDN Requests 131,233/1,000,000. These Sanity counters are daily/monthly aggregates, not live hourly rates. The daily metric is not an hourly live meter; recheck Request Logs after the 1 Dec monthly reset before claiming final Sanity savings.
- **Release boundary:** PR #559 remains Draft and unmerged. `main` remains `541223d7e8b01094223d53a140c139a99222952b`; no Production deployment, Sanity writes/schema changes, D1 writes/schema changes, Cloudflare settings/secrets or DNS changes.

## 2026-11-28 — Cloudflare Pages Functions request-limit remediation (develop)

- Read Cloudflare Pages Functions Analytics directly. The Preview worker generated 90,628 requests on Nov 25, 134,774 on Nov 26, 80,636 on Nov 27 and 119,130 on Nov 28 (partial data through 07:00 UTC); Production generated 12,571, 6,212, 11,564 and 7,520 respectively. The Nov 28 partial combined count was already 126,650 against the 100,000/day account limit. Analytics is delayed; these are not post-fix measurements.
- Confirmed a root-level `functions/_middleware.ts` with no repository-owned `_routes.json`. Static assets were eligible to invoke Pages Functions even though the middleware later returned `context.next()`. This is the confirmed code/configuration cause of avoidable Function invocations; the exact share of total traffic attributable to static assets remains unmeasured.
- Added `public/_routes.json` to bypass Functions for static scripts, styles, images, fonts, manifests and other static file types while preserving SSR HTML, `/api/*`, sitemap and services RSS routes. Existing `public/_headers` retains security headers for static responses.
- Added `tests/pages-functions-routing.test.mjs` and `scripts/validate-pages-routes.mjs`; wired built-manifest validation after Vite build in `.github/workflows/blog-studio.yml`.
- Restricted Cloudflare Preview deployments to `develop` and build-relevant paths. Production remains enabled from `main`. Cloudflare records confirm the manifest-bearing Preview deployed successfully (`a278c200`, source `86ed15a`) and later test/script/workflow-only commits were skipped with `skip_reason=path_config`.
- Exact-head Blog/Studio validation `46145932038` passed on `83cb44d0a1fdaf250d5c1525a27b225bc03f0d04`, including type-check, lint, tests, website build, dist manifest validation, read-only D1 migration dry-run, Studio type-check/build.
- Full SSR/SEO workflow `46145932128` remains waiting for a Pages check on the latest test/workflow-only commit; the current successful branch Preview alias points to the manifest-bearing deployment. Raw SSR verification is pending until the daily limit resets on 2026-11-29 00:00 UTC.
- Both Preview and Production have `fail_open=true`; this may explain the missing SSR marker while the account limit is exhausted, but request-level causation is not captured. No Production deployment, DNS, secrets, bindings, Sanity or D1 data/schema changes; no paid-plan upgrade.
- Full evidence and next steps: [Cloudflare Pages Functions request-limit remediation](docs/operations/CLOUDFLARE_PAGES_FUNCTIONS_REQUEST_LIMIT_REMEDIATION_2026-11-28.md).

## 2026-11-28 — GitHub Actions CI consolidation (develop)

- Kept `blog-studio.yml` as the comprehensive application/Studio validation and `ssr-seo-regression.yml` as the single automatic raw-HTTP SSR/SEO suite; removed metadata-only PR `edited` runs. The comprehensive app workflow also ignores Markdown-only changes on PR/push, while mixed code + documentation changes still run validation.
- Converted the ten route-specific SSR smoke workflows plus standalone `sanity-studio.yml` validation to manual dispatch. Their coverage remains in `scripts/smoke-ssr-regression.mjs`; the individual workflows remain available for focused diagnostics.
- Scoped D1 migration validation to `docs/migrations/**` and migration-specific Python tests, removing duplicate npm install, lint, website build and Pages Functions transpilation. Excluded the D1 workflow YAML itself from the path filter because GitHub evaluates paths against the whole PR diff; workflow-definition changes remain manually dispatchable.
- Added PR concurrency groups to the two main validation workflows and D1 migration validation. Superseded in-progress PR runs are cancelled; push-to-main and manual runs are not cancelled.
- Baseline evidence before this change: PR commit `9354efcc14f33a0c746324869cf109fa24e55fe8` generated 12 workflow runs (1 success, 11 failures). Blog/Studio validation run `46124032979` had 7 failing tests (610/617 passed); full SSR/SEO run `46124145409` failed because the article route returned the SPA shell instead of its SSR marker. These failures remain visible and are not suppressed by the workflow consolidation.
- Post-change verification on exact commit `900eab9fc38a199e00f764686bbdcc5905cd71b2`: 3 automatic runs instead of 12. Blog/Studio run `46126385821` failed with 7 test assertions (About SSR seed ×3, content-route/product CDN ×2, product detail cache ×1, Sanity client/tagging ×1); D1 migration run `46126385819` succeeded; full SSR/SEO run `46126385836` failed because the successful exact Preview `https://ef0dd56a.florial.pages.dev` returned HTTP 200 without the homepage SSR marker after 24 attempts. The full suite stopped at homepage; blog article SSR remains unverified in this run.
- The reduced run count is verified, but CI is not green. Follow-up diagnostics are recorded in `docs/operations/GITHUB_ACTIONS_CI_CONSOLIDATION_2026-11-28.md`. No Production merge/deployment or live service configuration/data changes.

## 2026-11-28 — Sanity API stabilization: concurrent product read coalescing (develop)

- Added browser-side single-flight deduplication to `src/lib/routeData/productDetails.ts` for product identity resolution by slug and full product-detail loading by dataset + document ID. Concurrent callers now share the same pending promise rather than independently issuing the same one/two Sanity reads before the 30-second result cache is populated.
- Caller cancellation is checked after the shared promise resolves; one cancelled React effect therefore does not cancel the shared upstream read needed by another active caller. Failed requests are removed from the in-flight maps in `finally`, allowing a later retry.
- Added regression assertions in `tests/sanity-client-read-cache.test.mjs` for both slug-resolution and full-detail in-flight maps.
- Changes are committed on `develop` and remain inside Draft PR #559. **Not yet CI/test verified on the new commits**: the GitHub connector returned no workflow runs/status checks for the latest commit. No Preview or Production deployment, Sanity writes, D1 changes, Cloudflare settings/secrets, or DNS changes. Actual API usage reduction remains unmeasured pending fresh Request Logs.

## 2026-11-28 — Sanity API stabilization: shared header SSR seed (develop implementation)

- Replaced eight independent initial browser-side reads on non-homepage public HTML routes (six Header reads plus two full category-index reads) with one locale-scoped SSR payload. The payload includes full equipment and plant category projections (including product counts and category images), services, site settings, logo metadata and the three recent blog cards. The same category arrays initialize the application-wide catalogue state, eliminating its separate two-query category load.
- The middleware prepares this payload using two published API-CDN queries: one combined projection in `production`, plus one query in the separate `plants` dataset. Both use the shared Cache API helper with a 300-second data TTL. The homepage retains its existing richer SSR seed.
- The client validates locale and payload shape, initializes existing Header state from the payload, passes recent posts into Header, and skips its initial six-query fallback effect. If the seed is absent or invalid, the original client fallback remains available.
- Added per-isolate in-flight request coalescing to `querySanityData()`, so concurrent requests for the same cache key share one upstream CDN fetch during a cache miss.
- Added regression coverage in `tests/sanity-header-ssr-seed.test.mjs`.
- Expected effect on a cold uncached non-homepage HTML request: up to eight browser reads become two server-side CDN reads; when the shared data cache is warm, those reads are served from Cloudflare Cache API. **This is an implementation expectation, not a measured usage reduction.**
- The first Preview smoke caught a stale v1 cache payload after the category projection was expanded; both cache keys were bumped to v2. Verified code head `cd1011c9f53267e8f2d5f27b15ec6c2429827c15`: TypeScript, lint, 604 website tests, website build, Studio type-check/build, D1 validation, full SSR/SEO regression, all product/category/service/blog/plant/About raw HTTP smoke checks passed. Dedicated `smoke-header-ssr-seed.mjs` passed on Preview `https://9b89ce6e.florial.pages.dev` for BG/RU/EN and verified category product counts in the serialized payload. Browser interaction/visual hydration QA remains pending. No Production deployment, Sanity writes, D1 changes, Cloudflare settings/secrets or DNS changes. No Production deployment, Sanity writes, D1 changes, Cloudflare settings/secrets or DNS changes.

## 2026-11-28 — Sanity API stabilization: services SSR seed reuse (PR #559 draft)

- Added a safe, locale-scoped SSR payload for `/services` containing the already-fetched published service list and role photos. The client initializes from this payload and skips the matching first-load reads; it falls back to the existing query path when the seed is absent or does not match.
- Added a safe, slug- and locale-validated SSR payload for `/services/{slug}`. The client reuses the already-fetched published service document on the matching first load and continues to fetch normally on later SPA navigation or locale changes.
- Blog index and article payload handoff was already implemented and remains unchanged; regression coverage now explicitly protects both paths.
- Preserved published perspective, Sanity API CDN, existing edge/data TTLs, HTML cache headers, localized HTML, SEO metadata, JSON-LD, content order and route behavior. No Sanity content/schema, D1, Cloudflare settings/secrets, DNS or Production data was changed.
- Exact code head `676cc68e72c81e9df620554aeed608eadac27013`: Blog/Studio validation `46113461352` passed (app/Pages Functions type-check, lint, website tests/build, read-only migration dry-run, Studio type-check/build); D1 validation `46113461408` passed; full SSR/SEO regression `46113461344` passed. Services directory `46113461340`, service details `46113461333`, blog index `46113461336`, blog articles `46113461332`, equipment catalogue/product, plant catalogue and About Preview smoke checks also passed.
- Exact Preview: https://e4169bb4.florial.pages.dev. Services directory returned 26 links in BG/RU/EN; 25 service detail routes per locale returned complete first-response HTML and Service/BreadcrumbList JSON-LD. Blog index returned 19 article cards and hydration seed per locale; 19 article routes per locale returned complete first-response content and BlogPosting/BreadcrumbList JSON-LD.
- PR #559 remains Draft and unmerged. No Production deployment is claimed or authorized by this entry. Owner release approval remains pending.
- Post-remediation Sanity Request Logs measurement remains pending until the December 1 usage reset; do not claim measured API-request reduction before comparing fresh logs.

## 2026-11-28 — Sanity API stabilization: PR #558 merged; irrigation equipment made-to-order policy

- Merged PR #558 into `main` (merge commit `55007f55cacce640a7003d1392683b4903c1f88d`). Public equipment/plant catalogue, search, product detail, recommended irrigation product and irrigation-assistant catalogue reads now use the published Sanity API CDN; checkout submitted-price validation remains on the direct Live API.
- Recorded the owner-confirmed equipment sales rule in the Sanity API stabilization roadmap: irrigation equipment is sold to order; no quantitative warehouse stock accounting is performed; checkout must not reject or block equipment orders based on `stockStatus` or `stockQuantity`. Plant variant `outOfStock` validation remains unchanged.
- Exact PR-head checks passed: Blog/Studio validation, full SSR/SEO regression, equipment product SSR/raw-HTTP smoke, and D1 migration validation. Preview deployment succeeded at https://11b3c25b.florial.pages.dev. Browser-interaction QA was not performed because Browser Use credits were unavailable.
- Fresh Sanity Request Logs validation remains pending until the December 1 usage reset. Production deployment status must be verified separately; no Production success is claimed by this entry.

## 2026-11-25 — SSR Content v1 Phase 1: homepage parity hardening (PR #533)

- Expanded the first-response homepage HTML to include the full current section sequence: hero with plant/equipment category image CTAs, value-proposition advantages, services, plant categories, featured plants, irrigation categories, featured equipment and blog teaser.
- Mirrored the client-side category visibility contract from `App.tsx`: populated categories plus ancestors, excludes the legacy `electromagnetic-valves` card and plant-category IDs from the irrigation grid, then applies the existing root-category order and six-card limit.
- Matched the shared Sanity responsive-image URL algorithm, including `src`, `srcset`, `sizes`, intrinsic dimensions, preferred widths and loading priority. Matched plant display-name and unknown-stock fallback behavior.
- Homepage structured data now identifies Florial as an `OnlineStore`, adds a localized `WebSite` node and retains the existing Nessebar/Ravda `GardenStore` entities. The cart remains `noindex, nofollow`; no Header link change is included.
- Added regressions for populated-category ancestors, excluded categories, full localized homepage sections, responsive image output, OnlineStore/WebSite JSON-LD and unknown plant stock.
- **Verified on code head `0276d4d99256a92c500487f94a501da57b36ca21`:** Preview deployment `5206776a-6a44-459e-9f5c-89a33f83dbff` succeeded. Raw first-response smoke run `45514703501` passed BG/RU/EN without JavaScript. Blog and Studio validation run `45514716263` passed app/Pages type-check, lint, 493/493 tests, website build, migration syntax and read-only dry-run, Studio type-check/build. D1 validation run `45514716029` passed. No Production release is claimed.
- **Known SPA limitation:** the current client entry uses `createRoot`, not `hydrateRoot`; React replaces the initial `#root` HTML on startup. The server response is useful to crawlers that inspect the first HTTP response, but the client transition/CLS still needs a separate decision and verification. No global bootstrap change is included in this PR.
- No Sanity writes, D1 schema/data changes, Cloudflare settings/secrets or Production settings were made.

## 2026-11-24 — SSR Content v1 Phase 1: homepage implementation started (PR #533)

- Draft PR #533 adds a dedicated homepage initial-HTML renderer and bounded, parallel published-Sanity projections for BG/RU/EN.
- The implementation mirrors existing category visibility/order, curated featured plants, irrigation-kit selection, service ordering and pinned/latest blog selection; the React client UI and route behavior are unchanged.
- Sanity query failures retain the existing minimal static homepage fallback and set `Cache-Control: no-store`; failed/partial results are not edge-cached as an empty homepage.
- Added homepage SSR unit/regression tests and a manual native-fetch raw HTTP smoke script/workflow. Exact-head CI and Preview verification are pending; no Production release is claimed.
- Cart audit: Header cart is currently a button rather than a crawlable anchor; `/cart` correctly remains `noindex`. Header change is excluded pending separate owner approval.
- No Sanity writes, D1 changes, Cloudflare settings/secrets or Production settings were made.

## 2026-11-24 — SSR Catalog v1: equipment category initial HTML (PR #531)

- Added an equipment-specific initial HTML renderer using the existing published Sanity `production` category query.
- Added up to 20 localized equipment product links with image ALT/title, EUR price, known stock status and SKU.
- Mirrored the React all-irrigation root's six-category round-robin and R-VAN → HE-VAN → VAN nozzle ordering; the CollectionPage ItemList uses the same ordered equipment entries.
- Preserved the plant SSR renderer, React filtering/pagination, and product/service/blog cache behavior. Failed equipment category queries do not render a false empty state and are not edge-cached.
- Exact code-head CI `331ffee5b548864c36497fafb788293569c4180a` passed: 483/483 tests, app/Pages Functions type-check, lint, website build, Studio type-check/build and D1 validation.
- Cloudflare Pages Preview deployment `ba6a681a-2865-4c40-815e-27216bc510e5` succeeded from that exact head. Post-hydration BG/RU/EN and nested-category smoke checks passed.
- Raw initial-HTTP HTML verification remains open; no merge or Production deployment has occurred.

## 2026-11-24 — irrigation assistant paused by owner

- **Owner decision:** pause all further development of the irrigation-design assistant until the owner returns with observed errors or a new task. This is an intentional project pause, not a request to continue polishing, optimize, refactor, or proactively fix anything.
- **Frozen baseline:** PR #530 is merged. Its merge commit is `ac29eafb5e4e1af4706c05e28e9de9fe31743336`; PR #530 integrates PR #527 and #528. The geometric 3504-PC corner-first/shared-cell algorithm and the existing R-VAN algorithm (with only the previously approved narrowly scoped 7.5 cm seam-corner adjustment) are accepted as the current baseline. Do not change algorithm behavior, solver ordering, rotor placement, radius choices, R-VAN selection/placement, geometry decomposition, or zone grouping without a new explicit owner request and prior explanation/approval.
- **Current main at pause:** `1bbda90dfd1789357d2b1a5e95c6361981cdbf7d`. This HEAD contains documentation-only handoff updates after the successful code/Production release. No application source, tests, Sanity content, D1 schema/data, Cloudflare settings/secrets, orders, or email behavior is changed by this pause record.
- **Production baseline:** Cloudflare Pages deployment `3304a92b-4284-4293-88a4-8d5605d5c437` succeeded from the PR #530 merge commit `ac29eafb5e4e1af4706c05e28e9de9fe31743336`, URL https://3304a92b.florial.pages.dev. A later docs-only deployment attempt from `1bbda90dfd1789357d2b1a5e95c6361981cdbf7d` (`fa46d684-d18a-4f7f-b576-c44937a59c45`) built successfully but Cloudflare failed while publishing assets with an internal error. This did not change application code; the successful PR #530 Production deployment remains the verified code baseline. Do not repeatedly retry this docs-only deployment unless requested or a new relevant deployment is needed.
- **Recorded verification:** exact PR head passed 475/475 tests, app/Pages Functions type-check, lint, website build, read-only D1 migration dry-run, Studio type-check/build; D1 validation passed without applying a migration. Preview calculations passed for 8×8 m, 10×10 m, 38×16 m, 28×14 m with a 16×12 m top-right cut-out, and 28×4 m with a 16×2 m top-right cut-out. Preview screenshots were reviewed for 8×8, 38×16 and 28×14. Automated PDF regression tests passed.
- **Known items deliberately left for later owner review:** rendered-PDF visual inspection; Production browser-interaction smoke test; the explanatory `modelSelectionBasis` text in `src/lib/irrigation/irrigationLayoutBridge.mjs` appears inconsistent with the radius-stage descriptions in the solver documentation and must be reconciled against code before any edit; hydraulic pressure/flow, pipe losses, precipitation uniformity and real field performance have not been validated. These are not authorization to proceed while paused.
- **Design boundaries:** this is sampled geometric layout planning, not a full hydraulic design or manufacturer-certified throw guarantee. Existing documented geometry support limits remain in force.
- **Resume rule:** do not resume automatically. Wait until the owner explicitly returns with a reported issue or asks for the next task. On resumption, first read the current GitHub `main` instructions and handoff, then address only the requested scope. Preserve this frozen baseline unless a change is explicitly approved.

## 2026-11-24 — PR #530 merged and Production deployed

- PR #530 merged into `main` at merge commit `ac29eafb5e4e1af4706c05e28e9de9fe31743336`; PR head `2e4337c132694c35f0a33aa20282c9506b47479b`, integration branch `integration/irrigation-3504pc-corner-first`. The integration brings together PR #527 dimensioned orthogonal geometry/PDF work and PR #528 rotor persistence/BOM contract with the owner-approved corner-first 3504-PC solver.
- Cloudflare Pages Production deployment `3304a92b-4284-4293-88a4-8d5605d5c437` completed successfully from the exact merge commit; deployment URL: https://3304a92b.florial.pages.dev.
- Exact PR-head validation: Blog/Studio run `45451360534` succeeded with 475/475 tests, application and Pages Functions type-check, lint, website build, read-only D1 migration dry-run, Studio type-check and build. D1 validation run `45451040299` succeeded; no migration was applied.
- Preview deployment from the final PR head succeeded at https://bdbe70cc.florial.pages.dev. Browser-rendered Preview calculations passed: 8×8 m (4 heads), 10×10 m (4 heads), 38×16 m (18 heads / 3 zones), 28×14 m with 16×12 m top-right cut-out (16 mixed heads / 3 zones), and 28×4 m with 16×2 m top-right cut-out (12 heads). The recorded cases had 100% sampled coverage, zero uncovered samples and applicable Head-to-Head checks passing.
- Preview screenshots were visually reviewed for 8×8 m, 38×16 m and the 28×14 m L-shape. Automated PDF regression tests passed; a separate rendered-PDF visual review remains open. A new Production browser-interaction smoke test was not completed in this run.
- Current rectangle processing is smallest area to largest. Each non-strip rectangle attempts a complete corner-first 3504-PC layout; the four true corners are tested first, shared cell corners are deduplicated, and actual mutual Head-to-Head plus sampled coverage are required. The 8 m stage is preferred; 9/10 m are considered where they reduce head count; local 7/6/5 m radii are allowed for safe clearance. If the rotor layout fails, its candidates are discarded and the existing R-VAN fallback is used. Zones are grouped after the full sprinkler set is assembled, with no more than six heads per zone.
- The approved 7.5 cm inward seam adjustment remains narrowly limited to the exact matching R-VAN corner candidate at a shared strip/rectangle seam when that rectangle uses R-VAN fallback. The 3504-PC solver remains on true geometric corners.
- No Sanity writes, D1 schema/data changes, Cloudflare settings/secrets changes, Production orders or emails were performed. Hydraulic pressure/flow, pipe losses, precipitation uniformity and field performance remain outside this sampled geometric solver.

## 2026-11-24 — PR #530 pre-merge readiness checkpoint (historical)

- Integrated code commit: `61c41f489f8050d778f5122c40130d5e8ca36700`; documentation/verification snapshot commit: `5d355a05c9942bb860fd7050344d7aded0c26223`. PR #530 is open against current `main` `d9a24afc4ba04f36b4bf027646eba986e38156f5`, with no base-branch divergence.
- Final Blog/Studio validation run `45450454774` passed: 475/475 tests, app/Pages Functions type-check, lint, website build, read-only D1 migration dry-run, Studio type-check and build. D1 validation run `45450455013` passed; no migration was applied.
- Cloudflare Pages Preview deployment `4bc4ed5b-a96f-4205-aee3-0f311bb2bda5` succeeded from the verification snapshot: https://4bc4ed5b.florial.pages.dev.
- Browser-rendered checks on Preview passed: 8×8 (4 rotors), 10×10 (4 rotors), 38×16 (18 rotors / 3 zones), 28×14 L-shape with 16×12 cut-out (16 heads / 3 zones), and 28×4 L-shape with 16×2 cut-out (12 heads / 2 zones). All reported 100% sampled coverage, zero uncovered samples and passing applicable Head-to-Head checks.
- Screenshots were visually inspected for 8×8, 38×16 and the 28×14 L-shape. Dimension labels, 3504-PC markers/sectors, R-VAN legend and zone grouping were visible. Automated PDF regression tests passed; a separate rendered-PDF visual review remains outstanding.
- R-VAN diff is limited to the opt-in `candidatePositionOffsets` handling for a matching corner candidate and bridge forwarding for the approved 7.5 cm shared-seam adjustment. Model/nozzle/radius selection and normal R-VAN placement remain unchanged.
- PR #530 is technically ready and mergeable. It has not been merged; no Production deployment has occurred. Merge to `main` triggers the Production release, so explicit owner release approval is still required.
- No Sanity writes, D1 schema/data changes, Cloudflare settings/secrets changes, Production orders or emails were performed.

## 2026-11-24 — PR #530 integration candidate: corner-first 3504-PC and bounded R-VAN seam fallback

- PR #530 integrates the dimensioned lawn diagrams, orthogonal calculation-region/PDF work from PR #527 with the 3504-PC rotor persistence/BOM contract from PR #528, using the owner-approved corner-first shared-cell solver.
- The 3504-PC solver tries the four true rectangle corners first, then complete shared-cell grids with deduplicated nodes and mutual Head-to-Head checks. Rotor seam offsets were removed from this solver; true geometric corners remain unshifted.
- With the owner's approval, the bridge may apply a 7.5 cm inward offset to the exact matching R-VAN corner candidate at a shared narrow-strip/rectangle seam, only when the rectangle uses the R-VAN fallback. Default R-VAN selection, model/radius sizing and placement remain unchanged.
- Exact final integration head: `61c41f489f8050d778f5122c40130d5e8ca36700`. Blog/Studio validation run `45449765697` passed: 475/475 tests, application/Pages Functions type-check, lint, website build, read-only migration dry-run, Studio type-check and build. D1 validation run `45449765622` passed.
- Cloudflare Pages Preview deployment `c5161fba-12a2-42b4-a4a9-695f0cbc188b` succeeded from that exact final head: https://c5161fba.florial.pages.dev.
- Browser-rendered functional smoke checks on the Preview passed:
  - 8×8 m: 4 × 3504-PC, 100% sampled coverage, 0 uncovered points, Head-to-Head passed, 1 zone.
  - 10×10 m: 4 × 3504-PC, 100% sampled coverage, 0 uncovered points, Head-to-Head passed, 1 zone.
  - 38×16 m: 18 × 3504-PC, 100% sampled coverage, 0 uncovered points, Head-to-Head passed, 3 zones of 6.
  - 28×14 m L-shape with 16×12 m top-right cut-out: 16 heads, 100% sampled circular coverage, 0 uncovered points, Head-to-Head passed, 3 zones; mixed R-VAN strip heads and 3504-PC rectangles.
  - 28×4 m L-shape with 16×2 m top-right cut-out: 12 heads, 100% sampled circular coverage, 0 uncovered points, Head-to-Head passed; R-VAN18 rectangle heads and R-VAN strip heads.
- These were functional browser-rendered UI calculations on the exact Preview. A manual screenshot/visual design review is not claimed.
- Manual screenshot/visual design review remains pending. The functional browser-rendered smoke checks above do not replace owner visual acceptance.
- PR #530 remains open; no merge to main or Production deployment has occurred. No Sanity writes, D1 schema/data changes, Cloudflare settings/secrets changes, Production orders or emails were performed.
- Hydraulic pressure/flow, pipe losses, precipitation uniformity and field performance remain outside this sampled geometric solver.

## 2026-11-24 — PR #525 merged and Production deployment verified

- PR #525 was squash-merged into `main` at `a14e2e3294f96f76542623e7956f5cece78919d0`.
- Post-merge Blog/Studio validation run `45369756924` passed, including website type-check, lint, full utility test suite, website build, read-only checks and Sanity Studio type-check/build. D1 validation run `45369757211` passed.
- Cloudflare Pages deployment `1e048889-5840-4aad-9411-f50d8dd1d4d6` is confirmed in the `production` environment; deployment stage completed successfully for the exact main commit `a14e2e3294f96f76542623e7956f5cece78919d0`. Deployment URL: https://1e048889.florial.pages.dev; project aliases include https://florial-bg.com and https://www.florial-bg.com.
- No Sanity writes, D1 schema/data changes, Cloudflare settings/secrets changes, orders or emails were performed. Owner functional verification of the updated irrigation assistant remains pending.

## 2026-11-24 — generalized orthogonal lawn solver and local R-VAN18 sizing (PR #525)

- Added R-VAN18 selection for 4 m and 5 m short-side rectangles; local corner reach is capped by the actual rectangle short side to prevent overspray (4 m → up to 4 m; 5 m → up to 5 m). The 6 m planning class retains R-VAN24 for the corner reach requirement; side heads continue to be selected from their own local spacing.
- Generalized the layout bridge to decompose simple orthogonal lawn polygons and lawns with one or more rectangular non-irrigated exclusions into exact, non-overlapping rectangles. Rectangles are processed by ascending short-side width, then length.
- Subsequent rectangles reuse the actual spray coverage of already placed circular/strip heads. The combined layout is checked against the original lawn and exclusion polygons; zones are grouped after the complete sprinkler set is assembled.
- Added Bulgarian/Russian/English customer inputs for multiple non-irrigated rectangular areas with coordinates measured from the lower-left lawn corner.
- Exact PR head `696ff3b71972797bf4a2f643da07784cbcd28cec`: Blog/Studio validation run 45368758939 and D1 validation run 45368759097 succeeded; Cloudflare Pages Preview deployment `7f783b21-1404-42c8-aba1-f3927d1bd02a` succeeded at https://7f783b21.florial.pages.dev.
- This is sampled geometric layout only, not hydraulic feasibility or field-uniformity verification. No Sanity writes, D1 schema/data changes, Cloudflare settings/secrets changes, or Production deployment were made.

## 2026-11-24 — documentation consolidation PR #523 merged

- PR #523 was squash-merged into main at ad6f8ebdbccf68477b69b6be3ff87e2d7c72e1c6. It preserves the missing SEO Step 4 and spray-nozzle audit artifacts and the pre-write ESP-BAT-BT1 / 100-HV-9V Sanity snapshot.
- Exact PR head 4cd77c9a2e87c7dd4beb32d7d1dedb3c91a54e3a: Blog/Studio validation run 45360716154 passed; D1 validation run 45360716084 passed; Cloudflare Pages Preview deployment a9a88341-f580-4890-a3d4-825650fa6c2b succeeded at https://a9a88341.florial.pages.dev.
- Documentation-only integration. No runtime code, Sanity writes, D1 changes, Cloudflare settings/secrets or Production data changes were included.

## 2026-11-24 — integration close-out: irrigation solver and pending documentation artifacts

- PR #522 was squash-merged into main at 9ecdb05506e6f1bc28b5debc046cdd37972856d3. It reapplies the narrow 3 m rectangle corner-sizing correction after PR #520; exact PR head 9e4973ad5b4c4fbd45fbc57059715e0e91421c83 passed Blog/Studio validation run 45358607939 and D1 validation run 45358607880; Cloudflare Pages Preview 80bc2842-cdd2-415b-8630-6e8276958127 succeeded at https://80bc2842.florial.pages.dev.
- The 18 × 3 m and rotated 3 × 18 m regression cases require R-VAN14 / 3 m, no interior row, complete sampled coverage, passing head-to-head and in-bounds sprinkler positions. No Production deployment or live service/data/configuration write was made.
- Preserved the missing audit/backup artifacts from the older documentation PRs: [SEO Step 4 Sanity read-only audit](docs/audits/2026-11-23-sanity-seo-step4-readonly-audit.md), [spray-nozzle content rewrite audit](docs/audits/2026-11-23-spray-nozzles-content-rewrite.md), and [pre-write ESP-BAT-BT1 / 100-HV-9V Sanity snapshot](docs/backups/sanity/2026-11-23-esp-bat-bt1-and-100-hv-9v-before-compatibility-copy.json). Existing matching audit records and roadmap updates were retained rather than copied again.
- PR #521 is superseded by #522 and closed without merge. The generalized multi-rectangle algorithm for arbitrary orthogonal polygons/multiple cut-outs remains open; this release does not claim it is implemented.

## 2026-11-24 — 3 m-wide rectangle nozzle selection integrated after L-shape solver

- Reapplied the reviewed PR #521 correction on top of the newly merged L-shape solver: corner heads on rectangular lawns with a short side ≤3 m are sized to the local 3 m R-VAN14 envelope instead of the distant global centroid.
- Added rotated 18 × 3 m and 3 × 18 m regressions requiring R-VAN14 heads, no interior row, full sampled coverage and passing head-to-head.
- This integration does not yet generalize the rectangle decomposition/order to arbitrary multi-cutout polygons. That remains the next implementation stage and must be validated against the original lawn polygon.
- No Production deployment or live service/data/configuration writes are included.

## 2026-11-24 — Connected strip axis fix and final CI/Preview verification (PR #520 pending)

- Fixed the connected-strip solver contract: `connectedEnd` is now passed explicitly into `buildRvanStripLayout`; ordinary non-connected rectangular strips retain dimension-based orientation. The connected solver also uses the shared-edge direction rather than aspect ratio, including square calculation regions.
- Exact verified PR head: `dbf49336b58cb093dac7f125c6b97ac6f6a4c063`.
- Blog/Studio validation run `45347161890`: 448/448 tests passed; application/Pages Functions type-check, lint, website build, D1 script syntax/read-only dry-run, Studio type-check and Studio build all succeeded.
- D1 validation run `45347161809`: succeeded.
- Cloudflare Pages Preview deployment `980c2271-6a36-4456-86b9-59613259aa3e` succeeded from the exact PR head: https://980c2271.florial.pages.dev.
- Browser Rendering interaction evidence for the two top-right reference shapes was collected on an earlier PR commit; the latest square-axis correction has automated regression coverage but still requires visual interaction acceptance for all four cut-out orientations.
- No Production merge/deployment, Sanity writes, D1 schema/data changes or Cloudflare settings/secrets changes. PR #520 remains pending owner approval.

## 2026-11-24 — L-shape rectangular-zone solver and spray-sector correction (PR #520 pending)

- The L-shape bridge now decomposes a supported orthogonal six-vertex lawn into two exact, non-overlapping rectangular calculation zones when either arm is a supported 1 m / 2 m strip. Example 28 × 14 m with a 16 × 12 m top-right cut-out becomes a 12 × 14 m circular zone plus a connected 16 × 2 m strip (200 m² total).
- The circular zone uses its local dimensions and boundary-safe R-VAN candidate placement. The narrow arm uses connected LCS/RCS/SST placement; redundant connected-end heads are omitted when SSTs reach the seam, and conflicting short-strip seam heads fail closed.
- Combined spray footprints are sampled against the original L-shaped polygon. Partial 90°/180°/270° sprinklers now render their actual sectors instead of full-radius circles. Strip arrow markers were reduced from 4 m to 0.32 m.
- Mixed-layout coverage and head-to-head labels now state that these checks apply to the circular zone only; strip coverage remains the owner-defined directional pattern, not circular sampled coverage.
- Regression cases cover the 28 × 14 m / 16 × 12 m example, all four cut-out corners, a rotated vertical strip, two narrow connected arms, unique sprinkler IDs and diagram arrow sizing.
- Exact PR head `16b537442d949751cb22650389681806b6a7f9f4`: Blog/Studio CI run `45342615527` passed 447/447 tests, TypeScript checks, lint, website build, Studio type-check/build; D1 validation `45342615577` succeeded with read-only migration dry-run.
- Cloudflare Pages Preview deployment `e320d6d7-ae8f-4456-a91d-29572e9dbbb1` succeeded from the exact PR head. Browser Rendering preview checks for horizontal and vertical top-right cut-outs both returned 15 heads, 3 zones, 100% sampled coverage in the circular zone, 0 uncovered circular samples and passed head-to-head.
- Scope is code/docs/tests only. No Sanity writes, D1 schema/data changes, Cloudflare settings/secrets changes, Production orders/emails or Production deployment. Hydraulic/field validation remains open. PR #520 awaits owner approval to merge.
- Engineering details: `docs/engineering/IRRIGATION_ASSISTANT_L_SHAPE_RECTANGULAR_ZONES_V1.md`; evidence: `docs/audits/2026-11-24-irrigation-lshape-rectangular-zone-solver.md`.

## 2026-11-24 — Irrigation assistant L-shape orientation and directional narrow strips (PR #518 merged)

- PR #518 was squash-merged into `main` at `bcc2afa32cded5359d3a52807f2a13c8d92627f4`.
- L-shaped geometry now uses the layout engine's shared Y-up convention for all four selected cut-out corners. The preliminary and calculated customer diagrams apply the same SVG reflection; zone labels remain upright and the fixed top-right connection point is preserved.
- Rectangular 1 m / 2 m narrow strips now use directional Rain Bird R-VAN-LCS / RCS / SST placement. Published Sanity catalogue SKUs were checked read-only: LCS A84667, RCS A84668 and SST A84669 are active.
- Strip planning rules: 2 m width — RCS through 4 m, opposing LCS beyond 4 m, central bidirectional SST beyond 7 m at about 4 m spacing; 1 m width — RCS through 3 m, opposing LCS beyond 3 m, central bidirectional SST beyond 5 m at about 3 m spacing. Vertical strips rotate the row to the right long edge and start from its lower end.
- Pattern/model, planning reach, direction and axis are preserved in the customer result, cart project snapshot, server validation, BOM and owner project PDF. Regression tests cover all four L-shape corners, cut-out exclusion, thresholds, vertical strips, BOM and snapshot persistence.
- Exact PR head `6dc34ead66d808cfd7d7fbec524de0513a5e0ba6`: Blog/Studio validation runs #2511 and #2512 and D1 validation #2693 succeeded; run #2512 includes 442/442 tests, type checks, lint, website build and Studio build. Published Sanity product records were read-only verified.
- Cloudflare Pages Production deployment `ef950cfb-2c24-48d0-ab9e-7f46cd0f89a3` completed successfully from exact merge SHA `bcc2afa32cded5359d3a52807f2a13c8d92627f4`; URL `https://ef950cfb.florial.pages.dev`, Production aliases remain attached to the project. Full live customer interaction QA remains open.
- No Sanity writes, D1 schema/data changes, Cloudflare settings/secrets changes, Production orders or emails were made. The strip algorithm is a geometric planning pattern, not proof of sampled circular coverage, hydraulic feasibility, nozzle pressure or field distribution uniformity.
- Detailed implementation and test boundaries: `docs/audits/2026-11-24-irrigation-l-shape-and-narrow-strip-layout.md`.

## 2026-11-24 — Irrigation assistant mixed R-VAN selection and customer diagram (PR pending)

- Corrected the per-position nozzle selection defect: the prior bridge selected one model from the overall short side and the solver reused it for every sprinkler. The solver now sizes corner, side and interior candidates independently from local geometric reach/spacing.
- Regression target for an 8 × 8 m rectangle: R-VAN24 / 6 m at four corners and R-VAN18 / 4 m at four side midpoints; coverage and head-to-head are checked with each head's actual radius.
- Customer diagram markers and radius rings now use Rain Bird identification colors (R-VAN14 blue, R-VAN18 tan, R-VAN24 burgundy; RCS gray). Added a model legend and per-zone nozzle-model counts. Layout and project/PDF scenario labels now report the actual selected model set instead of a single base model.
- Removed the fixed planning-radius explanatory note and flex-pipe length/coil text from the customer result. The kit summary shows sprinkler and zone counts only.
- Updated the perimeter-first engineering guide and added an audit. No Sanity writes, D1 schema/data changes, Cloudflare settings/secrets, Production orders or emails.
- Exact code/test commit `53e73149644a5e567f6c272eb0479242e35959a8` passed Blog/Studio CI #2498 and D1 validation #2683. Cloudflare Pages Preview deployment `0f21ec49-6e44-4e8a-b3dc-41a2ac1faa09` succeeded for the same commit. Manual browser visual QA was unavailable (Browser Use credits); Production merge/deployment awaits owner approval.

## 2026-11-24 — Irrigation assistant algorithm update (implementation branch; CI pending)

- Implemented the owner-approved Florial R-VAN planning radii: R-VAN14 = 3 m, R-VAN18 = 4/5 m, R-VAN24 = 6 m. Radius is fixed by selected model and independent of 90°/180°/270°/360° arc.
- Changed the default sampled control mesh from 0.25 m to 0.5 m. Orthogonal L-shapes now use the same axis-aligned rectangular interior candidate lattice as rectangles, clipped against the original polygon; the staggered triangular grid is removed.
- Added R-VAN-RCS strip placement for rectangular 1 m / 2 m widths, catalogue SKU A84668, owner-defined throw lengths 2 m / 4 m, lower-right first head and evenly distributed positions along the same long side. Explicit 2 m width cases: length 4 m → 1 head; 6 m → 2; 8 m → 3. The result is labelled as strip placement, not sampled circular coverage.
- BOM, cart catalogue lookup, order snapshot validation and owner PDF now preserve the RCS strip model/pattern. Mixed R-VAN14/18/24/RCS heads are permitted in one zone; nozzle model/pattern does not split zones.
- Owner confirms precipitation-intensity compatibility among these R-VAN models/patterns; no additional per-zone precipitation-intensity matching gate is required.
- Added regression coverage for fixed arc-independent radii, 0.5 m default sampling, RCS counts/positions, mixed nozzle BOM/zone grouping and RCS project snapshot validation.
- Scope: code/docs/tests only. No Sanity writes, D1 schema/data changes, Cloudflare settings/secrets changes, Production orders/emails or Production deployment.
- **Verification passed on code commit 689a619:** PR-head CI (TypeScript app/Pages Functions, lint, website tests/build, Studio type-check/build and D1 migration validation) succeeded. Cloudflare Pages Preview deployment ba29688a-1117-4c5b-bbfc-1c84260cef0b deployed successfully at https://ba29688a.florial.pages.dev. PR #515 merged into main as commit 6057a28159282e1449fde961613dee301480d93c. Cloudflare Pages Production deployment 5be817f9-e59e-4744-92bb-3f88cfceffa8 completed successfully on 2026-11-24; canonical aliases florial-bg.com and www.florial-bg.com are attached.

## 2026-11-24 — Blog article performance release and documentation close-out (PR #512 / #513)

- Article runtime optimization PR #512 was squash-merged at `2fe92f6b269fa29183cd02e7bc334d27ccb8006c`; Cloudflare Pages Production deployment `e2b84205-e7a2-4164-ba20-d657dbad0a8e` succeeded from that exact `main` commit.
- The owner-supplied PageSpeed baseline was captured at 23 Nov 2026 23:28 GMT+2, before the runtime merge at 23:41: Performance 66, FCP 0.9 s, LCP 3.6 s, TBT 10 ms, CLS 0.760, Speed Index 1.7 s. Footer accounted for 0.731 CLS. This report is a pre-release baseline, not a post-release result.
- Runtime changes: article-specific loading skeleton reserves at least 100svh during lazy/Sanity loading and in initial HTML; article cover gets responsive high-priority preload and Sanity CDN preconnects; Portable Text images use corrected content-width sizing and quality 68; a 720px responsive candidate was added. Regression tests cover fallback, preload, route hints and sizing.
- Exact PR-head validation: Blog/Studio CI `45272014683` and D1 validation `45272014645` succeeded on `fd0ef9c279bb5d484440ff77ba3903198baac98c`. Preview `4a67958b-f4d5-4dd1-8741-7997aa6b6808` succeeded. Production Browser Rendering confirmed initial HTML hints/reserved height and hydrated article content/skeleton removal.
- Documentation PR #513 was merged at `739ce9a12b9b1ef8f816a388cddce65949a6f01e`. Production Pages deployment `2d9b3529-336f-4f01-90c4-ed093d8d45f8` completed successfully from that exact `main` SHA.
- No Sanity documents/schema, D1, Cloudflare settings/secrets/bindings/DNS, Resend, Header, Footer, global CSS or route architecture were changed.
- **OPEN — matched post-release measurement:** rerun three mobile PSI/Lighthouse tests on the same Moto G Power / Lighthouse 13.6 / low-end 4G profile and compare medians; no post-release score or numeric LCP/CLS improvement is claimed. See `docs/audits/2026-11-23-blog-article-performance-remediation.md`.

## 2026-11-23 — Blog and portfolio localization, compact filters and editorial category correction (PR #509 merged)

- PR #509 squash-merged into `main` at `f899e0592bcab4221d606568ddb459ba39941e35`.
- The /blog introduction, page controls, four category labels/descriptions and topic tags are localized for BG/RU/EN. Search, year, sort and secondary topics are grouped into one compact dropdown labelled by locale.
- Removed publication-type filter and Project/Article chips from article cards.
- Reviewed all 19 published blog posts read-only in Sanity Production. Frontend editorial slug mapping now includes relevant irrigation, landscape, rolled-turf and planting posts even when tags are absent or too broad. The terrace/gazebo mist-cooling post remains in the general list but is intentionally not classified as plant irrigation.
- Sanity schema/documents/tags/assets were not changed. No D1, Cloudflare settings/secrets, Resend, Header, menu, Footer or route changes.
- Exact PR head `ef3fe61a3b683403d2cf7315debf1a01232c4021`: Blog/Studio CI `45245064385` and `45245088129`, D1 CI `45245064540` — all succeeded. Cloudflare Pages Preview `01588588.florial.pages.dev` deployed successfully from that exact head.
- RU mobile and EN desktop rendered-HTML checks confirmed localized intro, H1, four category labels and Filters button; no publication-type filter or Project/Article card chip. Full screenshot-based and interactive click QA remains unconfirmed because Browser Use credits were unavailable.
- Detailed evidence and exact slug mapping: `docs/audits/2026-11-23-blog-filter-localization-corrections.md`.

## 2026-11-23 — Blog/portfolio localization and filters Production release (PR #509)

- PR #509 merged at `f899e0592bcab4221d606568ddb459ba39941e35`; final documentation commit is `c44e3bbd007c7ae4599dad84a540043ee0ecd2f8`.
- Cloudflare Pages Production deployment `e006bf14-6b8c-4796-924e-761e40a150a6` succeeded from `main` SHA `c44e3bbd007c7ae4599dad84a540043ee0ecd2f8`; aliases `https://florial-bg.com` and `https://www.florial-bg.com` are attached. Live rendered HTML checks on Production confirmed the BG page (mobile), RU page (mobile) and EN page (mobile) each have their localized intro/H1, all four localized category labels and the compact filter button; publication-type filter is absent.
- Production BG/RU/EN HTML smoke confirms localized intros, H1s, four category labels and compact filter button; no publication-type filter. Full visual and interaction QA remains open.
- Sanity schema/documents/tags/assets were not changed. No D1, Cloudflare settings/secrets, Resend, Header, menu, Footer or route changes.
- Detailed editorial slug mapping and validation evidence: `docs/audits/2026-11-23-blog-filter-localization-corrections.md`.

## 2026-11-23 — Blog and portfolio landing page UX (PR #508 merged)

- PR #508 squash-merged into `main` at `6828e44409c7bc7f805de703fc71d68544bff241`.
- The `/blog` landing page now has one breadcrumb (Home / Blog and portfolio), a fuller localized BG/RU/EN introduction, four visual topic cards (landscape design, automatic irrigation, rolled turf, planting/greenery), and up to three secondary topic chips sourced from tags present in published content.
- Added combined search, topic/category, publication type, year and sort filters, result count, reset and empty states. Posts without tags remain discoverable in the full listing.
- Added regression tests and `docs/audits/2026-11-23-blog-portfolio-ux.md`.
- Exact PR head `69f5786f05c0341b909b0af63c1a6297d00d923d`: Blog/Studio validation runs `45241168754` and `45241176927`, plus D1 validation run `45241168752` — all succeeded.
- Only `src/pages/BlogPage.tsx`, `tests/blog-portfolio-page.test.mjs` and the unique audit file were part of PR #508. Sanity schema/documents/dataset/assets, D1, Cloudflare settings/secrets, Resend, Header, main menu, Footer and routes were not changed.
- Live desktop/mobile visual QA was not confirmed before merge. Cloudflare Pages Production deployment `e0a2dbef-d9fa-47e4-b114-d3172b6a8b0d` succeeded from final documentation-integrated `main` commit `f0c5fe6121e4733273877cad61e73e86fd1068e7`; the `florial-bg.com` and `www` aliases are attached. The code merge commit itself also deployed successfully as `677d6970-91c8-4e24-8068-f52a07bfd253` (`6828e44409c7bc7f805de703fc71d68544bff241`). Cloudflare Browser Rendering returned the live BG page HTML: title and single H1 are correct, one current breadcrumb is present, redundant Florial eyebrow is absent, all four category labels and search are present. Full desktop/mobile visual QA and interactive filter testing remain unconfirmed because Browser Use lacked credits and Browser Rendering was rate-limited for additional runs.

## 2026-11-23 — Florial Irrigation Assistant service published (Sanity Production)

- Published service document `c265afd2-f31d-41f0-b377-ed95664a6d20`, slug `inzhener-pomoshtnik-florial-online`, route `/services/inzhener-pomoshtnik-florial-online`.
- Published Bulgarian Portable Text plus complete RU/EN versions, localized hero, SEO and image ALT. The original cover image was preserved and linked to `/irrigation-assistant`.
- Added four published related category references: all irrigation equipment, sprinklers, controllers and valves. Existing service renderer supports linked image/category cards; no frontend or schema change was required.
- The article describes the Irrigation Assistant as a preliminary geometric layout/equipment-selection tool and explicitly excludes full hydraulic calculation.
- Published-perspective Sanity read-back confirmed all localized content, image link, SEO and references. Publication used the draft revision guard. No Sanity schema, code, category/product, Cloudflare, D1, Resend or deployment changes.
- Backup: `docs/backups/sanity/2026-11-23-irrigation-assistant-service-before-edit.json`; preparation audit: `docs/audits/2026-11-23-irrigation-assistant-service-content.md`; publication close-out: `docs/audits/2026-11-23-irrigation-assistant-service-publication-closeout.md`.
- **Post-publication issue found:** current service form is missing required `location` and uses `message` instead of the API's `details` field. No form submission was made. Exact Sanity correction awaits separate owner approval under the protected published-content rule.
- Public visual/browser QA and live image/click-through verification remain unconfirmed because the connected browser service had insufficient credits and public fetch was unavailable.
- PR #505 merged at `07373e913aed1f0f9929b0e108e273690ae43209`; shared-document close-out is tracked in the follow-up PR.

## 2026-11-23 — Russian and English versions published for the automatic irrigation article

- Added and published complete RU and EN translations to the existing blogPost document 031de407-90ea-40c2-99d5-701be5d1ad02. The BG translation was left unchanged.
- Both translations contain 60 Portable Text blocks, 8 inline category images and 10 internal category-link annotations. The existing Sanity image asset references and category destinations were preserved; all image ALT texts and captions were translated.
- Added localized title, short description, cover ALT, SEO title and SEO description for RU and EN.
- Sanity Production read-back confirms isPublished=true, unchanged slug kak-raboti-avtomatichnata-polivna-sistema, BG/RU/EN body counts of 60 each, and 8 images / 10 link annotations in both new locales.
- Before-write snapshot of the published BG-only version: docs/backups/sanity/2026-11-23-automatic-irrigation-blog-before-ru-en-translations.xml.
- No schema, code, category, product, Cloudflare or deployment changes. Sanity validator reports valid; complete=false because custom validation callbacks were not executed.
## 2026-11-23 — Automatic irrigation explainer article published

- Updated the owner's existing draft in Sanity Production (031de407-90ea-40c2-99d5-701be5d1ad02) and published it as a Bulgarian-language educational article: Как работи автоматичната поливна система: разпръсквачи, капково напояване, тръби и клапани.
- Preserved the supplied cover image and original technical scope; replaced the Russian text mistakenly placed in the BG locale with a complete Bulgarian Portable Text article. Added localized cover ALT, short description, SEO title and SEO description; assigned the slug kak-raboti-avtomatichnata-polivna-sistema.
- The 60-block article contains 8 inline category images and 10 existing Portable Text link annotations. Each category image is followed by a normal text link to the corresponding category; no schema, database fields, renderer, code or site architecture were changed.
- Linked categories verified in published Sanity: static sprinklers, rotary sprinklers, drip irrigation, pipes/fittings, valves, valve boxes, filters/pressure regulators, controllers, plus the root irrigation equipment category. Category image assets were referenced directly from the published category documents.
- Sanity read-back confirms isPublished=true, published slug, 60 body blocks, 8 images and 10 link annotations. Document validation reported valid, but incomplete because custom validation callbacks were not executed.
- Before-write snapshot: docs/backups/sanity/2026-11-23-automatic-irrigation-blog-before-publication.xml. Detailed audit: docs/audits/2026-11-23-automatic-irrigation-blog-article.md.
- No Sanity schema changes, product/category edits, code changes, Cloudflare configuration changes or deployment were needed. Public browser visual QA could not be completed: Browser Use reported insufficient project credits and the web fetcher could not access the article URL. Production publication is confirmed by Sanity; visual rendering and click-through remain not independently confirmed.
- Humanizer connector/skill was not available in the connected plugin directory; no Humanizer usage is claimed.

## 2026-11-23 — Local SEO owner clarifications recorded

- Owner confirmed Ravda is a new, active customer-facing Florial garden centre; customers may visit in person. Retain its separate Google Maps record and `GardenStore` entity.
- Owner confirmed Ravda opening hours are daily, 09:00–17:00. This is owner-supplied data; no public Maps/site/schema change was made.
- Owner confirmed Bulgarian-language legacy DROP pages redirect to the current Bulgarian Florial website. Exact redirect chain and page-to-page destination mapping were not independently tested.
- Remaining Local SEO confirmations: Nessebar hours, local phone assignment, on-site service areas versus delivery coverage, and canonical related web/social properties.
- Updated the Local SEO audit, SEO roadmap, unified roadmap status index and open questions. Documentation only; no website, Google Business Profile, directory, Sanity, Cloudflare or Production changes.

## 2026-11-23 — Local SEO read-only audit completed

- Completed public read-only review of the two Google Maps listings linked from the current Contacts page (Nessebar and Ravda), current website NAP/hours, live Production GardenStore/Organization JSON-LD, service-area statements and indexed external mentions.
- Found material differences to resolve only after owner confirmation: Nessebar JSON-LD telephone vs primary Bulgarian/Google Maps phone; three different opening-hours representations; Ravda's local phone/address are not fully shown on the Contacts card and its public Maps hours contain anomalous values.
- iBusiness.bg still links to legacy drop.od.ua and omits the phone; legacy DROP and a Florial-branded plant site show older hours/service-area statements. Their current relationship/status requires confirmation.
- Added `docs/audits/2026-11-23-local-seo-readonly-audit.md`; updated the unified roadmap and SEO roadmap status.
- **No changes** to Google Business Profiles, external listings, website code, Sanity, Cloudflare, D1, Resend or Production. Remediation is pending owner confirmation of Ravda location status, real hours, local phones, service areas and official related properties.

## 2026-11-23 — SEO roadmap synchronized after preliminary desktop-only GSC review

- Removed SEO Step 1 indexability follow-up as a blocker for later stages. Historical GSC URL Inspection anomalies remain a separate read-only recheck item around 2026-12-23; no code/Sanity change is implied.
- Completed the initial Step 5 Search Console checkpoint for DESKTOP only, 2026-10-24–2026-11-20: 392 impressions, 10 clicks, CTR 2.55%, average position 22.9.
- Query/page row samples are partial and the site has a short history; no content or technical remediation was authorized from this small sample. Repeat GSC review around 2026-12-23 using the latest 28 finalized days.
- Step 6 Local SEO is now the next active SEO stage (read-only Google Business Profile, NAP, service areas and citations).
- Added `docs/audits/2026-11-23-gsc-desktop-preliminary-analysis.md`.
- Documentation only. No site code, Sanity documents/schema, Cloudflare, D1, Resend, Google settings, DNS or Production changes.

## 2026-11-23 — Plant description editorial pilot stopped by owner

- The «Палми и юки» category had 13 published plant cards with updated full and short descriptions in BG/RU/EN (39 localized description/short-description versions). Published read-back confirmed all 13 target documents.
- The owner did not accept the editorial result and explicitly stopped further plant text changes. The 13 published cards were not rolled back because no rollback was requested; the result is not treated as an approved editorial standard or completed content-refresh stream.
- The interrupted «Маслини» batch was not published. Read-only Sanity verification after the stop confirmed all six target documents retained their previous revisions and update timestamps.
- No backup export was made under the owner's explicit one-task instruction. No SEO fields, prices, SKUs, stock, variants, images, category references, plantCare or careGuide data were intentionally changed. No code/schema/infrastructure changes.
- Audit: `docs/audits/2026-11-23-plant-description-editing-stop.md`.

## 2026-11-23 — Sanity SEO partial remediation (4 documents)

- Published and read-back verified localized metaTitle for two Irritec Connecto elbows and the Rotor Sprinklers category, plus BG/RU/EN image ALT for the Nipel-mufa category image.
- Documents: elbows `606bf020-26b7-41e8-b8c6-12c9ffcddfd1` / `c674acc7-2997-4ea7-a9e3-0093e2c013d9`; Rotor category `0732d410-0843-4d43-8fe4-c79913845b5b`; Nipel-mufa category `ed408215-944e-45df-a967-55f2c9f1d7bd`.
- Four documents were patched with revision guards and published; no long descriptions, image assets, schema or runtime code changed. A one-task no-backup exception was explicitly authorized by the owner.
- Audit: `docs/audits/2026-11-23-sanity-seo-partial-remediation.md`.

## 2026-11-23 — Sprinkler product descriptions: delivery/service close-out (20/20 published)

- Appended the localized delivery/service section to all 20 active sprinkler products in BG/RU/EN while preserving existing descriptions, headings, links and technical details.
- Published read-back confirmed 20/20 documents, all three locales and zero remaining target drafts. Sanity validation reported 20 valid; custom validation callbacks were not executed.
- No specifications, compatibility values, short descriptions, product identity, prices, stock, images, categories, SEO metadata, schema, code or Production infrastructure changed. No Sanity snapshot was created for this task under the owner's explicit instruction.
- Audit: `docs/audits/2026-11-23-sprinkler-delivery-refresh.md`.

## 2026-11-23 — Ready-made irrigation kits final close-out (12/12 published)

- The formerly held 10 × 5 m kit was corrected and published after the owner confirmed from personal installation experience that ESP-BAT-BT1 works with 100-HV-9V production versions manufactured from 01.01.2026 when fitted with a suitable 9 V DC latching solenoid. Earlier production versions are not claimed compatible.
- The 10 × 5 m kit now identifies ESP-BAT-BT1 consistently in BG/RU/EN; its component references and quantities were preserved. H01040 and ESP-BAT-BT1 product cards were synchronized with the same bounded compatibility condition.
- Published read-back confirmed all 12 kits and zero target drafts; component arrays remained unchanged. See kit and compatibility audits.
- This is owner-confirmed field experience, not a new Rain Bird manufacturer bulletin.

## 2026-11-23 — ESP-BAT-BT1 / 100-HV-9V compatibility copy synchronized

- Owner confirmed from personal installation experience that Rain Bird 100-HV-9V production versions manufactured on or after 01.01.2026 work with ESP-BAT-BT1 when fitted with a suitable 9 V DC latching solenoid. Earlier production versions are not claimed compatible.
- Updated and published both Sanity product cards (H01040 and ESP-BAT-BT1) in BG/RU/EN: full descriptions and corresponding compatibility specification values now use the date-limited wording. No prices, SKUs, short descriptions, product references or technical values outside compatibility wording were changed.
- The 10 × 5 m kit correction is recorded separately: ESP-BAT-BT1 is now named consistently; WPX1 was removed from the short and SEO descriptions; kit component references and quantities were not changed.
- Sanity validation: both product drafts reported valid; custom validation callbacks were not run by the available validator. Published read-back confirmed the BG compatibility descriptions/specifications and no remaining drafts. RU/EN copy was checked in the draft read-back before publication.
- Before-write snapshots: `docs/backups/sanity/2026-11-23-esp-bat-bt1-and-100-hv-9v-before-compatibility-copy.json` and the kit snapshot `docs/backups/sanity-kits-current-2026-11-23-complete.json`.
- Detailed audit: `docs/audits/2026-11-23-esp-bat-bt1-100-hv-9v-compatibility-copy.md`. This owner-confirmed field compatibility is not represented as a new Rain Bird manufacturer bulletin.

## 2026-11-23 — Ready-made kit descriptions (11/12 published)

- Updated and published 11 of 12 active irrigation kits in BG/RU/EN. Each locale now has five H2 sections, two verified internal links, and the required Econt / engineer delivery / paid installation-service wording.
- Read-back confirmed 11/11 published descriptions; component arrays were compared with the full 12-product pre-write snapshot and remain unchanged.
- The 10 × 5 m kit remains unchanged: its component list contains ESP-BAT-BT1 and 100-HV-9V, while the published product specs identify them as incompatible. Its short description still says WPX1. Owner decision required before any composition or controller/valve correction.
- The full Sanity snapshot is `docs/backups/sanity-kits-current-2026-11-23-complete.json`; detailed findings are in `docs/audits/2026-11-23-irrigation-kit-descriptions-refresh.md`.
- The 1ZEHTMR kits now state that two AA batteries are not included. ESP-TM2 kits specify 230 V AC / 50 Hz input, 24 V AC valve output, and LNK2 Wi-Fi module sold separately. Existing water-source requirements were retained, not recalculated.
- Sanity validator: 11 valid; custom slug callbacks were not executed. Live category count remains 12; target draft count is zero.
- No kit components, quantities, prices, stock, images, category references, SEO fields, schema, code or Production infrastructure were changed.

## 2026-11-23 — Sanity nozzle descriptions refresh (26 products)

- Refreshed all 26 active nozzle products in Sanity Production across Bulgarian, Russian and English: 7 VAN, 4 HE-VAN, 6 MPR strip and 9 R-VAN.
- Updated localized full descriptions and short descriptions; corrected verified radius/arc discrepancies in selected VAN, HE-VAN and R-VAN cards. MPR strip descriptions now distinguish side, centre, end and left/right corner patterns and state the manufacturer's 2.1 bar performance dimensions/flows.
- Published read-back confirmed 26 active category products, five H2 sections and two verified internal links in each locale; target draft count is zero. Sanity validation reported 26 valid documents, but custom slug validation callbacks were not run by the available validation tool.
- Sanity before-write snapshots are stored in the PR under `docs/backups/sanity-nozzles-*`; the detailed technical audit and source register is `docs/audits/2026-11-23-nozzle-product-descriptions-refresh.md`.
- Added `docs/roadmaps/PRODUCT_DESCRIPTION_REFRESH_ROADMAP_2026-11-23.md` and synchronized the roadmap status index and open questions. Next category: 12 ready-made irrigation kits. Controller inventory must be reconciled (live 23 vs previous audit 24) before that category is edited.
- No application code, schema, SEO metadata, prices, stock, images, category references, Cloudflare, D1 or Resend changes were made. No Production deployment was required for this content-only task.
- The Humanizer connector was not available in the connected plugin directory; no Humanizer usage is claimed.

## 2026-11-23 — Roadmap synchronization and next-work handoff

- Added `docs/roadmaps/ROADMAP_STATUS_INDEX_2026-11-23.md` as the cross-workstream status index for SEO, Google Shopping, Manager Web Push and Performance.
- Updated the status snapshots at the top of the four detailed roadmaps and linked the index from `docs/AI/START_HERE.md`.
- Preserved the unique read-only Production indexability evidence from PR #487 in `docs/audits/2026-11-23-production-indexability-live-check.md`; the Google live URL Test and post-recrawl remain unverified.
- Next active task: Step 4 of the seven-step SEO plan — read-only Sanity content/SEO inventory and BG/RU/EN proposals. No Sanity write is authorized by this roadmap sync.
- GA4 PR #488 integration is deployed; actual event receipt remains under owner observation. No test order is authorized.
- No runtime code, Sanity data/schema, Cloudflare settings/secrets, D1, Resend or Google settings were changed.

## 2026-11-23 — GA4 consent-gated ecommerce integration (PR #488)

- Added consent-gated Google Analytics 4 tracking for Florial web stream `16395579273` / Measurement ID `G-2H9DQTLVZY`. The Google tag loads only after analytics consent; withdrawal denies analytics storage and advertising consent signals remain denied.
- Added explicit page/product/cart/add/remove/checkout/purchase events. Purchase analytics are returned only after successful D1 order persistence and use server-validated Sanity catalogue prices; direct customer contact fields are excluded. Existing D1 order persistence shape and tracking are preserved.
- Updated consent and Privacy Policy copy in BG/RU/EN. The wording is a technical disclosure; legal basis, provider terms, retention and international transfer details remain subject to controller review.
- Live GA4 read-back verified property `properties/557273710`: EUR / Europe/Sofia; stream `16395579273`, Measurement ID `G-2H9DQTLVZY`; Enhanced Measurement enabled with automatic page changes and form interactions disabled; email and approved URL query redaction enabled; `purchase` remains a key event counted `ONCE_PER_EVENT`.
- Exact final PR head `67e24cd08297ba9f3a1601480ca08721239526be`: Blog/Studio validation run `45135358072` and D1 migration validation run `45135358098` completed successfully.
- No D1 schema migration, Sanity write, Cloudflare settings/secrets change, live test order or test email was performed. PR #488 squash-merged as `5ca0276fe3098f45a6871cb866f1ea96df325fb2`; Cloudflare Pages Production deployment `db6bb828-698b-47ac-a5b7-6173a033475f` succeeded from that exact commit. A post-deployment GA4 Realtime query returned no events in the observed 30-minute window, so event receipt remains unconfirmed; no test order was created.
- Audit: `docs/audits/2026-11-23-ga4-rollout.md`.

---

## 2026-11-23 — Irrigation assistant automation pricing and BOM corrections

- TM2 now selects the indoor-mount catalogue models F54234/F54236/F54238. RC2 remains on its indoor-mount models.
- TM2 and RC2 automation options now include one standard 100-HV valve per zone as an explicit priced line alongside controller products. The option total includes both controller and valves; the project snapshot records the valve SKU, quantity and server-resolved price.
- Manual mode removes valve-only manifold parts: standard solenoid valves, valve boxes, 25 × 1-inch valve adapters (IQ21120M0N25D) and 25-25-25 manifold tees (IQ2142000N250). Sprinkler-side fittings remain.
- TM2/RC2 notes no longer state that cable installation labour is charged separately. They state only the cable requirement; RC2 also states the Wi-Fi requirement.
- Flex planning now uses 0.5 m per sprinkler as the coil-purchase baseline, while stating an expected installation range of 0.5–1.5 m per head. SPX-FLEX remains coil-only at 30 m: one coil for up to 60 sprinklers, then rounded additional coils.
- Updated server snapshot validation, project PDF wording, tests and engineering documentation. No Sanity documents, D1 schema/data, Cloudflare settings/secrets or Production orders/emails are changed by this code task.

## 2026-11-23 — Irrigation project PDF: original installation guide and fixed PE Ø25 standard

- The preliminary irrigation project PDF now appends all three pages of the owner's original Bulgarian installation guide after the generated project drawing, project details and BOM. Source pages are copied as PDF pages, preserving original text, diagrams, illustrations and layout; no translation, redraw or shortening is applied.
- The guide is fetched from the owner's existing public Dropbox file link at PDF-generation time. If the source cannot be fetched or no longer contains exactly three pages, generation fails rather than sending an incomplete PDF.
- Owner decision: all schematic pipe routes are fixed to PE Ø25 mm (main and zone lines); Ø32 mm is not offered. The server normalizes submitted snapshot diameters to 25 mm.
- Owner decision: the assistant performs geometric design only. It does not calculate hydraulic flow, pressure losses, velocities, residual pressure or hydraulic zone performance. Manufacturer performance-table values remain reference data for geometric sprinkler model/radius selection, not site hydraulic verification.
- Regression coverage added for Ø25 normalization and original-guide PDF page-copy integration.
- No Sanity writes, D1 migrations/data changes, Cloudflare settings/secrets changes, Production orders or test emails were performed. CI, Preview/Production deployment and live email receipt remain to be verified after PR review.

---

## 2026-11-22 — Irrigation automation selection (PR #481 merged; Production deployed)

- Added a dedicated automation choice after the lawn irrigation kit review: manual, Rain Bird ESP-TM2 wired, ESP-RC2 Wi-Fi and ESP-BAT-BT battery/Bluetooth.
- Manual mode excludes both the electromagnetic valve SKU and VBA02672 valve boxes from the assistant-generated cart BOM. TM2/RC2 retain standard valves and boxes and add catalog controllers; BAT replaces the ordinary valve with Rain Bird 100-HV-9V (H01040) per zone and adds the selected BAT-BT controller allocation. H01040 compatibility requires the updated HV bonnet (manufactured from 30.06.2025) and compatible TBOSPSOL 9 V DC latching solenoid.
- Controller cards use published Sanity images and live EUR prices. TM2/RC2 display the requirement for control cable from controller to valves; RC2 also requires stable Wi-Fi. Cable quantity and installation labour are not guessed or added as products.
- The project snapshot now records automation type, controller SKU/capacity/zone assignments, valve compatibility, and cable/Wi-Fi requirements. Server validation reconciles automation products and prices with server-resolved order lines. The owner project PDF gains a dedicated automation section and catalog price lines.
- Read-only Sanity audit confirmed the selected products and current published prices; all have `stockStatus=onRequest`. BAT uses owner-selected 100-HV-9V SKU H01040 (€58.89, VAT included, on request). Rain Bird's updated compatibility guidance requires the post-30.06.2025 HV bonnet and compatible TBOSPSOL 9 V DC latching solenoid; the published Sanity description contains an older contradictory incompatibility note and was not edited.
- PR #481 squash-merged into `main` at `1ce629772e8a1e3f7be6d0af6d20d60e76849202`. Exact-head Blog/Studio validation run `45053370930` and D1 validation run `45053357011` both succeeded for `71cf237e5523dc18dc9594816a26499ada2bc2cc`.
- Pages Preview deployment `97fc94d3-ca3b-4ff0-8a0e-33111b86ae63` succeeded from the exact PR head. Production deployment `eb9110fc-1b98-41cc-8b65-a63272cf8049` succeeded from the exact merge SHA; aliases include `https://florial-bg.com` and `https://www.florial-bg.com`.
- No D1 migration, Sanity write, Cloudflare settings/secrets change, Production order or test email. Latest Production visual review and safe checkout/E2E test remain owner-side; no Browser use was performed.
- Full catalog evidence and allocation rules: `docs/audits/2026-11-22-irrigation-automation-selection.md`.

## 2026-11-22 — Irrigation project PDF owner delivery fix (PR #480 merged; Production deployed)

- PR #480 squash-merged into `main` at `8214cdeef0183af6011f7f27aae5dd3730ef8ad5`.
- Cloudflare Pages Production deployment `e2469d28-10f3-4efc-b1b7-9e9290f3d02b` succeeded from that exact merge SHA; the production alias is `https://florial-bg.com` (www remains configured).
- Fixed the double-escaped `ORDER_NOTIFICATION_EMAIL` validation regex that rejected normal email addresses and skipped the owner project-PDF delivery branch.
- The owner notification now includes two separate attachments in one email: the order/proforma PDF and the preliminary irrigation project PDF. If either PDF cannot be generated, the email explicitly reports the missing attachment rather than implying both are present.
- The project PDF remains internal until Owner approval. For bank-transfer orders it is attached to the final proforma through `confirm_proforma`; for other payment methods the Owner uses the Manager action `approve_irrigation_project`, which sends both PDFs to the customer and copies the owner. Repeated approval sends are blocked and the approval is recorded in `order_events`.
- PR-head validation for `2529cc88dfa7fbb1d972bdbad21699add43f89b7`: D1 validation run `45042467098` and Blog/Studio validation run `45042467160` — both succeeded. Lint, application/Pages Functions type-check, website utility tests, website build, migration dry-run, Studio type-check and Studio build all passed.
- Preview deployment `https://9c15b61d.florial.pages.dev/irrigation-assistant` succeeded. Production deployment above is independently verified in the live Cloudflare Pages deployment list.
- No Sanity writes, D1 schema/data changes, Cloudflare settings/secrets changes or Production test orders/emails were performed. Actual Resend inbox receipt and checkout end-to-end delivery remain **not verified** and require a safe owner-approved test.

---

## 2026-11-22 — Irrigation assistant: balanced mixed zones and owner project PDF (PRs #476 and #477 merged)

- PR #476 merged into `main` at `dbcf63e2ad05e2132ba39b2ec30936fdb6c6abe1`; PR #477 PDF-detail follow-up merged at `6ae20420380f5794aba331b65427ac31d3160e2d`.
- Zone assignment now combines perimeter and interior sprinklers into one deterministic sequence. Arc values 90°/180°/270°/360° do not create separate zones. The minimum number of zones is used, each with no more than six heads, and group sizes are balanced: 14 → 5+5+4; 13 → 5+4+4; 12 → 6+6; 8 → 4+4. Mixed zones can contain both perimeter and 360° interior heads; pipe direction is resolved per head.
- The assistant attaches a versioned project snapshot to the existing checkout request. The server validates geometry, sprinkler arcs/coordinates, unique zone membership, balanced capacity and exact BOM SKU quantities against server-resolved order items.
- After the order is committed, the snapshot is persisted in existing `order_events.metadata` under `irrigation_project_attached`; no D1 schema migration was introduced.
- A separate A4 preliminary project PDF is generated and emailed only to the configured owner notification address using Resend with a per-order idempotency key. It contains lawn/cut-out dimensions, outline, sprinkler positions and arcs, balanced zones, drawn main/zone/lateral pipe routes, catalogue names, BOM SKUs/quantities, assumptions and explicit engineering limitations. The existing customer confirmation/proforma email is unchanged.
- Cart changes to generated kit SKU quantities/removals detach the snapshot to prevent sending a stale project. PDF/email failure does not roll back a saved order; delivery status is recorded in the order event where possible.
- Exact PR-head CI: PR #476 head `efbb69d5f38375c1a108f39d79555072905d6f65` — Blog/Studio run `45014451568` and D1 validation run `45014451557`, both success; PR #477 head `845af5cc4c97fa59c25ee16e076c56925b22bc1a` — Blog/Studio run `45014880321` and D1 validation run `45014880308`, both success. Exact main merge CI: PR #476 runs `45014654327` and `45014654333`, both success; PR #477 merge SHA `6ae20420380f5794aba331b65427ac31d3160e2d` runs `45015013305` and `45015013373`, both success.
- Final PDF-detail Preview: `https://988ce669.florial.pages.dev/irrigation-assistant`; Cloudflare Pages Preview build/deploy succeeded for PR #477 head. Production deployment `c122e2dd-e854-44fd-a68b-bfc2bcb4524a` succeeded from exact main SHA `6ae20420380f5794aba331b65427ac31d3160e2d`; aliases remain `https://florial-bg.com` and `https://www.florial-bg.com`.
- No Sanity writes, D1 schema/data migration, Cloudflare settings/secrets changes or test orders/emails were performed. No actual Resend inbox delivery or checkout end-to-end test is claimed; this remains to be verified through an owner-approved safe test procedure.
- Full technical details: `docs/engineering/IRRIGATION_ASSISTANT_BALANCED_ZONES_AND_ORDER_PDF_V1.md` and `docs/engineering/IRRIGATION_ASSISTANT_PERIMETER_FIRST_IMPLEMENTATION_V1.md`.

---

## 2026-11-22 — Irrigation engineer: perimeter-first lawn design, sequential zones and complete cart kit (PR #473 merged)

- PR #473 squash-merged into `main` at `1926d632cc0861341a46ec932a2130ca94dfa103`.
- Added deterministic Rain Bird R-VAN perimeter-first placement, sampled coverage and head-to-head repair, multi-row 360° interior heads, top-right perimeter traversal, sequential groups of up to six heads, schematic pipe routes, SKU BOM and Sanity-to-existing-cart integration.
- The cart is gated on generated layout, passed head-to-head checks, complete unique zone assignment and successful resolution of every required active Sanity SKU. Current published prices, stock metadata, translations and images are passed from Sanity; BOM SKU/quantity mapping is code-owned.
- Corrected and published Sanity Production product SKU `IQ21520F0N25C` from the incorrect 25 × ¾″ female thread description to 25 × ½″ female thread in BG/RU/EN. Snapshot retained at `docs/backups/sanity-product-IQ21520F0N25C-before-2026-11-22.json.md`; document ID `19c359d0-0db5-43da-87ab-0e495c8df85a`; read-after-write verified.
- Exact PR-head validation: Blog/Studio runs `45008858032` and `45008807081` — success; D1 validation run `45008807048` — success. Preview `https://89a09c61.florial.pages.dev/irrigation-assistant` build/deploy succeeded and owner manually accepted the visual result.
- Cloudflare Pages Production deployment `0da20669-6b24-4697-8ac4-b281eebec9a2` succeeded from exact merge SHA `1926d632cc0861341a46ec932a2130ca94dfa103`.
- No D1 schema/data, Cloudflare settings/secrets, Resend or order data changed. The only live data write was the owner-approved Sanity correction above.
- This is a preliminary geometric design, not a hydraulic calculation or field-certified project. The current code uses Ø25 mm for main and zone routes, while an earlier audit mentions Ø32 mm main; this discrepancy is open and must be resolved before hydraulic sizing.
- Full operating guide: `docs/engineering/IRRIGATION_ASSISTANT_PERIMETER_FIRST_IMPLEMENTATION_V1.md`.

---

## 2026-11-22 — Storefront: plant product page UX refinement (PR pending)

- `src/pages/ProductPage.tsx`: clearer plant title/intro and purchase hierarchy; confirmed foliage/Black Sea suitability highlights; consolidated sale-variant dimensions into the purchase panel; separated key characteristics from growing conditions; collapsible care guide; mobile sticky add-to-cart action after the original controls scroll out of view.
- Added source-level regression tests in `tests/plant-product-page-ux.test.mjs`.
- No Sanity, D1, Cloudflare configuration/secrets, Resend, order data, Header, navigation, Footer or Production data changed. No new botanical claims are generated; Black Sea suitability badges require an explicit confirmed status.
- CI, Preview, Production deployment and authenticated visual QA remain pending. Audit: `docs/audits/2026-11-22-plant-product-page-ux.md`.

---

## 2026-11-22 — Manager: подробная инструкция продавцу по кнопкам, проформам и статусам

- Расширена русская и болгарская памятка `docs/manager/SELLER_ORDERS_QUICK_GUIDES.md`: описаны «Изтегли сметката», «Изпрати проформа + изтегли PDF», ожидание подтверждения наличности/окончательной суммы и кнопка окончательного подтверждения с отправкой проформы.
- Добавлены пояснения ко всем восьми статусам заказа и пяти статусам оплаты, внутренней заметке, редактированию и последствиям изменения товаров/количества/цен/доставки после подтверждения банковской проформы.
- Разъяснено, что скачивание PDF не отправляет email; отправка проформы рассылает документ клиенту и активному владельцу и одновременно отдаёт PDF сотруднику для скачивания. Финансовые статусы в Manager сами по себе не выполняют банковские платежи или возвраты.
- Содержание сверено с `src/manager/OrdersManager.tsx`, `functions/api/manager/orders.ts`, `functions/api/manager/order-documents.ts` и `CHECKOUT_SETUP.md`. Изменения только документационные: runtime, D1, Sanity, Cloudflare settings/secrets, Resend и реальные заказы не изменялись.

---

## 2026-11-21 — Manager: UX редактора растений по ролям

- В редактор добавлена быстрая навигация по разделам; длинные блоки описания, SEO и ухода свёрнуты по умолчанию.
- Для Seller/Manager показана подсказка: URL/slug генерируется автоматически; переводы, SEO и ботанические характеристики/уход остаются Owner-only.
- При выходе через «Назад» и закрытии/перезагрузке вкладки добавлено предупреждение о незаписанных изменениях.
- Добавлены регрессионные проверки ролевого UX, навигации и предупреждения о потере изменений.
- API, серверная валидация, права, Sanity, D1, Cloudflare configuration, Resend и Production data не изменялись. CI, Preview, Production deployment и ручная авторизованная проверка ожидают выполнения.
- Спецификация: `docs/manager/PLANT_EDITOR_UX.md`.

---

## 2026-11-21 — Manager: памятки продавцу по обработке заказов

- Добавлен единый документ с двумя отдельными краткими инструкциями: русская версия для русскоязычного продавца и болгарская версия для болгарскоязычного продавца.
- Документ охватывает просмотр карточек, открытие заказа, быстрый переход статуса, редактирование и замену товаров из каталога, удаление позиции через количество 0, фильтры и базовые правила обработки.
- Обе версии намеренно не фиксируют полный перечень названий статусов и прав: они зависят от актуального интерфейса и роли сотрудника.
- Путь: `docs/manager/SELLER_ORDERS_QUICK_GUIDES.md`. Добавлена ссылка в START_HERE и Manager architecture.
- Документационное изменение; runtime, Sanity, D1, Cloudflare configuration, Resend и реальные заказы не затрагивались.

---

## 2026-11-21 — Manager orders: balanced mobile-first UX (PR #465 merged)

- PR #465 merged into `main` as squash commit `5913fcd6449418e6013c34b12c5f2f6af9347d03` (PR head `fb6319bdbb451c4c702ea018f805986dde5c1b60`).
- `src/manager/OrdersManager.tsx`: order list cards now use a compact mobile-first layout with prominent order amount, status/payment badges, payment method, date and item count. If delivery is not yet priced, the card explicitly labels the product subtotal rather than presenting it as the final total.
- Added a role-guarded one-tap next workflow action in expanded order details, using the existing order status API. Existing status/payment controls remain available.
- Filters use a single-column mobile layout and full-width touch actions. Order editing has clearer grouping, a live product subtotal preview and a sticky save/cancel action area on mobile.
- Added three source-level regression tests in `tests/manager-orders-workspace.test.mjs` for card hierarchy/payment method, next-step permissions/action and mobile filters/edit controls.
- Exact PR-head CI passed: Blog/Studio validation run `44918989904` (type-check, lint, utility tests, website build, migration syntax/dry-run, Studio install/type-check/build) and D1 migration validation run `44918989963` — both successful.
- Scope: Manager UI and tests only. No order API, D1 schema/data, Sanity, Cloudflare configuration/secrets, Resend, storefront or real order data changed. Cloudflare Pages Production deployment from exact merge commit `5913fcd6449418e6013c34b12c5f2f6af9347d03` succeeded (deployment `6bbb6d90-65ea-4723-aaff-b0ecc983bc70`, 2026-11-21 15:36 UTC). Authenticated live mobile Manager QA remains unverified.

---

## 2026-11-21 — Bank transfer checkout and reusable Bulgarian proforma (PR pending)


- Added bank transfer as a selectable checkout payment method alongside payment in store. The checkout submits `bank_transfer` to `POST /api/orders`; D1 stores it in the existing `payment_method` field. No D1 migration is introduced.
- Bank transfer is blocked for plant orders using the delivery-by-agreement option because the delivery amount is not yet known. Pickup and fixed-price equipment courier orders have a calculable total.
- Extended the shared `createProformaPdf` generator in `functions/api/_lib/order-documents.ts` with Florial company/bank details, Bulgarian amount-in-words, VAT extracted from VAT-inclusive gross prices, Sofia issue date and a five-calendar-day payment deadline, bank transfer instructions, signature/stamp fields and the stock-confirmation warning.
- Customer email for bank transfer explicitly says the order is not confirmed until availability is checked and asks the customer not to transfer money before Florial confirmation. Proforma is clearly distinguished from a tax invoice.
- Corrected the document contact email to `barakov1971@abv.bg`; no customer identity, address or other missing customer data is invented.
- Added `tests/bank-transfer-proforma.test.mjs` source-level regression checks.
- Manager-generated/reissued proformas use the actual reissue timestamp for the issue date and five-calendar-day deadline; checkout-generated proformas use the initial order timestamp. CI, Preview and Production deployment have not yet been run/verified. No live order, email, D1 data, Sanity, Cloudflare configuration or Production data was changed.

## 2026-11-21 — Manager live list refresh correction (PR #453 pending)

- Owner reported creating a service enquiry and a plant order in Production; neither appeared in the Manager lists until manual refresh.
- Code review on main `2830c7b9b3bf788bfb48e123d6e77846de080476` confirmed two distinct UI refresh gaps: OrdersManager polled every 15 minutes; ServiceLeadsManager had no periodic polling.
- PR #453 changes both lists to refresh every 20 seconds while the Manager document is visible, and refreshes on focus/visibility return after the same 20-second cooldown. In-flight guards prevent overlapping list requests.
- Added regression assertions in `tests/manager-push.test.mjs`. PR head at initial implementation: `c924cf694a0bb77144df892a1baaaeefbe443598`; Blog/Studio validation run 44867072658 and D1 validation run 44867072702 passed on exact PR head `c924cf694a0bb77144df892a1baaaeefbe443598`; Cloudflare Pages Preview check passed with Preview URL https://fab55962.florial.pages.dev. Production deployment remains pending until merge.
- Owner reports the Owner push self-test and checks 2.1, 2.2 and 2.3 as working. Real event push delivery for the newly created plant order and service enquiry is not yet confirmed separately from list visibility.
- Scope is Manager frontend polling and tests only. No D1/Sanity writes, schema changes, Cloudflare settings/secrets, Resend changes or Production data modifications. Do not merge/deploy until exact-SHA validation and owner authorization.

---

## 2026-11-21 — Manager Web Push: PR #450 merged and Production deployed

- PR #450 merged into main; merge commit: 54026c75030e5f950576cc1b99f7ebf8903006f1.
- Exact merge-commit Blog and Studio validation run 44859242349 — success: application/Pages Functions type-check, lint, utility tests, website build, migration syntax/dry-run, Studio dependency install, type-check and build.
- Exact merge-commit D1 migration validation run 44859242327 — success, including validation of migration 0017_manager_push_subscriptions.
- Cloudflare Pages Production deployment e80238e2-af1a-4441-8134-4388124accee — success from exact merge SHA 54026c75030e5f950576cc1b99f7ebf8903006f1; queued, initialize, clone, build and deploy stages succeeded. Production aliases: https://florial-bg.com and https://www.florial-bg.com.
- Production D1 migration 0017 and VAPID configuration had been applied before merge with owner approval. No additional D1 schema/data or Cloudflare settings/secrets were changed during merge/deployment.
- Web Push code is now deployed. Actual Android/Chrome subscription persistence, push delivery, notification-click navigation, opt-out and re-subscribe remain unverified. No real Production orders or service leads were created for testing.
- Live Production scrape: /manager/ returned HTTP 200 with the Bulgarian staff sign-in page and robots noindex/nofollow; unauthenticated GET /api/manager/push/subscriptions returned HTTP 401 Authentication required. This confirms the route is deployed and protected, but does not verify authenticated subscription or push delivery. Owner reports Manager appears to work.

## 2026-11-21 — Manager Web Push: final PR pre-release gate

- Final code/test SHA: `e373e2f82c5a73b222fa69393f1d3874010540e3`; documentation-only follow-up is tracked in current branch HEAD.
- Blog and Studio validation run `44858518911` — success; D1 migration validation run `44858518879` — success. Both ran against the exact documentation-parent SHA `884e4c0ddd361a8109d4d4fa533504092974e635` (which contains the reviewed code/test SHA).
- Cloudflare Pages Preview deployment `052ae9af-dd7c-4275-8abc-1141bdc29e03` — success for SHA `884e4c0ddd361a8109d4d4fa533504092974e635`: https://052ae9af.florial.pages.dev.
- PR #450 remains open and Draft; GitHub reports `mergeable=true`, `mergeable_state=clean`. Base `main` remains `5d39d0098357ec8b9d12e6b8b0f4e7b1d5cdc96d`. No merge or Production deployment was performed.
- Final review found no unrelated paths in the 21-file PR diff. A Service Worker notification-click issue was fixed in `public/manager/sw.js`: only an existing same-origin `/manager/` client is reused; otherwise a new Manager window is opened. Regression assertion added in `tests/manager-push.test.mjs`.
- Remaining release gate: owner must explicitly authorize removing Draft and merging PR #450. After merge, verify the exact Production deployment and conduct agreed Android/Chrome QA. No real Production orders/leads should be created without an approved test procedure.

## 2026-11-21 — Manager Web Push: notification click isolation

- Final code review of PR #450 found that Service Worker notification clicks could navigate any same-origin tab, including the public storefront, into Manager.
- Fixed `public/manager/sw.js`: reuse only an existing same-origin `/manager/` client; otherwise open a new Manager window. Storefront tabs are no longer repurposed.
- Added a regression assertion in `tests/manager-push.test.mjs` for the Manager-path restriction.
- The fix and regression test are included in code/test SHA `e373e2f82c5a73b222fa69393f1d3874010540e3`. Its Preview deployment `e92a4372-4d7f-48d5-8446-9f22aef2e77b` succeeded.
- The follow-up documentation-parent SHA `884e4c0ddd361a8109d4d4fa533504092974e635` passed Blog/Studio run `44858518911`, D1 run `44858518879`, and Preview deployment `052ae9af-dd7c-4275-8abc-1141bdc29e03`.
- PR #450 remains Draft; no merge or Production deployment was performed.

## 2026-11-21 — Manager Web Push: Production D1 и VAPID подготовлены

- По отдельному подтверждению владельца перед Production write создан полный D1 SQL export в Cloudflare D1 export storage; export завершился успешно. Backup filename и bookmark записаны в дорожной карте; signed URL не сохраняется.
- В Production D1 применена additive migration `0017_manager_push_subscriptions` (2026-11-21 02:38:36): создана таблица подписок, два индекса и запись в `schema_migrations`. Live read-back подтвердил структуру, индексы и ledger.
- После миграции `PRAGMA foreign_key_check` вернул 0 нарушений; таблица подписок содержит 0 строк. Существующие заказы, заявки, staff profiles и сессии не изменялись. `PRAGMA integrity_check` недоступен через D1 API (`SQLITE_AUTH`), поэтому полная SQLite integrity check не заявляется.
- В Cloudflare Pages project `florial`, только Production scope, добавлены `VAPID_PUBLIC_KEY` (plain text), `VAPID_PRIVATE_KEY` (encrypted secret_text), `VAPID_SUBJECT` (plain text). Наличие и типы проверены без раскрытия значений; существующие переменные сохранены. Preview config не менялась.
- Production deployment не запускался. Production продолжает обслуживать `main` SHA `5d39d0098357ec8b9d12e6b8b0f4e7b1d5cdc96d`; Web Push не активен до merge/deploy PR #450.
- Проверка PR checkpoint `fb6603d88323111038d02f3cf1004370e5bfe2f0`: Blog and Studio run `44857303725` — success; D1 migration validation run `44857303728` — success; Cloudflare Pages Preview deployment `084ab2f4-c1fa-47ef-a04d-3332a3b40795` — success (`https://084ab2f4.florial.pages.dev`).
- PR #450 остаётся Draft. Android/Chrome subscription, real push delivery, click navigation и unsubscribe не проверены. Merge требует отдельной команды владельца.

## 2026-11-20 — Manager Web Push (PR #450, implementation pending validation)

- Continued the existing `feature/manager-order-notifications` branch; no replacement feature branch used. PR #450 remains Draft.
- Added additive D1 migration `docs/migrations/0017_manager_push_subscriptions.sql`; it creates per-device subscriptions tied to staff identities and does not change existing orders, service leads, staff profiles or sessions. Migration is not applied to Production.
- Added authenticated same-origin subscription API. Staff identity is derived from the Manager session; HTTPS endpoints and subscription keys are validated; an endpoint cannot be reassigned to another staff account.
- Added role-scoped best-effort dispatch: real order events target active Owner/Manager/Seller; service lead events target active Owner only. Push payloads contain short Bulgarian text, reference number and Manager destination; no customer contact details. Expired 404/410 endpoints are removed.
- Hooked dispatch after successful D1 insert in checkout and service lead creation. Delivery errors are isolated from customer submissions and checkout.
- Added explicit Bulgarian device opt-in/opt-out UI and Service Worker `push` / `notificationclick` handlers. Existing online-only, no-cache behavior is preserved. Push click targets `/manager/?section=orders` or `/manager/?section=serviceLeads`.
- Added static regression tests in `tests/manager-push.test.mjs`; added a SQLite migration test and D1 validation workflow step. The exact implementation head passed CI and Preview (details below).
- Runtime prerequisites remain pending: apply migration 0017 to Production D1 and configure `VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`, `VAPID_SUBJECT` in Cloudflare Pages Functions only after explicit approval. Real Android/browser delivery test is also pending.


### Verification update — 2026-11-20
- Exact implementation/test head: `a908426f3355c793e369ea0e0adaae170bbac6de`.
- Blog and Studio validation run `44793855068` — success (application/Pages typecheck, lint, 357 utility tests, website build, migration syntax/dry-run, Studio typecheck/build).
- D1 migration validation run `44793855086` — success, including the new Python/SQLite test for migration 0017.
- Cloudflare Pages Preview deployment `33d99b8b-e866-4701-85a9-d6809c9c62df` — success for exact head SHA; URL: https://33d99b8b.florial.pages.dev.
- Production D1 migration/VAPID secrets and real-device delivery remain pending; PR #450 remains Draft.

## 2026-11-20 — внутренняя перелинковка доставки крупномерных растений

- Sanity project `bxvcy0qs`: в dataset `plants` добавлена связь на опубликованную услугу `dostavka-na-edrorazmerni-rasteniya` для 35 уникальных товаров (12 пальм/юк, 6 олив/маслин, 23 дерева и кустарника; группы пересекаются, каждый документ изменён один раз). Использовано поле `relatedContentBySlug`, `contentType: "service"`; прежние ссылки сохранены.
- Категория `plants-solitaires` (URL `/category/soliteri-edrorazmerni`): добавлены Portable Text-ссылки в BG `seoContent`, RU `translations.ru.seoContent` и EN `translations.en.seoContent`. Существующий `helpBlock.buttonUrl` на посадку растений сохранён.
- В dataset `production` ссылка на услугу `df7893e8-902e-4265-921c-3cb0fd270cc8` добавлена в `relatedContent` четырёх защищённых service-документов: `cfdbf22c-a7d9-480b-b88b-d1529a9389ef` (`zasazhdane-na-rasteniya`), `5fd92607-19dd-44ae-b546-01e841f835c9` (`zasazhdane-na-palmi`), `6afc3eff-944c-4085-a48c-38686999b0f3` (`profesionalno-zasazhdane-na-maslini`), `d978a193-d607-419c-97fb-8906a8e9a3ff` (`zasazhdane-na-iglolistni-rasteniya`).
- Все 40 Sanity изменений опубликованы с revision guards. Published read-back: 35/35 товаров имеют целевую ссылку ровно один раз; 4/4 услуг имеют reference ровно один раз; категория содержит локализованные ссылки во всех трёх языках. Сохранность исходных массивов и helpBlock сравнена с резервными копиями.
- Production HTML fetch: проверены 4 представительные карточки растений (пальма, маслина, дерево, кустарник), категория BG/RU/EN и все 4 страницы услуг; целевой href найден. Локализованный текст категории RU/EN проверен в HTML.
- Резервные копии до изменений: `docs/backups/sanity/2026-11-20-large-specimen-links-plants-01.json` (16 товаров), `...plants-02.json` (19 товаров + категория), `...services.json` (4 услуги).
- Код, схема Sanity, Cloudflare Pages/Functions, D1, Resend и Production deployment не менялись. Проверки сборки/CI не запускались, поскольку изменения только в Sanity content и документации.

## 2026-11-20 — публикация услуги доставки крупномерных растений

- В Sanity Production опубликована новая услуга `df7893e8-902e-4265-921c-3cb0fd270cc8`, URL https://florial-bg.com/services/dostavka-na-edrorazmerni-rasteniya. Категория `planting` соответствует направлению Gardener (BG Градинар / RU Садовник / EN Gardener); `isActive=null` не исключает документ из текущей выборки сайта (`isActive != false`).
- Опубликованы полноценные версии BG/RU/EN, локализованные H1 через `hero.title`, SEO title/description/keywords, `noIndex=false`, CTA и форма из пяти полей. Сохранены оба исходных изображения; второе отображается внутри статьи через существующий gallery marker. Добавлена внутренняя ссылка на действующую услугу посадки.
- До публикации сохранён и проверен точный snapshot: `docs/backups/sanity/2026-11-20-service-df7893e8-before-publish.json`. Исходный backup до редакторской работы: `docs/backups/sanity/2026-11-20-service-df7893e8-before-delivery-plants-editorial.json`. Подробный аудит: `docs/audits/2026-11-20-delivery-plants-service-publication.md`.
- Sanity published read-back подтвердил документ и поля. Live fetch Production: BG/RU/EN страницы HTTP 200; локализованные title/description, `robots=index, follow` и тексты присутствуют. BG fetch подтвердил обе картинки и ссылку на услугу посадки.
- Форма отображается, но реальная Production отправка не выполнялась, чтобы не создавать тестовую заявку. Sanity validator сообщил `valid`, `complete=false` из-за неисполненных custom validation callbacks. Humanizer connector недоступен; болгарский текст отредактирован вручную.
- Только Sanity content и документация; код, schema, Cloudflare, D1, Resend, secrets и Production deployment не менялись.


## 2026-11-20 — перенос сравнения ротаторных дюз из услуг в блог

- В Sanity Production создана и опубликована статья `blogPost` ID `19fdf008-53df-4258-bf36-bfa86592ed8e`, slug `sravnenie-rotatorni-dyuzi-rain-bird-r-van-hunter-mp-rotator`. Сохранены исходное изображение и три локали BG/RU/EN; каждая версия содержит 42 Portable Text блока.
- Текст отредактирован вручную на трёх языках. Исправлены сравнение вариантов секторов MP Rotator, терминология статических/ротаторных дюз и технические формулировки. Значения сверены с официальными документами Rain Bird и Hunter: [Rain Bird R-VAN Technical Specifications](https://www.rainbird.com/sites/default/files/media/documents/2025-10/026549_rb_rvantechspecsheet_f.pdf), [Hunter MP Rotator Design Guide](https://www.hunterindustries.com/sites/default/files/design_guide_MP_Rotator_LIT-461_em.pdf), [Hunter MP Rotator brochure](https://www.hunterirrigation.com/sites/default/files/2024-09/LIT-414-RevO-BR-MPR-EM-web_0.pdf).
- Humanizer не был вызван: в текущем подключении Plugin Directory не вернул доступный Humanizer plugin. Не заявлять, что проверка выполнена этим коннектором; редактура сделана вручную.
- Категория `Ротаторни дюзи` ID `6690848d-a4a5-4386-b9ae-5f63604914b1` получила контекстную ссылку на статью в SEO content BG/RU/EN. Существующий helpBlock CTA на монтаж/ремонт дождевателей сохранён.
- Добавлена ссылка на статью в `relatedContent` всех 9 опубликованных продуктов Rain Bird R-VAN (включая strip models); существующие связи сохранены.
- Исходная услуга ID `1bfe0937-ba0d-421b-a9cb-4f4c608e377d`, slug `sravnenie-rotatorni-dyuzi-rain-bird-r-van-hunter-mp-rotator`, снята с публикации и её черновик удалён после проверки отсутствия входящих references. Повторный raw query не находит документ.
- Полный JSON backup исходной услуги сохранён: `docs/backups/sanity/2026-11-20-service-1bfe0937-ba0d-421b-a9cb-4f4c608e377d.json` (45,271 bytes; включает все исходные поля и переводы).
- Validation: blogPost — valid (custom callbacks/slug uniqueness callback не выполнялись инструментом); 9 product drafts — valid. Category update опубликован успешно, но validator сообщил о существующих root-полях `seoTitle` и `seoDescription`, отсутствующих в текущем descriptor типа category. Эти legacy поля не изменялись; отдельная сверка schema source требуется.
- Проверка опубликованных документов и связей выполнена read-only запросами Sanity. Production page browser/HTTP rendering smoke не подтверждён: внешний reader не смог открыть URL. Код, Sanity schema, Cloudflare и Production deployment не менялись.

## 2026-11-20 — услуга замены веерных дюз на ротаторные: редактура BG и документация

- PR #442 объединён в `main` squash commit `ef1c0b5881759ee114665c6231fe09d80d52f362`. PR-head CI: Blog and Studio validation run `44715501133` — success; D1 migration validation run `44715501288` — success. Изменения PR — только audit и Sanity backup; runtime/schema не затрагивались, Production deployment не требовался.
- В Sanity Production (project `bxvcy0qs`, dataset `production`) по подтверждённому владельцем плану обновлена существующая услуга `5b88a838-5f5e-4024-9bb8-f4fd8baaeda8`, slug `zamyana-vaeerni-dyuzi-rotatorni-r-van`: болгарские name/H1, short description и SEO; уточнены преимущества/этапы/CTA; завершены типы и подсказки пяти полей формы; удалён повторяющийся вводный H2 в BG/RU/EN. ID, URL, активность, изображения/ALT, остальной текст, локализованные SEO и product relations сохранены.
- Полный документ до редактуры сохранён и проверен: `docs/backups/sanity/2026-11-20-service-5b88a838-5f5e-4024-9bb8-f4fd8baaeda8-before-bg-edit.json`. Audit: `docs/audits/2026-11-20-rotary-nozzle-service-bg-refinement.md`.
- Sanity post-publish read-back подтвердил поля и сохранность URL/изображений. Deployed-schema validator вернул `valid`, но проверка неполная: custom validation callbacks не исполняются. Browser/live visual QA и фактическая отправка формы не подтверждены. Связь услуги с 17 Spray products была добавлена и отдельно проверена ранее; существующие связи сохранены.
- Документационная интеграция после merge PR #442; без изменений frontend, Studio schema, Cloudflare, D1, Resend или Production deployment.

## 2026-11-20 — закрытие Manager plant catalog и password reset: приёмка владельцем

- Владелец подтвердил: считать оставшиеся проверки завершёнными. Ручная приёмка прямого каталога для Owner/Manager/Seller, проверка password reset и решение по legacy plant-care binding приняты владельцем как пройденные/закрытые.
- Это **подтверждение владельца**, а не заявление о независимо выполненном нами browser smoke или повторном тесте Resend: ранее зафиксировано, что в ходе реализации тестовые письма не отправлялись. Технические результаты PR #432/#433, CI, migrations и deployments остаются отдельными проверяемыми доказательствами.
- Password reset остаётся реализованным как одноразовая ссылка (SHA-256 hash в D1, TTL 30 минут, revoke всех сессий после успешной смены). Никакие пароли/токены в документации не записываются.
- Legacy Cloudflare plant-care service binding оставлен без изменений; по решению владельца текущий статус принят, отключение не входит в закрываемую задачу. Не удалять binding/worker без отдельного разрешения.
- PR #434 (первоначальная документация) и PR #435 (финальная приёмка) объединены в main. Merge commit PR #435: 06a9037fff33770824f557e15180e9e1ec0b8743.
- Настоящая запись — документационное закрытие и синхронизация handoff; runtime, Sanity, D1 и Cloudflare settings не менялись.

## 2026-11-20 — завершён переход Manager на прямой каталог растений

- PR #433 объединён в main: 0ec090932007d49c04f633875534af8eacbe49a6. Cloudflare Pages Production deployment 0e6c1a23-5322-45ef-8377-e996e55c6973 успешно завершён из этого commit.
- CI PR #433: Florial D1 migration validation и Blog/Studio validation прошли успешно; Cloudflare Preview deployment a4153b8d-84aa-47a7-8226-04142eeb4be7 успешен.
- Удалены старый раздел заявок, старые endpoints согласования/публикации и legacy D1 REST compatibility API. D1 data API ограничен чтением собственного профиля сотрудника.
- Старые permission keys canReviewPlantSubmissions, canApprovePlantSubmission и canPublishPlant удалены из active schema и из JSON трёх существующих профилей. Прямые права каталога сохранены.
- D1 migration 0016_remove_legacy_submission_permissions применена в Production 2026-11-19 23:47:04.
- После резервного экспорта удалены 15 тестовых catalog_submissions и 57 catalog_submission_events. Проверка после очистки: 0 заявок, 0 событий. D1 таблицы сохранены; Sanity products/assets/variants не менялись.
- Полный D1 backup до очистки после migration 0016: 5fbb0e47-8439-493c-821a-6945eef7d8b2-000005e4-00000002-00005128-28ca14783cd1aa5b3985aaa3b2b6dbae.sql (bookmark 000005e4-00000002-00005128-28ca14783cd1aa5b3985aaa3b2b6dbae).
- Cloudflare plant-care service binding не менялся; его отключение остаётся отдельным инфраструктурным аудитом. Ручная приёмка прямого каталога по ролям Owner/Manager/Seller остаётся открытой.

## 2026-11-20 — восстановление пароля сотрудников Manager

- PR #432 объединён в main: 0f6368e0f758e8a16a7ddd321d598c61790e1373. Cloudflare Pages Production deployment 12cd7e22-2793-4085-b081-6c6f0969675e успешно завершён.
- Owner может отправить активному сотруднику одноразовую ссылку для задания нового пароля. Token хранится только в виде SHA-256 hash, действует 30 минут и используется один раз; после смены пароля все сессии сотрудника отзываются.
- D1 migration 0015_manager_password_reset_tokens применена в Production. Существующий пароль не передаётся по email и остаётся активным до успешной смены.
- Отправка реального письма через Resend и end-to-end погашение ссылки не тестировались, чтобы не отправлять сотрудникам тестовые сообщения.

## 2026-11-19 — Manager order details and proforma download split

- The expanded order card now starts directly with one compact Bulgarian “Клиент и доставка” block. It shows customer contacts/address, delivery method and payment method only when provided; the expanded copy of order number/date/time and the repeated order/payment status panel are removed. The order number and status remain visible in the order row above.
- “Изтегли сметката” only generates and downloads the PDF to the current employee device. “Изпрати проформа + изтегли PDF” continues to send the same PDF to the customer and active Owner and then downloads it to the employee device.
- Proforma PDF now includes owner-confirmed IBAN `BG88STSA93000029605234`; delivery/payment method is included only when present in the order. Owner-confirmed company email is `omaraandrey@gmail.com`.
- Updated Manager regression coverage and company profile. PR #430 merged into `main` as `881db09ed84b0887560ddebc38fdcfa54aab4bcd`; PR-head CI workflows passed and Cloudflare Preview succeeded. Cloudflare Pages Production deployment `6d8c4a4b-3cdc-43d8-a782-06223d32b55e` succeeded from that exact merge commit on 2026-11-19. The owner subsequently reported that the updated order workflow appears to work in the live interface. A separate independently observed Resend end-to-end email delivery test was not performed. No D1 schema/data, Sanity, Cloudflare settings/secrets or live order/email was changed.

## 2026-11-19 — PR #409 Production Product Schema audit reconciled

- Migrated the unique 18.11.2026 Production evidence from PR #409 into the active Google Shopping stage-1 audit and roadmap: live HTML/JSON-LD for Rain Bird and Kumquat, homepage Organization/GardenStore entities, pre-deployment Search Console crawl dates, sitemap snapshot, and dated Sanity SKU/EAN readiness counts.
- Preserved the historical finding that hydrated Rain Bird Product JSON-LD omitted brand on 18 November, while marking it resolved by PR #410 (client Brand serialization + plant brand projection), merged at `9b697379c43db5e19a15bd91b48fb8d507da8479` and deployed in Pages deployment `ed8a8b40-bff1-4e35-948f-6b33970bcfff`.
- Did not copy PR #409's obsolete CURRENT_STATE snapshot or overwrite later 19 November records. Existing Google Rich Results Test and broader Search Console checks remain open; manual JSON parsing and pre-deployment URL Inspection are not treated as post-release validation.
- Documentation-only reconciliation. No runtime source, Sanity, Cloudflare settings/secrets, D1, Resend, Merchant Center or Google settings changed.

## 2026-11-19 — Hide plant image library from Manager and Seller

- The “Избери от библиотеката” control and `PlantImageLibrary` panel are now rendered only for Owner. Manager and Seller retain the regular file-upload control and no longer see library-related empty-state instructions.
- UI and regression test only; no API, D1, Sanity, permissions or publication behavior changed.

## 2026-11-19 — Gemini progress visibility and completion guidance

- Restored the elapsed-time timer and the count of non-empty streamed response lines for Manager and Seller as well as Owner. The staff-facing progress remains simple and does not expose provider diagnostics, request IDs, technical stages or raw errors.
- After a successful Gemini result is applied to the form, the interface explicitly confirms success and instructs the employee to fill in plant size, quantity and price, verify the botanical data, and save the changes.
- Regression coverage updated in `tests/manager-plant-intake-ux.test.mjs`. UI and test only; no API, D1, Sanity, permissions or publication rules changed.

## 2026-11-19 — Manager/Seller plant intake validation and Gemini error UX

- Required plant variant inputs now carry an asterisk in their labels. Missing/invalid height and container volume, editable price, and in-stock quantity receive a clearly visible red outline; the outline returns to the normal border when the value is valid. Quantity is required/highlighted only for `inStock`; price/quantity highlighting respects the user's edit permissions.
- Manager and Seller now receive one Bulgarian, non-technical message for Gemini request failures: “Gemini не успя да обработи заявката. Моля, опитайте отново по-късно.” Provider errors, request IDs, token counts, SSE event counts and technical progress details remain visible only to Owner. Staff progress shows a simple processing indicator.
- Added `tests/manager-plant-intake-ux.test.mjs`. UI-only change in `src/manager/PlantCatalogManager.tsx`; no API, D1, Sanity, permission, or publication behavior changed.

## 2026-11-19 — Google Merchant return policy markup

- Added organization-level `MerchantReturnPolicy` JSON-LD using Google's link-based option: `merchantReturnLink: https://florial-bg.com/terms`. The linked Bulgarian terms already describe the statutory 14-day withdrawal right where applicable, return process, customer-paid direct return costs where previously disclosed, and case-specific statutory exceptions. No fixed return fee, free return, universal eligibility, or refund method was invented.
- Did not add `ShippingService` / `shippingDetails` yet. Existing terms describe pickup, equipment delivery only to supported settlements, and individually arranged live-plant/special-order delivery; they do not enumerate supported destination areas or publish shipping rates/transit-time ranges. A country-wide Bulgaria destination or unspecified destination could overstate coverage, so delivery markup remains withheld until the existing operational area/rate details can be represented accurately.
- Runtime scope: Organization JSON-LD in `functions/_middleware.ts`; regression test in `tests/google-seo-schema.test.mjs`. No Sanity, D1, Cloudflare settings/secrets, Merchant Center or Google account settings changed. Legal terms content was not edited.

## 2026-11-19 — Google Product validation follow-up and plant availability normalization

- Published Sanity dataset `plants` updates for `palm-banana`, `palm-phoenix-canariensis` and `palm-phoenix-roebelenii`: root `stockStatus` and every `saleVariants[].stockStatus` are now `onRequest`. All three documents were read back from the `published` perspective after publication.
- Pre-change backup: a scoped JSON snapshot of all changed stock fields, variant keys, names, prices, quantities and source revisions was saved for the owner. A full dataset copy/export was not available: Sanity `datasets copy` was rejected because the current plan does not include advanced dataset management; `backups list plants` returned no backups. No other Sanity documents were changed.
- Post-change inventory: plants dataset — 50 active products: 26 `inStock`, 3 `outOfStock`, 21 `onRequest`, 0 missing root statuses; no root-vs-first-variant status mismatches. Equipment dataset — 275 active products: 53 `inStock`, 222 `onRequest`, 0 `outOfStock`, 0 missing statuses.
- Product Offer code review: `src/lib/productJsonLd.mjs` and `functions/_lib/productJsonLd.mjs` are currently byte-identical (same blob SHA `bd3d06d8db6f3ef10448d4d9ffb3286a0b1e87ea`) but remain two physical copies. Both map `inStock` / `outOfStock` correctly and omit `availability` for `onRequest`; no false `PreOrder` is generated. No runtime code change was needed for the current warnings.
- Owner-provided Google URL Inspection evidence (19.11.2026): Kumquat crawl succeeded, indexing is allowed, and Google detected Product, Merchant listings and Breadcrumbs with no errors. The optional notices include missing review/aggregateRating, availability for an `onRequest` offer, shippingDetails, hasMerchantReturnPolicy, and brand/global product identifier. Owner reports the Rain Bird valve is now indexed; Google previously reported a noindex observation at 03:06, so the later indexed state is owner-reported rather than independently rechecked here.
- Commercial policy markup was not added: the current `/terms` page explicitly describes draft terms pending legal review, while the delivery landing page describes local irrigation-equipment delivery and engineer services rather than a universal shipping policy for both plants and equipment. Do not invent shipping rates or return terms. Google recommends organization-level shipping/return policies when a standard policy is actually defined.
- No GitHub runtime source, Cloudflare configuration/secrets, D1, Resend, Merchant Center or Google settings were changed. Product Schema stages remain open for a dedicated authenticated Rich Results Test, broader URL Inspection/sitemap review and confirmed commercial policies.

## 2026-11-19 — PR #410: Product brand JSON-LD parity

- Current base: `main` at `02a19a0978591f61b08ed28fa3b34479e99d1e01`.
- Code commit: `abb4738268d44ead18e6ba7f146bfd067c35f463`; test-only correction: `6b4c78f8c5438c3cd7493d335958de79bfbf995c`.
- Fix: client Product JSON-LD now emits the optional `Brand` object from `product.brand`, matching middleware `doc.brandName`; plant product-detail GROQ now dereferences `brand->name`. Equipment already selected this field.
- Regression test checks client ProductPage output, the plant detail query and server middleware brand mapping.
- CI for the corrected code commit: Blog/Studio validation run `44432432693` succeeded: TypeScript, lint, website tests, website build, migration syntax, read-only migration dry-run, Studio typecheck and Studio build all passed. D1 validation run `44432432898` succeeded.
- PR #410 merged into `main` at `9b697379c43db5e19a15bd91b48fb8d507da8479`. Cloudflare Pages Production deployment `ed8a8b40-bff1-4e35-948f-6b33970bcfff` succeeded from that exact commit; aliases `https://florial-bg.com` and `https://www.florial-bg.com` are active. No Sanity documents/schema, Cloudflare settings/secrets, D1 data/schema, Resend or Google settings were changed.

## 2026-11-18 — PR #407 merged and Product Offer remediation deployed to Production

- PR #407 (Product Offer JSON-LD remediation, Google Shopping roadmap and stage-1 audit) merged into `main`; merge commit / exact `main` HEAD at verification: `458dd9d8e8edb78973a4660f3796f43d4d1c22d2`.
- Pre-merge comparison confirmed PR head `f30af1e940d8bccb627a55265c6fa6468651b520` was 42 commits ahead and 0 behind current `main`; the merge used expected head SHA protection.
- GitHub Actions on exact PR head `f30af1e`: Blog and Studio validation run `44358163151` — success; D1 migration validation run `44358126198` — success. A subsequent Blog and Studio run `44358126185` also succeeded. No workflow runs were returned for the merge commit itself; do not describe those PR-head checks as merge-commit CI.
- Cloudflare Pages Production deployment `3deb2a5d-cd16-4201-821e-7b6d6c7bba09` succeeded at `2026-11-18T18:08:28Z`; source branch `main`, exact source commit `458dd9d8e8edb78973a4660f3796f43d4d1c22d2`. Production aliases are `https://florial-bg.com` and `https://www.florial-bg.com`.
- The shared Product Offer implementation is now in Production. Schema.org Validator evidence in the PR applies to the Preview pages; the previous Production validator result is a pre-release baseline. Google Rich Results Test on Production has not yet been run and is not claimed as passed.
- Owner-run Google Rich Results Test links for Production:
  - Equipment: https://search.google.com/test/rich-results?url=https%3A%2F%2Fflorial-bg.com%2Fproduct%2Frain-bird-100-pga-9v
  - Plant: https://search.google.com/test/rich-results?url=https%3A%2F%2Fflorial-bg.com%2Fproduct%2Fcitrus-japonica-kumquat
- Stages 1 and 2 of the roadmap remain open pending authenticated Google Rich Results evidence and the remaining Search Console URL Inspection checks. Merchant Center account was confirmed by the owner as not yet registered; Merchant Center setup remains a later roadmap stage.
- No Sanity schema/documents, Cloudflare settings/secrets, D1 data/schema, Resend or Google settings were changed. The only Production change was the automatic Pages deployment from the explicitly approved PR merge.

## 2026-11-18 — Product Offer remediation CI and Preview verification

- The shared Product Offer implementation and corrected schema tests passed Blog and Studio validation run 44355682859 on commit 92da3ecdb8d06b51de72ae87a5ed495030bc439d: TypeScript typecheck, lint, website tests, website build, migration checks/dry-run, Studio typecheck and Studio build all succeeded. D1 migration validation run 44355682858 also succeeded.
- Current branch head 8fd67042f41746b09f66f014734790131ff54e76 adds only a clarifying source comment after the verified code/test commit.
- Cloudflare Pages Preview for 92da3ec deployed successfully at https://9ba37c43.florial.pages.dev. No Production deployment was performed.
- Google Rich Results Test and URL Inspection remain pending: the interactive Google test app / Preview pages could not be accessed through the available web reader, and Windsor.ai Search Console connector does not expose URL Inspection fields. Prefilled test links are recorded in the roadmap and audit.
- PR #407 remains open and unmerged. No Production, Sanity, Cloudflare settings/secrets, D1, Resend or Google settings changed.

## 2026-11-18 — Google Product Schema remediation (PR #407, validation pending)

- Owner-directed sequence: re-review and correct Product JSON-LD before running Google Rich Results Test; raw HTML file retrieval is not a prerequisite for reviewing the source generator, but no claim is made that the live Production response has been fetched.
- Google Search Central guidance was rechecked: do not use AggregateOffer to describe a set of product variants; Merchant listings require Offer; full variant markup requires ProductGroup and variant identifiers/URLs.
- Read-only Sanity Production plants query: 50 published product documents contain saleVariants; 0 have a non-empty SKU on any variant. Current routing does not expose a separate crawlable URL per variant. ProductGroup is therefore deferred until real variant identifiers and URLs exist.
- Shared Product Offer builder added at src/lib/productJsonLd.mjs and reused by Cloudflare middleware and ProductPage. Equipment keeps its root-price Offer. Plants describe only the first/default variant; no later variant price is substituted if the default has no valid price. onRequest does not map to PreOrder; availability is emitted only for known inStock/outOfStock statuses.
- Added/updated schema tests. GitHub Actions runs 44355221560 (Blog and Studio validation) and 44355221606 (D1 migration validation) were in progress/pending at the last read; Cloudflare Preview for code commit 871315e was Build in progress. Recheck exact head and final results before declaring success.
- No Production, Sanity, Cloudflare settings/secrets, D1, Resend, Merchant Center or Search Console settings were changed. PR #407 remains open and unmerged.

## 2026-11-18 — Started Google Shopping and SEO visibility roadmap (stage 1)
- Created the task roadmap at `docs/roadmaps/GOOGLE_SHOPPING_SEO_ROADMAP_2026-11-18.md`. This roadmap is the required execution plan: every follow-up on Google Shopping / SEO visibility must read and update it, continue from the first unfinished stage, and record evidence before marking work complete.
- Added stage-1 audit: `docs/audits/2026-11-18-google-shopping-seo-stage-1-audit.md`. Code review confirms existing server/client Product JSON-LD; a potential availability mismatch was identified in server helper vs client ProductPage. Search Console Windsor.ai read returned 336 page rows, 1,171 impressions and 66 clicks for last 28 days; latest sitemap row 1,327 submitted, zero errors/warnings, last downloaded 2026-11-16. Google Merchant Center connector is available but no connected account is present; actual standalone account existence is unknown.
- Stage 1 remains in progress: fresh Production initial HTML, Rich Results validation and URL Inspection evidence are pending. Firecrawl request was blocked by exhausted credits and the public web reader could not open the product URLs. No runtime code, Sanity, Cloudflare, Google settings, D1, Resend or Production data were changed.
- Documentation PR #407 is open for review: https://github.com/omaraandrey-dev/florial/pull/407. GitHub's refreshed PR metadata reports mergeable=true; no CI status checks were returned at the time of verification. No merge or Production deployment was performed.

## 2026-11-18 — Manager PostHog analytics owner acceptance completed
- The Manager PostHog analytics feature from PR #405 is deployed in Cloudflare Pages Production. The latest verified application source is `3ff2c96d208d7c871cbf6b5975b5458e6efff4ea` (deployment `3edf0d48-e8ca-4d29-878d-a8e308c4d4c8`); the PostHog implementation itself entered Production with merge commit `a7da7916d2fc728432f116f395cc16038b0258ce` (deployment `0b850f57-8fdb-457e-bae2-2fcc52fe40b6`).
- On 18.11.2026 the owner personally checked the Manager analytics page and confirmed that PostHog analytics loads and displays correctly. This closes the live functional acceptance item. This is recorded as owner-confirmed browser acceptance; no independent browser session or secret value was captured by the assistant.
- Cloudflare Production metadata had previously confirmed the server-only secret name `POSTHOG_API_KEY` (`secret_text`); its value was never read or changed. Successful owner-side data display confirms the configured end-to-end integration for the tested session. Keep the credential server-side; never expose it in browser code.
- PR #406 completes this documentation update. No runtime code, Cloudflare settings/secrets, D1, Sanity or Resend were changed as part of closing the documentation task.

## 2026-11-18 — Bulgarian editorial review of 15 plant categories
- Reviewed and published BG copy updates for 15 remaining plant categories in Sanity Production, dataset `plants`: clearer online-shop and garden-centre purchase CTAs, more natural Bulgarian phrasing, and correction of the indoor-plants H1.
- Preserved IDs, slugs, product references/counts, images, product data, help-block service links and RU/EN content. The two categories with zero linked products (groundcovers and indoor plants) use enquiry/availability wording rather than implying current listed stock.
- Revision-guarded patch and publication succeeded for 15/15 documents. Published read-back confirmed the updated copy; product counts and slugs remained unchanged. Sanity validation reported 15 valid, but incomplete because custom callbacks were not executed.
- Five complete pre-write JSON snapshots are stored under `docs/backups/sanity/2026-11-18-plant-categories-bg-before-editorial-*.json`; detailed audit: `docs/audits/2026-11-18-plant-categories-bg-editorial-review.md`.
- Storefront browser rendering and Google recrawl/indexing are not confirmed by this audit. PR #403 was squash-merged into `main` at `3ff2c96d208d7c871cbf6b5975b5458e6efff4ea`; exact-main CI runs `44321010828` and `44321010791` passed, and Cloudflare Pages Production deployment `3edf0d48-e8ca-4d29-878d-a8e308c4d4c8` succeeded for that exact commit. No code, schema, product records, prices, stock, D1 or Resend were changed.

## 2026-11-18 — Manager on-demand PostHog analytics implementation (owner-accepted in Production)
- Added a separate Manager PostHog analytics route and UI block, triggered only by an explicit owner/authorized manager click; the existing D1 report remains unchanged.
- The server-side summary is designed for the five live-confirmed events and includes daily page views, top pages, language and approximate country breakdowns. Existing `canViewAnalytics` permission is reused; no D1 migration is required. Five-minute isolate cache reduces repeat calls.
- Added helper tests for event allowlist, response normalization and summary sanitization. The Manager GET request was corrected to omit a request body. Final PR-head CI passed on `721be4649fcdcd4ccfe6d31b05d7e1393046ba60`; merged-main CI passed on `a7da7916d2fc728432f116f395cc16038b0258ce` (runs `44320480655` and `44320480547`).
- Read-only Cloudflare Pages Production metadata confirms server-side secret `POSTHOG_API_KEY` (`secret_text`) is present; its value was not read. The endpoint accepts this alias or preferred `POSTHOG_PERSONAL_API_KEY`. The code is merged in PR #405 at `a7da7916d2fc728432f116f395cc16038b0258ce` and Production deployment `0b850f57-8fdb-457e-bae2-2fcc52fe40b6` succeeded. The later documentation-only PR #403 is also merged; latest verified Production source commit is `3ff2c96d208d7c871cbf6b5975b5458e6efff4ea`, deployed as `3edf0d48-e8ca-4d29-878d-a8e308c4d4c8`. Secret value was not read or changed. Subsequent owner-run Production acceptance on 18.11.2026 confirmed that the Manager analytics view loads and displays PostHog data correctly; see the completed acceptance record at the top of this changelog.

## 2026-11-18 — PostHog live analytics verified and dashboard extended
- Verified live EU PostHog project `349453`: Florial ingestion is active; five observed events are `florial_page_view`, `florial_category_view`, `florial_product_view`, `florial_cart_view` and `florial_add_to_cart`.
- Updated the existing private dashboard `1114600` in place; added language distribution, top pages and GeoIP country map to the existing page/category/product/cart charts. All six insight tiles were refreshed and returned data.
- 14–18 Nov observed page views: 576 events; language breakdown BG 323 / RU 247 / EN 6; GeoIP country counts BG 570 / BE 5 / UA 1. These are event counts, not unique visitors; 18 Nov was partial and GeoIP is approximate.
- Current tracking code also contains phone/chat/checkout event paths, but those three event names were not present in the live event schema during this verification. Do not treat them as confirmed telemetry.
- Updated dashboard explanatory text and `docs/FLORIAL_ANALYTICS_CONSENT_POSTHOG.md` to remove the obsolete claim that ingestion was inactive. No source code, Cloudflare settings/secrets, D1, Sanity, Resend or Production configuration changed.

## 2026-11-18 — Finalized owner branch and dormant-variable policy (PR #401)
- PR #401 squash-merged into `main`; merge commit `ef7c3927cc9eee3791b5578a17d8d1e6f6d12f8d`.
- Current main HEAD after this documentation-only merge: `ef7c3927cc9eee3791b5578a17d8d1e6f6d12f8d`. The last verified application/CI/Production baseline remains `34a472b813119b72cc45d2009fbe3bd1ce617d4d`; no runtime files changed in PR #401.
- Open PR count after merge: 0.

## 2026-11-18 — Owner decisions: main-only authority and retained dormant variables
- Documented that `main` is the sole authoritative Florial branch; all other refs are historical/auxiliary and do not require further inventory, comparison or cleanup. New work starts from current `main`; Production deploys from `main`.
- Recorded the owner's confirmation that Cloudflare Pages legacy `SUPABASE_*` / `VITE_SUPABASE_*` variables are intentionally retained dormant reserves, unused by active Florial. They must not be removed, changed, read or re-audited unless a separate future activation decision is made.
- Updated the active instructions, start guide, work protocol, current-state handoff, open questions, branch policy and release-readiness record to remove contradictory cleanup/audit tasks.
- Documentation-only policy clarification. No source code, Cloudflare settings/secrets, Sanity, D1, Resend or Production configuration changed.

## 2026-11-18 — Repository release readiness and documentation cleanup
- Verified current `main` HEAD `34a472b813119b72cc45d2009fbe3bd1ce617d4d`; open PR count 0.
- Exact-SHA GitHub Actions passed: Blog and Studio run `44301545917`; D1 validation run `44301545919`.
- Cloudflare Pages Production deployment `4fb5bbd8-5fcc-4f53-9c16-4d7a8356689f` succeeded for the exact same SHA; all build/deploy stages passed; aliases `florial-bg.com` and `www.florial-bg.com`.
- GitHub inventory: 417 branch refs including main, 416 non-main refs (including this cleanup branch). Non-main refs remain historical and non-authoritative; none were deleted because branch-by-branch unique-commit review is required and the current connector has no branch-delete action. `main` reports `protected=false`; repository rulesets query is empty. Owner-side branch protection remains required.
- Rewrote `docs/AI/CURRENT_STATE.md` as a current handoff; replaced stale open questions with a concise active list and preserved the full previous 97 KB file at `docs/archive/OPEN_QUESTIONS_HISTORY_2026-11-18.md`.
- Added branch hygiene and release-readiness records under `docs/operations/`; corrected the stale PR #383 status and irrigation stage-7 handoff.
- Live Cloudflare Pages metadata still contains legacy Supabase-named variables in Production/Preview. No values were recorded and no variables/secrets/settings were changed. A complete current-main usage audit and separate owner approval are required before removal.
- Documentation-only change. No application code, Sanity, D1, Resend, Cloudflare configuration, DNS or Production settings changed.
## 2026-11-18 — Open PR queue reconciled; project history consolidated
- Reviewed all 36 PRs that were open at the start of the cleanup. Unique historical audits, Sanity pre-write snapshots, release records and unresolved verification notes were integrated into main; superseded PRs were closed with explanatory comments. No branches or commits were deleted.
- Documentation integration merges: #391 `6cd8ebb8a853c37283c8e03093f360ae746407c1`; #397 `7ba4660176d8520db41fc89d9b914e140612b209`; #398 `6ec7f35b87119296bc12c2d36e190dd1660424af`; #399 `7e10472e999e99cebd5dd31e16f11419dd560067`.
- Current main contains reconciled CHANGELOG, Technical Passport, OPEN_QUESTIONS, performance/delivery roadmaps, unique audit reports and pre-write backups. The final open PR count is zero.
- Obsolete Supabase checkout PR #1 was not merged; older pagination PR #78 and About sitemap PR #105 were closed because their functionality is already covered by current main.
- Documentation-only changes; no runtime code, Sanity live data/schema, D1, Resend, Cloudflare configuration/secrets, DNS or Production settings changed. See `docs/audits/2026-11-18-open-pr-reconciliation.md`.
 
## 2026-11-16 — Документальная фиксация PR #334: scope sprinkler engine
- Владелец ограничил целевые семейства дождевателей Rain Bird: R-VAN, HE-VAN и 3500; 5000 MPR оставлен только как изолированный справочный набор, без solver/customer recommendations.
- Позднейшая реализация PR #339/#340 добавила отдельный 3500 candidate generator с ограничениями, описанными в текущем README прототипа. Исторический PR #334 не вливается напрямую, поскольку его текст «3500 ещё не интегрирован» устарел.
- Решения и текущие ограничения остаются в `docs/AI/OPEN_QUESTIONS.md` и `docs/prototypes/emergent-irrigation-assistant/README.md`.

## 2026-11-15 — SEO-контент корневой категории цветов
- Sanity Production `plants-flowers`, slug `tsvetya-i-rozi`: опубликованы BG/RU/EN `seoContent`, по 27 Portable Text блоков и 9 H2 на язык; существующие H1, метаданные, описание, helpBlock, изображения и связи сохранены.
- BG live rendering проверен; RU/EN Browser Rendering получил HTTP 429, поэтому эти две локали и Google recrawl остаются неподтверждёнными.
- Pre-write backup: `docs/backups/sanity/2026-11-15-plants-flowers-before-seo-content.json`; audit: `docs/audits/2026-11-15-flowers-category-seo.md`.

## 2026-11-15 — Завершены восемь недостающих SEO-разделов категорий
- Проверены 71 опубликованная категория: 17 в `plants` и 54 в `production`. Восемь категорий без локализованного footer SEO content получили BG/RU/EN статьи по 27 блоков (9 H2 + 18 абзацев).
- Повторный опубликованный GROQ read-back показал ноль категорий без BG/RU/EN `seoContent`. Legacy root fields `seoTitle`/`seoDescription` у категории электромагнитных клапанов сохранены без изменений.
- Live browser rendering и Google indexing не подтверждены.
- Backups: `docs/backups/sanity/2026-11-15-all-categories-before-seo-content.json`, `docs/backups/sanity/2026-11-15-solenoid-valves-category-before-seo-content.json`; audit: `docs/audits/2026-11-15-missing-category-seo-articles.md`.

## 2026-11-15 — Yucca rostrata и Cycas: аудит и редакционные исправления
- Read-only SEO/catalogue audit описал поисковые наблюдения, локализацию, ALT, taxonomy и два отдельных предложения Cycas. Решение об объединении Cycas не принималось.
- По отдельному согласованию обновлены три опубликованных товара: Yucca rostrata и две записи Cycas revoluta. Сохранены отдельные документы, цены, варианты, остатки, slug, категории и assets; предупреждения о токсичности сохранены в трёх языках.
- Live storefront rendering и Google URL Inspection остаются неподтверждёнными.
- Audit: `docs/audits/2026-11-15-yucca-cycas-seo-audit.md`, `docs/audits/2026-11-15-yucca-cycas-editorial-remediation.md`; backup: `docs/backups/sanity/yucca-cycas-editorial-before-2026-11-15.md`.

## 2026-11-13 — Инвентаризация SEO поливочных товаров
- Read-only аудит 275 активных slugged irrigation products в Sanity Production: 193 без отдельного H1 во всех трёх языках; 143 с недостающими RU/EN Meta Title/Description; один товар без BG Meta Title/Description.
- Обнаружено, что существующий Manager bulk apply перезаписывает и уже заполненные SEO-поля и затрагивает оба каталога. Не применять его для missing-only исправления; требуется целевая revision-guarded запись только отсутствующих полей.
- Audit: `docs/audits/2026-11-13-irrigation-product-seo-inventory.md`.

## 2026-11-12 — Коммерческие ссылки во всех 14 статьях блога
- В Sanity Production обновлены 14 опубликованных blogPost: добавлены 42 локализованных CTA-блока BG/RU/EN и 84 ссылки на активные услуги/категории; исправлены 33 существующих href, включая шесть брендовых ссылок Florial на главную.
- Тексты статей, assets, slug, даты публикации, tags и SEO metadata сохранены. Published read-back подтвердил 14/14 документов и по два CTA links на локаль.
- Полный pre-write snapshot: `docs/backups/sanity-blog-commercial-links-before-2026-11-12.json`; audit: `docs/audits/2026-11-12-blog-commercial-links.md`; release record: `docs/releases/2026-11-12-blog-commercial-links.md`.
- Live rendering и визуальная проверка CTA оставлены отдельным QA; legacy Wix image URLs не менялись.

## 2026-11-12 — Локализация метаданных фототеки Sanity
- В dataset `production` проверены 8 документов `photo`; 7 опубликованы с BG/RU/EN title и image ALT, BG SEO description, tags и недостающими slug. Готовый logo document не переписывался, все asset references сохранены.
- Schema содержит только один BG `seoDescription`, не имеет video field; исходные изображения в этом проходе визуально не проверялись.
- Backup восьми документов: `docs/backups/sanity-photo-media-before-localization-2026-11-12.json`.

## 2026-11-12 — Stable code baseline Florial
- Зафиксирован code recovery reference `d72b9bfdd7036359e1eb2d13f819d24a8bb6c388`, ветка `stable/FLORIAL-STABLE-2026-11-12`, успешный Pages deployment `df1c81a8-4646-4d0e-9871-d389e5523a89` и Actions run `43100886700`.
- Это baseline кода/деплоя, не полный backup данных. D1 SQL export завершился, но его скачивание и безопасное хранение владельцем не подтверждены. Sanity datasets `production` и `plants` не удалось экспортировать средствами доступного плана.
- Recovery record: `docs/operations/STABLE_BASELINE_2026-11-12.md`.

## 2026-11-12 — Контент категорий солитеров и маслин
- Категория `plants-solitaires` опубликована на BG/RU/EN с 34 Portable Text блоками на язык, локализованными SEO-полями и CTA; Production page smoke не подтверждён.
- Категория `plants-olives` опубликована на BG/RU/EN с 32 Portable Text блоками на язык, обновлённым help CTA и проверенными live GROQ/HTTP 200 для трёх локалей.
- Эти записи относятся к категориям каталога и не заменяют более позднее обновление blogPost о маслине от 18.11.2026.

## 2026-11-11 — Уточнение статуса PR #207 и D1 binding incident
- PR #207 был объединён; после успешной CI на точном head Cloudflare Pages Production deploy для commit `5ec210848db4b30568e5f4ae8ee03d02c4efe3a1` дважды не смог опубликовать Pages Function из-за ошибки генерации D1 binding. Read-only проверки подтвердили наличие D1, `SELECT 1` и совпадение UUID в Pages config и активном Worker; на тот момент причина на стороне Cloudflare оставалась неразрешённой.
- Последний успешный Production deployment, указанный в том расследовании: `e1453092-2a32-4b12-8d0a-0d3c046e83b9` на commit `11bfc43ec0f80692b04c324df405ebf600e033e7`. Это историческая запись; последующие более новые Production deployment checkpoints имеют приоритет.
- Audit/correction: PR #208.

## 2026-11-11 — Коррекция release record PR #205 и protocol deviation
- Документация исправлена после фактического merge/deploy PR #205: CI #873, D1 validation #1068, Production deployment `e1453092`, live smoke HTTP 200.
- Зафиксировано отдельное отклонение от approval protocol: операция с rev68 прошла без отдельного разрешения на merge/deploy. Rollback не выполнялся и не подразумевается; любое восстановление требует отдельного решения владельца.
- Correction record: PR #206. Не восстанавливать устаревшие Library инструкции из этой ветки.

## 2026-11-09 — Performance pause release verification
- Runtime rollback PR #163 был развёрнут успешно: `6cab6c9b-7490-4b1e-8bb2-57fcc9c53070`; docs-only PR #165 deployment: `9aeae7aa-e64e-42fe-b43d-8896f942d00a`.
- Browser Rendering подтвердил homepage и irrigation category; plant category/blog были rate-limited HTTP 429. Новые CLS/Lighthouse/INP измерения не выполнялись.
- Details: `docs/ROADMAP_PERFORMANCE_OPTIMIZATION.md`; audit correction PR #166.

## 2026-11-08 — Delivery stage 3 release records
- PR #120: Production deployment `ec045258-1133-49c6-b087-bc49107cd916`, commit `b7f857b0832c4190e52eec5f49dd1a1c4f673bda`; live BG/RU/EN smoke HTTP 200, 30 delivery rows per locale, Pomorie 15 EUR, Kosharitsa 10 EUR, sitemap delivery URLs and hreflang. Optional Sanity tariff-change acceptance test не выполнялся.
- PR #122 mobile delivery-table correction: merge commit and successful CI are recorded in PR #123; Pages Production deployment `c7e06a19-d2f0-42b7-abb9-a5f11c84dc5a`.
- Documentation follow-ups: PRs #121 and #123.
 
## 2026-11-18 — Категория растений: редактура BG/RU/EN
- В Sanity Production обновлён опубликованный корневой документ категории `plants-root` (dataset `plants`); slug `rastenia` и URL `/category/rastenia` сохранены. Финальная revision: `27yhFk6bgn0uNCdCySoa9D`.
- Краткое описание и все 25 Portable Text блоков на каждом языке переписаны на BG/RU/EN; H1 сохранён, метаописания прямо указывают на продажу растений. 8 H2 на каждую локаль.
- В тексте явно обозначена продажа растений в садовом центре Florial, сохранены локальные ориентиры и полезная информация о выборе растений для Черноморья. Визуальный live HTML и повторная индексация Google не подтверждены.
- До записи создан полный backup: `docs/backups/sanity/2026-11-18-plants-root-before-editorial-refresh.json`; audit: `docs/audits/2026-11-18-plants-root-editorial-refresh.md`.
- Только текстовые поля Sanity; код, схема, товары, изображения, маршруты, Cloudflare, D1 и Resend не менялись.

## 2026-11-18 — Статья о пальмах: обновление BG/RU/EN
- Опубликованный Sanity Production документ `blogPost-nov-vnos-palmi-2025` обновлён в трёх локалях; slug/URL `nov-vnos-palmi-2025` сохранены. Финальная revision: `LtPyN36JxI5SIUpVnhe2RC`.
- 53 Portable Text блока и 6 inline-фотографий на каждую локаль; локализованы title, SEO, ALT и подписи. Пять новых Production assets добавлены в рамках согласованной работы.
- Live rendered HTML BG/RU/EN проверен Cloudflare Browser Rendering; подтверждены заголовки, метаданные, изображения и ссылки на посадку растений и полив. Backup и audit: `docs/backups/sanity/2026-11-18-nov-vnos-palmi-2025-before-editorial-refresh.json`, `docs/audits/2026-11-18-nov-vnos-palmi-2025-article-refresh.md`.
- Код, Sanity schema, D1, Cloudflare settings, Resend и глобальная навигация не менялись.

## 2026-11-18 — Статья об оливе: обновление BG/RU/EN
- Опубликованный Sanity Production документ `blogPost-maslina-sredizemnomorie` обновлён в трёх локалях; slug/URL `maslina-sredizemnomorie` сохранены. Финальная revision: `LtPyN36JxI5SIUpVnhPu66`.
- 79 Portable Text блоков, 8 inline-изображений и 15 внутренних ссылок на каждую локаль; локализованы title, short description, SEO и cover ALT.
- Live rendered HTML BG/RU/EN пока не подтверждён. Backup и audit: `docs/backups/sanity/2026-11-18-maslina-sredizemnomorie-before-editorial-refresh.json`, `docs/audits/2026-11-18-maslina-sredizemnomorie-article-refresh.md`.
- Код, схема, Cloudflare, D1, Resend, формы/API и глобальная навигация не менялись.

## 2026-11-18 — Статья о рулонном газоне: обновление BG/RU/EN
- Опубликованный Sanity Production документ `blogPost-prodavane-traven-chim` обновлён в трёх локалях; slug/URL сохранены. Финальная revision после исправления related-article link: `4wsk3P4LWpbmPrrSds85Io`.
- 66 Portable Text блоков и 6 inline-фотографий на каждую локаль; добавлены актуальные комплекты полива и проверенные внутренние ссылки. Live Browser Rendering BG/RU/EN и мобильная ширина 390 px проверены; горизонтального переполнения не выявлено.
- Два полных backup снимка и audit сохранены: `docs/backups/sanity/2026-11-18-blogPost-prodavane-traven-chim-before-editorial-refresh.json`, `docs/backups/sanity/2026-11-18-blogPost-prodavane-traven-chim-after-publication-before-related-link-correction.json`, `docs/audits/2026-11-18-rolled-turf-blog-article-refresh.md`.
- Content-only изменение; код, схема, Cloudflare, D1, Resend и глобальная навигация не менялись.

## 2026-11-18 — Статья «Зимата в Бургас е чудесно време за ландшафтен дизайн»: обновление BG/RU/EN

- По отдельному подтверждению владельца переработан опубликованный Sanity Production документ `blogPost-landshaften-proekt-zima-burgas`; slug и URL `/blog/landshaften-proekt-zima-burgas`, BG title, cover asset, publishedAt и isPublished сохранены. Финальная published revision: `QNgifPbO9FtDWOAbTv7vHo`.
- До любых Sanity write создан полный snapshot исходного документа: `docs/backups/sanity/2026-11-18-landshaften-proekt-zima-burgas-before-editorial-refresh.json`; backup commit `23b7c8cf02fc18138fa3927dfefc3a78b8168f7c`.
- BG/RU/EN полностью переписаны отдельными Portable Text версиями: 69 блоков каждая; 11,739 / 10,914 / 11,142 знаков. Добавлены разделы о зимнем планировании, анализе участка, зонировании, выборе деревьев и кустарников, хвойных, цветущих кустарников и цветов, поливе, настилах, газоне, этапах проекта и заявке.
- Сохранена локальная направленность на Бургас, Несебър, Равда, Слънчев бряг, Свети Влас, Ахелой, Поморие, Кошарица и Каблешково. Используется коммерческое позиционирование «градински център Флориал»; упоминания ландшафтной студии и неподтверждённая акция 20% удалены.
- В каждую языковую версию добавлено 8 inline-изображений с локализованными ALT/caption. Использованы ранее загруженные изображения проектов и добавлены 4 изображения категорий растений из dataset `plants` и 2 фотографии из указанной статьи DROP в dataset `production`. Cover asset сохранён.
- Контекстные ссылки ведут на опубликованные категории деревьев и декоративных кустарников, хвойных, цветущих кустарников, цветов и полный каталог растений; категории оборудования для полива и капельного напоявания; активные услуги ландшафтного дизайна и автоматического полива; статью о рулонном чиме и связанные статьи о ландшафтном проектировании.
- Теги ограничены `Озеленяване` и `Ландшафтно проектиране`; существующий tag-based renderer показывает три релевантные статьи. Заявка ведёт на существующую активную страницу ландшафтной услуги с формой; форма/API не менялись.
- Sanity validator: `valid`, но `complete=false` — custom validation callbacks не выполняются beta validator. Sanity Production read подтверждает опубликованный документ и локализованные поля.
- Live BG страница проверена через fetch: новый текст и ссылки отображаются; старое предложение 20% и позиционирование «студия» отсутствуют. Live HTML RU/EN не подтверждён: Firecrawl credits закончились после BG проверки. Опубликованные RU/EN документы Sanity проверены напрямую.
- Аудит: `docs/audits/2026-11-18-landshaften-proekt-zima-burgas-article-refresh.md`. Код, схема Sanity, Cloudflare, D1, Resend, формы и глобальная навигация не изменялись; build/deployment для content-only изменения не запускались.

## 2026-11-18 — Статья о рулонном газоне в Слънчев бряг: обновление BG/RU/EN

- По явному подтверждению владельца обновлён опубликованный Sanity Production документ `blogPost-kupete-travna-plosht`; slug и URL `/blog/kupete-travna-plosht` сохранены. Published revision: `4wsk3P4LWpbmPrrSdsLAZ6`.
- До записи создан полный JSON backup исходного документа: `docs/backups/sanity/2026-11-18-kupete-travna-plosht-before-editorial-refresh.json`, commit `51fbea466e4eedf6af26d0341602d2fcbded6ed8`.
- Все три локали обновлены до 76 Portable Text blocks каждая: BG/RU/EN — 11,324 / 10,168 / 10,321 знаков. Добавлены разделы о сезонности, подготовке грунта, доставке, укладке, поливе и укоренении, уходе, FAQ и запросе услуги.
- Сохранены характеристики из исходной опубликованной статьи Florial: рулон 0.4 × 1.25 m (0.5 m²), толщина около 2 cm, масса 15–25 kg; палета 1 × 1.2 m, около 25 m² / 50 рулонов, 750–1,300 kg. Характеристики из DROP не переносились.
- В статью добавлены три проверенных комплекта с текущими ценами incl. VAT: Super Economy 242.32 EUR, Economy 478.32 EUR, Standard 631.42 EUR. Указаны различия в ручном/автоматическом управлении, примерная конфигурация трёх участков, требование к источнику воды около 3 m³/h при 3.5 bar и исключённые из комплектации материалы.
- Три статических изображения из предоставленной статьи DROP загружены в Sanity Production и размещены inline вместе с двумя прежними изображениями. Локализованные ALT BG/RU/EN заполнены; cover asset сохранён.
- Контекстные ссылки ведут на активную услугу с формой заявки, монтаж автоматического полива, категорию поливного оборудования, категории деревьев/кустарников, цветов/роз и все растения, три комплекта и релевантные статьи. Сохранён тег `Тревни площи`; автоматические related-article cards отображаются после статьи.
- Sanity beta validation: `valid`, `complete=false` из-за недоступных custom validation callbacks. Published query подтверждает 76 блоков и 5 inline images в каждой локали.
- Production Firecrawl fetch BG/RU/EN: локализованные title/description, 9 изображений и 16 ссылок на каждой версии; размеры рулонов, цены комплектов и целевые категории присутствуют в тексте. Страница услуги с формой доступна по ссылке; реальная заявка не отправлялась.
- Код, схема Sanity, Cloudflare Pages, D1, Resend, Header/menu/Footer и Production settings не менялись; отдельный build/deployment не требовался. Audit: `docs/audits/2026-11-18-kupete-travna-plosht-article-refresh.md`.

## 2026-11-18 — Обзор оборудования Rain Bird: обновление статьи BG/RU/EN

- По явному подтверждению владельца обновлён существующий Sanity Production документ `blogPost-rain-bird-oborudvane`; slug и URL `/blog/rain-bird-oborudvane` сохранены. Published revision: `4wsk3P4LWpbmPrrSds5FQJ`.
- Полная резервная копия исходного документа создана до записи: `docs/backups/sanity/2026-11-18-rain-bird-before-editorial-refresh.xml`.
- Все три локали переведены на единый Portable Text формат; BG/RU/EN body: 14,002 / 13,215 / 13,061 знаков против исходных 8,163 / 4,521 / 4,223. В каждой версии 81 блок, шесть inline-изображений, 20 контекстных ссылок, H2/H3, FAQ и связанные статьи.
- Добавлены проверенные описания Rain Bird 1800 Spray, R-VAN, 3500 rotors, клапанов, ESP-TM2/LNK2 и XF/XFS dripline. Технические ориентиры сверены с документацией производителя Rain Bird.
- Вставлены три опубликованных комплекта: ручной Super Economy (242.32 EUR), автоматический Economy (478.32 EUR), автоматический Standard (631.42 EUR), цены с ДДС; ссылки и состав сверены с Sanity.
- Импортированы изображения из исходной DROP/Wix статьи; три статических фото (клапан, контролер, капкова линия) размещены inline, для Spray/R-VAN/3500 использованы существующие изображения каталога. Три исходных GIF (около 19.4 MB суммарно) не встроены из соображений производительности и оставлены без удаления.
- Контекстные ссылки на категории полива и растений, три комплекта, активную услугу с формой заявки и три связанные статьи проверены. Сохранён тег `Автоматично напояване`; related query возвращает статьи о цене, монтаже и мъглуване.
- Sanity validation: `valid`, но `complete=false` — beta validator не выполняет custom validation callbacks. Production Firecrawl BG/RU/EN: HTTP 200, локализованные title/description, `index, follow`, 10 изображений, 14 заголовков и 20 ссылок на каждой версии. Страница услуги с формой также отвечает HTTP 200; реальная заявка не отправлялась.
- Код, схема Sanity, Cloudflare Pages, D1, Resend, Header/menu/Footer и настройки Production не изменялись; отдельный Pages deploy/build/CI не требовался. Детали и ограничения: `docs/audits/2026-11-18-rain-bird-article-refresh.md`.

## 2026-11-18 — Homepage code cleanup (follow-up to PR #385)

- Removed the unused homepage `siteSettings` Sanity request/state/prop; the Header's independent `headerSiteSettings` request is unchanged.
- Corrected homepage landmarks to one outer `<main>` containing the hero, service/catalogue sections and blog; the irrigation catalogue wrapper is a `<section>`.
- Blog cards now distinguish loading, successful empty results, ready content and request errors, with localized BG/RU/EN messages.
- Extracted and directly tested featured equipment selection and plant variant starting-price logic using Node's built-in test runner; no new dependency.
- Exact PR head `f867101bb1785720b7bda39560463f036e2fcabd`: Blog/Studio validation run `44239849985` and D1 validation run `44239849955` — success. Cloudflare Pages Preview deployment `b041d7ac-d4d1-4e3f-97ab-82f8a56e8a70` for the same commit — success. Browser screenshot was not available because the connected browser service had exhausted its credits.
- PR #386 merged into `main` as `3186a4fad9213a538790d32f405f7a506c324495`. Cloudflare Pages Production deployment `a9f519e6-3606-4e64-af98-d5a363efdc9b` for that exact commit completed successfully; production domain: https://florial-bg.com.
- Audit: `docs/audits/2026-11-18-homepage-code-cleanup.md`.

## 2026-11-18 — Главная страница: финальная UX-доработка (PR #385)

- Hero CTA «Разгледайте растенията» и «Поливно оборудване» с фотографиями категорий уменьшены по ширине на 20%: мобильная ширина 80% с ограничением 208 px, desktop — 208 px. Ссылка «Повече за нас» оформлена обычным подчёркнутым текстом, без кнопочного фона/рамки.
- Полоса доверия оставлена без изменений; ссылка «Всички услуги» в мобильной шапке секции услуг выровнена в строку с «Извършваме дейности».
- Блок рекомендаций оборудования показывает максимум четыре готовых комплекта. Исключён стандартный комплект 5 × 5 m (slug `komplekt-polivane-5x5`); явно включён комплект автоматизации на 6 зон (slug `komplekt-avtomatizatsiya-6-zoni`, Sanity ID `080906b4-a5c0-4c6f-a44e-2240a46a08f6`, цена 431,92 EUR, ДДС включён, по заявка).
- На главной закреплены первые две стратегические статьи блога; третья карточка остаётся последней опубликованной статьёй, исключая закреплённые.
- Проверки точного PR head: Blog/Studio validation run `44236805677` — success; D1 validation run `44236805695` — success. Cloudflare Pages Preview deployment `33f58b6c-cd47-40c4-94f9-e51d2c0797f8` — success.
- PR #385 merged в `main` commit `5e31cd914c3e25addeae879b45242bb1ce447b51`; Cloudflare Pages Production deployment `0ee73f51-d1e3-4f1f-9a0c-5ab26ed6767e` — success.
- Sanity документы/схема/assets не изменялись. Header, основное меню, Footer, маршрутизация, checkout, D1, Resend, Cloudflare settings/secrets не затрагивались.

## 2026-11-18 — Manager: единое право Seller на каталог растений (PR #383)

- Зафиксировано решение владельца: одно право `canCreatePlant` у Seller означает полный прямой доступ к каталогу растений — создание, редактирование карточек, добавление вариантов, изменение цен и остатков. Старые granular-флаги Seller не дают частичного доступа без `canCreatePlant`.
- `hasPermission` централизованно выводит права Seller на редактирование карточки, варианты, цены и остатки из `canCreatePlant`. Owner сохраняет полный доступ; Manager сохраняет отдельные `canCreatePlant`, `canEditPlantCard`, `canAddPlantVariant`, `canEditPlantPrice`, `canEditPlantStock`. Прямой редактор Manager блокирует изменение цены/остатка без соответствующего флага; добавление варианта в нём требует права на вариант, цену и остаток.
- Серверные проверки добавлены для прямого создания растения, обновления карточки, добавления варианта и загрузки фото. Старый `/api/manager/plant-catalog` также переведён на общий permission helper для variant/price/stock submission, approve/publish и stock update действий. Список каталога остаётся доступен авторизованным ролям в режиме чтения; кнопки создания/редактирования показываются по правам.
- В интерфейсе управления сотрудниками Seller получает одну понятную настройку доступа к каталогу; отдельные действия по вариантам, ценам и остаткам из Seller workspace убраны. Все три роли сохраняют существующий доступ к botanical AI endpoint-ам; AI не обходит серверную проверку записи.
- Добавлен тест ролевой матрицы Seller/Manager/Owner и audit: `docs/audits/2026-11-18-manager-plant-catalog-permissions.md`.
- В этой ветке также сохраняются UX улучшения поиска каталога из PR #383.
- **Проверки:** runtime/test commit `9a95a7573d2ef9043df77aa2eae3adf0994f6b67` прошёл exact-head CI: Blog/Studio run `44210343032` (typecheck, lint, tests, website build, Studio typecheck/build) и D1 run `44210343225` (lint, build, Pages Functions syntax, migration validations) — success. Browser role-matrix QA и authenticated live tests ещё не выполнены. Production deployment не выполнялся и не подтверждён. PR #383 открыт, merge не выполнялся.
- Не изменялись D1 schema/records, Sanity documents/assets, Cloudflare Production settings/secrets, Resend, публичные Header/menu/Footer и checkout.


## 2026-11-17 — Рулонна трева: публикация и inline-галерея (PR #376, #377)

- PR #376 merged в `main`; runtime commit `c5f4446e48d6f2d554684d198a583313e7e744b6`. PR #377 merged; final photo-group correction commit `684effd6dc9819e21bddd1a5ce49f159c0ccfc7a`.
- Cloudflare Pages Production deployment `341ad1f8-6ce4-4c71-8271-8922415ee2ae` завершился со статусом `success` на точном main commit; aliases `https://florial-bg.com` и `https://www.florial-bg.com`.
- Sanity Production service `ea332108-42e7-444f-9632-08111c6fda90`, slug `rulonna-treva`, опубликована на месте; опубликованная ревизия `CSxh3cFbcDVp859mkuVG40`. ID, slug и URL сохранены.
- H1 через существующее поле `hero.title`: «Полагане на рулонен тревен чим»; отдельного поля H1 в текущей схеме нет. BG Portable Text, RU/EN самостоятельные Markdown-версии. Локализованы hero, short description, metaTitle/metaDescription/keywords; `noIndex=false` для всех языков.
- Контекстные ссылки ведут на автоматично напояване, категорию «Всичко за поливане», дървета и декоративни храсти, цветя и рози и озеленяване на терени.
- `relatedContent`: две опубликованные статьи о рулонном газоне и существующая услуга замены старого газона.
- Inline gallery: 9 не-hero фотографий размещены по этапам. Подготовка — исходный кадр участка; доставка — 3 кадра рулонов/перемещения; укладка и результат — 5 кадров. Верхняя общая галерея и нижние legacy image-text блоки не дублируются. ALT BG/RU/EN заполнен для hero, галереи и content blocks.
- Lead form BG/RU/EN: `name`, `phone`, `email`, `location`, `details`; локализованы заголовок, подписи, placeholders, submit и success message. Существующий `/api/service-leads` сохранён; API, D1 и Resend не изменялись.
- Production Browser Rendering: BG/RU/EN — HTTP 200; локальные title, description, H1, canonical и `index, follow` проверяются. Форма, ссылки и relatedContent присутствуют; 14 изображений на странице в каждой локали, все с ALT; 9 фото услуги размещены inline по этапам, остальные — hero и карточки связанных материалов. Raw gallery markers в Production HTML отсутствуют.
- Mobile Browser Rendering screenshot at 390px показал адаптивную двухколоночную inline-галерею без очевидного горизонтального overflow; формальное измерение не выполнялось. Реальная заявка не отправлялась; PageSpeed/Lighthouse и Google recrawl/indexing не проверялись.
- SEO follow-up: cross-language hreflang остаётся частичным из-за текущей projection service detail; существующий вопрос уже зарегистрирован в `docs/AI/OPEN_QUESTIONS.md`. Не расширял scope этого изменения.
- Humanizer connector в подключённых инструментах отсутствовал; BG/RU/EN текст отредактирован вручную, без заявления об отдельном внешнем Humanizer pass.
- Backups до Sanity writes: `docs/backups/sanity/2026-11-17-rulonna-treva-before-editorial-refresh.json` и `docs/backups/sanity/2026-11-17-rulonna-treva-before-marker-cleanup.json`. Детали: `docs/audits/2026-11-17-rulonna-treva-service-refresh.md`.
- Не менялись Sanity schema, Header, navigation, Footer, Manager API, D1, Resend, Cloudflare settings/secrets. Supabase не использовался.

## 2026-11-17 — Капково напояване за градини: публикация и inline-галерея (PR #374)

- PR #374 объединён в `main`; production commit: `a5f4b2877b4cdc60cef1a712da59c62878c032c3`.
- Cloudflare Pages Production deployment `451901ca-8d36-450e-a134-79561382d154` завершился со статусом `success` на точном main commit; aliases `https://florial-bg.com` и `https://www.florial-bg.com`.
- Preview deployment `4fe6b1d5-bc66-439e-b7f6-3975b273ccbf` успешно собран и опубликован на PR head `070c6a0df0c0d607931a2e0ed1596a18aed11cc4`.
- Sanity Production service `bbdb6864-f4b5-4969-ae31-62fc2043a25c`, slug `avtomatizirano-kapkovo-napoyavane`, обновлена на месте. Опубликованная ревизия: `CSxh3cFbcDVp859mku2NdQ`; URL и document ID сохранены.
- BG: 48 Portable Text blocks с H2/H3, списками и внутренними ссылками. RU/EN: самостоятельные локализованные Markdown-версии. Для всех трёх языков заполнены hero, metaTitle/metaDescription/keywords и `noIndex=false`.
- Внутренние ссылки ведут на существующие категории капкового напояване и Rain Bird тръби, общую категорию поливного оборудования, фильтры/регуляторы, контроллеры, деревья/кустарники, цветы/розы, посадку растений и автоматический полив. Проверены категории production и plants datasets, а также две услуги.
- `relatedContent`: три опубликованные статьи о монтаже, оборудовании Rain Bird и стоимости поливной системы; две категории оборудования.
- Inline gallery: 4 существующих garden images и 3 existing product images распределены по соответствующим разделам. Дублирующие gallery assets не рендерятся повторно; нет общей галереи сразу под Hero и нижнего повторного legacy image-text блока. ALT BG/RU/EN заполнен.
- Lead form BG/RU/EN использует поля `name`, `phone`, `email`, `location`, `details` и существующий `/api/service-leads`. API, D1 и Resend не изменялись.
- Production Browser Rendering: BG/RU/EN — HTTP 200; корректные локализованные title, meta description, H1/H2, canonical и `index, follow`; 15 изображений на каждой проверенной странице, все с ALT; локализованные формы и блок связанных материалов присутствуют.
- Ограничения проверки: реальная заявка не отправлялась; PageSpeed/Lighthouse, формальная mobile overflow проверка и Google recrawl/indexing не выполнялись. Cloudflare build/deploy успешен; GitHub workflow/status lookup не вернул CI runs, поэтому отдельный regression test не считается выполненным.
- SEO follow-up: cross-language hreflang неполный — на BG странице присутствуют BG/x-default, на RU — BG/x-default/RU, на EN — BG/x-default/EN. Причина: service detail query проецирует SEO только активной локали; исправление общей query projection требует отдельного scoped PR.
- Во время read-only проверки Cloudflare Pages environment metadata обнаружены legacy `VITE_SUPABASE_*` entries. Значения не копировались, не использовались и не изменялись; фактическое использование не подтверждено. Вынесено в отдельный open question.
- Backup исходного Sanity document до write: `docs/backups/sanity/2026-11-17-kapkovo-napoyavane-before-editorial-refresh.json`. Детали: `docs/audits/2026-11-17-kapkovo-napoyavane-service-refresh.md`.
- Не менялись Sanity schema, Header, navigation, Footer, Manager API, D1, Resend, Cloudflare settings/secrets. Supabase не использовался.

## 2026-11-17 — Озеленяване на терени: публикация и inline-галерея (PR #372)

- PR #372 merged в `main`; runtime commit `12fea68f6c4df068ab628d9cb95982bc3d493f93`.
- Cloudflare Pages Production deployment `f4c355cd-62b4-4b41-acb0-60674e350f93` для точного main commit завершился со статусом `success`.
- PR CI: TypeScript, lint, тесты сайта, сборка сайта, Sanity Studio type-check/build и D1 migration validation — success. Cloudflare Preview для PR также успешно развернулся.
- Sanity Production service `e86d4175-e74e-4200-a4bd-e56a56672e0e` (`ozelenyavane`) обновлена на месте. BG/RU/EN описания, SEO, ALT, relatedContent и lead form локализованы. Публичный URL и ID сохранены.
- Галерея: четыре прежних дополнительных фото в intro; первые три новые фото — рулонный газон; четвёртая новая фотография — цветник. Все девять записей gallery (включая hero duplicate) имеют локализованные ALT BG/RU/EN; duplicate hero asset по-прежнему исключается из inline gallery.
- Legacy top gallery и нижние дублирующие image-text блоки для этой услуги не отображаются. Фото вставляются в статью через группы `intro`, `lawn`, `flowerbeds`.
- Backup до Sanity write: `docs/backups/sanity/2026-11-17-ozelenyavane-before-editorial-refresh.xml`.
- Отдельного image title поля в текущей схеме нет; локализованные ALT заполнены. Schema deployment не требовался.
- Production Browser Rendering BG/RU/EN завершён: корректные title/description, index/follow, canonical/hreflang, H1/H2; 14 изображений с ALT в каждой локали; три фото рулонного газона и четвёртое фото цветника стоят в соответствующих разделах; форма и relatedContent присутствуют. RU заголовок цветников скорректирован после первого DOM QA и перепроверен. Реальную заявку не отправляли. PageSpeed/Lighthouse и Google recrawl/indexing не выполнялись и не подтверждены.

## 2026-11-17 — Landscape design inline gallery Production rollout (PR #365 and #366)

- PR #365 merged into `main` as `c5aeca1da14f1984059ba9b8684e0b506548e04f`; its Cloudflare Pages Production deployment completed successfully. Production QA then exposed a shared pre-hero `hasIntroGallery` branch that replaced the hero with the intro group.
- Corrective PR #366 excluded `landshaften-dizain` from that pre-hero branch and added a regression guard. It merged as `d5cdf42f9de85a7ae633fe535470761886ba7ca9`; Cloudflare Pages Production deployment `f02d0bed-5390-493f-ae94-519c382c1dff` completed successfully for that exact SHA and is associated with `https://florial-bg.com` and `https://www.florial-bg.com`.
- Sanity Production service `c7d2c120-6024-4876-b240-ff6585df91e4` now has seven inline gallery markers in each BG/RU/EN description. Published revision: `y2TDpG5qG8p5QpVOSxSVtG`. Twelve non-hero images are placed in seven editorial groups: intro (2), design (2), master plan (1), planting plan (2), landscape features (3), irrigation (1), visualisations (1).
- Twelve image ALT records were localized across BG/RU/EN (36 ALT strings) with natural service-area context for Nessebar, Ravda, Sunny Beach, Kosharitsa, Kableshkovo, Pomorie, Aheloy, Sveti Vlas and Elenite.
- Backups: initial pre-ALT snapshot `docs/backups/sanity/service-landshaften-dizain-before-inline-gallery-2026-11-17.json`; current pre-activation snapshot `docs/backups/sanity/service-landshaften-dizain-before-inline-gallery-activation-2026-11-17.json` (source revision `kG84M8L0NjpttWhMhrDNju`).
- Final read-only Production HTML checks passed in BG/RU/EN: HTTP 200, hero image is retained immediately after the logo, all 12 expected gallery assets appear exactly once in the intended order, and no raw `[[gallery:...]]` markers are exposed. The first inline group follows the introductory text, before the first numbered section. Desktop screenshots were captured for all three locales and a mobile BG screenshot was captured; no formal mobile overflow or PageSpeed measurement was performed.
- Sanity read-back comparison confirmed that after removing only the seven marker blocks/lines, the BG/RU/EN descriptions exactly match the pre-activation backup. Hero, gallery assets/order/ALT, lead form, related content, SEO, advantages, steps and CTA are unchanged. The price paragraphs therefore remain byte-for-byte unchanged; the separate detailed landscape blog article was not modified.
- PR #366 exact head `de9af6a1cc0ecfd5a0d42e6aef60e7a15e7ca7fe`: Blog/Studio validation run `44033320526`, D1 validation run `44033320528`, and Cloudflare Pages Preview deployment `132846fa-e691-4089-9307-aea448349c5b` all succeeded. Preview and Production localized HTML checks passed.
- No Sanity schema, D1, Resend, Cloudflare settings/secrets, Header, navigation or Footer changes. PR #364 remains separate and was not modified by this rollout.

## 2026-11-17 — Landscape architect page portfolio block

- Added a localized portfolio/article card section immediately after the FAQ on `/services/category/landshaften-arhitekt`.
- The section reads five explicitly selected, already-published Sanity blog posts in a stable order; the new detailed landscape project is first. Card titles, summaries, cover images and links use the active BG/RU/EN locale.
- Added a short-lived in-memory cache for the exact-slug Sanity list query. No Sanity documents, schemas, service content, FAQ, navigation, Header, Footer or Production settings were changed.
- PR #357 was squash-merged to `main` as `0cdd04b8644bf7b9698911e4ed035d851c978a76`. Read-back from `main` confirms both runtime files and this entry are present.
- The GitHub workflow/status lookup returned no runs or status checks for the merge SHA. Local build/typecheck/lint/tests and Preview/browser rendering were not executed in this session; Production deployment and live page rendering are therefore not confirmed.

## 2026-11-17 — Landscape project article published in Sanity

- Published a new standalone `blogPost` in Sanity Production: document ID `52238416-ea46-4ba0-aa25-31c8b46ed6b8`, slug `podroben-landshaften-proekt-gradina`.
- Bulgarian primary content with Russian and English translations; publication flag `isPublished=true`, `publishedAt=2026-11-17T03:17:29.448Z`.
- Original project archive represented by one cover image and 16 ordered in-article images (17 image assets total); all three language versions contain the same 16 in-article image placements.
- Internal links in BG/RU/EN point to the existing landscape-design service and three existing landscape-design articles. Existing documents were not modified.
- Source files: user-provided `translated.zip` and `Florial_photo_titles.xlsx`. Sanity dataset: `production`, project `bxvcy0qs`.
- Content is published in Sanity. Public website route/rendering has not yet been independently verified; GitHub change is documentation-only and does not change application code or Cloudflare deployment.

## 2026-11-16 — Service-page CLS/image optimization merged and deployed (PR #353)

- PR #353: https://github.com/omaraandrey-dev/florial/pull/353 — merged into `main`; merge commit `74642455efe284730cdf442efc1b82182e10eda8`.
- Cloudflare Pages Production deployment `4060e639-d643-496d-ae3f-65706cd85000` completed successfully on that exact `main` commit; deployment URL: https://4060e639.florial.pages.dev; aliases: https://florial-bg.com and https://www.florial-bg.com.
- Exact final PR head `c0f90b2bd6ce4b5d204f8da14aa191f3cd69d758`: Blog/Studio validation runs `43915674186`, `43915669617`, `43915934924` — success; D1 validation run `43915669468` — success. Type-check, lint, website tests/build and Studio type-check/build passed in the validation workflow.
- Runtime changes: service loading skeleton reserves viewport height during lazy-route and Sanity-detail loading; middleware no longer emits a duplicate raw service hero image in initial HTML. Product fallback image and service Open Graph/structured image metadata remain. Regression test added. Audit: `docs/audits/2026-11-16-performance-service-cls-and-image-fallback.md`.
- Preview build/deploy succeeded on final PR head at `e7235fd7-cc03-48e0-9e27-e9d6916df640`. Browser visual QA previously failed due browser-network `ERR_SOCKS_CONNECTION_FAILED`; read-only Production browser QA subsequently passed at desktop 1440×900 and mobile 390×844: hero/Footer rendered, no horizontal overflow, no console/runtime errors. Privacy dialog/help widget remained visible and untouched. This does not measure CLS or image transfer.
- Owner-supplied mobile Lighthouse baseline remains Performance 60, LCP 4.5 s, CLS 0.693 (single lab run). No post-change Lighthouse runs or verified performance gain are available. Mobile/desktop rendering, image transfer/currentSrc, console and CLS trace remain **not confirmed**.
- No Sanity, D1, Resend or Cloudflare settings/secrets writes were performed. Header, menu, Footer component and global shell were not changed.

## 2026-11-16 — Conversational intake v1 CI and Preview QA passed

- PR #329 runtime commit `662936768b311050699ebfb9c77c6857759aeedf`: Blog/Studio CI `43834815047` success; D1 validation `43834815101` success.
- Cloudflare Pages Preview deployment `28c55ebd-71d4-49eb-952e-2d2cffd50115` succeeded for the exact runtime commit.
- Read-only browser QA passed rectangle 12 × 8 m (96 m² / 40 m), geometry confirmation, source selection, static/dynamic pressure, dynamic measurement condition/test point, flow measurement methods, notes and summary; RU/EN loaded; 390 × 844 mobile had no horizontal overflow; no console/runtime errors.
- Existing privacy notice states baseline page-use events are recorded in D1 regardless of optional PostHog consent. No project/lead data was submitted and no deliberate D1/Sanity/Production write was performed.
- Full keyboard/accessibility review remains open.
- PR #329 merged at 2026-11-16T08:59:04Z as main SHA `77ee6047879db9112ea0eee7c542aa1e795ebcc9`. Cloudflare Pages Production deployment `38e83739-a57f-4e10-8d13-d2e40c60c0cc` completed successfully for that exact SHA and is associated with `https://florial-bg.com` / `https://www.florial-bg.com`.
- Read-only Production browser smoke could not verify rendering: the browser environment returned `ERR_QUIC_PROTOCOL_ERROR` followed by `ERR_SOCKS_CONNECTION_FAILED`. The same attempt did read the response metadata and confirmed `noindex, nofollow, noarchive`. Treat Production visual/function smoke as **inconclusive**, not a site outage. Preview full flow QA remains passed.


## 2026-11-16 — Irrigation assistant conversational intake v1 (implementation candidate)

- Reworked the existing `/irrigation-assistant` page into a guided conversation-style BG/RU/EN intake with a prior-answer transcript, progress, project facts panel and reviewable summary.
- Preserved customer-confirmed rectangle/L-shape geometry and added explicit static/dynamic/unknown pressure semantics, dynamic-pressure test condition/location and measured-flow method.
- Added a versioned in-memory intake contract/readiness evaluator and tests. Static pressure alone cannot satisfy the dynamic-pressure gate; flow requires a declared measurement method.
- Hydraulic readiness is deliberately always `not_evaluated`; pipe network, elevation and restrictions remain outstanding. No layout solver, Gemini, Sanity catalogue, cart, lead endpoint, D1 persistence or Resend is connected in this increment.
- Data remains in browser memory only; no customer identity/contact details are collected or transmitted. Header, menu, Footer, route and launcher scope are unchanged.
- Audit: `docs/audits/2026-11-16-irrigation-assistant-conversational-intake-v1.md`. Runtime commit `662936768b311050699ebfb9c77c6857759aeedf` passed CI and Preview QA. PR #329 was subsequently merged and Production deployment completed; see the verification record above.

## 2026-11-16 — Owner decision: Gemini final review after engineering and catalogue selection

- The owner approved a staged customer journey: conversational intake → deterministic Florial engineering calculation → exact compatible catalogue selection and live commercial data → final Gemini review of the frozen completed proposal → user-visible result → explicit customer click to add validated items to the existing cart.
- Gemini is a second-pass consistency/completeness reviewer and explanation layer, not the calculation engine or product selector. It cannot change engineering values, components, quantities, product IDs, prices, availability or cart state. Any material correction requires validated input changes and a fresh deterministic run.
- UI must show real review status and distinguish preliminary engineering status from AI review status. Do not claim engineer certification or display a fabricated countdown. If Gemini is unavailable, show that state honestly.
- Cart handoff is user-initiated and must revalidate current Sanity product IDs, compatibility, price and availability server-side before using the existing cart mechanism. No automatic cart mutation.
- Specification and roadmap updated in a documentation-only PR; no runtime, D1, Sanity, Cloudflare secret/settings, Resend or Production changes.

## 2026-11-16 — Emergent source audit and Florial integration direction (PR #326)

- PR #326 merged as `0bdbc5e3acbcc65c1a372b7b77706bd766edd0cf`. Added `docs/audits/2026-11-16-emergent-irrigation-assistant-source-audit.md` and updated the Emergent prototype roadmap.
- The audit distinguishes two source files preserved in GitHub from additional backend/frontend files reviewed in the earlier owner conversation but not archived. A complete reproducible Emergent export, dependency manifests/lockfiles, license inventory and tests remain unpreserved.
- Public Emergent preview inspection found a static-preview notice, 0/5 site fields, 0/0 knowledge documents, 0 requests and assistant errors on two harmless prompts. This does not prove the underlying backend is absent; “Resume Preview” redirected to Emergent login.
- Florial main already has geometry validation, exact R-VAN/HE-VAN manufacturer datasets, a deterministic sampled layout solver and measured DUlq utility. The customer page still does not invoke the layout solver, call AI, persist a project, show a purchasable BOM or add items to cart.
- Exact-head validation for PR #326: Blog/Studio run `43831658469` success; D1 validation run `43831658324` success. Documentation-only; no Production deployment or live-service changes.
- PR #311 was closed as superseded after its branch diverged (10 commits ahead / 17 behind). Its historical #308–#310 facts are preserved below; no runtime code was discarded.

## 2026-11-16 — Irrigation assistant navigation and manufacturer data milestones (PRs #308–#310)

- PR #308 merged as `56ce170dc100f900d55c0cfb85bdfc402fb3345e`: localized semantic breadcrumbs on the assistant route to Home, irrigation catalogue and irrigation systems service direction.
- PR #309 merged as `40c0e06e077a389f3b2f15bd6d4d89792a41ae69`: read-only Sanity Production inventory of 20 sprinkler/body and 26 nozzle products. All 46 had published EUR prices, `stockStatus: onRequest` and no `productType`; category references are the correct equipment filter.
- PR #310 merged as `a9dc18be8a0d0c2266bd77170c0f8dd6b1ce8219`: 36 exact Rain Bird 3500 metric manufacturer operating points and exact SKU mappings; no interpolation or extrapolation.
- Exact-head CI passed for #308 (Blog/Studio `43789182046`, D1 `43789182043`), #309 (`43789391620`, `43789391605`) and #310 (`43789456998`, `43789457001`). Cloudflare Pages Production deployment `b3134a66-bce1-4c1e-8d77-fde2231260de` succeeded for exact commit `a9dc18be8a0d0c2266bd77170c0f8dd6b1ce8219`.
- Later work added geometry intake, R-VAN/HE-VAN datasets and the sampled layout solver; see the 2026-11-16 irrigation audits and engineering v1 specifications.
- No Sanity writes/schema changes, D1 writes/schema changes, secrets, Resend, DNS, Header, menu or Footer changes.
## 2026-11-16 — Emergent irrigation assistant capture and Florial v1 engineering specification

- PR #312 merged as `7a4e4b03d10b4df9d3123f268c31e4c4b594e2b2`; preserved the Emergent prototype review, phased migration roadmap and the two supplied source snapshots (`Chat.tsx`, `chat.py`) under `docs/prototypes/emergent-irrigation-assistant/`.
- PR #324 merged as `859937c09e4a86dbf8f8e131e6803daaa239c1f3` after exact-head Blog/Studio validation run `43827356936` and D1 validation run `43827356950` succeeded. It adds the v1 consultant specification, lawn-engine domain model and proposed layout/hydraulic algorithms. These remain design proposals, not implementation approval.
- No Emergent runtime, dependencies, Gemini credentials, D1 schema/data, Sanity data/schema, Cloudflare settings/secrets, Resend or Production deployment were changed.
- Remaining source-audit gaps: complete Emergent export, dependency manifests/licenses, exact backend/LLM/retrieval/persistence source and configuration shape. See `docs/prototypes/emergent-irrigation-assistant/README.md`.



## 2026-11-16 — Irrigation assistant Production browser smoke test

- Read-only Browser Use inspection visited the homepage, automatic-irrigation service page and assistant in BG/RU/EN. The service page's floating assistant control opened `/irrigation-assistant`; all three locales loaded, the first geometry step rendered, and no browser runtime errors/log entries were observed.
- The initial step exposes rectangle/L-shape choices and length/width fields; Continue remains disabled while fields are blank. Later steps, geometry confirmation, water inputs and submission were not tested. No data was entered or submitted.
- This confirms only the initial public UI smoke test, not solver integration or irrigation design. Detailed route/evidence/limits: `docs/audits/2026-11-16-irrigation-assistant-production-browser-smoke.md`.



## 2026-11-16 — Catch-can DUlq measurement utility merged (PR #321)

- PR #321 merged as `e8ee7bb477b2382ac60562428d8aa7e39b9b0491`. Added a deterministic lower-quarter distribution uniformity (DUlq) calculator for measured catch-can volumes/depths, type declarations, tests and an engineering audit.
- The utility uses average of the lowest 25% divided by average of all samples; it allows zero readings, rejects invalid/all-zero sets, rounds the lower-quarter count upward for sample counts not divisible by four, and warns below 24 samples. It calculates measured DUlq only; it does not predict design uniformity or calculate SC.
- Exact-head CI passed: Blog and Studio run `43822321587` and D1 validation run `43822321498`. Cloudflare Pages Production deployment `ac221f58-000d-479c-a9ed-d403b416efd9` deployed the exact merge SHA successfully; all stages completed and aliases `florial-bg.com` / `www.florial-bg.com` were assigned.
- The utility is not integrated into the customer-facing assistant. No Sanity, D1 data/schema, Cloudflare settings/secrets, Gemini, cart or Production data changes. Audit: `docs/audits/2026-11-16-catch-can-distribution-uniformity.md`.



## 2026-11-16 — Lawn layout sampled-coverage acceptance strengthened (PR #319)

- PR #319 merged as `df1592ba5519d75487cff030ae8b165a11d5ec35`. Rectangle scenarios at 4/5/6/8m widths and original/axis-swapped/reversed L-shapes now require 100% sampled coverage, zero uncovered samples and passing head-to-head checks. Baseline rectangle/L-shape are additionally checked at 0.125m sampling resolution.
- Exact-head CI passed: Blog and Studio validation run `43821654485` (including app/Pages typecheck, lint, utility tests, website build, migration checks, Studio typecheck/build) and D1 validation run `43821654670`.
- This PR changed tests and audit documentation only; no runtime application code, Sanity, D1 data/schema, secrets, Gemini or cart behavior changed. Cloudflare Pages Production deployment `d69f3379-bb36-4a1b-ba95-3114b35b5ba3` deployed the exact merge SHA successfully; all stages completed and aliases `florial-bg.com` / `www.florial-bg.com` were assigned.
- Audit: `docs/audits/2026-11-16-lawn-layout-coverage-acceptance.md`.



## 2026-11-16 — Irrigation lawn layout engine merged and deployed (PR #317)

- PR #317 was squash-merged into `main` as `95c32aa4570499b61252f92fc8755e25ee314856`. It adds exact R-VAN (108 rows) and HE-VAN (64 rows) performance lookup data, existing Sanity SKU bindings, owner-approved family prioritization and a deterministic sampled placement engine for one confirmed rectangle or orthogonal L-shape.
- The solver reports sprinkler positions/arcs/directions, exact performance values, sampled coverage, uncovered points, total flow and head-to-head diagnostics. R-VAN and HE-VAN remain separate configurations. Scenario tests cover 4/5/6/8m rectangle widths, deterministic repeats and mirrored/rotated/reversed L-shapes.
- Exact PR-head CI passed: Blog and Studio validation run `43819093067`; D1 migration validation run `43819094228`. Cloudflare Pages Production deployment `3b39ef74-3fc8-46a3-8cd0-e4cf36d6fbdb` successfully deployed the exact merge commit to `florial-bg.com` and `www.florial-bg.com`.
- This is preliminary sampled geometry only. Hydraulic feasibility, dynamic pressure, pipe losses, zone sizing, precipitation uniformity, overspray, wind and body/nozzle compatibility remain unevaluated. No Sanity/D1 data, schema, secrets, Gemini, cart or Cloudflare settings were changed. Browser visual QA and field validation remain unconfirmed.
- Rain Bird 3500 remains outside the placement solver until its half-circle precipitation table, arc handling, nozzle-tree/package mapping and boundary overspray are resolved. Layout-specific DU/SC must not be inferred from average precipitation data alone.
- Full release/engineering gate and next steps: `docs/audits/2026-11-16-lawn-engineering-stage-gate.md`.

## 2026-11-16 — Florial irrigation introduction video published (PR #305)

- Owner-approved HeyGen video `Florial — Intelligent Irrigation`, video ID `b83867d35fde41fd9de9d92f477e857b`, duration 60.33 seconds, Bulgarian narration and captions, landscape 16:9, was added to the `polivni-sistemi` service-direction page only.
- Native responsive HTML5 player uses controls, inline mobile playback and metadata preload; no autoplay. BG/RU/EN headings and accessibility labels are localized; RU/EN state that the video is in Bulgarian.
- PR #305 merged as `5ff280711c0b8926e420a2594428941085fc2824`. Exact-SHA Blog/Studio validation run `43785923727` and D1 validation run `43785923863` completed successfully. Cloudflare Preview deployment `04fc4a5c-5f04-4f2c-ab72-9727c5152bde` and Production deployment `8631bee8-93f6-432c-9e99-83dcaf989ef3` succeeded for the relevant exact commits; Production aliases include `florial-bg.com` and `www.florial-bg.com`.
- Regression test added for irrigation-only visibility and player configuration. No Sanity, D1 data/schema, orders, Resend, Cloudflare settings/secrets/DNS, Header, menu or Footer changes.
- Browser visual/playback QA was not completed. The HeyGen MP4 URL includes an `avatar_tmp` path; long-term retention is not confirmed. Follow-up and evidence: `docs/audits/2026-11-16-irrigation-introduction-video.md`.
- Documentation synchronization PR #306 merged as `392807b9312632c586bff98e609518d111be4dae`, recording this release in the technical passport, open questions and release audit.

## 2026-11-15 — Irrigation assistant scope and Rain Bird lawn-engineering specification (PR #303 merged and deployed)

- Added a documented launcher visibility rule: show the floating specialist portrait only on resolved irrigation-equipment catalogue categories/products, the `polivni-sistemi` service-direction page, and individual irrigation/maintenance/delivery service pages. Hide it on plants, homepage, blog, general services, landscaping/planting/lawn services, cart, search and the assistant page itself.
- The launcher now requests the dedicated published Sanity photo document `15f0ab7e-b6c9-40aa-ae12-67dd84dbff53`, slug `florial-irrigation-specialist`; the original service photo was not changed.
- Added `docs/engineering/IRRIGATION_ASSISTANT_LAWN_ENGINEERING_SPEC.md`: customer geometry/water inputs, deterministic hydraulic-engine boundary, Rain Bird SKU verification, Gemini's limited role, Cloudflare security, acceptance cases and staged delivery.
- Live Sanity Production read-back confirms the new photo document and CDN asset. Exact-head GitHub Actions for commit `f495698df1c5c38795fbcad0fc009214d6b866fe` passed: Blog/Studio validation run `43752232740` (including app/Pages typecheck, lint, tests, website build, Studio typecheck/build) and D1 validation run `43752232741`. Cloudflare Pages Preview deployment `4507238d-5d82-4efc-902b-e532ae853158` succeeded for the same SHA.
- Mobile Preview browser QA (390×844) confirmed launcher + dedicated portrait on `/category/vsichko-za-polivane`, `/product/rain-bird-us-418`, `/services/category/polivni-sistemi`, and `/services/avtomatichno-napoyavane`. It confirmed no launcher/photo on `/`, `/category/rastenia`, and `/services/zasazhdane-na-rasteniya`; all checked routes returned HTTP 200.
- PR #303 was squash-merged into main as `69ac9e5d2a5762f0bba97b8225fbb79ba85a3dd7`. Cloudflare Pages Production deployment `28954ce2-d134-4a56-9eb7-dad7576ea116` deployed that exact SHA successfully to `florial-bg.com` and `www.florial-bg.com`.
- Production mobile browser QA (390×844) confirmed portrait/launcher on `/category/vsichko-za-polivane` and `/services/category/polivni-sistemi`, and confirmed absence on `/` and `/category/rastenia`; all returned HTTP 200. Preview additionally verified an irrigation product and individual irrigation service, and confirmed absence on planting service.
- No Gemini API calls/secrets, Sanity schema changes, D1 changes, order writes, Header/menu/Footer changes or Cloudflare configuration changes were performed.

## 2026-11-15 — TypeScript and CI checks merged and deployed (PR #299)

- PR #299 `ci: add TypeScript checks for app and Pages Functions` was squash-merged into `main` as commit `e2329572f8af211a109434a8d9807610e59b7926`.
- Added root `npm run typecheck` covering the Vite/React app and Cloudflare Pages Functions, plus `studio/tsconfig.json` and `studio` `npm run typecheck` for Sanity Studio.
- Extended the existing Blog and Studio GitHub Actions workflow to run both TypeScript checks on PRs targeting `main` and pushes to `main`; existing lint, tests, builds and migration validation remain enabled.
- Exact PR-head validation passed: Blog and Studio run #1315 (and #1314), Sanity Studio run #170, D1 validation run #1644; 167 Node tests passed. Cloudflare Pages Preview for the PR head succeeded.
- Cloudflare Pages Production deployment `a9588c4c-cc85-46fa-b3c8-4d8f7e3e2e36` deployed the exact merge commit `e2329572f8af211a109434a8d9807610e59b7926` to `florial-bg.com` and `www.florial-bg.com`; all deployment stages succeeded.
- No dependency versions/lockfiles, Sanity content/schema, D1 schema/data, Cloudflare bindings/secrets or DNS were changed. Root and Studio checks retain non-strict TypeScript behavior; a deliberate `strict: true` migration and React 18 runtime / React 19 type alignment remain separate follow-ups.
- Audit: `docs/audits/2026-11-15-typescript-ci-validation.md`.

## 2026-11-15 — Rain Bird nozzle product descriptions expanded and published

- Reviewed all 26 published products in Sanity category `nozzles` and its two child categories: 17 spray nozzles and 9 rotary nozzles.
- Updated BG `description` and RU/EN `formattedDescription` for all 26 products (78 localized descriptions). Each has five H2 sections, four bold emphasis spans and two internal links.
- Covered VAN (7), HE-VAN (4), R-VAN (9) and fixed-pattern strip nozzles (6). Model-specific arc, pattern, coverage, pressure, spacing, flow and filtration details were preserved.
- Full pre-write snapshot: `docs/backups/sanity/2026-11-15-nozzles-before-description-refresh.json`. Sanity validation and Production read-back: 26/26 valid and published; zero remaining drafts. Custom validation callbacks were not run by the validator.
- No product commercial fields, specifications, category links, SEO, code, schema, Cloudflare, D1, Resend or deployment changes. Live visual QA and Google recrawl remain unconfirmed. Audit: `docs/audits/2026-11-15-nozzle-product-descriptions.md`.

## 2026-11-15 — Rain Bird valve product descriptions expanded and published

- Reviewed all 17 published products in Sanity category `klapani` and its 24 V / 9 V child categories.
- Updated BG `description` and RU/EN `formattedDescription` (51 localized descriptions), each with five H2 sections, bold emphasis, practical installation/maintenance bullets and two internal links.
- Covered DV/DVF, HV/HVF, PGA, PEB and LFV. Retained model-specific distinctions including 24 VAC vs 9 V latching coils, 100-HV-9V incompatibility with ESP-BAT-BT, LFV-specific filtration guidance, optional PRS-D and thread variants.
- Full pre-write snapshot: `docs/backups/sanity/2026-11-15-valve-products-before-description-refresh.xml`. Production read-back: 17/17 published, zero remaining drafts; schema validation reported 17 valid, while custom callbacks were not executed.
- Only the three description fields were changed. Names, slugs, SKUs, prices, stock, categories, media, specifications, SEO and related references were preserved. Live visual QA and Google recrawl remain unconfirmed. Audit: `docs/audits/2026-11-15-valve-product-descriptions.md`.

## 2026-11-15 — Rain Bird valve boxes and hydrant accessory descriptions expanded and published

- Reviewed all 7 products in Sanity category `shahti`: P33, P33DK, VBA02672, VBA02673, VBA02674, VBA02675 and VBA17186.
- Updated BG/RU/EN descriptions (21 localized fields), each with an introduction, four H2 sections, bold emphasis, three practical bullets and two internal links.
- Preserved distinctions between P33 quick-coupling hydrant/key, round and rectangular valve boxes/extensions, and the integrated VBA17186 hydrant. No unsupported pressure or guaranteed-fit claims were introduced.
- Full pre-write snapshot: `docs/backups/sanity/2026-11-15-valve-box-products-before-description-refresh.xml`. Production read-back: 7/7 published, zero remaining drafts; four H2 headings and two actual internal-link spans per locale.
- Only description fields changed; product identity, commercial data, category links, media, specifications, SEO and references were preserved. Live visual QA and Google recrawl remain unconfirmed. Audit: `docs/audits/2026-11-15-valve-box-product-descriptions.md`.

## 2026-11-15 — Rain Bird drip-tube product descriptions expanded and published

- Reviewed all four published products in `category-drip-tubes`: XFD-2333-100, XFS-2333-100, XFD1600-100 and PCD-2333-100.
- Updated BG/RU/EN descriptions (12 localized fields), each with 5–6 H2 sections, bold emphasis, three practical bullets and two internal links.
- Content distinguishes surface XFD, subsurface XFS with Copper Shield™, blank XFD1600-100 tubing without built-in emitters and pressure-compensating PCD. Rain Bird XF documentation confirms XFD1600-100 must not be matched by generic 16 mm fittings; compatible options include XF insert, Easy Fit compression and compatible 17 mm insert fittings.
- Full pre-write snapshot: `docs/backups/sanity/2026-11-15-drip-tube-products-before-description-refresh.xml`. Production read-back: 4/4 published; all locales have 5–6 H2 sections, three bullets and two internal links.
- Product names, slugs, SKUs, prices, stock, categories, media, references, SEO and specifications were preserved. Existing XFD1600-100 compatibility specification still says generic 16 mm fittings and requires separate correction. Live visual QA and Google recrawl remain unconfirmed. Audit: `docs/audits/2026-11-15-drip-tube-product-descriptions.md`.

## 2026-11-15 — Rain Bird drip-fitting product descriptions expanded and published

- Reviewed all six published products in `category-drip-fittings`: XFF COUP, XFF ELBOW, XFF TEE, XFF-MA-075 and support stakes 3112/1620 and 3112/16202.
- Updated BG/RU/EN descriptions (18 localized fields), each with five H2 sections, bold emphasis, three practical bullets and two verified internal links.
- Manufacturer-specific content distinguishes straight coupling, 90° elbow, tee and 17 mm barb × 3/4″ MPT adapter. XF/XFD/XFS compatibility, 1.0–3.5 bar operating range and retaining-clamp requirement at 4.1 bar (60 psi) are described. Support stakes are described only from confirmed product data; missing dimensions were not invented.
- Full pre-write snapshot: `docs/backups/sanity/2026-11-15-drip-fitting-products-before-description-refresh.xml`. Production read-back: 6/6 published, zero remaining drafts; each locale has five H2 headings, three bullets and two internal links. Validator reported 6/6 valid, but custom callbacks were not run and it resolved a legacy deployed schema.
- Product commercial data, categories, references, SEO, specifications and media were preserved. Live visual QA and Google recrawl remain unconfirmed. Audit: `docs/audits/2026-11-15-drip-fitting-product-descriptions.md`.

## 2026-11-15 — Git workflow hardened to prevent shared-document PR conflicts

- Root cause confirmed for documentation PR batch #283–#288: all branches were created from the same base commit `e7ba53839775599c7a9625d8eef4b21a520efebd`. PR #283 merged first and changed the opening sections of `CHANGELOG.md` and `docs/AI/OPEN_QUESTIONS.md`. The remaining branches were not synchronized with the new `main` and independently inserted entries into the same shared files; PR #284–#288 also touched the opening section of `docs/TECHNICAL_PASSPORT.md`. This caused predictable content conflicts.
- This was a Git branch/documentation integration process failure, not a Sanity catalog/data conflict. No product content was lost as a result of the Git merge conflict itself.
- Added mandatory branch-base, shared-document ownership, parallel-work, PR preflight, sequential merge and post-merge revalidation rules to `AI_INSTRUCTIONS.md` and `docs/AI/WORK_PROTOCOL.md`.
- Future parallel content tasks should keep unique audit/backup artifacts on their task branches and consolidate shared-document updates in one integration pass/PR, or synchronize each branch against the latest `main` before its PR/merge.
- Remediation completed in integration PR #290: the five original content PRs were consolidated from the latest main, with all ten unique audit/backup artifacts preserved and shared documentation entries integrated once. The original PRs are superseded by that consolidated PR.
- After PR #290 merged, original PRs #284–#288 were closed as superseded with explanatory comments; all five audit files and five original Sanity backup blobs remain in `main`.
- This remains a documentation-only integration. No Sanity, application code, Cloudflare configuration, D1, Resend or Production deployment was changed.

## 2026-11-15 — Rain Bird sprinkler product descriptions expanded and published

- Reviewed all 20 published products linked to the Sanity category `sprinklers` and its two child categories in project `bxvcy0qs`, dataset `production`: 8 rotor sprinklers and 12 static spray bodies.
- Reworked Bulgarian `description` Portable Text and added localized `translations.ru.formattedDescription` / `translations.en.formattedDescription` for all 20 products (60 locale-specific description fields).
- Every locale now has five H2 sections, selective strong emphasis and two verified internal links: the nozzles category and the sprinkler installation/adjustment/repair article. H3 was not needed because the sections are not nested.
- Product families covered: 5000 Series (2), Falcon 6504 (2), 3500 Series (2), 8005 Series (2), 1800 spray bodies (7), and UNI-Spray (5).
- Content distinguishes model-specific arc, radius, pressure, flow, pop-up height, nozzle configuration and features such as SAM, Plus Flow Shut-Off, Memory Arc and the 8005SS stainless-steel riser. Numeric claims were checked against the product specifications already stored in Sanity and Rain Bird manufacturer documentation.
- Full pre-change snapshots of all 20 published product documents were committed before writing: `docs/backups/sanity-sprinklers-before-description-refresh-2026-11-15.json`.
- Sanity validation returned 20/20 valid. The validator marked checks incomplete only because custom validation callbacks (including custom slug uniqueness callbacks) are not executed by this tool; built-in checks passed. All 20 drafts were published with revision guards. Production read-back confirmed 20/20 published, 0 remaining drafts, five H2 headings, four strong-marked spans and two internal links per locale.
- Compared the full backup with post-publication Production documents: all fields outside the requested Bulgarian description and RU/EN formattedDescription fields are unchanged, including names, slugs, SKUs, prices, stock, product types, categories, images/galleries, related-content references, SEO and specifications.
- Existing `RichText` rendering supports H2/H3, strong marks and safe internal links. No application code, schema, navigation, analytics, sitemap/RSS, Cloudflare configuration, D1, Resend or Pages deployment changed.
- Live visual/browser verification could not be completed: Firecrawl's connected account reported insufficient credits and the direct web fetch could not access the storefront URL. Google recrawl/indexing is also not confirmed. Detailed audit: `docs/audits/2026-11-15-irrigation-sprinkler-product-descriptions.md`.

## 2026-11-15 — Rain Bird controller product descriptions expanded and published

- Reviewed all 24 published products linked to the Sanity category `controllers` and its four child categories in project `bxvcy0qs`, dataset `production`.
- Reworked the Bulgarian `description` Portable Text and added localized `translations.ru.formattedDescription` / `translations.en.formattedDescription` for all 24 products (72 locale-specific description fields). Each description now has 4–5 H2 sections, selective bold emphasis and one verified internal link. H3 was not needed because the product sections are not nested.
- Product families covered: ESP-TM2 (8), ESP-RC2 (4), ESP-BAT-BT (4), ESP-9V and ESP-9V-DVF-KIT (5), LNK2 Wi-Fi module (1), 1ZEHTMR hose-end timer (1), and RSD-BEx rain sensor (1).
- Content explains model-specific station count, indoor/outdoor mounting, power source, programming, connectivity, valve/sensor compatibility, use cases and installation considerations. Numeric claims were checked against Sanity product specifications and Rain Bird manufacturer documentation.
- Full pre-change snapshots of all 24 published product documents were committed before writing: `docs/backups/sanity-controllers-before-description-refresh-2026-11-15.json`.
- Sanity validation returned 24/24 valid. The validator marked checks incomplete only because custom validation callbacks (including custom slug uniqueness callbacks) are not executed by this tool; built-in checks passed. All 24 drafts were published with revision guards. Production read-back confirmed 24/24 published, 0 remaining drafts, 4–5 H2 headings per description and one internal link in each locale.
- Compared the backup with post-publication Production data: names, slugs, SKUs, prices, old prices, stock, product types, categories, images/galleries, related-content references, SEO and specifications are unchanged. Only the requested description fields were updated.
- Frontend inspection confirms the existing `RichText` renderer supports H2/H3, strong marks and safe internal links. No application code, schema, navigation, analytics, sitemap/RSS, Cloudflare configuration, D1, Resend or Pages deployment changed.
- Live visual/browser verification of the storefront page was not completed in this run; Google recrawl/indexing is also not confirmed. Detailed audit: `docs/audits/2026-11-15-irrigation-controller-product-descriptions.md`.

## 2026-11-15 — Four flower subcategory SEO articles published in Sanity

- Added localized footer `seoContent` to all four child categories of `plants-flowers`: `plants-perennials` (`mnogogodishni-tsvetya`), `plants-seasonal-flowers` (`sezonni-tsvetya`), `plants-groundcovers` (`pochvopokrivni`) and `plants-ornamental-grasses` (`dekorativni-trevi`).
- Each category now has 27 Portable Text blocks per locale (9 H2 headings + 18 paragraphs) in BG/RU/EN. Seasonal flowers emphasises Florial's own greenhouses, continuous preparation and planting of new batches, and ongoing assortment refresh. The other pages use tailored copy and avoid claiming every plant is grown in-house or permanently available.
- Full pre-write published snapshots were committed before Sanity writes: `docs/backups/sanity/2026-11-15-flower-subcategories-before-seo-content.json`.
- Schema validation status is valid but incomplete because custom validation callbacks were not run. Revision-guarded publication and Production read-back confirmed 27 blocks and 9 H2 headings in all locales for all four categories. Existing H1, metaTitle, metaDescription and descriptions were preserved.
- Cloudflare Browser Rendering confirmed BG rendering for all four routes, RU for seasonal flowers, and EN for perennials. Google recrawl/indexing is not confirmed.
- Catalog follow-ups, not changed: ground-cover category currently has zero linked products; ornamental-grasses category currently references one laurel tree (`tree-laurel`, `productType: tree`). Owner review needed before catalog edits.
- No code, schema, product data, relationships, sitemap/RSS, analytics, Cloudflare settings, D1, Resend or Production deployment changed. Detailed audit: `docs/audits/2026-11-15-flower-subcategories-seo.md`.
## 2026-11-15 — Correction: restored automatic irrigation service and separated design service

- Owner reported that the original automatic-irrigation service had been overwritten during PR #272. The original published Sanity document was not deleted, but its content had been replaced. This was an incorrect editorial decision; the original page is now restored from the pre-change snapshot.
- Restored original document `04c7ab3b-1888-41cb-9917-6b9014cd1ac3`, slug `avtomatichno-napoyavane`, name **Автоматично напояване**. Restored original BG Portable Text (14 blocks), RU/EN descriptions, hero, 5 gallery images, 3 content blocks, advantages, steps, CTA, lead form, SEO and original sort order 22 from `docs/backups/sanity/04c7ab3b-1888-41cb-9917-6b9014cd1ac3-before-irrigation-design-refresh-2026-11-15.xml`.
- Published the separate design service as document `ddb0b366-4198-4049-b947-680df47f8c6b`, slug `proektirane-sistemi-avtomatichno-napoyavane-nesebar`, sort order 24. It retains the new BG/RU/EN article, five inline illustrations plus hero, localized SEO and five original product/category/blog references; its related-content list now also links to the restored automatic-irrigation service.
- Both documents were validated against the deployed `service` schema (status valid; validation tool reports custom callbacks not run), published with revision guards and read back from Sanity Production. Both have `isActive: true`; all three SEO locales have `noIndex: false`.
- A pre-recovery JSON snapshot of the overwritten design page was added at `docs/backups/sanity/04c7ab3b-1888-41cb-9917-6b9014cd1ac3-current-design-before-service-recovery-2026-11-15.json`. The original pre-change XML backup remains unchanged.
- Cloudflare Browser Rendering confirmed both Production URLs return HTTP 200 with the expected BG page metadata, H1 and self-canonical: `/services/avtomatichno-napoyavane` (title `Автоматично напояване в Несебър и Равда | Florial`, H1 `Автоматично напояване, съобразено с вашата градина`) and `/services/proektirane-sistemi-avtomatichno-napoyavane-nesebar` (title `Проектиране на поливни системи в Несебър | Florial`, H1 `Проектиране на системи за автоматично поливане в Несебър`). The first old-URL render was stale immediately after publish; a fresh render after cache expiry confirmed the restored content. No website code, schema, navigation, Cloudflare configuration or deployment was changed.
- Owner rule added: future edits to existing published service, blog and portfolio content require a precise plan and separate explicit approval before any Sanity write. This task's explicit approval covers only the two irrigation services described here.
## 2026-11-15 — Automatic irrigation design service published and verified (PR #272)

- Updated the existing Sanity service document `04c7ab3b-1888-41cb-9917-6b9014cd1ac3`, slug `avtomatichno-napoyavane`; no duplicate service was created.
- Published BG/RU/EN service content and localized SEO. The live Sanity Production document has revision `rOW11EP0h6V5YhExSZoYWu`, `isActive: true`, and `noIndex: false` in all three locales.
- Hero illustration plus five inline illustrations are stored in Sanity Production. Each has BG/RU/EN ALT text. Inline markers map to intro/design, pipe routing, equipment, automation and estimate sections. The extra user-supplied desk/specification image was not required; the selected images cover the five illustrated sections.
- Added cross-links to sprinkler, controller and drip-irrigation categories; Rain Bird 5004PC30 rotor sprinkler; Rain Bird ESP-RC2I8-230 Wi-Fi controller; related installation, drip-irrigation and repair services; and the installation stages, cost and Rain Bird blog posts. The five related Sanity documents were confirmed published/active.
- PR #272 merged as commit `24e03b9cdb7b15dfac829e01b4973b104f7cd937`. GitHub Actions run `43679847008` completed successfully. Cloudflare Pages Production deployment `98119333-135d-4db9-9a0c-7a4dfc8dada3` built and deployed successfully for the same commit on 2026-11-15.
- Cloudflare Browser Rendering confirmed live BG metadata, canonical and hreflang in the rendered HTML; EN returned HTTP 200 with the expected localized title, description, canonical, H1 and H2 sequence. RU rendering returned the expected title, description, canonical, H1 and localized H2 sequence, although the browser JSON extractor returned an incomplete structured response (422); the underlying Sanity document is published and contains the full RU text.
- A direct live visual review on a human-sized browser/device was not completed in this run. Google indexing/recrawl is not confirmed.
- Scope: existing `ServicePage.tsx` image marker mapping and service content. No schema, navigation, Header, menu, Footer, D1, Manager, secrets or Cloudflare settings were changed.
## 2026-11-14 — Palm category GSC page totals and source-level SEO rendering check

- A page-only GSC report for `/category/palmi-yuki` returned 5 impressions / 0 clicks over the last-28-day preset: BG base URL 1 impression (avg position 60), EN `?lang=en` 2 impressions (position 3), RU `?lang=ru` 2 impressions (position 7.5). The query-level report returned no visible query strings for this category; do not report zero total impressions.
- Read-only source inspection of `functions/_middleware.ts` confirms canonical URL generation, hreflang alternates, `index, follow` unless `noIndex` is true, and CollectionPage JSON-LD. The localized RU/EN `?lang=` URLs are intentional canonical language routes in the code.
- The middleware's initial HTML body for a category includes the short description and server-rendered plant product listing. The 32-block localized `seoContent` is rendered by client-side `CategoryPage` through `RichText` after hydration.
- Cloudflare Browser Rendering verified HTTP 200 and the JavaScript-rendered SEO section for BG/RU/EN. All three live versions emit the expected localized title/description, index/follow, canonical, hreflang and CollectionPage JSON-LD. Google-selected canonical via Search Console URL Inspection remains pending. GSC also showed apex and www variants for standard Washingtonia queries; source canonical host is apex.
- No application code, Sanity content or Cloudflare settings changed. The documentation-only merge to main triggered Production deployment for commit `91c9bb859eb3a7bc9a6a246b3a3b29dbc36cd181`; Cloudflare Pages build and deploy both completed successfully. Runtime application code was unchanged.

## 2026-11-14 — Palm category metadata and Washingtonia offer verification

- Read-only Sanity check of `plants-palms`: Meta Titles are 48 BG / 47 RU / 51 EN characters; Meta Descriptions are 170 BG / 163 RU / 191 EN characters, exceeding the project's 160-character target. `noIndex` is null in the three locales.
- The category already has 32 localized SEO content blocks in each of BG/RU/EN, including coastal local context, species selection, winter protection and FAQs. Do not add more long-form copy until live rendering and internal links are checked.
- Read-only product comparison confirmed two distinct Washingtonia offers: standard `/product/washingtonia` = 240 cm / 50 L / EUR 600 / stock 50; large specimen `/product/ventlieva-palyma-vashintoniya` = 475–525 cm / 300 L / EUR 3,000 / stock 1. They are not duplicate inventory.
- Last-28-day GSC query/page sample returned five Bulgarian Washingtonia query/page rows, all pointing to `/product/washingtonia`; no matching row for the large-specimen URL in this sample. Apex and www variants appear for the standard URL; this requires canonical verification, not an assumption of a defect.
- Updated the keyword map and 90-day plan with separate Washingtonia query ownership and the category metadata issue. No Sanity writes or content changes were made.

## 2026-11-14 — Palm SEO priorities and 90-day roadmap (stages 9.5–9.6)

- Prepared a prioritized action plan based on the BG/RU/EN keyword map and second-domain review.
- P0 gates: verify palm category initial/rendered HTML, canonical/hreflang/structured data; differentiate SEO targets for the two Washingtonia offers (distinct inventory confirmed); confirm second-domain ownership/control and intended role; verify apex/www canonical consistency.
- P1: strengthen the existing `/category/palmi-yuki` landing page, improve category↔product internal links, preserve species-specific query ownership and botanical taxonomy.
- P2/P3: local topical content, GBP consistency, conditional cold-hardy category, and a separate second-domain decision. No new category or domain changes are applied.
- Added a 90-day schedule with approval gates and measurement rules; GSC remains limited to the last 30 days in the connected Windsor trial.
- No Sanity writes, code/schema changes, Cloudflare/domain/DNS changes or GBP writes. Detailed plan: `docs/audits/2026-11-14-palm-seo-priorities-and-90-day-plan.md`.

## 2026-11-14 — Second-domain SEO review: palmandolivetrees.com (stage 9.4)

- Reviewed indexed content for `www.palmandolivetrees.com`; its homepage and olive page explicitly display Florial branding, Nessebar and the same phone number as the connected Google Business Profile.
- Read-only Windsor.ai Google Business Profile check confirms the official listing website is `https://florial-bg.com/`, phone `087 677 7902`, business name `Градински център "Флориал"`, primary category `Разсадник`.
- The second domain has substantial topic overlap with the main Florial site: palm sales, cold-hardy palms, the same species, olives, planting, landscaping and irrigation. Exact verbatim duplication was not established.
- Connected Windsor.ai Search Console account list contains the main property `sc-domain:florial-bg.com`; a second-domain GSC property was not present. Its search performance is unknown.
- Direct verification of second-domain robots.txt, sitemap.xml, canonical/hreflang, HTTP redirects, registrar ownership, DNS and hosting access was not possible with available read-only sources. No platform is assumed.
- Recommendation: keep `florial-bg.com` as the primary commercial domain and GBP destination. Do not redirect, canonicalize or remove the second domain until the owner/control and technical state are confirmed.
- No domain, DNS, Cloudflare, Google Business Profile, Sanity or website settings were changed. Detailed report: `docs/audits/2026-11-14-second-domain-seo-review.md`.

## 2026-11-14 — Palm keyword map (SEO plan 9.3)

- Completed a read-only BG/RU/EN keyword-to-URL map for the existing palm and yucca catalogue; no Sanity documents, schemas, application code or Production settings were changed.
- Windsor.ai confirmed the connected Search Console property `sc-domain:florial-bg.com`. Current trial access is limited to the last 30 days; the 12-month query was rejected. The working report uses the last-28-day preset and records low-volume query/page observations without inventing search volumes.
- GSC sample shows impressions for several species queries, including Yucca rostrata, Washingtonia, Butia, Brahea, Phoenix and Chamaerops; the `/category/palmi-yuki` filter returned no rows for this 28-day window. This is not a lifetime ranking conclusion.
- Read-only Sanity confirmed category `plants-palms` slug `palmi-yuki`; ten published palm-type products reference it. Yucca rostrata is primarily in `plants-exotic` with a secondary `plants-palms` reference; Cycas is `other` in `plants-exotic`.
- The map assigns generic commercial/local intent to the category and exact species intent to product pages, with separate BG/RU/EN query clusters. No new categories or content changes are authorized by this analysis.
- GSC history beyond 30 days, keyword volumes/difficulty, Google recrawl/indexing, category initial HTML/canonical/hreflang and the second domain relationship remain unconfirmed.
- Detailed report: `docs/audits/2026-11-14-palm-keyword-map.md` (branch `seo/palm-keyword-map-2026-11-14`).

## 2026-11-14 — Trachycarpus fortunei priority-2 catalogue correction published

- In Sanity project `bxvcy0qs`, dataset `plants`, document `palm-trachycarpus`, retained the two-trunk sale variant with stock quantity 5 and removed its duplicate with quantity 21.
- Retained variant now has the approved 50 L container volume, localized BG/RU/EN variant names, EUR 1,000 price and existing `inStock` status.
- Completed BG/RU/EN H1, Meta Title and Meta Description for the product page, using Nessebar as the local SEO reference. Filled all BG/RU/EN ALT fields for the second gallery image.
- Other sale variants, base product price, stock status, slug, category, descriptions, care guide, main image and irrigation recommendations were preserved.
- Pre-change field-scoped backup: `docs/backups/trachycarpus-before-priority-2-2026-11-14.json`; detailed audit: `docs/audits/2026-11-14-trachycarpus-priority-2.md`. Backup is not a full dataset export.
- Revision-guarded draft was read back and published. Post-publication read-back confirmed three sale variants and the requested retained values.
- No code, schema, Cloudflare, build or deployment changes. Google recrawl/indexing and ranking impact remain unverified.

## 2026-11-14 — Palm catalogue priority-1 SEO remediation published in Sanity

- Reviewed and corrected all 11 published plant documents with `productType == palm` in project `bxvcy0qs`, dataset `plants`.
- Shortened all 23 BG/RU/EN Meta Description fields that exceeded 160 characters (BG 7, RU 8, EN 8). Post-publication recount: 0 descriptions over 160 characters across all 33 localized fields.
- Corrected Cycas revoluta SEO in BG/RU/EN: H1, Meta Title, Meta Description and main-image ALT now identify it as a cycad/sagovnik, not a palm.
- Corrected Cycas classification using deployed schema values: `productType: other`; primary and additional category references moved from `plants-palms` to `plants-exotic`. No dedicated `cycad` productType enum exists in the deployed schema.
- Filled the three empty main-image ALT values for the second Washingtonia product (BG/RU/EN). Post-publication recount: 0 empty main-image ALT fields across all 11 target documents.
- All 11 document edits were saved as revision-guarded drafts, checked, and published. No unrelated product fields were modified.
- Pre-change affected-field snapshot (SEO objects, localized SEO objects, main-image ALT, revision IDs and original Cycas classification) is stored at `docs/backups/palm-seo-before-priority-1-2026-11-14.json` on branch `seo/palm-priority-1-2026-11-14`.
- Creating a separate Sanity dataset backup was blocked by the project's dataset quota (Payment Required / Quota exceeded); no plan or quota change was made. The GitHub snapshot preserves all fields changed by this operation.
- No code, schema, Cloudflare settings, build or Pages deployment changes. Google recrawl/indexing and ranking impact remain unconfirmed.
- Detailed report: `docs/audits/2026-11-14-palm-priority-1-remediation.md`.

## 2026-11-14 — Separate baseline D1 statistics from optional PostHog consent (PR #264 merged; Production deployed)

- Updated `trackEvent()`: page views, phone clicks and chat clicks continue to be posted to Cloudflare D1 regardless of the visitor's optional PostHog choice. The existing same-origin, validation, body-size and rate-limit protections in `/api/track` remain unchanged.
- PostHog remains separately consent-gated. Rejecting optional analytics prevents PostHog ingestion but does not disable the first-party D1 baseline.
- Updated the BG/RU/EN consent panel and Privacy Policy to distinguish the two data flows. The Privacy Policy now discloses that automatic deletion of D1 site events is not configured.
- Prevented a duplicate D1 page-view when the visitor accepts PostHog analytics: consent-time page view is sent directly to PostHog, while the ordinary route event is still recorded once in D1.
- Added regression tests for D1/PostHog consent separation and localized consent/privacy wording.
- PostHog dashboard `Florial — Website Analytics` created in EU project 349453: https://eu.posthog.com/project/349453/dashboard/1114600. It currently contains a status note only; no real Florial events have been ingested yet, so event charts are deferred until verified events arrive.
- PR #264 squash-merged to `main`: `047e03172f2571b6542adb4a0ed8d4b855df6b24`. Cloudflare Pages Production deployment `1fd6a8da-1bdd-4222-93b4-79adc23841f3` succeeded on the exact merge commit; apex and www aliases are active.
- No D1 schema or data migration, Sanity write, Manager change, or Cloudflare environment-variable change. `VITE_POSTHOG_PROJECT_KEY` remains unconfigured, so PostHog ingestion is still inactive.
- Open follow-ups: confirm/document the D1 legitimate-interest balancing assessment, define and implement a concrete D1 retention period and cleanup, review PostHog DPA/subprocessors/retention/transfers, obtain Bulgarian legal review, and add the public PostHog key to Cloudflare Production through a safe additive settings change. The Cloudflare API returns existing secrets masked; do not replace the entire environment-variable map just to add the public PostHog key.
## 2026-11-14 — Analytics consent settings moved to the Footer (PR #263 merged; Production deployed)

- Following owner feedback after the first live consent test, the always-visible floating analytics-settings button was removed.
- The existing consent panel now reopens from a small localized text link in the public Footer: BG „Настройки за поверителност“, RU „Настройки конфиденциальности“, EN “Privacy settings”.
- The link dispatches a local UI event; consent storage, accept/reject behavior and analytics gating remain unchanged. Manager remains excluded.
- PR #263 merged to `main` with squash commit `7de2f80c8aba37f814b00a09e568ea6a0f689830`.
- Cloudflare Pages Production deployment `486393c0-8bf2-4566-8977-dfa85ae21b9d` completed successfully; aliases `florial-bg.com` and `www.florial-bg.com`.
- GitHub validation passed: website lint, utility tests, website build, Pages Functions checks, read-only migration dry-run and Sanity Studio build. Cloudflare Preview and Production deployments succeeded.
- Owner should verify the small Footer link and reopening of the consent panel on the live site in BG/RU/EN.

## 2026-11-14 — Consent-gated analytics and PostHog integration (PR #262 merged; Production deployed)

- PR #262 merged to `main` with merge commit `19ace984706900b51560cefb244ea56db76de79a`.
- Cloudflare Pages Production deployment `69918c8b-a8df-4906-a2fd-66ce9046148b` completed successfully; aliases `florial-bg.com` and `www.florial-bg.com`.
- Added a BG/RU/EN analytics consent control on public storefront and legal pages, with allow/reject choices and a persistent settings entry point. Existing D1 site-event tracking is disabled unless the visitor explicitly accepts analytics; Manager is excluded.
- Optional PostHog EU ingestion via `VITE_POSTHOG_PROJECT_KEY` remains inactive because the variable is not configured. No Cloudflare environment change was made.
- Implemented privacy-limited events for page views, product/category views, cart views, add-to-cart and checkout start, plus phone/chat clicks. No customer/order fields, SKU, product name or order values are sent.
- No session replay, heatmaps, broad autocapture or marketing tracking was added. PostHog uses a temporary in-memory random identifier, not a persistent browser ID.
- The BG/RU/EN Privacy Policy wording remains a technical disclosure draft. Bulgarian legal review, PostHog DPA/retention/transfer checks and separate owner approval of the Production project key remain open.
- Owner manually confirmed that the consent panel closes after rejecting in Incognito; browser DevTools network-level verification of accept/revocation remains outstanding.
- No D1 schema/data change, Sanity write or Cloudflare setting/secret change was performed.
- Implementation notes: `docs/FLORIAL_ANALYTICS_CONSENT_POSTHOG.md`.

## 2026-11-14 — Manual SEO remediation published for all 275 equipment products

- Reviewed all 275 published equipment products in Sanity project bxvcy0qs / dataset production. All 2,475 BG/RU/EN H1, Meta Title and Meta Description fields are populated.
- Manually corrected 1,130 SEO field values across 228 products; 47 products were preserved because their existing values passed review. No Sanity SEO values were generated by the Product SEO generator.
- Final published-data verification: zero missing SEO fields; zero Meta Titles over 70 characters; zero Meta Descriptions over 160 characters; zero ellipsis/truncation markers; zero suspicious empty/dangling punctuation patterns; zero Cyrillic in English SEO fields; zero Sozopol mentions; zero product noIndex=true across BG/RU/EN.
- All 56 products that initially had one or more descriptions longer than 160 characters were shortened manually. Final recount: zero descriptions over 160 characters.
- Pre-write snapshot of all 275 products' original SEO subdocuments and revisions: docs/backups/product-seo-before-manual-repair-2026-11-14.json plus parts 01–11. Snapshot and detailed audit are included in the documentation PR.
- PR #260 merged to main at 9b49f56591cc9297e725bec24c40b7219f5dc287. Cloudflare Pages Production deployment bc022ecf-8777-4575-9f11-e1f6fa33072f succeeded for this commit; apex and www aliases are configured.
- robots.txt and sitemap implementation reviewed. Last live sitemap check (2026-11-13) found 1,312 unique URLs (438 base + 874 localized), zero duplicates. A fresh public HTTP fetch after the current deployment was not confirmed in this run.
- Google Search Console processing, URL Inspection, selected canonical and actual indexing/recrawl status were not accessed. SEO field quality and successful deployment do not guarantee Google indexing.
- No product names/source descriptions, slugs, price/stock, images, categories, plants, services, blog, schema, D1, Resend, DNS or Cloudflare settings/secrets were changed.
- Legacy SUPABASE_/VITE_SUPABASE_ environment-variable names remain visible in Cloudflare project configuration; observed only, not changed. Removal requires separate code-reference verification and approval.
- Detailed report: docs/audits/2026-11-14-manual-product-seo-remediation.md.

## 2026-11-14 — Product SEO quality audit and generator hardening (PR in progress)

- Read-only audit of all 275 published equipment products in Sanity project bxvcy0qs / dataset production confirms 2,475/2,475 active BG/RU/EN H1, Meta Title and Meta Description fields are populated.
- Quality screening found title lengths over 70 characters (BG 16, RU 7, EN 2); descriptions over 160 characters (BG 132, RU 166, EN 133); and over 180 characters (BG 105, RU 23, EN 6). Description ellipsis indicators: BG 1, RU 112, EN 73. Suspicious punctuation/empty-feature indicators: BG 8, RU 32, EN 70.
- 32 products have Cyrillic characters in English SEO/name fields; a broader Bulgarian-specific vocabulary heuristic flagged 109 products in RU/EN for manual review. These are screening candidates, not all confirmed mistranslations. 244 products had at least one automated flag.
- Root cause: productSeo generator allowed 180-character descriptions, clipped feature text with ellipsis and appended a fixed suffix; it could leave unfinished sentences and empty feature punctuation. Existing Manager endpoint is missing-only and cannot repair populated values.
- Hardening prepared in branch fix/product-seo-quality-audit: 160-character description target, complete-feature fallback (no mid-sentence clipping), VAT-only fragment removal and skip generation for visibly contaminated RU/EN source names. Added regression tests.
- Full read-only audit: docs/audits/2026-11-14-product-seo-quality-audit.md.
- At the initial audit stage, no Sanity mutation had been performed. The owner subsequently authorized manual correction and publication; see the 2026-11-14 manual remediation entry below.
- Exact PR-head CI on a1fd16ce3c4150b14126bc89d24a4f0db032b1b6 passed: Blog and Studio validation run 43563174822 (lint, 153 utility tests, website build, read-only dry-run, Studio install/build) and D1 validation run 43563174858. PR #260 remains open and unmerged; Production release has not been authorized or performed.

## 2026-11-13 — Manager product SEO safe mode merged and deployed (PR #259)

- PR #259 squash-merged into `main`: merge commit `3c909da0fc235aff2cc19ccdb73a1edba7960670`.
- Exact merge commit checks: GitHub Actions `validate` run `43446693123` passed (lint, website build, Pages Functions syntax and D1 migration validation); Cloudflare Pages check `131958296250` passed.
- Cloudflare Pages Production deployment `4db8a0e1-ff55-4470-9fd5-c179f2993ba7`, URL `https://4db8a0e1.florial.pages.dev`, completed build and deploy successfully for exact merge commit. Production aliases include `https://florial-bg.com` and `https://www.florial-bg.com`.
- Fresh read-only Sanity Production recount after deployment: 275 published products, 193 with missing SEO fields, 1,153 missing fields and 1,322 populated fields to preserve. Per locale: BG H1 193 / Meta Title 1 / Meta Description 1; RU and EN each H1 193 / Meta Title 143 / Meta Description 143. All 275 products have RU and EN names.
- Read-only sample review of the first six published products: products 1, 2, 4 and 5 have only BG H1 missing while their existing BG Meta Title/Description are preserved; RU/EN have all three SEO fields missing. Products 3 and 6 already have all sampled SEO fields populated and are marked preserve-only. No writes were run.
- The actual Manager UI preview endpoint requires an authenticated Owner session. No Owner session was available to this verification, so a click-through in the Manager UI is **not confirmed**. The live Sanity read-only recount and sample inspection independently match the Manager preview implementation and documented baseline.
- No Sanity mutation/publication, D1 change, Cloudflare setting/secret change, Resend or schema change was made. SEO apply remains pending a separate explicit owner instruction after review of the preview samples.
- Cloudflare Pages project configuration still contains legacy variables named `SUPABASE_*` and `VITE_SUPABASE_*` in Preview/Production. They were only observed; no values are reproduced here and nothing was changed. Supabase remains excluded from the Florial runtime architecture. Inventory/removal requires a separate approved change after checking whether any deployed code still references them.
## 2026-11-13 — PR #257: merge и Production release

- PR #257 squash-merged: `1e5344a6faa8053f2020f1f3fbdb03f1200a149e`; branch `feat/google-seo-schema-audit` закрыта merge-ом.
- Exact-head CI: Blog and Studio `43433210752` (#1121), `43433196806` (#1120), D1 validation `43433196666` (#1432) — success on `6a9db96989f065cc930e3e2fa0e1e04f44450bf8`.
- Cloudflare Pages Production deployment `e3408322-80c3-4663-9dcd-48d8feec3e42` / `https://e3408322.florial.pages.dev` — build/deploy success on exact merge commit.
- Live Production smoke, JS disabled: Kumquat HTTP 200, `robots=index, follow`, self-canonical, Product JSON-LD Offer `25.00 EUR`, matching the first sale variant (previous Production baseline: `3 000 EUR`).
- Browser Rendering rate limit prevented further immediate Production smoke requests; Google Search Console recrawl/indexing is not confirmed. No Sanity writes, D1 changes, Cloudflare settings/secrets, Resend or Studio schema changes.
- Detailed audit: `docs/audits/2026-11-13-sitemap-and-structured-data-audit.md`.

- Cloudflare Pages Preview deployment for the implementation commit 766309804eff29ffe36033fe464cb2603bd84a0c completed successfully: deployment 27b617f5-807c-4a43-a264-0bd2e613fc37, https://27b617f5.florial.pages.dev. Documentation-only commits followed; a newer Preview deployment for the current docs head was still queued at the time of checking.
- Mobile visual/browser QA was attempted but could not run because the connected browser service had exhausted its credits. Do not treat the Preview build/deploy as proof of mobile interaction behavior.
## 2026-11-13 — Direct quantity entry and equipment weight in cart (PR #256)

- Replaced the read-only quantity display on product details and cart rows with numeric inputs (type=number, numeric mobile keyboard, minimum 1, integer step). Existing plus/minus controls remain; focusing the number selects it for quick replacement.
- Added the equipment product's existing Sanity weightKg field to the catalogue/detail projections and the persisted cart snapshot.
- The cart now shows total equipment weight below the order/delivery totals in a smaller text style. Plant-only carts do not show weight. In mixed carts, only equipment weight is summed and the label explicitly says equipment. If any equipment item's weight is absent, the cart does not present an incomplete sum and instead indicates that weight is missing for some products.
- Existing saved carts are supported: when the cart opens, missing equipment weights are refreshed by a read-only query to Sanity production; no documents are written.
- Runtime files: src/App.tsx, src/lib/cartStorage.ts, src/lib/routeData/productDetails.ts, src/pages/CartPage.tsx, src/pages/ProductPage.tsx, src/types.ts.
- No Sanity schema/content, D1, Resend, Cloudflare configuration/secrets, routing, Header/menu/Footer or global layout changes.
- PR: https://github.com/omaraandrey-dev/florial/pull/256. GitHub Actions: website lint, tests, build and read-only description migration dry-run passed on PR head 766309804eff29ffe36033fe464cb2603bd84a0c; Studio dependency installation/build was still running at the time of this entry. D1 migration validation run 43427588045 passed. Mobile browser QA and Production deployment are not yet confirmed.

## 2026-11-13 — SEO content published for 42 remaining irrigation categories

- Updated and published 42 existing irrigation category documents in Sanity project `bxvcy0qs`, dataset `production`, including the irrigation catalogue root and every remaining category with product references. Combined with the first 10 primary categories, 52 of 54 category documents now have the full category SEO treatment.
- Added 126 localized BG/RU/EN SEO articles with four visible FAQ pairs each (504 localized FAQ pairs). Each article is Portable Text with 13 blocks; final plain-text lengths are 1,676–2,061 characters.
- Verified all 126 Meta Titles at 70 characters or less, including Несебър / Несебр / Nessebar and Florial; all 126 Meta Descriptions are at most 160 characters. Existing H1 values were retained and verified in all locales. Useful existing category descriptions were retained; generic legacy boilerplate was replaced with concise localized descriptions.
- Two zero-product category documents were intentionally left unchanged: `electromagnetic-valves` (`25a5e3e5-b937-4beb-882c-b6708337c81d`) and `troynik-90-plastmasov-vatreshna-rezba` (`90ab6b0d-7b56-4cf2-946e-129c60ab204f`). No SEO copy was added to these empty pages.
- Pre-write snapshot: `docs/backups/sanity-irrigation-remaining-categories-before-seo-2026-11-13.json` (42 complete published-document snapshots).
- Post-publish read-back confirmed 42/42 documents, 13 Portable Text blocks in every locale, all title/description limits and zero remaining drafts. Comparison with the backup found zero changes to IDs, names, slugs, parent references, images, sort order, `helpBlock` or BG/RU/EN `noIndex` values.
- Sanity beta validation reports six documents with pre-existing undeclared root-level legacy fields `seoTitle` / `seoDescription`; the root category also has legacy `order`. These fields were preserved, not removed. Custom validation callbacks were not run by the beta validator.
- This is a Sanity content-only update. No code/schema, product records, category relationships, Cloudflare, D1, Resend, secrets, DNS, global navigation or Production deployment changed. No FAQPage JSON-LD was added.
- Live initial-HTML/rendered-page inspection and Google recrawl are not independently confirmed; see `docs/audits/2026-11-13-irrigation-remaining-category-seo.md`.

## 2026-11-13 — Category-first related content for irrigation products

- Owner confirmed that the recent irrigation-category content publication completed successfully. This records the owner's confirmation; it is not a separate HTTP/visual or Google-crawler verification.
- Extended the existing plant category-first related-content rule to **all irrigation equipment product categories**, not only the ten primary categories. The product detail query reads the assigned category's `helpBlock.buttonUrl` dynamically, so the behavior also applies to subcategories and future categories without maintaining a hard-coded category list.
- A valid `/services/<slug>` or `/blog/<slug>` category link is resolved and placed first; if the category CTA is empty or invalid, the same default irrigation-installation service used by `CategoryPage` is used. Existing product-specific related services/articles follow in their Sanity order; the same document is not shown twice. Inactive services and unpublished articles remain excluded. The product page retains its existing maximum of four related cards.
- No Sanity documents/schema, product records, Cloudflare configuration, D1, Resend, Header/menu/Footer or global routing were changed. Runtime code and regression tests are included in the associated PR; CI/build and Production deployment status must be recorded against the exact final commit after PR validation.

## 2026-11-13 — SEO content published for 10 primary irrigation categories

- Updated and published 10 existing irrigation category documents in Sanity project `bxvcy0qs`, dataset `production`; all 10 were read back successfully.
- Completed BG/RU/EN H1, Meta Title, Meta Description and short category introductions. Added a separate localized SEO article with four visible FAQ entries to each category: 30 localized articles in total.
- Article text lengths are 1,500–1,948 characters per locale. Each localized SEO article is stored as Portable Text (13 blocks) and is rendered by the existing `CategoryPage` / `RichText` implementation below the product grid. The short category description is displayed above the products.
- All 30 Meta Titles are at most 70 characters; all 30 Meta Descriptions are at most 160 characters. The localized titles use Nessebar/Несебър/Несебр and the Florial brand. Product brand terms are used only where the published category assortment supports them.
- Verified category assortment references at the time of the audit: kits 12, controllers 23, sprinklers 20, nozzles 26, valves 17, valve boxes 7, drip irrigation 22, pipes/fittings/accessories 136, filters/pressure regulators 5, other components 6 (274 category-product references; not a unique-product count).
- Pre-write snapshot: `docs/backups/sanity-irrigation-categories-before-seo-2026-11-13.json` (10 complete published-document snapshots).
- Post-publish comparison against the snapshot confirmed that category IDs, names, slugs, parent references, images, sort order, help blocks, existing legacy SEO fields and all BG/RU/EN `noIndex` values were preserved.
- Four existing category documents (controllers, sprinklers, nozzles and valve boxes) contain root-level legacy `seoTitle` / `seoDescription` fields that are not declared in the currently deployed `category` schema. The Sanity beta validator reports these pre-existing unknown fields; they were preserved, not removed. Publishing succeeded for all 10 documents. Do not clean up these legacy fields without an approved migration and backup.
- FAQ is visible editorial content. No FAQPage JSON-LD or schema changes were added; the category schema and application code were not changed.
- No product documents, category relationships, Cloudflare configuration, D1, Resend or Production deployment were changed. This was a Sanity content-only update.
- Follow-up: inspect initial HTTP HTML and rendered production category pages in BG/RU/EN, then request/observe Google recrawling. Google may continue showing previously indexed metadata until recrawl.

## 2026-11-13 — SEO metadata unified for all 17 plant categories

- Updated and published all 17 existing category documents in Sanity project `bxvcy0qs`, dataset `plants`; no category IDs, slugs, parent references, images, product relationships, category descriptions or SEO body blocks were changed.
- Filled localized `seo.metaTitle` and `seo.metaDescription` for BG, RU and EN: 51 titles and 51 descriptions. Each description is category-specific, begins with a localized sale/for-sale phrase, includes relevant local geography (Nessebar/Несебър, Ravda/Равда and the Southern Black Sea coast where appropriate), and mentions delivery/planting only where relevant.
- Title format follows the agreed local SEO pattern: category name + geographic location + Florial garden-centre brand. The shorter Florial suffix is used when the full centre name would make a title exceed 70 characters. All 51 titles passed the 70-character check.
- Existing H1 values were preserved. Comparison of the exact pre-write backup with the published documents found zero H1 changes across all 17 categories and all three locales. `noIndex` values were not intentionally changed.
- Pre-write backup: `docs/backups/sanity-plant-categories-before-seo-2026-11-13.json` (17 complete published-document snapshots; 358,092 characters).
- Sanity write result: 17/17 document patches successful; 17/17 published. Post-publish GROQ read-back confirmed all 17 documents and all 102 localized meta fields (51 title + 51 description); no missing values or title-length violations.
- No schema, application code, Cloudflare configuration, D1, Resend, product records, individual plant product SEO, or deployment was changed.
- **CI on exact content/docs head `6100fbe1ba79f977700c4a442005b37266f4f4c7`:** Blog and Studio validation run `43406072024` — success (lint, website utility tests, website build, read-only migration dry-run and Studio build); D1 migration validation run `43406071860` — success. No application code changed.
- Live Production HTML/crawler rendering and Google re-crawl are not independently confirmed in this operation. Metadata is confirmed in published Sanity; runtime rendering is governed by the existing category SEO resolver/middleware.

## 2026-11-13 — PR #251 merged and deployed; owner QA pending

- PR #251: https://github.com/omaraandrey-dev/florial/pull/251 — squash-merged.
- Merge commit: `eb8553f73732bc18d8b64cdcf112f8f2d00fd4d4`.
- Cloudflare Pages Production deployment `928ed2ca-fffb-4941-8942-529bf3119c3b` — **success** on the exact merge commit; deployment URL: https://928ed2ca.florial.pages.dev.
- Preview deployment policy remains `all` with branch include `*`; Production branch remains `main`.
- CI passed on final PR head `6170907cc7aefbf0b92cd94641590cd4a1ed46b7`: Blog and Studio runs `43400080140` and `43400000309` — success; D1 migration validation run `43400000333` — success. Documentation-only follow-up commits did not alter implementation code.
- Phase 1 implements server-rendered plant category product fallback and ItemList JSON-LD. Existing React catalogue remains responsible for interactive browsing; equipment-category SSR is deferred to Phase 2.
- **Owner QA remains pending:** check live category pages in BG/RU/EN, product cards, links, prices/availability, layout and browser console.
- **Initial-response QA limitation:** the earlier browser scrape captured the DOM after React startup, not a proven JavaScript-disabled first HTTP response. The documentation does not claim that raw initial HTML was independently inspected.
- No Sanity writes, D1 schema/data changes, Resend changes, Production secrets/bindings/DNS changes, or Header/menu/Footer/global React architecture changes. Cloudflare Preview deployment policy was changed earlier with owner approval.

## 2026-11-13 — Plant category server-rendered catalogue: CI passed, Preview deployed; initial HTML QA pending

- Branch: `feat/plant-category-server-rendering`. Phase 1 targets plant categories only; equipment categories are intentionally deferred until this phase is verified.
- `functions/_middleware.ts` now fetches the published plant category tree, resolves descendant IDs and queries active plant products with `references($categoryIds)`. The first HTML response includes localized product links, available starting-price data, known stock labels and an `ItemList` JSON-LD block.
- The existing React app and live catalogue requests are unchanged. `createRoot` replaces the server fallback after JavaScript starts; this is an initial HTML fallback, not hydration.
- Cache policy: category tree 300 seconds, product query 30 seconds, plant-category HTML 30 seconds with 60-second stale-while-revalidate. A Sanity error returns the existing 503/noindex response; only a successful empty result displays the empty-category message.
- Read-only Sanity validation: published dataset has 17 categories; the same `references($categoryIds)` product-query pattern returned 12 products for `plants-palms` and 50 for the `plants-root` tree. No Sanity writes.
- Added helper module and regression tests for nested categories, localized product links, escaping, empty/error states and ItemList output.
- **CI on exact implementation SHA `0ef46d74d7fd5e48af38c80985a1604e968bbf30`:** Blog and Studio validation run `43396561749` — success; Florial D1 migration validation run `43396561879` — success.
- **Cloudflare Pages:** with owner approval, `preview_deployment_setting` changed from `none` to `all`; include pattern `*`, production branch `main`. Preview deployment `5fc9f0fb-3f3c-4e82-b1a1-8556866f093c` (`https://5fc9f0fb.florial.pages.dev`) completed all stages successfully on PR documentation head `73c2132f4ac69546c26697d48b33a156991460d3`.
- **Initial HTML QA remains unconfirmed:** the available page scrape returned the client-rendered DOM after React startup, not the original HTTP response. Absence of the fallback marker in that DOM does not prove it was absent from the first response. A JavaScript-disabled/raw-response capture is still required for BG/RU/EN.
- Production D1 binding `DB` remains configured; Preview has no D1 binding. Legacy Supabase-named environment keys remain in Cloudflare configuration: Preview has `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`; Production has those two plus `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY`. Only key names were inspected; values were not read. Their current runtime usage was not re-audited in this task. These residual keys are not evidence that Supabase is part of the active Florial architecture; do not remove them without a separate code-usage audit and owner approval. Manager/orders/database checks are out of scope in Preview. Preview URLs are public unless access controls are configured.
- Production remains on `main` commit `0df7a52bb2a923f71096179c3837141382446554`; deployment `5c52db09-707f-47a7-a4c7-1ffea0300130` succeeded on that exact commit. PR #251 is not merged/deployed.
- No Sanity documents/schema/assets, D1, Resend, DNS, routing, Header/menu/Footer or global React architecture were changed. Cloudflare Preview deployment policy was changed as described; Production configuration and secrets were not changed.
- Details: `docs/audits/2026-11-13-plant-category-server-rendering.md`.

## 2026-11-13 — Production hotfix prepared: App render crash after PR #249

- Incident source identified in `src/App.tsx`: the SEO `useEffect` dependency array referenced `currentService` before the later `const currentService` declaration. This triggers a JavaScript temporal-dead-zone `ReferenceError` during the initial `App` render, leaving `#root` empty on all normal storefront routes.
- Cloudflare Pages deployment `467d9866-0d04-4ef1-b265-3f84b6533950` built and uploaded successfully, but the build did not execute the browser runtime; deployment success was not sufficient to detect this client-side exception.
- Hotfix branch `hotfix/app-current-service-initialization` moves the derived `currentService` declaration above the first effect that reads it and adds a regression test asserting declaration order.
- Production rollback/hotfix release has not been performed. Awaiting CI and explicit authorization to publish the corrective release.
- No Sanity, D1, Resend or Cloudflare configuration/data changes.

## 2026-11-13 — PR #249 объединён и опубликован: service and blog route loading optimization

- PR #249: https://github.com/omaraandrey-dev/florial/pull/249; squash merge commit `d4b19a59775cb6370ed28a3d90dd4ef36760db9f`. Branch `perf/optimize-services-and-blog-pages`.
- `src/App.tsx`: full service directory and role-photo data are requested only on `/services`; Header retains a compact service query with navigation fields and only the image URLs/alt text needed by homepage service cards and About-page service images. `HomePage` and `AboutPage` reuse this compact data, so they do not depend on the `/services` full-list loader. A service detail route fetches one service document directly by slug rather than waiting for the full service list.
- Homepage plant cards now select `plants-solitaires` (Солитерни и едроразмерни растения) instead of `plants-citrus`; both the homepage-only Sanity query and render selection use the same category ID.
- Added regression coverage for the homepage category selection and preservation of compact service image data on `/` and `/about`.
- `src/lib/routeData/serviceDetails.ts`: localized BG/RU/EN service projection and short in-memory cache. The service page's existing lead form, related content, SEO fields and content structure are retained in the query.
- Service listing images use responsive Sanity URLs; only the first role image and the service hero/first intro image are prioritized. Other gallery and card images remain lazy.
- `src/lib/blog.ts`: blog cards project only the active locale; article details project only the active locale and the Portable Text fields used by `BlogContent`. Article content renders as soon as its own document arrives; related articles are fetched separately and limited to three.
- Header, homepage BlogSection and BlogPage use the active language for blog card data. In-memory list/detail/related caches are language-aware.
- Added `tests/content-route-performance.test.mjs` for route-specific service loading, localized queries, responsive service images and blog article loading order.
- **CI on final PR head `91bc8abd042f6624dc531081bbde077d254d76cc`:** Blog and Studio validation run `43389185896` — success (lint, tests, website build, Pages Functions syntax/dry-run, Studio build); D1 migration validation run `43389169540` — success.
- Cloudflare Pages Production deployment `467d9866-0d04-4ef1-b265-3f84b6533950` — `success` на точном merge commit `d4b19a59775cb6370ed28a3d90dd4ef36760db9f`; URL `https://467d9866.florial.pages.dev`; production aliases `https://florial-bg.com` и `https://www.florial-bg.com`.
- **Not yet verified:** browser Network/functional QA and repeat Lighthouse mobile/desktop. No performance gain or transfer-size reduction is claimed before measurement.
- Studio dependency installation reported 23 npm audit findings (13 moderate, 9 high, 1 critical); exact affected packages were not inspected or changed in this PR.
- No Sanity documents/schema/assets, D1, Resend, Cloudflare settings/secrets, URL/routing policy or SEO policy were changed intentionally. Header menu structure and Footer design were not changed.

## 2026-11-13 — PR #248 объединён и опубликован: category-specific Sanity catalogue loading

- PR #248: https://github.com/omaraandrey-dev/florial/pull/248; squash merge commit `fe3e528320b88eebe3331e288bbf45591df64482`.
- Cloudflare Pages Production deployment `db437e51-7794-4bcd-93d0-e2ca004d59f7` завершился успешно на точном merge commit `fe3e528320b88eebe3331e288bbf45591df64482`; URL: `https://db437e51.florial.pages.dev`; aliases: `https://florial-bg.com`, `https://www.florial-bg.com`.
- CI на точном PR head `d70ec7936a8d58c8f16550688536bd0f918a4089`: Blog and Studio validation runs `43379996722` и `43380019954` — success; D1 migration validation run `43379996726` — success.
- `src/App.tsx`: plant category routes загружают только dataset `plants`; irrigation/equipment category routes — только `production`. Каталоги кэшируются независимо; при переходе в другое направление загружается недостающий набор. Прямой product detail route сохраняет загрузку обоих индексов, поскольку slug не определяет dataset.
- GROQ projections, live Sanity clients, цены/остатки, фильтры, сортировка, корзина и search loader не менялись. Sanity documents/schema/assets, D1, Resend, Cloudflare settings/secrets, SEO, Header/menu/Footer и routing не менялись.
- Изменены 5 файлов: `src/App.tsx`, `CHANGELOG.md`, `docs/TECHNICAL_PASSPORT.md`, `docs/ROADMAP_PERFORMANCE_OPTIMIZATION.md`, `docs/AI/OPEN_QUESTIONS.md`.
- **Остаётся browser QA:** Network для прямых plant/equipment category routes и SPA переходов; проверить product detail, search/cart и BG/RU/EN. На `/category/maslini` необходимо подтвердить отсутствие именно полного equipment product-index query; небольшие необходимые `production` запросы для категорий/услуг могут оставаться.
- Экономия transfer bytes, изменение critical request chain и Lighthouse LCP/Speed Index пока **НЕ ИЗМЕРЕНЫ**. Homepage Lighthouse 08:18 (FCP/LCP 0.9 s) не является измерением данной оптимизации категории.

## 2026-11-13 — PR #247 объединён и опубликован: responsive images каталога растений

- PR #247: https://github.com/omaraandrey-dev/florial/pull/247; squash merge commit `5801d390a468952563f8f339b233d15774ca74d9`.
- Cloudflare Pages Production deployment `579f4c88-fc98-4357-ab61-21c57f7fed23` завершился успешно на точном merge commit `5801d390a468952563f8f339b233d15774ca74d9`; URL: `https://579f4c88.florial.pages.dev`; production aliases: `https://florial-bg.com`, `https://www.florial-bg.com`.
- CI на точном PR head `c94f0c5ba481a7d1a386b242629d6c376b82822c`: Blog and Studio validation run `43376289807` — success; D1 migration validation run `43376289788` — success.
- В `functions/_middleware.ts` для category HTML fallback больше не вставляется обычный raw `<img src>` внутрь `#root`. Изображение остаётся в Open Graph metadata; desktop hero продолжает отображаться React-компонентом с responsive source начиная с 1024 px.
- `src/lib/sanityImage.ts` поддерживает необязательное качество изображения; default 75 сохранён. `src/pages/CategoryPage.tsx`: sizes соответствуют сетке 2/2/3/4 колонки, качество карточек 65, desktop hero — quality 70 и source-size cap 408 px; eager только первые две карточки, остальные lazy.
- Изменены: `functions/_middleware.ts`, `src/lib/sanityImage.ts`, `src/pages/CategoryPage.tsx`, `CHANGELOG.md`, `docs/AI/OPEN_QUESTIONS.md`, `docs/ROADMAP_PERFORMANCE_OPTIMIZATION.md`, `docs/TECHNICAL_PASSPORT.md`.
- Sanity documents/schema/assets, D1 schema/data, Cloudflare settings/secrets, SEO metadata, Header, Footer и routing не менялись.
- Lighthouse baseline mobile владельца от 13.11.2026 07:35 GMT+2: Performance 84, FCP 0.9 s, LCP 4.5 s, TBT 0 ms, CLS 0.001, Speed Index 2.4 s. Повторный Lighthouse, Network capture (mobile/desktop), currentSrc/transfer-size comparison и визуальная QA после merge ещё не выполнены. Фактическая экономия трафика и изменение LCP НЕ ПОДТВЕРЖДЕНЫ; merge и успешный deployment сами по себе этого не доказывают.



- В functions/_middleware.ts для type === 'category' исключено изображение из HTML-fallback внутри #root. До этого серверный fallback вставлял обычный <img src="..."> с оригинальным Sanity URL; браузер мог скачать его ещё до запуска React, даже когда CSS скрывал desktop-only category hero на мобильном экране.
- Изображение категории продолжает передаваться в og:image/metadata и остаётся доступным для preview; React-страница сохраняет desktop hero через responsive <picture> начиная с 1024 px. Мобильная версия не должна запрашивать скрытый fallback image.
- В src/lib/sanityImage.ts добавлен необязательный параметр качества (по умолчанию 75, поведение существующих вызовов сохранено).
- В src/pages/CategoryPage.tsx карточки каталога получили sizes, рассчитанные по фактической сетке: 2 колонки mobile, 2 tablet, 3 large, 4 xl; качество Sanity CDN для карточек установлено 65. Для desktop category hero задан responsive sizes с ограничением 408 px и quality 70.
- Первые две карточки остаются eager, остальные переводятся на lazy (ранее первые четыре загружались eager).
- Sanity documents/schema, D1, Cloudflare settings/secrets, Header, Footer, routing, SEO metadata и image assets не менялись.
- Baseline Lighthouse mobile от владельца (13.11.2026 07:35 GMT+2): Performance 84, FCP 0.9 s, LCP 4.5 s, TBT 0 ms, CLS 0.001, Speed Index 2.4 s. Это baseline перед данным PR.
- Не подтверждено до merge и нового замера: фактическое отсутствие запроса fallback image на mobile, выбранные srcset candidates на mobile/desktop, transfer savings и новое значение LCP. Требуются CI и повторный Lighthouse mobile/desktop.

## 2026-11-13 — PR #246 объединён и опубликован: стабильное состояние загрузки каталога категорий

- PR #246: https://github.com/omaraandrey-dev/florial/pull/246; squash merge commit `3f2099e6ac2c11c2461c4c14618128c618a8d413`.
- Cloudflare Pages Production deployment `6208bca0-23a6-48b0-a84b-b1861bac9523` завершился успешно; опубликован точный merge commit `3f2099e6ac2c11c2461c4c14618128c618a8d413`. Production URL: `https://6208bca0.florial.pages.dev`; aliases: `https://florial-bg.com`, `https://www.florial-bg.com`.
- CI на точном PR head `2e0fa03a288944ce193fa925d0b1c43a8f1a8490`: Blog and Studio validation run `43370628228` — success; D1 migration validation run `43370628255` — success.
- В `src/App.tsx` добавлено специальное состояние загрузки для маршрутов категорий: резервируется высота не менее одного viewport после Header, показывается skeleton структуры каталога вместо короткой текстовой заглушки. Это должно удерживать Footer ниже первого экрана, пока загружаются каталог и модуль CategoryPage.
- Тот же skeleton используется как route-specific React.Suspense fallback, чтобы не было промежуточной общей заглушки перед skeleton каталога.
- Header, основное меню, Footer, CategoryPage layout после загрузки, маршрутизация, Sanity queries/schema/documents, D1, Cloudflare settings и изображения не менялись.
- Проверено по исходникам: `index.html` скрывает `.category-page-hero-image` ниже 1024 px; изображения подкатегорий в `CategoryPage.tsx` показываются в контейнерах 48×48 px на mobile и 56×56 px на desktop с `object-cover`.
- Исходный Lighthouse report владельца (13.11.2026, mobile): Performance 61, FCP 0.9 s, LCP 4.507 s, TBT 10 ms, CLS 0.693, Speed Index 1.4 s. Это исходная точка для повторного замера, не результат исправления.
- **Не измерено:** фактическое уменьшение CLS/LCP; требуется CI, визуальная browser QA на mobile/desktop и повторный Lighthouse. Не считать CLS причиной только Footer без анализа layout-shift entries.

## 2026-11-13 — PR #244 опубликован в Production и функционально проверен владельцем

- PR #244: https://github.com/omaraandrey-dev/florial/pull/244; squash merge commit: `c97255f4fc843714f0a453727a77f22b75fdf0f7`.
- Cloudflare Pages Production deployment: `cc421986-4aa0-49e3-85db-33d78d8546ce`; URL `https://cc421986.florial.pages.dev`; deployment trigger — GitHub push в `main`, точный commit совпадает с merge commit. Build и deploy stages завершились `success`. Production aliases: `https://florial-bg.com`, `https://www.florial-bg.com`.
- CI на PR code snapshot: Blog and Studio validation run `43359151357` — success; D1 migration validation run `43359151359` — success. Включены lint/tests/website build, Pages Functions syntax, migration dry-run и Sanity Studio build.
- Владелец вручную проверил в браузере обе стороны переключения языков, категории, товары, корзину, поиск и переводы; сообщил, что всё работает корректно. Это зафиксировано как owner-reported browser QA, а не как независимый автоматизированный browser test.
- Реализация: болгарский словарь остаётся в initial entry; RU/EN словари загружаются динамическими locale chunks. Product detail, search, service detail и category detail data loaders вынесены в отдельные динамические модули. Существующие URL `?lang=`, localStorage, `document.documentElement.lang`, Sanity translations, fallback и cancellation semantics сохранены.
- Build artifact comparison: initial entry до — 398.12 kB raw / 108.66 kB gzip; после — 336.08 kB raw / 97.95 kB gzip. Снижение — 62.04 kB raw (≈15.6%) и 10.71 kB gzip (≈9.9%). Это размер build artifact, не замер пользовательского LCP или Core Web Vitals.
- В Production deployment manifest присутствуют отдельные chunks `ru`, `en`, `productDetails`, `search`, `serviceDetails`, `categoryDetails`; это подтверждает публикацию разделённых модулей.
- Sanity schema/documents, D1 schema/data, Resend, Cloudflare settings/secrets, Header/menu/Footer и глобальная маршрутизация не менялись.
- **Остаётся для performance measurement:** браузерный Network waterfall и повторный Lighthouse (mobile/desktop). Не заявлять, что Lighthouse unused-JS estimate «32 KiB» устранён, или что LCP/field metrics улучшились, пока нет новых измерений.

## 2026-11-13 — Начальный JavaScript: разделены языковые словари и route-data loaders (PR #244)

- Исторический статус на момент первоначальной записи до merge: PR оставался Draft. Актуальный статус merge и Production deployment указан в записи выше.
- Кодовый snapshot: `1c36472e52cbc0f7219f7827a5452b10581a317b`.
- `src/lib/i18n.tsx` оставляет болгарский словарь в initial bundle; RU и EN загружаются динамическими locale chunks. Отдельно разделены UI translations, known content translations и known category translations. Сохранены URL `?lang=`, localStorage, `document.documentElement.lang`, Sanity translations и fallback на исходный текст. При загрузке другой локали страница не рендерится с неверным языком.
- Route-specific запросы вынесены в динамические модули: `src/lib/routeData/productDetails.ts`, `search.ts`, `serviceDetails.ts`, `categoryDetails.ts`. App импортирует их только при открытии соответствующего маршрута. GROQ projections, Sanity clients, result handling и fallback сохранены; loaders принимают cancellation callback.
- Сравнение Vite build artifacts в одном workflow. Baseline PR #242 head `a7270d4b931009dba4fd27c35a99b5375dbcca3e` имеет те же blob SHA для `src/App.tsx`, `src/lib/i18n.tsx`, `package.json` и `vite.config.ts`, что и исходный main `3e3168997ff40ba532d1be451f3432a2f54771f0`. До изменений: `index-Ms-oKrTF.js` — 398.12 kB raw / 108.66 kB gzip. На PR head `1c36472`: `index-H36PXtsT.js` — 336.08 kB raw / 97.95 kB gzip. Initial entry уменьшен на 62.04 kB raw и 10.71 kB gzip (примерно 15.6% и 9.9% соответственно).
- Отдельные chunks в build: EN 23.98 kB, RU 33.16 kB, product details 8.64 kB, search 3.40 kB, service details 2.58 kB, category details 1.39 kB (raw). Они не входят в начальный entry, а подключаются по динамическому импорту.
- Final PR-head validation on documentation head `0bdc3f72272d04a13bff4dfc0498b23364d99ac4`: Blog and Studio run `43358984471` — success; D1 migration validation run `43358984398` — success. Code snapshot tested: `1c36472e52cbc0f7219f7827a5452b10581a317b`.
- **Не подтверждено:** browser regression BG/RU/EN, переключение языков, direct URLs/SPA navigation, Network waterfall и повторный Lighthouse. Build artifact reduction не является доказательством изменения LCP/field performance и не подтверждает автоматически оценку Lighthouse «32 KiB unused JS».
- Затронуты только frontend source и документация. Sanity, Cloudflare settings/secrets, D1 schema/data, Resend, Header/menu/Footer layout и Production не изменялись.

## 2026-11-13 — Подготовлен SEO-текст категории хвойных растений (черновик Sanity)

- Категория: dataset `plants`, document ID `plants-conifers`, slug `igol_listni`.
- Перед записью сохранён read-only backup опубликованной и существовавшей черновой версии: `docs/backups/sanity/2026-11-13-plants-conifers-before-seo-content.json` (backup commit `b59d1957c44a31edb17a8794575043770f779f51`).
- Подготовлены BG/RU/EN версии статьи в Portable Text для полей `seoContent`, `translations.ru.seoContent`, `translations.en.seoContent`. Это именно SEO-контент под карточками товаров, не короткое поле `description`.
- Сохранены существующие ID, slug, описания, SEO metadata, изображения, helpBlock и остальные поля. Обновлён только draft `drafts.plants-conifers`; опубликованный документ не изменён и публикация не выполнялась.
- Read-back после записи подтвердил три массива Portable Text: по 25 блоков на язык. Schema validation вернула `valid`; проверка неполная (`complete=false`), поскольку beta validator не запускает custom validation callbacks. Требуется ручной просмотр в Sanity Studio.
- Редакционные уточнения: RHS hardiness H7/H5 приведены к точным диапазонам; подчёркнуто, что RHS — ориентир, а не гарантия для участка в Болгарии; оговорена видо-/сортовая разница по обрезке. Проверенные источники: RHS hardiness scale, RHS profiles for Abies nordmanniana / Picea abies / Cupressus sempervirens / Thuja occidentalis 'Brabant', RHS conifer pruning guide, UC IPM cypress canker.
- Код, schema, frontend, Cloudflare, D1, Resend и Production deployment не менялись. Остаётся: владелец проверяет визуальный вывод BG/RU/EN в Studio; публикация — только после отдельного подтверждения.

## 2026-11-12 — Homepage hero Sanity photo library: merged and deployed (PR #242)

- PR #242 merged squash into `main`; merge commit `16bd410ad4b246f4d20594823ea5fe7be2f20bdd`.
- Sanity Production photo document `ec5582be-f4bd-4e3c-9dd7-b5d8e4b31fd1` (`florial-homepage-hero-background`) is active and points to compressed asset `image-460eba3d596671187e5a382f4449ed09fcf78bfc-1518x957-png`, 1518×957, 1,015,107 bytes. Prior asset was 2,704,931 bytes; Sanity metadata indicates ~62.5% lower stored file size.
- Homepage first-render fallback in `src/pages/HomePage.tsx` uses the exact same compressed CDN URL as the Sanity record. App resolves the photo record only on homepage route. No intentional old-to-new image source swap on first load.
- Exact PR head `a7270d4b931009dba4fd27c35a99b5375dbcca3e` CI: Blog and Studio validation run `43271610071` — success (lint, utility tests, website build, migration syntax/dry-run, Studio dependency install and Studio build); D1 validation run `43271609865` — success.
- Cloudflare Pages Production deployment `4f4dc307-3f6d-416b-b411-4bceccbc3661` deployed exact merge commit `16bd410ad4b246f4d20594823ea5fe7be2f20bdd`; queued, initialize, clone_repo, build and deploy all succeeded. Deployment aliases include `https://florial-bg.com` and `https://www.florial-bg.com`.
- No Header/menu/Footer/CSS/layout changes; no Sanity schema change, no D1/Resend/Cloudflare settings change. Previous original image asset was retained.
- Remaining: owner visual check on mobile/desktop and repeat Lighthouse + Network waterfall to confirm the browser fetches the compressed asset and measure actual LCP/transfer bytes. File size reduction is confirmed from Sanity metadata; browser performance improvement is not yet measured.

## 2026-11-12 — Homepage hero compressed asset linked from Sanity photo library

- Sanity Production photo document `ec5582be-f4bd-4e3c-9dd7-b5d8e4b31fd1` (`florial-homepage-hero-background`) is active and now references compressed asset `image-460eba3d596671187e5a382f4449ed09fcf78bfc-1518x957-png`.
- Live Sanity read-back confirms URL `https://cdn.sanity.io/images/bxvcy0qs/production/460eba3d596671187e5a382f4449ed09fcf78bfc-1518x957.png`, dimensions 1518×957 and file size 1,015,107 bytes. Previous asset size was 2,704,931 bytes; the new asset is approximately 62.5% smaller. This is based on Sanity asset metadata, not a browser transfer measurement.
- Homepage first-render fallback in `src/pages/HomePage.tsx` was updated to the exact compressed asset URL. The homepage-only Sanity query resolves to the same asset URL, avoiding an intentional initial old-image → compressed-image source swap.
- The original asset and its prior photo reference were not deleted. The photo record continues to be managed from Sanity Studio.
- Header, menu, Footer, other routes, visual layout, CSS and responsive image helper were not changed. PR #242 CI must pass on the updated exact head SHA before merge; Production deployment and browser/Lighthouse QA remain pending.

## 2026-11-12 — Header, homepage и каталог загружаются независимо (PR #240)

- Ветка `perf/header-homepage-data-decoupling-2026-11-12`, PR #240: https://github.com/omaraandrey-dev/florial/pull/240; последний кодовый commit `8953f913be649f62af34d7123b15c6373c68171a`; последующие commits в PR содержат только документационные уточнения.
- Header получает отдельные компактные запросы меню оборудования, всех категорий растений, списка услуг и логотипа. Эти запросы не входят в page-data/product loading и не являются условием отображения содержимого других страниц. Вёрстка, CSS, Header menu и поведение не менялись.
- Для главной страницы отдельный Sanity query загружает только шесть карточек растений в заданном порядке: `plants-root`, `plants-palms`, `plants-olives`, `plants-trees-shrubs`, `plants-citrus`, `plants-flowers`. Полный список категорий остаётся доступен для каталожной навигации; все категории растений сохраняются в меню Header.
- Полный индекс товаров запрашивается только при активном маршруте категории или товара. Поиск использует собственные поисковые запросы. Главная, услуги, About, блог, контакты и корзина не запускают полный каталог.
- Фильтр видимых категорий больше не скачивает товары: GROQ возвращает `productCount` для категорий, клиент добавляет предков категорий с товарами. Сохранена прежняя логика direct category + multi-category references. Read-only GROQ проверен в Sanity Production (54 категории) и Plants (17 категорий); оба запроса успешно вернули счётчики.
- Загрузка категорий, услуг и каталога разделена. Страницы услуг не ожидают каталог; категории и товары ожидают только собственные необходимые данные. Поиск не ждёт глобальный product index.
- Изменены: `src/App.tsx`, `src/pages/HomePage.tsx`, `src/types.ts`, документация. Sanity documents/schema, Cloudflare settings/secrets, D1, Resend и Production не изменялись.
- **CI для branch snapshot с кодовым commit `8953f913be649f62af34d7123b15c6373c68171a` (workflow runs на последующем документационном commit `e067660f1896fbce3cb575541434a362ba37c740`): Blog and Studio validation run `43261832983` — success (website lint, utility tests, website build, migration syntax/dry-run, Sanity Studio build); D1 validation run `43261833064` — success (lint, website build, Pages Functions syntax и обе migration validations). Это подтверждает lint/tests/build и миграционные проверки, но не браузерную route regression.
- **Остаётся до merge:** browser/visual QA desktop и mobile для BG/RU/EN и прямых URL главной, шести plant categories, equipment category, product detail, search, services list/detail, About, Blog/list/article, contacts и cart. В Network подтвердить, что homepage и нетоварные страницы не запрашивают полный catalogue index, а Header не блокирует рендер страниц. Lighthouse и Network waterfall before/after ещё не измерены; performance gain не заявляется. Production deployment не запускался.

## 2026-11-12 — Header logo: responsive Sanity CDN delivery (PR #239 closed)

- По согласованию владельца обновлён только способ доставки логотипа в `src/components/Header.tsx`: используется существующий `getSanityImageProps` из `src/lib/sanityImage.ts`, который формирует Sanity CDN URL с `auto=format`, `q=75` и адаптивным `srcset`.
- `sizes` соответствует существующим breakpoint-размерам логотипа: 80 px mobile, 156 px small/tablet, 200 px desktop. Предпочтительный fallback source width — 480 px; браузер выбирает кандидат из srcset с учётом DPR и viewport.
- CSS-классы, высоты/максимальные ширины, расположение, Header grid, поиск, меню, корзина, навигация и fallback для не-Sanity URL не менялись. Для Sanity URL intrinsic width/height берутся из asset URL helper-а, чтобы сохранить реальное соотношение сторон; для остальных URL остаются SiteSettings dimensions.
- Изменён только `src/components/Header.tsx`; Sanity assets/data, schema, Cloudflare settings и Production не затрагивались.
- PR #239 закрыт; responsive logo implementation подтверждена в текущем `main` commit `c80d3f491d399c4df3ddc2662e3157fce7b953f4`. Текущий PR #240 проходит lint/build на базе этого кода. **Остаётся не подтверждено:** фактически выбранный браузером srcset candidate/transfer size, desktop/tablet/mobile visual QA и Lighthouse before/after. Не заявлять измеренное ускорение до сетевого замера.

## 2026-11-12 — Исправлено WWW → non-WWW перенаправление в Cloudflare Production

- По разрешению владельца исправлено живое Cloudflare Redirect Rule `WWW to non-WWW`: условие заменено с некорректного сравнения `http.request.full_uri` на `(http.host eq "www.florial-bg.com")`.
- Production ruleset version 5; HTTP 301 на `https://florial-bg.com` с сохранением исходного пути и query string. Target expression и `preserve_query_string=true` сохранены; правило включено.
- Cloudflare API dry-run и последующий Production PUT прошли успешно; повторный GET подтвердил сохранённую конфигурацию.
- Cloudflare Request Tracer: `https://www.florial-bg.com/services` → simulated 301; www homepage с тестовым query → simulated 301; apex `https://florial-bg.com/services` → simulated 200.
- Код и Pages deployment, DNS, Pages domains/settings/secrets, Sanity, D1 и Resend не менялись.
- **Дополнительная проверка владельцем через обычный браузер 12.11.2026:** при открытии адреса с `www.florial-bg.com` браузер автоматически перенаправляет на `florial-bg.com` без `www`; владелец подтвердил успешный результат на реальных запросах. Практическое перенаправление www → non-www подтверждено пользователем.
- Google Search Console не проверен. Фактический Google-selected canonical и полнота индексации остаются НЕ ПОДТВЕРЖДЁННЫМИ; URL Inspection для www/apex главной страницы и `/services` остаётся отдельной SEO-проверкой. Детали: `docs/audits/2026-11-12-www-canonical-redirect.md`.

## 2026-11-12 — Блог: улучшено качество трёх изображений и исправлены ALT

- В Sanity Production обновлены три низкоразмерных изображения оригиналами из Wix DROP: схема полива 266×246 → 925×855; фотография сада с работающим дождевателем 147×147 → 2048×2048; эскиз ландшафтного проекта 179×131 → 640×468. Для каждого затронутого документа перед записью сохранён полный backup.
- В шести опубликованных статьях исправлены BG ALT после визуальной сверки оригиналов: схема полива и дорожек; полив рулонного газона; маслиновое дерево; труба системы мъглуване; логотип Rain Bird; кипарис Тотем.
- В Wix Media Manager подтверждены исходные файлы и метаданные: эскизный план 25 372 байта; фото газона с дождевателем 1 229 636 байт; GIF RainBirdLogo.gif 3 116 байт. GIF оставлен без замены: это логотип Rain Bird, визуально подтверждён.
- Повторный анализ 22 документов blogPost нашёл 12 точных совпадений cover asset с изображениями в body. Автоматическое удаление не выполнялось: повтор может быть частью авторского расположения иллюстрации. Отдельно один cover asset 1000×638 используется в двух статьях о ландшафтном проектировании и повторяется внутри обеих; нужна редакционная оценка.
- Sanity post-publish read-back подтвердил новые asset references, размеры и ALT; drafts по обновлённым документам отсутствуют. Schema beta validation: valid, но complete=false из-за неисполняемых custom callbacks.
- Веб-просмотр florial-bg.com и CDN через доступный viewer недоступен, поэтому live visual QA страниц не подтверждена. Код/schema не менялись, Cloudflare Pages deployment не запускался. PR #235 остаётся Draft до визуальной проверки владельцем.

Backups:
- docs/backups/2026-11-12-blog-small-images-before-write.json
- docs/backups/2026-11-12-blog-alt-before-write.json
- docs/backups/2026-11-12-blog-sketch-before-write.json

## 2026-11-12 — Блог: шесть изображений восстановлены из Wix DROP в Sanity Production

- Через подключённый Wix Media Manager сайта DROP найдены и визуально сверены все шесть исходных файлов; каждый файл в Wix имел состояние `OK` и `READY`. Оригиналы скачаны напрямую из Wix CDN и загружены в Sanity `bxvcy0qs/production`.
- Созданы Sanity image assets: рулонная трава 720×1169 (`58cbaf809dfa5883067ea788477c891fdcef51ff`), коллаж «от проекта до посадки» 1564×1564 (`d3fd144b938c3e9c67c3883d1d683c85cada39d0`), этапы проекта 1564×1564 (`0bb24a4f41c62ab97d270ce660227f1ad4796243`), рулоны газона 600×800 (`fab83fa1629a16e4c55e24e71cf63ca7b97a4a32`), кипарис Тотем 1384×3000 (`b8578d79532be0b53646b767084e31d39abbff10`), юкка рострата 3000×2250 (`44077349f1be666c383d730d4b920d5cf9098127`).
- В четырёх опубликованных `blogPost` заменены шесть Markdown-подобных блоков с Wix-ссылками на настоящие Portable Text `image` blocks; добавлены описательные ALT BG/EN/RU и подписи. Публикация выполнена с revision guards.
- До записи сохранены четыре полных текущих документа (все локали и Portable Text): `docs/backups/2026-11-12-blog-images-before-write.json` (260 475 байт).
- Post-publish read-back: 4/4 документа опубликованы, 0 соответствующих drafts; все шесть блоков содержат Sanity asset references и URL, все четыре документа прошли beta validation как `valid` (но `complete=false`, custom callbacks не выполняются); в целевых BG Portable Text блоках Wix CDN-ссылок больше нет.
- В `maslina-sredizemnomorie` три исходных изображения (газон, кипарис, юкка) не относятся непосредственно к оливе. Они сохранены и восстановлены в прежнем порядке/месте, чтобы не удалять контент без отдельного решения владельца; нужна редакционная оценка, оставить ли их в этой статье или перенести.
- Проверено по коду `main`: `src/components/BlogContent.tsx` уже отображает Sanity Portable Text image blocks с ALT и caption; изменения frontend и schema не требовались. Cloudflare Pages deployment не запускался и не нужен для этих content-only изменений. Независимая HTTP-проверка Sanity CDN через Wix proxy не удалась: proxy возвращает 403 на `cdn.sanity.io`; доступность подтверждена метаданными Sanity assets/read-back, но не отдельным внешним HTTP smoke.
- PR #235 остаётся Draft; main не изменялся. Подробности и точные source IDs: `docs/audits/2026-11-12-blog-seo-images.md`.

## 2026-11-12 — SEO-метаданные 14 статей блога опубликованы в Sanity

- В Sanity Production (`bxvcy0qs/production`) опубликованы 14 ранее подготовленных `blogPost`: 42 языковые версии BG/RU/EN и 126 значений `shortDescription`, `seoTitle`, `seoDescription`.
- Перед исходной записью сохранён полный snapshot 14 опубликованных документов (все поля и Portable Text): `docs/backups/2026-11-12-blog-seo-before-draft-write.json`. Публикация выполнена с revision guards; после публикации read-back подтвердил 14/14 документов и 0 оставшихся drafts.
- Перед публикацией дополнительно отредактированы болгарские тексты четырёх статей: формулировки о цене автоматического полива, кипарисе Тотем, рулонном тревном чиме и системе мъглуване. Всего уточнено 9 BG SEO/анонсных значений.
- Schema validation: 14/14 `valid`, но `complete=false` — beta validator не выполняет custom validation callbacks. Отдельный read-only запрос проверил уникальность slug всех 22 документов `blogPost`; дубликатов не обнаружено.
- Обложки, body, ALT, галереи, ссылки и Sanity schema не менялись. Открыты image follow-up: шесть старых Wix URL, четыре ALT-кандидата, повторные обложки в body и три изображения малого разрешения. Оригиналы не подменялись без визуальной проверки.
- Frontend, GitHub main, Cloudflare Pages и Production deployment не менялись; публикация контента выполнена непосредственно в Sanity. PR #235 остаётся draft до завершения отдельной проверки изображений.

## 2026-11-12 — SEO-поля блога записаны в Sanity drafts; опубликованные версии не изменены (PR #235 draft)

- Владелец одобрил запись предложенных SEO-полей в черновики. Перед записью из Sanity `bxvcy0qs/production` (perspective `published`) считаны и сохранены полные документы всех 14 опубликованных `blogPost`, включая переводы и Portable Text: `docs/backups/2026-11-12-blog-seo-before-draft-write.json` (14 документов, 790 174 байта JSON).
- Созданы 14 draft documents. Записаны только `translations.bg/ru/en.shortDescription`, `seoTitle`, `seoDescription`: 126 значений. Для каждого документа использован revision guard по опубликованному `_rev`.
- Повторное read-back: 14 drafts, 126/126 полей заполнены; сравнение с backup подтвердило, что все 126 соответствующих SEO-полей published документов остались неизменными. Schema validator сообщил 14/14 `valid`, но `complete=false`: custom validation callbacks не выполнялись, нужна финальная проверка в Studio.
- ALT, Portable Text body, cover, gallery, schema и опубликованные документы не менялись. Никакой Sanity publish не выполнялся.
- Image follow-up остаётся заблокированным до визуальной проверки: Firecrawl credits exhausted; прямой просмотр Sanity CDN через доступный web viewer недоступен. Шесть старых Wix image href и четыре ALT-кандидата не изменялись; содержимое и HTTP-доступность оригиналов НЕ ПОДТВЕРЖДЕНЫ. Не подменять изображения случайными assets.
- PR #235 остаётся draft, не merged. Документация и backup находятся в ветке `docs/blog-seo-image-audit-2026-11-12`. Production frontend/Cloudflare deployment не затрагивались.

## 2026-11-12 — Блог: этап 2, featured-публикация и счётчики тем (PR #233 merged; Production deployment выполняется)

- В отдельной ветке `feat/blog-featured-landing-stage2` первая статья в текущем списке (или выбранной теме) отображается как широкая featured-карточка; выбор динамический по существующей сортировке даты, без нового editorial-поля.
- Featured-изображение загружается eager/high priority, остальные карточки остаются lazy; на кнопках тем показано количество публикаций.
- Изменён только `src/pages/BlogPage.tsx`; Sanity schema/documents, services, Header/menu/Footer, маршруты и backend не менялись.
- Сейчас в Sanity Production опубликовано 14 blogPost. Pagination не добавлялась: текущий объём не оправдывает усложнение.
- PR #233 merged (`5e0c895c38a0903616d25f4dccde6cd596d20aed`); exact-head CI passed (runs `43201350601` and `43201349713`); Cloudflare Pages Production deployment `392ec129-5551-48b2-a63f-cab5ead23c8c` для точного merge commit завершился `success`, aliases `florial-bg.com` и `www.florial-bg.com`. Визуальная QA BG/RU/EN и мобильных 320–360 px остаётся обязательной. Подробности: `docs/releases/2026-11-12-blog-stage2.md`.

## 2026-11-12 — Улучшение блога: тематическая навигация и мультиязычность (PR #232, merged + Production)

- PR #232 объединён squash в `main`; merge commit `75fcc9226fc05be2bf56e669b1ddd5ee83094a20`. Ветка `feat/blog-content-discovery-stage1` содержит изменения только блога: тематические фильтры по четырём существующим тегам, локализованные подписи тем и метки на карточках, корректную передачу локализованных ALT для изображений в Portable Text и галерее, сохранение языка для внутренних ссылок Florial, тематическое ранжирование похожих статей.
- Изменены: `src/lib/blog.ts`, `src/pages/BlogPage.tsx`, `src/pages/BlogPostPage.tsx`, `src/components/BlogContent.tsx`; документация PR дополнена release record `docs/releases/2026-11-12-blog-stage1.md`.
- Live Sanity Production read-only: 22 документа `blogPost`, из них 14 опубликованы; действующие теги — `Растения`, `Автоматично напояване`, `Озеленяване`, `Тревни площи`. Поля локализованного ALT уже существуют в опубликованной схеме; существующие RU/EN Portable Text изображения используют ALT внутри соответствующих языковых версий.
- CI по точному PR head `de12df4f0d55dea6b57fa2ec91b80f32638d41eb`: Blog and Studio validation run `43198224064` — success, включая Sanity Studio build; D1 validation run `43198224015` — success.
- Cloudflare Pages Production deployment `fba87951-81aa-406b-a1a7-f8894bf47c7f` для точного merge commit `75fcc9226fc05be2bf56e669b1ddd5ee83094a20` завершился `success`; aliases включают `https://florial-bg.com` и `https://www.florial-bg.com`.
- Sanity schema/documents, Header/menu/Footer, маршруты, услуги, Cloudflare settings/secrets, D1, Manager, Resend и Production data не изменялись.
- **Остаётся визуальная QA владельцем:** BG/RU/EN, фильтры и карточки, изображения/ALT, внутренние ссылки, похожие публикации, мобильные ширины 320–360 px. CI и успешный deployment не заменяют визуальную проверку.

## 2026-11-12 — RSS-лента услуг опубликована в Production (PR #229)

- PR #229 объединён squash в `main`: merge commit `d9f8ded8a10ba3f477026e2ba04affeb427e5480`; GitHub PR: https://github.com/omaraandrey-dev/florial/pull/229.
- Cloudflare Pages project `florial`: production branch `main`; Production deployment `c1e03dc4-3b28-4575-920e-dae1e152ef02`, commit `d9f8ded8a10ba3f477026e2ba04affeb427e5480`, URL `https://c1e03dc4.florial.pages.dev`; stages queued/initialize/clone_repo/build/deploy — все `success`; deployment aliases включают `florial-bg.com` и `www.florial-bg.com`.
- CI по точному PR head `5e6dfdcb3d697e91c592f248a74eaa1047023c8a`: Blog and Studio validation run `43176887544` — success (lint, utility tests, website build, migration dry-run, Sanity Studio build); D1 validation run `43176887495` — success. Post-merge D1 validation для main commit `d9f8ded8a10ba3f477026e2ba04affeb427e5480`, run `43177889083` — success.
- Live Production smoke test через Firecrawl, maxAge=0: `https://florial-bg.com/feeds/services-bg.xml` вернул HTTP 200, `Content-Type: application/rss+xml; charset=utf-8`; тело — корректно сформированный RSS 2.0 с `bg-BG`, Atom self-link, абсолютными service URLs, описаниями и датами. В ленте присутствуют опубликованные активные услуги, исключая документы с `seo.noIndex=true`.
- Live homepage `https://florial-bg.com/` вернул HTTP 200 и содержит `<link rel="alternate" type="application/rss+xml" title="Florial — Услуги" href="https://florial-bg.com/feeds/services-bg.xml">`.
- Данные Sanity читались только через GROQ; Sanity documents/schema, D1, Cloudflare settings/secrets не изменялись. RSS-каталоги/агрегаторы ещё не регистрировали; это следующий отдельный шаг.

## 2026-11-12 — Перенос коммерческих статей блога в услуги завершён (PR #226)

- В Sanity Production опубликованы 8 специализированных услуг в четырёх существующих направлениях: системы полива (включая maintenance), услуги садовника и услуги газонщика. Ландшафтный дизайн использует существующую общую услугу.
- Девятая статья `landshaften-dizain-proekt-zasazhdenie` оставлена опубликованной в блоге как проектный материал; дублирующая услуга и редирект не создавались.
- В 99 товарах заменены ссылки `relatedContent` с четырёх старых blogPost IDs на соответствующие service IDs: 46 дождеватели, 23 программаторы, 17 клапаны, 13 ремонт/модернизация. Проверка после публикации: 99 товаров со ссылками на услуги, 0 старых ссылок на эти четыре blogPost.
- Восемь старых коммерческих blogPost получили `isPublished=false` после включения и проверки 301. Документы и IDs сохранены; физического удаления нет. Landscape case study остаётся `isPublished=true`.
- PR #226 объединён squash: merge commit `7acdc09e0ea01739bb69eca1ee4a2711a8fbe75f`. Добавлены middleware HTTP 301 для восьми URL, сохранение query string, тесты и исправление OG image для service pages.
- CI по точному PR head: Blog and Studio run `43170398802` — success; D1 validation run `43170398659` — success.
- Cloudflare Pages Production deployment `f22c3b8f-6d75-4228-b764-5bf32bbce497`, commit `7acdc09e0ea01739bb69eca1ee4a2711a8fbe75f` — build/deploy success; aliases `florial-bg.com` и `www.florial-bg.com`.
- Live Firecrawl smoke: все 8 legacy blog URL разрешаются на соответствующие service URL, конечный HTTP 200; query `lang` сохраняется. Landscape case study отдельно проверен: остаётся на blog URL, HTTP 200. Метаданные service pages локализованы, robots index/follow.
- Live sitemap.xml: HTTP 200; содержит все восемь новых service URL, не содержит восемь деактивированных blog URL и сохраняет landscape case-study URL.
- Backups: 9 исходных blogPost, 5 существующих service и field-level snapshot `relatedContent` 100 документов (99 товаров + одна услуга) сохранены в `docs/backups/`; это целевые snapshots, не полный dataset export.
- Sanity validation: 8 услуг и 99 товаров — `valid`; инструмент не выполняет custom validation callbacks, поэтому validation отмечена как incomplete. Ручной визуальный осмотр hosted Studio BG/RU/EN остаётся дополнительной QA-проверкой.
- Sanity schema, D1, Manager, Cloudflare secrets/settings, Header, меню и Footer не менялись.

## 2026-11-12 — Интерактивная фильтрация страницы услуг (PR #225 merged)

- PR #225 объединён в main методом squash; merge commit: a8db72ffda86e8d678cfe233a92ae88b0f82a892. Base main до merge: b82fedb92ab30042bcd8ef7d41b25936aae5de72; PR head: d51a04b53f2393b824a78b7affe2700ac75f7014.
- На /services добавлены четыре фото-карточки направлений специалистов: ландшафтный архитектор (landscaping), инженер по поливным системам (irrigation + maintenance + delivery), садовник (planting), специалист по газонам (lawn).
- Multi-select фильтрует услуги по объединению категорий. При первом открытии активны все четыре направления; снятие последнего выбора автоматически возвращает отображение всех услуг.
- Мобильная сетка — четыре колонки в одну линию, квадратные изображения и подписи снизу. Карточки доступны с клавиатуры, используют aria-pressed.
- Четыре изображения и локализованные ALT/title читаются read-only из опубликованных Sanity photo documents по slug. Проверены документы и asset URL; визуальный просмотр содержимого фотографий отдельно не выполнен.
- Существующая сортировка услуг, карточки, URL, SEO title/description, canonical/hreflang и локализация BG/RU/EN сохранены. Sanity documents/schema, D1, API, Header, меню, Footer и Cloudflare settings не изменялись.
- CI по точному PR head SHA: D1 migration validation run 43165329360 — success; Blog and Studio validation run 43165329362 — success. Подтверждены website lint, utility tests, website build, Pages Functions syntax, D1 migration validation/dry-run и Sanity Studio build.
- Cloudflare Pages Production deployment точного merge commit a8db72ffda86e8d678cfe233a92ae88b0f82a892 завершился success: deployment 6a9c87fd-a424-4ab8-8895-9c560a0e2336. Последующие Production deployments c37d0aefd88a1044c00f7150b4c729e9ba98824b (deployment f720893b-efa4-4194-9afd-95ec0d36dca1) и e55f2b67f45cc9e9c93d8323f6872e56af4ff89d (deployment 3668cab2-5e1a-4e74-8bea-8632c7e6f267) также завершились success; deployment c37d получил aliases florial-bg.com и www.florial-bg.com. Новейшие документационные commits 73558316217c5105a0b40e1958038dd573bc8b9f, 3156707e4bbf435dee8af5148c86a52ff2cb9acc и 7eb600ef356070bce1e6467eb13cede223d750b1 всё ещё проходят Production build; код приложения в этих commits не менялся. Мобильный визуальный QA ожидает подтверждения владельца.

---

## 2026-11-12 — Android visual QA: зимний индикатор и мобильная загрузка изображения категории

- После Production deployment PR #222 владелец проверил сайт на физическом Android-устройстве и сообщил, что результат отображается корректно («всё получилось отлично»). Визуальную проверку считаем пройденной по подтверждению владельца.
- Проверяемые изменения находятся в merge commit `79e96ce419b4be6513a112deee7c48bb3b0564e5`: индикатор зимостойкости расположен отдельно над фотографией; desktop-only hero image категории подключён через `<picture>` с media source от 1024 px и fallback `img` без `src/srcSet`.
- CI и Cloudflare Pages Production deployment для PR #222 уже подтверждены в предыдущей записи/проверке; deployment ID `4113830f-e8ff-4eba-bfc7-263818f8f287`, commit `79e96ce419b4be6513a112deee7c48bb3b0564e5`, aliases `florial-bg.com` и `www.florial-bg.com`.
- Ограничение доказательств: проверка владельца подтверждает визуальный результат на Android, но отдельная запись Network/DevTools с доказательством отсутствия HTTP-запроса category hero не получена. Отсутствие запроса следует из responsive HTML-механизма в коде, но не маркируется как независимо измеренное. Остаточный CLS и его источники не переоценивались.
- Изменения документационные: Sanity, D1, сайт, настройки Cloudflare и Production deployment не изменялись.

---

## 2026-11-12 — Уточнение зимнего индикатора и отключение мобильной загрузки hero image категории

- Base main: `6d41f82414676f8121ed1c374c77c0ad1258b211`; implementation branch: `fix/winter-indicator-card-position-and-responsive-category-image`.
- `src/pages/CategoryPage.tsx`: индикатор минимальной зимней температуры вынесен из области фотографии в отдельную строку в верхней части карточки растения. Снежинка уменьшена до `text-xs`; размер текста температуры `text-[10px]` сохранён.
- `src/pages/ProductPage.tsx`: индикатор вынесен из overlay основной фотографии в отдельную строку над изображением. Основная фотография товара остаётся загружаемой и использует существующий responsive `srcSet`; скрытых дублирующих desktop-only изображений в блоке основной галереи не обнаружено.
- Hero image категории теперь передаётся через `<picture>` с единственным `<source media="(min-width: 1024px)">`; fallback `<img>` не имеет `src`/ `srcSet`. При мобильном viewport ни один source не совпадает, поэтому браузер не должен запрашивать это desktop-only изображение. CSS-класс `category-page-hero-image` сохранён для предотвращения отображения контейнера на мобильном.
- Sanity, D1, Manager, API, Header, меню, Footer, Cloudflare settings/secrets и Production data не затрагивались.
- Визуальная проверка на физическом Android и CI по PR должны быть записаны после выполнения; до этого поведение на устройстве считается не подтверждённым.

---

## 2026-11-12 — Индикатор зимней температуры на карточке товара и мобильное изображение категории (PR #221 merged + Production deploy)

- PR #221 успешно объединён в `main` методом squash. Implementation branch: `fix/plant-winter-indicator-and-mobile-category-flash`; head: `c4225fa3eb7898c4f2b1a5963c45e6f48b94b746`; merge commit: `96cc7508301485b81856981d010f506ea7b5ebe0`.
- `src/pages/CategoryPage.tsx`: индикатор зимней температуры уменьшен; удалены белая подложка, рамка, тень и внутренние отступы. Оставлены синяя снежинка и синяя температура, позиция — левый верхний угол (4 px).
- `src/pages/ProductPage.tsx`: такой же компактный индикатор добавлен поверх основного изображения растения. Используется существующее поле `plantCare.minWinterTempC`; Sanity schema и документы не менялись.
- Мобильное изображение категории: для `.category-page-hero-image` добавлено критическое правило в `index.html` — скрыто по умолчанию и показывается только при viewport шириной от 1024 px. Компонент категории использует этот класс вместо Tailwind-only `hidden lg:block`, чтобы скрытие применялось до загрузки основного CSS.
- PR изменил только `index.html`, `src/pages/CategoryPage.tsx`, `src/pages/ProductPage.tsx`. Header, меню, Footer, App/router, Sanity, D1, Manager, API и Production settings не менялись.
- GitHub Actions по PR head `c4225fa3eb7898c4f2b1a5963c45e6f48b94b746`: D1 migration validation run `43157810821` — success; Blog and Studio validation run `43157810867` — success. Проверены website lint, utility tests, website build, Pages Functions syntax, read-only migration dry-run и Sanity Studio build.
- Cloudflare Pages Production deployment `edd10fd4-75b4-4c23-8631-0016395b767e` для merge commit `96cc7508301485b81856981d010f506ea7b5ebe0` завершился `success` 12.11.2026. Deployment URL: `https://edd10fd4.florial.pages.dev`; aliases включают `https://florial-bg.com` и `https://www.florial-bg.com`.
- Ограничение проверки: автоматическая проверка build/deploy пройдена; визуальная проверка первого кадра и фактического поведения на Android владельца не выполнялась. Остаточный CLS страницы категории и подтверждение исчезновения вспышки на реальном мобильном устройстве остаются отдельной визуальной QA задачей.

---

## 2026-11-12 — Индикаторы наличия и зимней температуры на карточках растений (merged + Production deploy)

- PR #220 успешно объединён в `main` (squash merge commit `4ab09c5737b1d271042bdb64ffe658176f8e78cc`), ветка создана от main `84052cee404edd572448d0f58fa058889fe7b9df`. Изменение в `src/pages/CategoryPage.tsx`.
- Индикатор наличия теперь предусматривает три состояния: `inStock` — зелёный, `onRequest` — синий, `outOfStock` — красный. Неизвестный/неуказанный статус по-прежнему не отображает точку.
- Для карточек растений при числовом `plantCare.minWinterTempC` добавляется синяя снежинка и температура. Поле уже входит в существующую plant detail/category projection и тип `PlantCare`; Sanity schema и документы не менялись.
- Изменение ограничено отображением карточек категории. Цены, наличие на сервере, варианты, корзина, checkout, Manager, Header, меню, Footer, D1 и Cloudflare settings не затрагиваются.
- Коммит реализации: `d6f2f8cd12a080c1edab52005846341d133df5c2`; merge commit: `4ab09c5737b1d271042bdb64ffe658176f8e78cc`.
- GitHub Actions для PR head `7151fc277f7fd88b6126d4dbf3761497bac248e7`: `Florial D1 migration validation` run `43156657696` и `Blog and Studio validation` run `43156657647` завершились `success`. Успешны website lint/build, utility tests, Pages Functions syntax, D1 migration validations, Sanity Studio build.
- Cloudflare Pages Production deployment `be092504-d800-4007-832b-c5bb86690cb3` для commit `4ab09c5737b1d271042bdb64ffe658176f8e78cc` завершился `success` 12.11.2026; deployment URL `https://be092504.florial.pages.dev`. Домен привязан к проекту `florial`; deployment trigger — push в `main`.
- Live browser visual QA карточек на мобильном и desktop отдельно не выполнялся; код/CI/Production deployment подтверждены, визуальное поведение требует просмотра сайта.

- Отдельно отмечено наблюдение владельца о скачке изображения на мобильной странице категории. Текущий код скрывает заглавное изображение категории на ширине ниже Tailwind `lg`; существующий CLS-аудит после PR #156 зафиксировал остаточный сдвиг категории около 0.34385 без определённого source node. Совпадение с наблюдаемым изображением пока НЕ ПОДТВЕРЖДЕНО. Shared layout/App.tsx и Header/Footer не менялись; требуется отдельный controlled mobile capture.

---

## 2026-11-12 — Длинный SEO-контент категорий (подготовка к публикации)

- В ветке `feat/category-long-seo-content`, созданной от main `d72b9bfdd7036359e1eb2d13f819d24a8bb6c388`, подготовлено необязательное поле Portable Text `seoContent` для обеих схем категорий: оборудование (`production`) и растения (`plants`), включая локали BG/RU/EN.
- Разрешённые элементы соответствуют текущему `RichText`: normal/H2/H3, bullet/number, strong/em и ссылки только на внутренние пути `/` (кроме `//`) или HTTPS без userinfo. H1/H4+, blockquote, underline и прочие marks/styles не разрешены.
- Длинный текст выбирается только для активной локали и выводится после сетки/пагинации перед существующим `helpBlock`. При отсутствии валидных блоков секция не рендерится. Внутренние ссылки используют SPA navigation.
- Добавлены unit tests для BG/RU/EN и пустых/отсутствующих/невалидных значений. Компактные category index queries не расширялись; detail queries получили `seoContent`, `translations` остаётся полной выборкой.
- Изменение аддитивное. В рамках этой задачи документы Sanity не записывались и не публиковались; поле не заполнялось ни у одной категории. Никакая миграция контента не выполнялась.
- Важно: merge в `main` при изменении `studio/**` автоматически запускает `.github/workflows/deploy-sanity-studio.yml` и `npx sanity deploy`. Schema deployment и merge не выполнялись; ожидается отдельное разрешение владельца.
- GitHub Actions для implementation commit `e9fbbf25b5279102226ec9d7c6ea4856e6b80442`: Blog and Studio validation run #908 (`43153746750`), D1 validation run #1133 (`43153746827`) и Sanity Studio validation run #147 (`43153746938`) завершились `success`. Подтверждены website lint/tests/build, Pages Functions syntax, существующие migration validations и Studio build обеих workspaces.
- PR #219 остаётся открытым и не объединённым. Sanity deployment workflow на PR не запускался; live Sanity schema не проверялась.

---

## 2026-11-11 — Production D1 read-only audit, CI confirmation and current-state guide

- Read-only live audit of Cloudflare D1 database `florial-db` (region `EEUR`; approximately 1.9 MB). No SQL writes, migrations, schema changes or data changes were performed.
- Direct `sqlite_master` inspection returned 17 application tables. The Cloudflare database-list response simultaneously reported `num_tables: 0`; this API discrepancy is recorded and must not be silently treated as resolved.
- Live `schema_migrations` ledger contains a continuous sequence from `0001` through `0014`; latest recorded migration is `0014_contract_withdrawals`.
- Observed row counts: orders 7; order_events 26; catalog_staff_profiles 2 (one Owner and one Manager, both active); manager_sessions 2 (0 expired); catalog_submissions 15; catalog_submission_events 57; catalog_stock_events 60; manager_product_audit 120 (60 started + 60 success, 0 failed); service_leads 2; contract_withdrawals 1 (confirmation status `sent`). `api_rate_limits` contained 5 expired records; code in `functions/api/_lib/public-api-security.ts` performs best-effort probabilistic cleanup (1% per eligible request), so this alone is not evidence of a fault.
- Read-only relationship checks found zero orphan rows in permission events, stock events, submission events, manager sessions, product audit and order events. No negative order amounts were found.
- Full SQLite `PRAGMA integrity_check` and `PRAGMA foreign_key_check` were not reliably confirmed through the API invocation; do not claim a full database integrity check passed. Table-count discrepancy remains a follow-up observation.
- GitHub Actions run `43099079700` on main commit `2dba36582e8e19079eef6ad80108d882bd85c218` completed with conclusion `success`. Job `validate` passed dependency installation, lint, website build, Pages Functions syntax, additive plant audit migration validation and contract withdrawals migration validation.
- Older run `43095667280` for commit `6c65e01e7c8d99994669158fe0aeb120136bebfa` remains queued without jobs/conclusion. The later successful run is on a newer main commit and passed; the old queued run was not cancelled or rerun.
- Added `docs/AI/CURRENT_STATE.md` as a concise handoff snapshot. It is a dated snapshot, not a replacement for live service checks or the detailed passport.
- No application runtime, Sanity, D1, Cloudflare settings/secrets, DNS or Resend changes were made.

## 2026-11-11 — Read-only Cloudflare legacy-variable audit and post-merge CI

- Live Cloudflare Pages project `florial` was read without exposing variable values. Production contains legacy names `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`; Preview contains `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`.
- Static scan of 115 tracked application source, Pages Functions, GitHub workflow and key configuration files at commit `6c65e01e7c8d99994669158fe0aeb120136bebfa` found no Supabase references in `src/**`, `functions/**` or `.github/workflows/**`. `package.json` has no Supabase SDK; `.env.example` documents only Sanity public configuration; `src/lib/sanity.ts` reads `VITE_SANITY_*` only.
- Assessment: all six Cloudflare legacy variables appear unused by the current repository code/workflows. Values were not read. No variables were changed or deleted; removal is a Production/Preview configuration change and requires explicit owner approval.
- Cloudflare Pages latest Production deployment for merge commit `6c65e01e7c8d99994669158fe0aeb120136bebfa`: deployment `f2114ff2-9efe-480b-a4c9-ced4d24da3dc`, stage `deploy`, status `success`; aliases `florial-bg.com` and `www.florial-bg.com`.
- GitHub Actions D1 validation run `43095667280` for this exact merge commit remains `queued` with no jobs and no conclusion. Earlier successful CI runs were for a different SHA and are not attributed to this merge commit. The reason for the queue delay is not confirmed.
- No application code, Sanity content/schema, D1 data/schema, secrets or Cloudflare settings were changed during this audit.

## 2026-11-11 — Gemini botanical form review and preliminary Black Sea suitability

- Fixed the Manager review flow: applying Gemini now fills the editable plant form and leaves it open; it no longer saves immediately or closes the editor. The regular Save/Publish action is separate.
- Added a preliminary AI recommendation for Bulgarian Black Sea coastal cultivation with four outcomes: likely suitable, suitable with conditions, likely unsuitable, or insufficient data. Gemini also supplies a short Bulgarian rationale.
- Kept confirmed coastal suitability separate and unchanged by AI (needsVerification until staff review). Public product suitability must rely only on this confirmed status.
- The assessment prompt considers documented frost tolerance, coastal winds/salt exposure, summer drought, drainage, plant maturity, and open-ground versus container cultivation. It must not invent regional temperature thresholds.
- Added the recommendation and rationale to the Sanity plantCare schema and Manager form; bounded/validated the new values on server save.
- Files: functions/api/manager/plants/gemini-test.ts, functions/api/manager/plants/gemini-test-lib.ts, functions/api/manager/plant-direct-lib.ts, src/manager/PlantCatalogManager.tsx, studio/schemaTypes/index.ts, tests/gemini-plant-ai.test.mjs, tests/manager-plant-care-permissions.test.mjs.
- Read-only Sanity check: published document “Маслина бонсай 4” (b4f7638d-8c5a-469c-8ed1-af6eadae2243) currently has plantCare: null and careGuide: null. No Sanity document was modified.
- PR merged into `main` at commit `2b6db5028061c0d27778760b9ac25b59d6629fc6`.
- Cloudflare Pages Production deployment `abc8d826-84e6-4f5e-a433-60f490528c98` completed successfully; all build/deploy stages succeeded; aliases `https://florial-bg.com` and `https://www.florial-bg.com` are attached.
- GitHub Actions status for this exact commit: НЕ ИЗВЕСТНО — нужно уточнить; no passing CI run is claimed here.
- Hosted Sanity Studio deployment/build is not confirmed. No Sanity document was changed.

---

## 2026-11-11 — Gemini: точная диагностика JSON parsing и AI proof signing

- Разделён ранее общий этап `normalizing`: теперь отдельно отображаются `json_parsing`, `normalizing` и `proof_signing`; ошибки возвращают фактический этап.
- Оборванный/невалидный JSON и JSON с корневым типом, отличным от объекта, классифицируются отдельно от ошибок подписи.
- Ошибки сессии Manager и Web Crypto при создании AI proof получают собственные коды вместо общего `GEMINI_PROVIDER_ERROR`.
- Добавлены тесты полного и оборванного JSON. Существующие SSE/finishReason/transport проверки сохранены.
- Файлы: `functions/api/manager/plants/gemini-test.ts`, `functions/api/manager/plants/gemini-test-lib.ts`, `functions/api/manager/plant-direct-lib.ts`, `tests/gemini-plant-ai.test.mjs`.
- PR #213 объединён squash в main: merge commit `91cb388106c554eb0488cd8fdfa1c6b57452d5be`. PR CI #895: lint, 97 tests, website build, Pages Functions syntax, read-only migration dry-run и Studio build — success; D1 validation #1111 — success.
- Cloudflare Pages Production deployment `e4914b63-2ebc-49d9-b753-389df2965148` для main commit `91cb388106c554eb0488cd8fdfa1c6b57452d5be`: build/deploy success; aliases florial-bg.com и www.florial-bg.com активны.
- Повторный реальный Gemini Photo smoke test с авторизованной Manager-сессией ещё не выполнен. Исходная причина ошибки не подтверждена. Sanity, D1 и Cloudflare settings/secrets не изменялись.

---

## 2026-11-11 — Google botanical fields enabled for all plant staff roles

- Removed Owner-only restrictions from applying and saving Google Gemini plantCare/careGuide results.
- Manager product GET now includes `plantCare` and `careGuide` for Owner, Manager and Seller.
- Botanical care section is visible in Plant Manager for all three roles.
- Unknown values are retained as null/empty arrays; Black Sea Coast remains `needsVerification`.
- Added role coverage test for Owner, Manager and Seller.
- Files: `src/manager/PlantCatalogManager.tsx`, `functions/api/manager/plants/[id].ts`, `functions/api/manager/plant-direct-lib.ts`, `tests/manager-plant-care-permissions.test.mjs`.
- No D1 permission, Sanity schema/data, other staff permissions, order flows or site-wide layout changes.
- GitHub Actions run #1105 (43056763211) on final documentation commit 4442ec129e1d40d04d35531ceace487c97413cae: success (lint, website build, Pages Functions syntax, D1 migration validations).
- Cloudflare Pages Production deployment e4a85088-7572-41f0-8cdc-e6c71e2a98ce: all stages success; production aliases florial-bg.com and www.florial-bg.com.

---

## 2026-11-11 — Google Gemini как единственная основная AI-модель для растений

- Зафиксировано решение владельца: рабочее AI-заполнение растений в Manager использует только Google Gemini; Owner, Manager и Seller должны получать одинаковый набор ботанических характеристик.
- Обязательные поля: освещённость, потребность в воде, минимальная зимняя температура, высота взрослого растения, тип листвы, сезон цветения, сезон посадки, пригодность для Черноморского побережья и руководство по уходу.
- Read-only проверка Production D1: 1 Owner, 1 Manager, 0 Seller. У Manager уже есть `canCreatePlant=true`; отдельного `canUseGoogleAI` permission key нет. Gemini endpoint разрешает роли Owner/Manager/Seller.
- Выявлено: `PlantCatalogManager.tsx` добавляет `plantCare` и `careGuide` при применении/сохранении результата только для Owner. Это ограничение кода, не D1-разрешение.
- В этой записи изменена только документация. Код, D1 schema/rows, Sanity schema/documents/assets и Production settings не изменялись. Для полноценного включения полей всем ролям требуется отдельное согласование изменения кода.

---

## 2026-11-11 — Порядок связанных материалов на карточке растения

- В src/App.tsx для полной plant detail projection добавлено read-only получение category.helpBlock.buttonUrl; целевая услуга/статья разрешается тем же Sanity-запросом, что и индивидуальные связанные материалы растения.
- Категорийный материал теперь ставится первым, затем идут ссылки relatedContentBySlug в исходном порядке Sanity. Повторяющийся документ удаляется; неактивные услуги и неопубликованные статьи исключаются.
- Вынесена чистая функция src/lib/plantRelatedContentUtils.mjs; добавлены тесты tests/plant-related-content-utils.test.mjs.
- Изменения затрагивают только frontend plant detail data resolution и сборку списка карточек. Sanity documents/schema, категории и индивидуальные ссылки не изменялись; D1, Cloudflare settings/secrets, orders, cart, checkout, Header, меню и Footer не затронуты.
- Реализация подготовлена в отдельной ветке; CI/PR и Production deployment ожидают проверки. Merge не выполнялся.

## 2026-11-11 — Карточки связанных материалов в категориях (PR #210)

- PR #210 «feat: показывать карточки связанных материалов в категориях» объединён squash в main после отдельного разрешения владельца: merge commit 38235643054c148c9754428e40403741728735cd.
- В блоке помощи страницы категории вместо текстовой кнопки отображается карточка связанной услуги или статьи: изображение, локализованное название и переход на целевую страницу.
- Целевой путь берётся из category.helpBlock.buttonUrl, если это внутренний путь /services/... или /blog/...; иначе используются fallback-маршруты для категорий растений и оборудования для полива.
- Данные карточки загружаются read-only из Sanity по slug. Поддерживаются документы service и опубликованные blogPost; учитываются активность материала, локализованные названия и alt-тексты изображений. При отсутствии изображения сохраняется нейтральная область карточки.
- Изменён runtime-файл src/pages/CategoryPage.tsx. Данные и схемы Sanity не изменялись.
- Проверка Production: /category/rastenia и /category/vsichko-za-polivane — HTTP 200; карточки «Засаждане на растения» и «Автоматично напояване» содержат изображения и ведут на соответствующие service pages. Обе страницы услуг — HTTP 200.
- Локализация карточки категории растений проверена: BG «Засаждане на растения», RU «Посадка растений», EN «Planting Services». Для RU/EN category pages также получен HTTP 200.
- Cloudflare Pages Production deployment c2b880a6-c301-48e5-a433-60f490528c98, URL https://c2b880a6.florial.pages.dev, trigger github:push на main commit 38235643054c148c9754428e40403741728735cd; build и deploy — success. Production aliases: https://florial-bg.com и https://www.florial-bg.com.
- GitHub Actions: Blog and Studio validation и Florial D1 migration validation — success.
- Sanity documents/schema, D1 schema/data, Cloudflare settings/secrets, API, orders, cart, checkout, Header, основное меню и Footer не изменялись. Миграции не запускались.
- Владелец подтвердил успешный результат после проверки Production. Дополнительные изменения данных не выполнялись.

## 2026-11-11 — Подтверждена работа выбора размера растений в Production

- Пользователь проверил сайт после Production deployment commit `ccb5c9bfd7e2882fe0d72c220fda3d4f6216d879` и подтвердил: «Всё работает, всё прошло успешно».
- Подтверждено корректное поведение PR #209: при переходе внутренней ссылкой на другой товар выбранный размер предыдущего растения сбрасывается; при переходе из карточки категории выбранный вариант передаётся в карточку товара.
- Результат зафиксирован по пользовательской проверке Production; отдельные данные Sanity и D1 не изменялись.

## 2026-11-11 — Сброс выбранного размера при внутренней навигации

- В `src/App.tsx` в `navigateToInternalPath()` добавлен сброс `initialSaleVariantKey` перед открытием маршрута из внутренней ссылки.
- Это предотвращает перенос ключа размера предыдущего растения на другой товар при переходе по внутренней ссылке. Передача размера из карточки категории через `navigateToProduct()` сохранена без изменений.
- URL, маршруты, canonical/SEO, Sanity, D1, корзина, checkout, Header, меню и Footer не изменялись.
- Исправление клиентской навигации не влияет на Cloudflare D1 binding deployment error.

## 2026-11-11 — Отдельные карточки размеров растений (PR #207, ожидает согласования)

- Ветка `feat/plant-catalog-variant-cards`; PR #207 открыт, не объединён. Production не изменён.
- В категории растений каждая запись `saleVariants[]` разворачивается в отдельную карточку предложения. Карточки используют общий Sanity Product и общий URL `/product/{slug}`; отдельные Sanity документы и SEO URL не создаются.
- Каждая карточка показывает локализованное название растения, краткое описание и категорию, но собственные цену/старую цену выбранного варианта. Для варианта с максимальной ценой всегда используется отдельное поле Sanity `mainImage`; остальные варианты получают стабильный псевдослучайный выбор из главного фото и всей галереи (включая main), чтобы изображение не менялось при каждом React rerender. Текст перехода содержит локализованное название/параметры размера: BG `Виж размер:`, RU `Посмотреть размер:`, EN `View size:`.
- При нажатии выбранный `saleVariantKey` передаётся только во внутреннем состоянии SPA. На общей ProductPage этот вариант выбирается автоматически; адрес страницы, canonical, hreflang, sitemap и Product JSON-LD не меняются. При прямом открытии страницы без переданного ключа сохраняется прежнее поведение — выбирается первый вариант.
- Сортировка карточек учитывает статус конкретного варианта: `inStock` → `onRequest` → `outOfStock`; внутри группы применяется выбранная сортировка цены. Без сортировки по цене сохраняется порядок вариантов из Sanity. Варианты без цены размещаются после оценённых внутри своей группы.
- Для товара без `saleVariants` сохраняется одна обычная карточка. Каталог оборудования не меняется. Пагинация и счётчик категории учитывают карточки предложений, а не только родительские документы.
- Изменённые файлы: `src/pages/CategoryPage.tsx`, `src/App.tsx`, `src/types.ts`, `src/pages/ProductPage.tsx`, `src/lib/plantCatalogUtils.ts`, `tests/plant-catalog-utils.test.mjs`.
- Sanity documents/schema, D1, Cloudflare settings/secrets, корзина/оформление заказа, Header, меню и Footer не изменялись.
- CI на code HEAD `ac107a131f758ebd81c112dec6fdec4b2ba0c5c6`: lint, 89 tests, website build — success; D1 validation run #1074 — success. Sanity Studio build остаётся в процессе run #879. Требуется итоговая проверка CI после документационных изменений.
- Не объединять PR и не выполнять Production deployment без отдельного явного разрешения владельца.

---

## 2026-11-11 — Улучшение каталога растений (PR #204)

- В отдельной ветке `fix/plant-category-stock-filters-names` подготовлено исправление отображения названий растений: при пустом переводе используется локализованный SEO H1 (для RU/EN), затем основное название товара и корневой SEO H1.
- В `src/lib/plantCatalogUtils.ts` вынесена единая логика определения наличия по вариантам, приоритета сортировки и минимальной положительной цены.
- `src/pages/CategoryPage.tsx`: карточки растений сортируются по группам `inStock`, `onRequest`, `outOfStock`; статус вариантов имеет приоритет над устаревшим корневым статусом. Удалены фильтры по освещённости, потребности в воде и пригодности для Черноморского побережья. Сохранены фильтры типа и зимостойкости; добавлена сортировка цены по возрастанию/убыванию. Неоценённые по цене растения остаются в конце своей группы наличия.
- Добавлены `tests/plant-catalog-utils.test.mjs` с проверками резервного названия, приоритета статусов вариантов, минимальной цены и сортировки.
- Изменены только frontend-код и тесты. Sanity documents/schema, D1, Cloudflare settings/secrets, cart, checkout, Header, меню и Footer не менялись.
- PR #204 открыт, финальный HEAD: `a1f7b10ab4a56b7a3dd2630859a367ab351cb2e6`. PR не объединён; Production deployment не выполнялся.
- CI run #871 и D1 validation run #1066 успешно завершились на первоначальном PR HEAD `93f8b1c662cf8260e9cd049714010c6329e2033d`; после двух небольших follow-up commits на HEAD `a1f7b10...` требуется повторная CI-проверка.
- Отдельная SEO-архитектура индексируемых страниц для вариантов продажи не включена: требуется отдельное согласование изменения маршрутов, canonical, edge middleware, Product JSON-LD и sitemap.

---

## 2026-11-11 — Ссылка на «Общи условия» добавлена в Footer

- В нижнем блоке юридической информации src/components/Footer.tsx добавлена ссылка на /terms рядом с /privacy-policy и /withdrawal.
- Ссылка локализована: BG «Общи условия», RU «Общие условия», EN «Terms and Conditions»; используется localizedHref.
- Существующее оформление, фон, контакты, CTA и остальные ссылки сохранены.
- Изменён только Footer component; Header, меню, checkout, Sanity, D1, Cloudflare settings/secrets и пользовательские данные не затронуты.
- PR #203 объединён squash merge в main: cb26dcacb0b254c57ac7cc280285516f4c3f3ce7.
- CI PR HEAD 0376b175e76100113da938a06976d00593b5e7a1: Blog and Studio validation #869 — success; Florial D1 migration validation #1062 — success.
- Cloudflare Pages Production deployment 1d09957d-31ad-4753-b8fa-ddf5455e75f8 завершился success; production aliases florial-bg.com и www.florial-bg.com назначены.
- Live smoke: https://florial-bg.com отвечает HTTP 200; HTML подтверждает href https://florial-bg.com/terms и подпись «Общи условия» в Footer.

## 2026-11-11 — Страница «Общи условия» объединена и опубликована (PR #202)

- Добавлены src/content/terms-bg.md с предоставленным владельцем болгарским проектом из 18 разделов и src/pages/TermsPage.tsx с адаптивным отображением.
- В src/main.tsx добавлен отдельный маршрут /terms с существующим LanguageProvider и Footer.
- В functions/_middleware.ts добавлены SEO title/description, canonical и серверный H1 для BG/RU/EN. В functions/sitemap.xml.ts включён болгарский URL; hreflang для RU/EN не заявляются, поскольку перевод текста пока отсутствует.
- Текст не редактировался юридически. Реквизиты, момент заключения договора, доставка, оплата и изключения права на отказ оставлены для проверки юристом.
- Header, меню, Footer, корзина, checkout, Sanity, D1, заказы и реальные данные не менялись; ссылка Footer не добавлялась.
- PR #202 squash-объединён в main: `b66e18b6ee952ff77e07121dcb3d03871f5a6ddc`.
- Финальный PR HEAD `e2a7b913dfef06f5a1e90267d5c66b45d9882c89`: Blog and Studio validation #868 — success; Florial D1 migration validation #1058 — success.
- Cloudflare Pages Production deployment `7a4b4deb-f713-4f37-bbd4-0d11adf62913` завершился success; URL deployment `https://7a4b4deb.florial.pages.dev`, домены проекта `https://florial-bg.com` и `https://www.florial-bg.com`.
- Страница доступна по адресу `https://florial-bg.com/terms`. В RU/EN тексты перевода не заявляются; hreflang ограничен болгарским текстом.

## 2026-11-11 — Footer обновлён и опубликован в Production

- PR #200 объединён squash merge: `ecd2b6f8a0700f864bfe24bfce047a88334a7753`.
- Cloudflare Pages Production deployment: `6225a42e-4904-442a-8937-393db535ac8a`; все стадии завершились success, доменные aliases: `https://florial-bg.com`, `https://www.florial-bg.com`.
- GitHub Actions PR #200: Blog and Studio validation #43012114645 — success (lint, utility tests, website build, migration checks, Studio build); Florial D1 migration validation #43012114952 — success. Main D1 validation #43012265621 — success.
- В `src/components/Footer.tsx` фон подвала изменён на `#F3F5EC` — тот же оттенок, что у нижней информационной секции `src/pages/ServicesListPage.tsx`. Контактный блок использует `#E9EDDB`, рамки — `#DDE3D0`; основной текст — контрастные slate оттенки, ссылки — тёмно-зелёные.
- Сохранены контактные данные, call/WhatsApp actions, Facebook, локализация BG/RU/EN и tracking events.
- Добавлена локализованная постоянная ссылка `/withdrawal` рядом с `/privacy-policy`.
- Изменён только Footer component; Header, меню, checkout, Sanity, D1, Cloudflare settings/secrets и существующие данные не затронуты.
- Ранее объединённый PR #199 (документация D1 migration 0014 и подтверждённого email smoke test) также уже в main; его Production deployment `fc549c5a-262d-4ea8-97d4-bf4a577c3c19` завершился success.

---

## 2026-11-11 — Production D1 migration 0014 применена

- По отдельному прямому разрешению владельца применена additive migration docs/migrations/0014_contract_withdrawals.sql в Production D1 florial-db (5fbb0e47-8439-493c-821a-6945eef7d8b2).
- Перед применением получен D1 Time Travel bookmark 000002bd-00000000-00005120-fb012ce3f8148fe6ae14638b64af462f.
- Зарегистрирована версия 0014_contract_withdrawals, applied_at 2026-11-11 11:11:19; созданы contract_withdrawals, contract_withdrawal_events, 4 индекса и 4 защитных триггера.
- Post-check подтвердил наличие всех объектов. Контрольные количества существующих данных не изменились: 7 orders, 26 order_events, 2 service_leads, 7 service_lead_events.
- Контролируемый end-to-end тест выполнен владельцем после применения миграции: отправлено одно заявление через Production-форму; владелец подтвердил получение письма и заявителем, и администратором.
- Read-only post-test D1: `contract_withdrawals` — 1 запись; `contract_withdrawal_events` — 2 события (`declaration_received` и `confirmation_sent`). Запросы проверки: `rows_written=0`, `changed_db=false`.
- Следовательно, регистрация заявления в D1 и отправка двух подтверждений Resend подтверждены фактическим тестом. Дополнительные authenticated Owner/Manager permission checks и обработка статусов в Manager остаются отдельной приёмкой.
- Юридическая проверка текста/реквизитов/сроков хранения и отдельное согласование постоянной ссылки Footer остаются открытыми. Тестовую запись не удалять без отдельного согласования.
- Runtime code, Sanity, Cloudflare settings/secrets, Header, menu, Footer and checkout were not changed by migration or this documentation update.

---
## 2026-11-11 — PR #198 объединён, Production deployment успешен

- PR #198 объединён с `main` методом squash; merge commit: `1b94b5a749e759ee28197e32daef8733e1b21a3e`.
- Cloudflare Pages автоматически опубликовал Production deployment `8955b559-ce01-4e9a-9292-8da34fa43352`; все стадии сборки и публикации завершились success.
- Live retrieval подтвердил доступность страницы `/withdrawal` на BG и RU, а также обновлённой Privacy Policy.
- Read-only запрос Production D1 показал последнюю миграцию `0013_manager_product_audit`; 0014 не применена. Запрос не менял данные (`rows_written=0`, `changed_db=false`).
- Публичная страница доступна, но подача заявления/обработка через Manager не вводится в эксплуатацию до отдельного согласования и применения migration 0014 и live-проверок.
- Не изменялись Footer, Header, меню, checkout, Sanity, Cloudflare settings/secrets. Footer link отдельно не согласована и не добавлена.
- До полного запуска остаются: юридическая проверка, согласование Footer link, прямое разрешение на migration 0014, Resend test, Owner/Manager live checks и BG/RU/EN smoke после миграции.

---

## 2026-11-11 — CI-проверка миграции онлайн-отказа

- Для `docs/migrations/0014_contract_withdrawals.sql` добавлен отдельный SQLite in-memory тест `tests/contract-withdrawals-migration.test.py`.
- В `.github/workflows/validate-d1-migration.yml` добавлен отдельный шаг `Validate contract withdrawals migration`; тест проверяет структуру таблиц, регистрацию заявления и события, разрешённое изменение рабочих статусов, неизменяемость декларации, JSON metadata, append-only журнал, уникальность idempotency key и удаление PII-записи с сохранением минимального события.
- На code/CI baseline commit `3a8f5b45085e9397f1a1c4a9ccc0d0c711c4bbab`: Florial D1 migration validation run #1040 — success, включая новый шаг; Blog and Studio validation run #854 — success (lint, tests, website build, migration-script checks, read-only dry-run, Sanity Studio build).
- PR #198 остаётся открытым и не объединённым. `main` и PR base — `28c58401c6015033a9c844a1bf92d8d2151ba1d3`.
- Cloudflare Pages preview deployments отключены настройкой проекта; ветка PR не получает рабочего preview. Production остаётся на deployment `d583ec9a-7986-4778-a171-f424c2039bee`; миграция 0014 не применялась.
- До Production остаются legal review, согласование Footer link, тест Resend, Owner/Manager live checks, отдельное одобрение миграции, Production deployment и BG/RU/EN live smoke.

---

## 2026-11-11 — Повторная проверка PR #198 и статуса Cloudflare

- Проверен фактический PR HEAD: `5d5f3d8cbe815f3d11cb552cee6eecd840f2e3ce`; PR #198 открыт, mergeable, не объединён. Ветка: `feat/contract-withdrawal-flow`.
- Текущий `main` остаётся на baseline commit `28c58401c6015033a9c844a1bf92d8d2151ba1d3`; PR base SHA совпадает с ним.
- GitHub Actions на фактическом HEAD: Blog and Studio validation run #847 — success; Florial D1 migration validation run #1033 — success. В run #847 пройдены lint, utility tests, website build, syntax check migration scripts, read-only description migration dry-run и Sanity Studio build. В run #1033 все шаги workflow завершились success; его job step называется «Validate additive plant audit migration», поэтому этот workflow не является самостоятельным подтверждением CI-проверки новой migration 0014.
- SQL `docs/migrations/0014_contract_withdrawals.sql` отдельно проверена в SQLite in-memory ранее: создание таблиц/индексов/триггеров, insert декларации и события, обновление статуса, immutability декларации, append-only event и удаление PII-записи при сохранении минимального event log. Production D1 не изменялась.
- Cloudflare Pages project `florial`: preview deployments глобально отключены (`preview_deployment_setting=none`). Deployment `48859ea7-7b07-4165-a823-4a67faba679a` для текущего HEAD помечен `skipped`, причина `preview_deployments_disabled`; preview URL не является работающим тестовым окружением.
- Последний Production deployment остаётся `d583ec9a-7986-4778-a171-f424c2039bee`, commit `28c58401c6015033a9c844a1bf92d8d2151ba1d3`, все стадии завершились success. Нового Production deployment для PR не выполнялось.
- Не изменялись Production D1, заказы, Sanity, Cloudflare project settings/secrets, Header, меню, Footer и checkout. Footer link, юридическая проверка, тест Resend, Owner/Manager live-проверки, применение migration и Production release остаются блокерами.
- Статус: CI для текущего HEAD пройден; функция не опубликована; preview недоступен из-за настройки проекта. Не заявлять о юридической готовности или Production-приёмке.

---

## 2026-11-11 — Черновая реализация функции онлайн-отказа от договора

- Создана отдельная ветка `feat/contract-withdrawal-flow` от актуального `main` commit `28c58401c6015033a9c844a1bf92d8d2151ba1d3`.
- Добавлены локализованная страница `/withdrawal`, двухэтапное заявление и явная кнопка подтверждения; ссылка на стандартный формуляр Приложение № 6 ведёт на официальный PDF Министерства экономики и индустрии.
- Добавлен публичный `POST /api/withdrawals` с same-origin проверкой, ограничением тела, rate limit, валидацией и сохранением декларации/времени в D1; отправка подтверждения использует существующий Resend.
- Добавлены additive D1 migration `0014_contract_withdrawals.sql`, таблица заявлений и append-only журнал событий. Production D1 не изменялась.
- Добавлен Manager API и UI для просмотра/обработки заявлений и повторной отправки подтверждения с использованием существующих прав заказов.
- Privacy Policy BG/RU/EN дополнена информацией об обработке заявлений и подтверждений.
- Добавлены unit tests для валидации, локализации декларации, статусов и HTML escaping.
- Header, меню, Footer, checkout, Sanity, существующие заказы, Cloudflare settings/secrets и Production D1 не изменялись.
- CI/PR/merge/Production deployment/live smoke ещё не выполнены. Функция не опубликована; постоянная ссылка в Footer требует отдельного согласования, а юридический текст/retention — проверки болгарским юристом.

---

## 2026-11-11 — Исправление серверного маршрута страницы конфиденциальности

- Live smoke после первого релиза обнаружил HTTP 404 на /privacy-policy и локализованных URL.
- Найдена причина в явном allowlist статических страниц Cloudflare Middleware: путь не передавался SPA fallback.
- В отдельной ветке добавлен route /privacy-policy с SSR fallback H1/intro, локализованными SEO metadata, canonical и hreflang.
- Изменён файл: functions/_middleware.ts. CI/Production deployment повторной правки ещё не подтверждены.

---
## 2026-11-11 — Страница «Политика за поверителност» подготовлена в отдельной ветке

- Создана локализованная страница /privacy-policy на BG/RU/EN.
- В Footer добавлена локализованная ссылка после Copyright; в Sitemap добавлены три языковых URL и hreflang.
- Указаны текущие поставщики Sanity, Cloudflare и Resend; Supabase исключён как неиспользуемый runtime.
- Описаны категории данных заказов/заявок, техническая статистика, rate-limit hash IP, localStorage, права GDPR и контакт администратора.
- В тексте честно обозначено отсутствие автоматического удаления service leads при предусмотренном сроке пересмотра до 365 дней.
- Ветка: feat/privacy-policy-page. Изменённые файлы: src/pages/PrivacyPolicyPage.tsx, src/main.tsx, src/components/Footer.tsx, functions/sitemap.xml.ts.
- PR/CI/Production deployment/live smoke: ожидают выполнения; не считать публикацию завершённой до подтверждения.
- Юридическая проверка болгарским юристом остаётся обязательной до окончательного утверждения текста.

---
## Дополнение rev75 — аудит локализованных H1, SEO, изображений, архива заявок и AI-потоков

Дата: 11.11.2026

### Три карточки растений
- В Sanity dataset `plants` подготовлены только отдельные H1:
  - `plant-3b1f30e9-51e5-4020-847d-bdea5a403dec` — BG `Испанска ела (Abies pinsapo)`, RU `Испанская пихта (Abies pinsapo)`, EN `Spanish fir (Abies pinsapo)`.
  - `plant-dfa442af-261b-4f3b-a0c3-71686132a7e2` — BG `Кавказка ела (Abies nordmanniana)`, RU `Пихта Нордмана (кавказская пихта, Abies nordmanniana)`, EN `Nordmann fir (Caucasian fir, Abies nordmanniana)`.
  - `plant-b0e4396c-49b8-4a10-a608-ff248b95cc46` — BG `Обикновен смърч (Picea abies)`, RU `Ель европейская (Picea abies)`, EN `Norway spruce (Picea abies)`.
- Поля записаны в draft: корневое `seo.h1` (BG) и `translations.ru.seo.h1` / `translations.en.seo.h1`. Названия товаров, SEO title/description, описания, цены, варианты, категории и изображения не изменялись.
- Перед записью создан полный снимок трёх документов: `docs/backups/sanity-plant-h1-before-2026-11-11.json`.
- Публикация не выполнена: Sanity validation показывает для каждой из трёх карточек четыре ошибки типа данных — `description` и `translations.bg/en/ru.description` имеют тип String, а deployed schema ожидает Portable Text Array (`richDescription`). Validation beta сообщает, что custom callbacks не запускались. Опубликованные документы остались без изменений; H1 остаются в draft до отдельного решения по безопасному представлению старых описаний.
- В опубликованном каталоге plants найдено 43 документа: 40 уже используют Portable Text для корневого и трёх локализованных описаний и имеют новые SEO metaTitle/metaDescription; ровно эти три карточки остаются legacy исключениями.

### SEO, категории и внутренние связи
- Для трёх карточек `seo.metaTitle` и `seo.metaDescription` отсутствуют; frontend использует legacy fallback `seo.title` и `seo.description`. Локализованные названия `translations.ru.name` и `translations.en.name` заполнены, но RU для Abies pinsapo («Испанский Пихта») и RU/EN для Picea abies («Ель Смурч» / «Spruce Fir») некорректны или неестественны. До публикации новых H1 страница использует эти локализованные названия как fallback.
- Найдены ошибки локализации legacy SEO: для испанской пихты RU Title/Description содержат неграмматичное название и ошибочное написание Несебър; для Picea abies используются неестественные/неверные названия «Смърч Ела», «Ель Смурч», «Spruce Fir». Для кавказской пихты RU также используется транслитерация Несебыр вместо Несебър/Несебар. SEO поля не менялись.
- Все три товара имеют `productType=conifer` и корректную цепочку категорий: `Всички растения` → `Дървета и декоративни храсти` → `Иглолистни дървета и храсти`. `relatedProducts` и `relatedContentBySlug` пусты.
- Метаданные изображений подтверждают наличие основной и дополнительной фотографии у каждого товара. Разрешения: Abies pinsapo 2000×2000 + 1149×2002; Abies nordmanniana 2000×2000 + 1044×1309; Picea abies 1352×1484 + 748×547. Визуальная проверка содержимого файлов не выполнялась.
- ALT дополнительных изображений сейчас являются шаблонными «снимка 2» и местами оставлены на болгарском в RU/EN. ALT основной фотографии Picea abies содержит сомнительное описание «пълзящ ела с бяла пънка», не соответствующее нормальному описанию Norway spruce. ALT не изменялись.

### Архив заявок и D1
- В Cloudflare D1 `florial-db` таблица `catalog_submissions` содержит 15 записей и `catalog_submission_events` — 57 событий: 9 published, 3 draft, 2 submitted, 1 changes_requested.
- Отдельной archive-таблицы нет: owner-only вкладка «Архив заявок» в `ManagerApp` читает `catalog_submissions` (до 100 записей, сортировка по updated_at). Это отдельный legacy workflow; новый прямой каталог растений работает через Sanity Pages Functions и отдельный D1 audit.
- Таблица `service_leads` отдельно содержит 2 заявки на услуги; `orders` — 7 записей, archived_at установлен у 0. Данные D1 не изменялись.

### Разделение Google и Cloudflare AI
- Текущий Google-путь в `PlantCatalogManager`: `POST /api/manager/plants/gemini-test`, модель `gemini-3.5-flash-lite`, секрет `GEMINI_API_KEY`. UI вызывает именно этот endpoint.
- Legacy вкладка заявок использует `PlantPublicationEditor`, который по-прежнему вызывает `/api/manager/enrich-plant` и `/api/manager/enrich-plant-care`. Эти endpoints используют Cloudflare Workers AI (`@cf/meta/llama-3.3-70b-instruct-fp8-fast` и `@cf/meta/llama-3.2-11b-vision-instruct`) и GBIF для отдельной ботанической проверки.
- Cloudflare Production по-прежнему имеет binding `AI` и service binding `PLANT_CARE_WORKFLOW`; workflow `florial-plant-care-workflow` существует. Проверены 3 экземпляра: 2 complete и 1 errored. Ошибка заявки «Кавказка ела»: этап care_generation завершился невалидным JSON; диагностический кандидат `Abies concolor` не был сохранён в товар. В D1 для этой и ещё трёх заявок остались статусы plantCareJob=queued, хотя один workflow errored, а три соответствующих workflow instance возвращают 404. Это устаревшие статусы, не подтверждение работающих задач.
- `functions/api/manager/plants/ai-enrich.ts` остаётся резервным неиспользуемым endpoint; актуальная инструкция rev66 указывает, что основной UI его не вызывает. Ничего из Workers AI, workflow и Cloudflare bindings не отключалось и не удалялось.
- В Pages Production остаются legacy переменные `SUPABASE_*` и `VITE_SUPABASE_*`; текущий `managerApi` — собственный клиент Cloudflare D1, `sanity.ts` использует Sanity, Supabase SDK/runtime references в текущем коде не обнаружены. Переменные не удалялись и значения секретов не читались.

### Изменения и проверки
- Изменён только Sanity draft трёх H1 и добавлен backup JSON в GitHub. Sanity published documents, D1 rows/schema, Cloudflare settings/secrets/bindings и frontend/backend код не менялись.
- Cloudflare Pages Production deployment после backup commit `d3346733-9165-4dff-8470-8650397e9e22` завершился success; deployment commit `f7b0aa5f68b1e22339a897518dca0262c99febc1`. Документация отражает фактический статус draft-only и не заявляет публикацию H1.
- Следующее безопасное решение для Owner: разрешить или отклонить техническое преобразование 12 legacy description string fields (по 4 в каждой карточке: корневое описание и BG/RU/EN) в Portable Text blocks с сохранением исходного текста дословно; без этого Sanity не публикует H1.

---

## Дополнение rev74 — подтверждение фактической записи размера растения

Дата: 11.11.2026

- Для POST /api/manager/plants/:id/add-variant после Sanity mutation выполняется read-back целевого документа с полями saleVariants и проверкой нового элемента по _key, name, priceEUR, stockStatus=inStock и stockQuantity.
- API возвращает ok=true и variantVerified=true только после совпадения всех значений в повторно прочитанном Sanity документе. Отсутствующий/несовпадающий вариант возвращает безопасный код SANITY_VARIANT_NOT_CONFIRMED и не отображается в Manager как успешное сохранение.
- Idempotent replay теперь также проверяет фактический вариант в Sanity; повтор операции после временного сбоя проверки может подтвердить уже записанный вариант без добавления дубликата. Конфликт совпадающего _key с другими данными не считается успехом.
- UI PlantDuplicatePicker дополнительно требует ok, variantVerified, ожидаемый documentId и непустую revision перед закрытием окна и показом уведомления об успехе.
- Добавлены unit tests для полного совпадения и частичных/несовпадающих вариантов. D1 audit фиксирует отдельный код ошибки проверки read-back; секреты, содержимое фото и данные пользователя не логируются.
- Изменения ограничены add-variant API, helper/типами, PlantDuplicatePicker, тестами и документацией. Sanity schema, существующие документы и изображения не меняются; D1 schema/rows не мигрируются и не редактируются вручную; Cloudflare secrets/settings, каталог оборудования, заказы, Header/menu/Footer не затрагиваются.
- PR #194 объединён squash в `main`; merge commit `95375b28d913eb9321f4309c52df76f489492a21` (PR head `7b17a08057b5d23484cf60e3b365919e8baed429`).
- GitHub Actions: Blog and Studio validation run #832 — success (lint, tests, website build, migration syntax/read-only dry-run и Sanity Studio build); Florial D1 migration validation run #1010 на PR и #1011 после merge в main — success (lint, build, Pages Functions syntax и additive plant audit migration validation).
- Cloudflare Pages Production deployment `aecbfaf1-aa72-4ae3-aac4-bbf7365b2b0e`, URL `https://aecbfaf1.florial.pages.dev`, commit совпадает с merge commit. Стадии queued, initialize, clone_repo, build и deploy — success; aliases `https://florial-bg.com` и `https://www.florial-bg.com` назначены.
- Авторизованный live-тест добавления нового размера владельцем после публикации остаётся обязательной приёмкой; он не выполнялся автоматически, так как требует действующей Manager-сессии и осознанного production catalog write.

---

## Дополнение rev73 — очистка устаревшей старой цены при изменении цены растения

Дата: 10.11.2026

- Удалена блокирующая проверка, требовавшая, чтобы `oldPriceEUR` всегда была выше `priceEUR`. Обычное повышение текущей цены растения теперь разрешено.
- Необязательная старая цена сохраняется только если она строго выше текущей цены (то есть действительно обозначает скидку). Если старое значение отсутствует, равно текущей цене или ниже неё, оно автоматически исключается из варианта при следующем сохранении.
- Это устраняет блокировку редактирования категории/наличия/прочих полей из-за устаревшего значения старой цены, не выполняя массовую запись или миграцию Sanity.
- Добавлен изолированный helper и unit tests для реальной скидки, равной/меньшей старой цены и обычного повышения цены.
- Серверная логика прав ролей, текущей цены, вариантов, складских остатков, Sanity optimistic revision, D1 audit и другие проверки не меняются. Поля старой цены по-прежнему могут передаваться в рамках текущей формы продавца/менеджера; эта правка не расширяет права на изменение других полей.
- Затронуты: `functions/api/manager/plant-direct-lib.ts`, новые `functions/api/manager/plant-old-price-lib.mjs` и `functions/api/manager/plant-old-price-lib.d.mts`, новый `tests/plant-old-price.test.mjs`, а также документация.
- GitHub Actions PR-triggered runs/check statuses для merge commit в доступном ответе не представлены; отдельно не заявлять их как success. Cloudflare Pages production deployment `431d0604-871e-4672-8276-fd8b2dccdc14` (`https://431d0604.florial.pages.dev`) для commit `56546d921c0d3327e33054031be6185567147616` завершился success на всех стадиях queued, initialize, clone_repo, build и deploy; aliases `https://florial-bg.com` и `https://www.florial-bg.com` назначены.
- Sanity documents/assets/schema, D1 schema/rows, Cloudflare secrets/settings, оборудование, заказы и глобальные компоненты не изменялись.

---

## Дополнение rev72 — безопасная диагностика PATCH-запроса при редактировании растения

Дата: 10.11.2026

- Для `PATCH /api/manager/plants/:id` введена отдельная тестируемая проверка контракта запроса: JSON body, UUID `idempotencyKey`, объект `product` и непустая строка `expectedRevision`.
- Вместо общего `Invalid product update request` Manager API возвращает код `INVALID_PRODUCT_UPDATE_REQUEST` и только список некорректных/отсутствующих полей с болгарскими пояснениями. Значения карточки, ревизии, UUID, AI proof, фотографии и секреты не возвращаются.
- Существующие проверки авторизации, роли, same-origin, AI proof (если передан), Sanity optimistic revision, idempotency, D1 audit и сама логика записи не меняются.
- Добавлены unit tests для валидного UUID `crypto.randomUUID()`, корректного PATCH payload, невалидного JSON body и каждого обязательного поля.
- Причина исходной ошибки по конкретному сохранению пока `НЕ ИЗВЕСТНО — нужно уточнить`: после публикации диагностический ответ покажет, какой элемент запроса фактически отсутствовал/не прошёл проверку.
- Изменения ограничены `functions/api/manager/plants/[id].ts`, новым `functions/api/manager/plant-update-request-lib.mjs` и его типами, новым тестом `tests/plant-update-request.test.mjs` и документацией. Sanity schema/documents/assets, D1 schema/rows, Cloudflare secrets/settings, прочие категории и глобальные компоненты не затрагиваются.
- Unit tests для нового валидатора: 4/4 passed локально. GitHub Actions Florial D1 migration validation run #1001 завершился со статусом `cancelled`; при этом все перечисленные шаги job — Checkout, Setup Node.js, Install dependencies, Lint, Build website, Syntax-check Pages Functions и Validate additive plant audit migration — имели `success`. Не обозначать итог run как success.
- PR #192 объединён squash в `main`; merge commit `60f345650d51253e2a7d3695e507038d2ea91537`.
- Cloudflare Pages Production deployment `4b574ecd-5f9c-4b8f-9c61-cc431a53e434`, URL `https://4b574ecd.florial.pages.dev`; deployed commit совпадает с merge commit. Все стадии queued, initialize, clone_repo, build и deploy завершились `success`; production aliases `https://florial-bg.com` и `https://www.florial-bg.com` назначены.
- Авторизованный live тест редактирования растения и добавления категории после публикации остаётся обязательной приёмкой Owner. Причина прежнего запроса будет установлена по `invalidFields` нового ответа; до такого теста она остаётся `НЕ ИЗВЕСТНО — нужно уточнить`.
- Production Sanity documents/assets/schema, D1 rows/schema, Cloudflare secrets/settings, каталог поливочного оборудования, заказы, Header/menu/Footer не изменялись; production catalog writes не выполнялись.
- Изменены только `functions/api/manager/plants/[id].ts`, новые `functions/api/manager/plant-update-request-lib.mjs` и `functions/api/manager/plant-update-request-lib.d.mts`, `tests/plant-update-request.test.mjs`, `docs/TECHNICAL_PASSPORT.md` и `CHANGELOG.md`.

---

## Дополнение rev71 — автоматические повторы при временной перегрузке Gemini

Дата: 10.11.2026

- Для Gemini HTTP 502/503/504 добавлены максимум два автоматических повтора того же read-only запроса анализа с задержками 900 и 1800 мс. На каждом повторе Manager получает SSE progress; промежуточное тело ответа Google отменяется и не логируется.
- HTTP 429 (квота/лимит), 4xx, ошибки доступа, неверный запрос и ошибки потока не повторяются этой логикой. Модель `gemini-3.5-flash-lite`, endpoint, prompt, response schema, параметры генерации, API key, формат результата и AI proof не меняются.
- Если после двух повторов Google продолжает отвечать 5xx, Manager получает исходную безопасную диагностику, HTTP status, provider status, request ID и число повторов. Автоматические повторы не выполняют запись в Sanity/D1.
- Добавлены unit tests для разрешённых retry статусов, исключения 429/4xx и фиксированных задержек.
- Blog and Studio validation run #828 — success: website lint, utility tests, website build, migration syntax/dry-run и Sanity Studio build. Florial D1 migration validation run #998 — success.
- PR #191 объединён squash в `main`; merge commit `68d9b1980b1dbde0e97c1e567dd9d26e5ef2bbda`.
- Cloudflare Pages Production deployment `4870b7b6-ed1a-4a19-9901-41c4eaaea475`, URL `https://4870b7b6.florial.pages.dev`; deployed commit совпадает с merge commit. Все стадии queued, initialize, clone_repo, build и deploy завершились `success`; production aliases `https://florial-bg.com` и `https://www.florial-bg.com` назначены.
- Авторизованный live Gemini request с реальной фотографией после deployment остаётся обязательной приёмкой Owner; реальный Google 503 является временной ошибкой провайдера и не гарантирует, что повторная попытка обязательно пройдёт.
- Production Sanity documents/assets, D1 schema/rows, Cloudflare secrets/settings, каталог оборудования, заказы, Header/menu/Footer не изменялись.
- Изменены только `functions/api/manager/plants/gemini-test.ts`, `functions/api/manager/plants/gemini-test-lib.ts`, `src/manager/PlantCatalogManager.tsx`, `tests/gemini-plant-ai.test.mjs`, `docs/TECHNICAL_PASSPORT.md` и `CHANGELOG.md`.

## Дополнение rev70 — исправление UUID при добавлении варианта растения

Дата: 10.11.2026

- Причина `Invalid add-variant request.` установлена и исправлена: серверный UUID regex был неверным — не соответствовал стандартной структуре UUID `8-4-4-4-12`, поэтому отклонял `crypto.randomUUID()` браузера. Теперь проверяется полный стандартный UUID.
- Ранняя валидация запроса возвращает безопасный код `INVALID_ADD_VARIANT_REQUEST` и имена отсутствующих/неверных полей (`body`, `idempotencyKey`, `expectedRevision`, `variant`, `image`), а Manager показывает болгарские названия полей. Значения запроса, токены, AI proof и изображения не раскрываются.
- Сохранены проверки роли, same-origin, Google AI proof, Sanity asset, optimistic revision, idempotency и D1 audit. Формат Sanity и логика append варианта не меняются.
- Unit tests проверяют стандартный UUID, точный контракт запроса и диагностирование отсутствующих полей. Blog and Studio validation run #827 — success: 60 tests passed, lint, website build, migration syntax/dry-run и Sanity Studio build. Florial D1 migration validation run #993 — success.
- PR #190 объединён squash в `main`; merge commit `19f18b63d2132d5b18c334056808a314c203fee3`.
- Cloudflare Pages Production deployment `0ed7d8d2-cedb-4b76-b237-dddf4c35aad2`, URL `https://0ed7d8d2.florial.pages.dev`; deployed commit совпадает с merge commit. Стадии queued, initialize, clone_repo, build и deploy завершились `success`; production aliases `https://florial-bg.com` и `https://www.florial-bg.com` назначены.
- Live homepage fetch вернул страницу Florial с основным содержимым. Авторизованный сценарий сохранения варианта в Manager после deployment ещё должен быть проверен владельцем; Sanity production documents/assets и D1 rows/schema не изменялись.
- Изменены только `functions/api/manager/plant-duplicate-lib.mjs`, его `.d.mts`, `functions/api/manager/plants/[id]/add-variant.ts`, `src/manager/PlantDuplicatePicker.tsx`, `tests/plant-duplicates.test.mjs`, `docs/TECHNICAL_PASSPORT.md` и `CHANGELOG.md`.

---

## 2026-11-10 — PR #189: Gemini SSE parser и диагностика (merged and deployed)

Дата: 10.11.2026

- Обработчик Gemini SSE переведён на отдельный тестируемый parser с поддержкой LF, CRLF, CR, BOM, нескольких data lines, произвольного разбиения сетевых чанков и последнего события без завершающего пустого разделителя.
- Некорректное SSE JSON-событие учитывается и пропускается; последующие корректные события продолжают обрабатываться.
- В диагностике Manager показываются число SSE-событий, число некорректных событий, пропущенные строки и безопасное описание синтаксической ошибки JSON с позицией. Полный provider body и содержимое ответа в Cloudflare logs не записываются.
- Модель gemini-3.5-flash-lite, API endpoint, prompt, response schema, maxOutputTokens=8192, API key, Sanity и D1 не изменялись.
- Изменены только функции Gemini, Manager diagnostic display, unit tests и документация.
- Добавлены unit tests для BOM, LF/CRLF/CR, фрагментов чанков, EOF без пустой строки, malformed SSE event и диагностики JSON.
- PR #189 объединён squash в main; merge commit: 1bd2d62e1e386b3293bf386cd75bfe301e49d8cf.
- Blog and Studio validation #822 — success: lint, 58 tests passed / 0 failed, website build, migration syntax/dry-run и Sanity Studio build.
- Florial D1 migration validation #982 — success: lint, website build, Pages Functions syntax и additive migration validation.
- Cloudflare Pages Production deployment b0732d5d-a83b-474b-af09-8c2dfa9555ae, URL https://b0732d5d.florial.pages.dev; deployed main commit 1bd2d62e1e386b3293bf386cd75bfe301e49d8cf. Все стадии queued, initialize, clone_repo, build и deploy завершились success; aliases https://florial-bg.com и https://www.florial-bg.com назначены.
- Live smoke: главная florial-bg.com и /manager вернули HTTP 200; /manager показывает штатную болгарскую страницу входа. Авторизованный Gemini Photo/Text test после deployment остаётся обязательным и ещё не выполнен.
- Sanity schema/documents/assets, D1 schema/rows/migrations и Cloudflare secrets/settings не изменялись; production catalog writes не выполнялись.

---

## 2026-11-10 — PR #188: Manager растений и диагностика Gemini (merged and deployed)

- PR #188 squash merged в `main`; merge commit: `4e53815028d45ea22958ce4feadd1585e90f461f`.
- Cloudflare Pages Production deployment: `2c9a2e6e-67ce-4cba-8056-a84983db7621`; URL `https://2c9a2e6e.florial.pages.dev`; aliases `https://florial-bg.com` и `https://www.florial-bg.com`. Все стадии queued, initialize, clone_repo, build и deploy завершились success.
- Ботанический кандидат Google предварительно переносится в scientificName при любом confidence, только если поле не заполнено вручную; предупреждение о ручной проверке сохраняется.
- Обычный PATCH существующей карточки больше не требует Google proof; POST создания новой карточки продолжает требовать proof. Если proof передан при PATCH, он проверяется.
- Новые варианты по умолчанию имеют статус inStock. Для новых inStock вариантов требуется целое количество >0; legacy варианты без количества остаются редактируемыми без изменения существующих данных.
- Duplicate picker принимает размер, цену EUR и количество; API сохраняет inStock и stockQuantity. Google proof и проверка asset для сценария добавления варианта сохранены.
- Gemini streaming сохраняет finishReason, prompt block reason, token usage summary, bytes/chars и JSON parse status; MAX_TOKENS, safety termination и invalid JSON различаются. Секреты и полный текст ответа не логируются.
- Модель gemini-3.5-flash-lite, prompt, response schema и maxOutputTokens=8192 не менялись.
- Добавлены/обновлены тесты: plant duplicate variants, in-stock quantity validation, Gemini completion diagnostics.
- Sanity schema/data/assets, D1 schema/rows, Cloudflare secrets/settings, заказы, оборудование полива и глобальные компоненты не изменялись. Production writes и migrations не выполнялись.
- GitHub Actions Blog and Studio validation #819 — success; Florial D1 migration validation #975 — success. Lint, website tests/build, Studio build, Pages Functions syntax и additive migration validation прошли.
- Ручная приёмка Owner/Manager/Seller в живом Manager после Production deployment остаётся обязательной и ещё не подтверждена.

---

## 2026-11-10 — PR #187: обнаружение существующих растений и добавление варианта (merged and deployed)

- PR #187 squash merged в main; merge commit: 26ef412e9cddb61bea0c9d73ce2bd5dfc9aa0ddd.
- Cloudflare Pages Production deployment 02f1e592-440c-49ef-a611-234a42e60cf0 завершился success; URL https://02f1e592.florial.pages.dev, aliases https://florial-bg.com и https://www.florial-bg.com.
- Все стадии production deployment (queued, initialize, clone_repo, build, deploy) завершились success. Последующий docs-only deployment 805e66ac-80d4-4970-af6c-2b4a7ccfe2ba также завершился success.
- CI: Blog and Studio validation #807 — success; Florial D1 migration validation #957 — success. Локальные Node tests: 7/7 passed; TypeScript declaration resolution checked.
- Read-only GROQ запрос по «Цикас» / Cycas revoluta вернул две опубликованные карточки. Sanity documents/assets/schema не изменялись.
- Read-only Cloudflare D1 проверка подтвердила manager_product_audit и migration 0013_manager_product_audit. D1 rows/schema не изменялись.
- После ответа Gemini Manager проверяет опубликованные растения по основному имени, BG/RU/EN translations, scientificName и legacy plantDetails.scientificName; drafts исключены, выдача ограничена 12 карточками.
- Возле предложенного имени показывается кликабельная красная точка. Список совпадений показывает фото, название, латинское имя, категорию и существующие варианты.
- Сотрудник может выбрать существующую карточку и добавить только свободный текст размера и цену EUR. Повторяющиеся высоты/названия разрешены; отдельное поле количества стволов не создаётся.
- Проверенная Google фотография добавляется в общую gallery карточки, если её там ещё нет и общий лимит Manager в 10 фотографий (mainImage + gallery) не превышен. Главная фотография и прежние снимки не заменяются. При заполненной галерее размер и цена всё равно добавляются без фото.
- Новый вариант использует существующий plantSaleVariant: _key, name, priceEUR, stockStatus=onRequest, stockQuantity=null. Никаких новых Sanity fields, schema changes, Sanity migrations или D1 migrations.
- Append API защищён Manager session/role, same-origin, Google aiProof, проверкой asset, Sanity ifRevisionID, idempotency и D1 audit log.
- Ручная приёмка Owner/Manager/Seller в Manager остаётся pending. Изображения можно удалять/заменять через существующий редактор общей галереи.

---

## 2026-11-10 — Gemini Flash-Lite переведён в основной процесс заполнения растений

- PR #186 объединён squash в `main`; merge commit: `756784c51ada295732ee8c05b29200da5ac468a9`.
- Основной AI-процесс Manager растений теперь использует Google Gemini `gemini-3.5-flash-lite`; изолированный Owner-only test endpoint переведён в рабочий поток для ролей owner/manager/seller с проверкой `requirePlantRole`.
- В редакторе растений доступны два режима: Photo (основная фотография передаётся Google) и Text (только название; фотография и её содержимое не отправляются).
- Результат Google открывается в окне проверки. Кнопка «Да, приложи и запази» применяет AI-поля и сразу запускает существующее создание/обновление Sanity-документа. При успешной проверке не требуется второе ручное сохранение.
- Для записи endpoint выдаёт подписанный сервером `aiProof`, связанный с asset ID текущей основной фотографии. Существующие same-origin/auth проверки, проверка роли, idempotency key, optimistic revision, audit log и Sanity mutation/verification сохранены.
- AI-поля: название, тип, категория, краткое и полное описание BG/RU/EN, SEO BG/RU/EN, ALT основной фотографии в Photo режиме, а для Owner — plantCare и careGuide. Высоко-уверенный первый ботанический кандидат может быть предложен в scientificName, но UI предупреждает, что кандидат не подтверждён независимой ботанической базой.
- Коммерческие поля не генерируются и сохраняются из текущей карточки: SKU, цена, старая цена, размеры, варианты, количество и статус наличности, фотографии/галерея, isActive и isFeatured. При неполных обязательных коммерческих данных Sanity mutation не выполняется; пользователь получает ошибки валидации.
- Старый `functions/api/manager/plants/ai-enrich.ts` сохранён в репозитории для безопасного отката, но основной Manager UI больше не вызывает Workers AI. Cloudflare AI binding и секреты не изменялись.
- Runtime-файлы: `src/manager/PlantCatalogManager.tsx`, `functions/api/manager/plants/gemini-test.ts`, `functions/api/manager/plants/gemini-test-lib.ts`; тест: `tests/gemini-plant-ai.test.mjs`.
- GitHub Actions Blog and Studio validation #774 — success; Lint, website build, 41 tests (41 passed, 0 failed), Studio build, migration dry-run — success. Florial D1 migration validation #921 — success, включая Pages Functions syntax check и additive migration validation.
- Cloudflare Pages Production deployment: `2499b1ad-1ecc-402c-8d18-2f6c913c4447`; URL `https://2499b1ad.florial.pages.dev`; deployed commit совпадает с merge commit. Стадии queued, initialize, clone_repo, build и deploy завершились success; aliases `https://florial-bg.com` и `https://www.florial-bg.com` назначены.
- Существующий Production secret `GEMINI_API_KEY` не читался и не изменялся.
- Фактическая авторизованная приёмка полного сценария «Photo/Text → окно проверки → прямое сохранение в Sanity» после Production deployment, включая роли Manager/Seller, остаётся pending и должна быть выполнена в Manager.

## 2026-11-10 — Gemini Photo/Text: переход на Gemini 3.5 Flash-Lite для изолированного теста

- После повторяющихся ответов Google HTTP 503 UNAVAILABLE на модели gemini-3.8-flash тестовый Owner-only endpoint переключён на стабильную модель `gemini-3.5-flash-lite`.
- Google указывает для Gemini 3.5 Flash-Lite поддержку мультимодального ввода (включая изображения) и структурированных ответов; модель выбрана для проверки обоих режимов Photo и Text.
- Изменение ограничено только тестовым endpoint `POST /api/manager/plants/gemini-test` и отображаемой подписью модели в Owner Manager.
- Сохранены два режима Photo/Text, prompts, response schema, потоковый SSE, 300-секундный timeout, Owner-only guard, same-origin check и read-only поведение.
- Основная Workers AI кнопка, Sanity/D1, данные и схемы, Cloudflare secrets/settings, заказы, Header/menu/Footer не менялись.
- API key не читался и не заменялся. HTTP 503 UNAVAILABLE сам по себе указывает на временную недоступность/перегрузку Google, а не подтверждает ошибку ключа. Проверка ключа остаётся отдельной задачей при получении 401/403 либо другого auth error.
- PR #185 объединён squash в `main`: merge commit `8a42398c908b2dd0f0acc32121ead7fa85477b7e`.
- Blog and Studio validation #766 и Florial D1 migration validation #911 завершились success.
- Cloudflare Pages Production deployment `ce6ed89e-0d90-4ab2-bb9a-8779079cac85`, URL `https://ce6ed89e.florial.pages.dev`; все стадии queued, initialize, clone_repo, build и deploy завершились success; aliases `https://florial-bg.com` и `https://www.florial-bg.com` назначены.
- Live Owner tests Gemini Text и Gemini Photo после публикации ещё не выполнены; функциональная приёмка новой модели остаётся pending.

## 2026-11-10 — Gemini Photo/Text: диагностика обрыва потока опубликована в Production

- Добавлены heartbeat SSE события каждые 3 секунды, пока Owner тест ожидает Google или читает ответ. Они содержат только Request ID, режим, этап и прошедшее время.
- Разделены transport failures при установлении соединения Cloudflare → Google, прерывании upstream stream и обрыве SSE в браузере.
- Manager показывает последний этап, безопасный error code, Request ID, Google HTTP status/content type и счётчики полученных bytes/chars, если соответствующие данные доступны.
- Добавлены структурированные Cloudflare logs: mode, stage, HTTP status, content type, counters, stable error code и exception type. API key, auth headers, image bytes, raw provider body и raw exception messages не логируются.
- Сохранены модель gemini-3.8-flash, prompt, response schema, Owner-only guard, same-origin проверка, 300-секундный provider timeout и read-only режим.
- PR #184 объединён squash в main: merge commit 9e24b416b142cbc7f9d0373bb737c7dc72f10dbe.
- Blog and Studio validation #764 и Florial D1 migration validation #906 завершились success.
- Cloudflare Pages Production deployment 98eff424-0b8e-4ec4-8301-50891d2d99d4 для merge commit завершился success; aliases florial-bg.com и www.florial-bg.com назначены.
- Реальный авторизованный Owner тест Photo и Text после деплоя ещё не выполнен. Функциональная приёмка Gemini и фактическая причина предыдущих network error остаются НЕ ИЗВЕСТНО — нужно проверить оба режима.
- Sanity/D1 данные и схемы, каталог, основная Workers AI функция, заказы, Header/menu/Footer и Cloudflare secrets/settings не изменялись.

## 2026-11-10 — Gemini Photo/Text: потоковый Owner test опубликован в Production

- Добавлен режим Gemini Text без фотографии; запрос принимает введённое название растения (например, «лавровишня») и формирует видоспецифичный тестовый результат на BG/RU/EN.
- Gemini Photo остаётся отдельным режимом и отправляет выбранное основное изображение из Sanity plants CDN.
- Оба режима используют Google `streamGenerateContent`; Owner видит стадии, потоковые фрагменты ответа, request ID, время и структурированный итог/диагностику.
- Увеличен лимит ожидания генерации до 5 минут; отдельно различаются ошибка загрузки фото и timeout модели.
- Не затронуты основная Workers AI кнопка, Sanity/D1 данные, схема каталога, заказы и общая структура сайта.
- PR #181 merged squash в `main`: `06583f5cbdcc5e7a35d696f052e5c091f8e76c03`.
- Blog and Studio validation #757 и Florial D1 migration validation #892 завершились success.
- Cloudflare Pages Production deployment `89324a26-7360-44cd-bf42-8c1688905861` успешно завершён; aliases `florial-bg.com` и `www.florial-bg.com` назначены.
- Фактический авторизованный тест Gemini Photo/Text в Owner Manager после публикации остаётся pending.
- После фиксации документации в main: docs-sync commit `a72bbae328061730b5a6b1e3888a948950ecf037`; финальный Cloudflare Pages deployment `e55f6549-0e2d-423f-8326-d6fde198c04b` — success.

## 2026-11-10 — Gemini: диагностика ошибок Google API

- В изолированном Owner-only тесте Gemini добавлена безопасная классификация ошибок Google API: неверный запрос/response schema (400), отказ доступа или API key (401/403), модель/endpoint не найдены (404), квота (429), timeout (408/504) и временная недоступность Google (5xx).
- При ошибке Manager теперь показывает код Florial, HTTP status Google, стабильный provider status и request ID.
- Необработанное тело ответа Google, API key, заголовки и содержимое изображения не возвращаются в браузер и не записываются в логи.
- Модель gemini-3.8-flash, prompt, response schema, формат изображения, Owner-only guard и read-only поведение теста сохранены.
- Добавлены unit tests для классификации основных provider ошибок.
- CI на итоговом кодовом commit `b01bfd422ca8b97f586975b3165182cbaf955f51`: Blog and Studio validation run #740 — success (39 tests passed, lint, website build, migration dry-run, Sanity Studio build); Florial D1 migration validation run #878 — success (lint, build, Pages Functions syntax, additive migration validation). PR #180 merged squash в main: `4a26ddbb454b9c8e35b39f7d815ef1bfbff7950c`. Cloudflare Pages Production deployment `d25aad28-0a15-42d0-9ca9-6f5b394d280c` (`https://d25aad28.florial.pages.dev`) для этого commit завершился со статусом success; queued, initialize, clone_repo, build и deploy — success. Авторизованный live Gemini запрос Owner остаётся pending. Проверка HTTP через внешний web fetch в этом сеансе не состоялась.

## 2026-11-10 — Gemini plant AI test: PR #178 опубликован в Production

- PR #178 объединён squash в `main`: merge commit `ab63351def7a844f2337702c8515912e8f8724e4`; PR head `fd61e0db9c6596e17fb14f0f49fad3bf1c702323`.
- CI на PR head: Blog and Studio validation run #732 — success (lint, utility tests, website build, migration syntax/dry-run, Sanity Studio build); Florial D1 migration validation run #868 — success (lint, website build, Pages Functions syntax, additive migration validation).
- Cloudflare Pages Production deployment `2af39055-e508-491b-8670-fe2ed9ac827b`, URL `https://2af39055.florial.pages.dev`, branch `main`, deployed commit совпадает с merge commit; build и deploy — success.
- Live smoke: `https://florial-bg.com/` — HTTP 200; `https://florial-bg.com/manager` — HTTP 200, закрытая форма входа отображается, `noindex,nofollow,noarchive` сохранено.
- Cloudflare Pages project `florial` Production config содержит `GEMINI_API_KEY` типа `secret_text`. Значение скрыто Cloudflare, не считывалось и не выводилось. Конфигурация переменной подтверждена; валидность Google key, квота и доступ к модели ещё не подтверждены авторизованным запросом.
- Owner-only кнопка «Тест Gemini 3.8 Flash» и endpoint `POST /api/manager/plants/gemini-test` опубликованы. Workers AI path и основная кнопка не заменялись.
- Авторизованный live Gemini request, проверка ролей Owner/Manager/Seller и сравнение 10–15 фотографий остаются pending. Не переключать основную AI кнопку без отдельного решения Owner.
- Sanity schema/documents/assets, D1 schema/data, checkout/orders, Header/menu/Footer и глобальная структура не менялись; Gemini test не записывает данные в Sanity или D1.

## 2026-11-10 — Gemini: изолированный тест AI-заполнения растений

- Подготовлена отдельная ветка feat/gemini-plant-ai-test от актуального main commit f29fba24ae8d9db7231d3a71a8dd5dc2d381cd5e.
- Добавлен отдельный owner-only endpoint POST /api/manager/plants/gemini-test для модели gemini-3.8-flash; вызов выполняется серверным REST API Google, без SDK в браузере и без новой зависимости.
- Gemini получает только выбранную фотографию Sanity и сведения, введённые в форме Manager; результат нормализуется и возвращается только для просмотра.
- Добавлена кнопка Тест Gemini 3.8 Flash в редакторе растений Owner. Результат не подставляется в форму и не записывается в Sanity; Workers AI и текущая кнопка Попълни с ИИ остаются без изменений.
- Сервер проверяет Manager-сессию, роль Owner, same-origin, Sanity image host/project/dataset, MIME и размер фотографии; один запрос без автоматического повтора, timeout 120 секунд.
- Добавлен серверный секрет GEMINI_API_KEY в тип ManagerEnv. Сам секрет не записывался в GitHub и не менялся в Cloudflare; требуется добавить его вручную в Cloudflare Pages Production.
- Добавлены unit tests для извлечения Gemini response, нормализации JSON и валидации категорий/ботанических кандидатов.
- Sanity documents/schema/assets, D1 schema/data, Workers AI configuration, storefront, orders, Header/menu/Footer и прочие Manager sections не менялись.
- Статус: код подготовлен в feature branch; CI, PR, Production deployment и live тест Gemini ожидают завершения проверок. Ключ в Cloudflare пока не подтверждён.

## 2026-11-10 — Manager растений: обработка неопределённого визуального распознавания (PR #177)

- PR #177 объединён squash в main: `7b4bae535f17627530f06a0b72b907dc0faae61b`.
- Cloudflare Pages Production deployment: `b7eb0c58-9922-4e9f-8f60-2772c27d4de6`, URL `https://b7eb0c58.florial.pages.dev`; build/deploy success 2026-11-10 05:37:52 UTC; production aliases `florial-bg.com` и `www.florial-bg.com`.
- CI на исходном PR head: D1 migration validation #858 — success; Blog and Studio validation #726 — success. Cloudflare Pages build/deploy на итоговом merge commit также завершился success. GitHub Actions connector не предоставил отдельный run для поздних коммитов PR; это отмечено как ограничение проверки.
- Если Vision не вернул коммерческое имя, AI enrichment больше не прекращается только по этой причине. Используется временная метка «Растение за идентификация», а генерация продолжается в осторожном режиме без видоспецифичных утверждений.
- При неустановленной идентичности кандидаты из одного визуального предположения не используются для автоматического подтверждения научного имени через GBIF.
- Manager предупреждает продавца и блокирует сохранение до замены временной метки реальным названием растения.
- Runtime файлы: `functions/api/manager/plants/ai-enrich.ts`, `src/manager/PlantCatalogManager.tsx`.
- Обновлены `docs/TECHNICAL_PASSPORT.md`, `CHANGELOG.md`, создана актуальная инструкция rev56.
- Sanity documents/schema/assets, D1 data/schema, dataset `production`, checkout/orders, global Header/menu/Footer, Cloudflare settings/secrets не изменялись.
- Авторизованный live photo acceptance остаётся открытым: нужно проверить результат на реальной фотографии в Manager после деплоя.

- В AI enrichment устранён ранний отказ `AI_PLANT_IDENTITY_UNCLEAR`, который прерывал весь процесс, если Vision не возвращал коммерческое имя, даже при наличии полезного визуального описания/кандидатов.
- При отсутствии уверенного имени используется только временная метка «Растение за идентификация». Генерация продолжается в осторожном режиме: модель не должна выдавать вид и видоспецифичный уход как установленные факты.
- Ботанические кандидаты при неустановленной идентичности не отправляются на автоматическое подтверждение GBIF; научное имя не заполняется на основании одного неуверенного визуального предположения.
- Manager показывает предупреждение и требует заменить временную метку реальным названием перед сохранением. Публикация/сохранение с временной меткой блокируется.
- Изменены только `functions/api/manager/plants/ai-enrich.ts` и `src/manager/PlantCatalogManager.tsx`.
- Санити-документы, схемы и assets, D1, dataset `production`, заказы, общая структура сайта, Header/menu/Footer, Cloudflare settings/secrets не изменялись.
- CI workflows на PR head initial commit: D1 migration validation #858 — success; Blog and Studio validation #726 — success. Последние два комментарных/логических изменения после запуска workflow не были отдельно подтверждены отдельным workflow run на их SHA; требуется финальная проверка CI для итогового PR head до merge.
- Live authenticated photo acceptance не выполнена; реальный результат модели нужно проверить в Manager после production deployment.

## 2026-11-10 — Manager растений: надёжность AI и индикация ожидания (PR #175)

- PR #175 merged by squash: `d76cf69a315aac6c688732922b2539ed97445dcb`.
- Production Cloudflare Pages deployment: `97ac4255-c6ec-4fe2-876c-4bab2d6cacac`, URL `https://97ac4255.florial.pages.dev`; build and deploy success at 2026-11-10 05:22:31 UTC; aliases `https://florial-bg.com` and `https://www.florial-bg.com`.
- CI: Blog and Studio validation #724 success; Florial D1 migration validation #854 success. Website lint, utility tests, website build, Pages Functions syntax, read-only migration dry-run and Sanity Studio build passed.
- Изменены только `src/manager/PlantCatalogManager.tsx` и `functions/api/manager/plants/ai-enrich.ts`.
- Workers AI vision and text model per-call timeout increased from 20 to 45 seconds; one bounded retry remains. Sanity image fetch increased 10→15 seconds; GBIF lookup 8→10 seconds; browser request timeout 150→300 seconds. Aborted browser requests are not retried.
- Manager now displays a compact elapsed-time counter and progress bar next to the photo AI button. The bar estimates elapsed request time and explicitly does not claim to represent the model's actual completion percentage.
- Failed AI responses now expose actionable Bulgarian messages, error code, processing stage and request ID. Vision timeout is distinguished from an inconclusive plant identification; text-generation timeout and invalid model JSON have separate messages.
- The earlier user-visible generic failures were consistent with the 20-second per-call cap being too aggressive for a multi-stage request (photo vision, optional botanical candidate lookup, three-language content generation and possible quality retry). Per-request runtime details for the user's earlier attempts were not present in retained telemetry, so the exact underlying provider error remains unconfirmed.
- No Sanity records/schema, D1 schema/data, irrigation catalogue, checkout/orders, global header/menu/footer, or Cloudflare settings/secrets changed.
- Authenticated live acceptance with a new plant photo is still pending. Owner/seller should retry after deployment and report the request ID if an error remains.

## 2026-11-10 — Manager растений: PR #173 опубликован в Production

- PR #173 merged by squash: `87048514d0ee5f73980b8ddf450ae0358bd76812`.
- Изменены только:
  - `src/manager/PlantCatalogManager.tsx`
  - `functions/api/manager/plants/ai-enrich.ts`
  - `functions/api/manager/plant-direct-lib.ts`
  - `functions/api/manager/plants.ts`
  - `functions/api/manager/plants/[id].ts`
- Production Cloudflare Pages deployment: `445cf59b-f019-471f-b567-d0758bf0b15e`, URL `https://445cf59b.florial.pages.dev`, build/deploy success 2026-11-10 05:04:16 UTC; aliases `https://florial-bg.com` and `https://www.florial-bg.com` assigned.
- CI on latest PR head: Blog and Studio validation #721 success (lint, utility tests, website build, Pages Functions syntax, migration dry-run, Sanity Studio build); Florial D1 migration validation #849 success.
- AI button `Попълни с ИИ` moved to the plant image area and becomes available after a main photo is added. A seller-entered name is no longer required.
- Cloudflare Vision model `@cf/meta/llama-3.2-11b-vision-instruct` now proposes a Bulgarian common name, likely botanical candidates, an allowed `productType`, and a category selected only from actual category IDs supplied by Manager. Low/medium visual confidence is explicitly warned; the seller can correct the name, type and category after AI completion.
- `scientificName` remains conservative: it is automatically populated only after an exact accepted GBIF species match with the existing high-confidence rules. A visual suggestion by itself is not scientific confirmation.
- The AI completion proof is HMAC-signed with the authenticated HttpOnly Manager session and bound to the selected main-image asset. It is valid for two hours. Create and edit APIs reject a save without a valid proof; changing the main image requires a new AI run. Manual correction of the suggested name/type/category after AI does not invalidate the proof.
- AI request waits are bounded: model calls 20 seconds each with one server retry, image fetch 10 seconds, GBIF lookup 8 seconds, browser request 150 seconds. The browser no longer repeats a full server AI timeout response; it shows a clear error instead of spinning indefinitely.
- Save/publish is enabled only after a successful AI run and at least one real size is entered (positive sale height or container volume). The same size requirement is checked by the server for both create and edit.
- On explicit save only, root legacy `priceEUR` is set to the minimum current `saleVariants[].priceEUR`; root `oldPriceEUR` is set to the minimum populated `saleVariants[].oldPriceEUR`, or null when no variant has an old price. Variant prices remain canonical for storefront/cart/order. Root `stockQuantity` is not aggregated or changed. No mass migration or existing Sanity document update was performed.
- No Sanity schema/documents/assets, D1 schema/data, irrigation dataset, checkout/orders, global header/menu/footer, or Cloudflare settings/secrets were changed.
- Manual authenticated end-to-end acceptance of a fresh plant photo by a seller/Owner is still pending. CI and production deployment are confirmed; a live Manager session test is required to confirm the model's real response for a sample photo.

## 2026-11-10 — PR #172 merged: восстановлено полноценное AI-заполнение растений

- PR #172 merged by squash: 6b10b44f999f2dbf40a46e447bbd9c1175a9756d.
- Runtime-файлы: functions/api/manager/plants/ai-enrich.ts, src/manager/PlantCatalogManager.tsx.
- Восстановлена генерация содержательных BG/RU/EN описаний с практическими разделами по освещению, почве, дренажу, поливу, подкормке, обрезке, посадке, сезонным особенностям и использованию в озеленении. Добавлена проверка полноты ответа и повтор генерации, если тексты слишком короткие.
- Ботанические кандидаты определяются по введённому названию, типу, категории и описанию продавца; фотографии не используются для определения вида. scientificName автоматически заполняется только при высокой уверенности AI и точном подтверждении GBIF: matchType=EXACT, rank=SPECIES, status=ACCEPTED, confidence >=95. Иначе научное имя остаётся пустым, кандидаты показываются Owner для проверки.
- Улучшен ALT основной фотографии: Vision ориентируется на выбранное растение, а не фон/ряд других товаров; пустой результат Vision повторяется один раз. ALT создаётся на BG/RU/EN только по видимым деталям.
- Возвращены Owner-only структурированные plantCare и careGuide; для Manager/Seller эти поля не возвращаются и не отправляются в API. Черноморская пригодность всегда остаётся needsVerification, пока Owner не проверит её.
- Добавлены серверный retry для временных/невалидных ответов модели, client retry для retryable ошибок и понятные stage/code диагностики. Все непустые ручные значения сохраняются.
- CI на итоговом PR head: Blog and Studio validation #714 — success; Florial D1 migration validation #840 — success. Проверены lint, utility tests, website build, Pages Functions syntax, migration regression и Sanity Studio build.
- Cloudflare Pages Production deployment bcca7c97-928f-4db5-a5e8-001314d23502, URL https://bcca7c97.florial.pages.dev, commit 6b10b44f999f2dbf40a46e447bbd9c1175a9756d: build и deploy success 2026-11-10 04:18:56 UTC; aliases florial-bg.com и www.florial-bg.com активны.
- Sanity schema/documents/assets, D1 schema/data, irrigation dataset production, checkout/orders, Header/menu/Footer, Cloudflare settings/secrets не изменялись. AI enrichment формирует черновик в форме; запись в Sanity происходит только после явного сохранения/публикации пользователем.
- Открытая приёмка: проверить AI в авторизованном Owner и Manager интерфейсе на новом/черновом растении. Реальный end-to-end запрос Workers AI + GBIF с авторизованной сессией ещё не выполнялся. Опубликованная карточка «Лавровишня храсти» не изменялась; её уже заполненные текстовые поля не будут автоматически перезаписаны текущим режимом заполнения только пустых полей. Для её исправления требуется отдельное согласованное действие.

## 2026-11-10 — PR #171 merged: упрощённый Manager растений опубликован в Production

- PR #171 (`feat(manager): simplify plant editor for Seller and Manager`) успешно объединён методом squash. Merge commit: `40b695821736b6499e58140337e8169d71f14279`.
- GitHub Actions прошли успешно на итоговом коде: Florial D1 migration validation run #831 и Blog and Studio validation run #707. Проверены lint, website utility tests/build, Pages Functions syntax, migration regression checks и Sanity Studio build.
- Cloudflare Pages Production deployment `ef7e07a9-09b3-4b9a-948d-0454ff05dbc5`, URL `https://ef7e07a9.florial.pages.dev`, commit `40b695821736b6499e58140337e8169d71f14279`: build success и deploy success (2026-11-10 03:37:28 UTC). Aliases `florial-bg.com` и `www.florial-bg.com` активны.
- PR scope: упрощение формы Seller/Manager; Owner сохраняет полный доступ к ALT, SKU, slug, переводам и SEO. Выбор только конечных категорий; автогенерация имени размера; проверка уникальности slug в опубликованных и draft документах; AI заполняет пустые описания, переводы, SEO и ALT основной фотографии.
- Изменены только `src/manager/PlantCatalogManager.tsx`, `functions/api/manager/plants.ts`, `functions/api/manager/plants/[id].ts`, `functions/api/manager/plants/ai-enrich.ts` и техническая документация.
- Не изменялись Sanity documents/schema/assets, D1 schema/data, irrigation dataset `production`, checkout/orders, Header/menu/Footer, Cloudflare settings/secrets. Live Sanity write operations не выполнялись.
- Открытая приёмка: проверить авторизованные Owner и Manager на реальном интерфейсе; Seller profile отсутствовал в последнем D1 audit, Seller-session QA остаётся pending. Дополнительные тестовые товары в Sanity не создавались.


- `src/manager/PlantCatalogManager.tsx`: Seller и Manager больше не показывают ALT, SKU товара/размера, slug, ручные переводы и SEO; Owner сохраняет полный доступ. Существующие скрытые значения остаются в состоянии формы и передаются при сохранении, чтобы не очищать уже заполненные данные.
- Категории в форме выбора и фильтре ограничены конечными категориями без родительских пунктов; при сохранении в payload остаются только выбранные конечные категории.
- Имя варианта автоматически формируется при пустом поле: высота → диапазон ±5% с округлением до целых и префиксом «Размер», объём контейнера → `C{литры}`. Автоимя обновляется при изменении высоты/контейнера до ручного редактирования. Внутренний флаг автоимени не передаётся в API.
- `functions/api/manager/plants.ts` и `functions/api/manager/plants/[id].ts`: при создании и ручном изменении Owner система проверяет slug в опубликованных и draft документах Sanity dataset `plants`; для новых товаров при совпадении добавляет суффикс `-2`, `-3` и т. д.; существующие URL не меняются без действия Owner.
- `functions/api/manager/plants/ai-enrich.ts`: AI response теперь возвращает ALT основной фотографии на BG/RU/EN; SEO H1/metaTitle/metaDescription возвращается для BG/RU/EN с безопасным локальным fallback, если модель не вернула обязательное значение.
- AI enrichment в UI заполняет пустые поля и сохраняет уже заполненные вручную значения: описания, переводы, SEO и ALT основной фотографии.
- Не изменялись Sanity документы/схема/assets, D1 данные/схема, irrigation dataset `production`, checkout/orders, Header/menu/Footer и Cloudflare settings/secrets.
- Проверки CI, PR review, merge и Production deployment — ожидают выполнения. Live Sanity write operations не выполнялись.

## 2026-11-10 — PR #170 merged, D1 0013 applied, Production deployment successful

- PR #170 (feat/manager-plants-direct-editor-final) was marked ready and merged into main.
- Merge commit: 24c90b929692fa6b7a306caf31a31803128ab203.
- Before merge, both GitHub workflows completed successfully on synchronized PR head 741ac6bffca48406fe6eaf28d64d87ee944bacd7: Florial D1 migration validation and Blog & Studio validation (including Sanity Studio build).
- Applied additive migration docs/migrations/0013_manager_product_audit.sql to Cloudflare D1 florial-db (database UUID 5fbb0e47-8439-493c-821a-6945eef7d8b2, EU jurisdiction). Verified schema_migrations contains 0013_manager_product_audit, table manager_product_audit, and append-only UPDATE/DELETE triggers. Existing tables and rows were not deleted or rewritten.
- Cloudflare Pages project florial automatically deployed merge commit to Production: deployment 832b9bbc-2777-4b48-96ed-5af252591a06, URL https://832b9bbc.florial.pages.dev, build and deploy stages success (2026-11-10 02:33 UTC).
- Custom domains florial-bg.com and www.florial-bg.com both report active in Pages.
- New Manager code is live. Scope: plant catalogue dataset plants; irrigation dataset production, Sanity schema/documents/assets, orders/checkout, public Header/menu/Footer and Cloudflare secrets/settings were not changed by this release.
- Live D1 still has active Owner and Manager profiles; Seller profile was not found. Seller-session QA and hands-on mobile/role acceptance remain pending. Pages Preview deployments remain disabled.
- No claim of end-to-end Manager CRUD against Sanity is made yet; production deployment success confirms build/deploy, not authenticated runtime acceptance.

## Точное подтверждение Cloudflare Pages deployments

- Commit `fb1d440251415fc31acfa31b216e82968aa2928c` → Production deployment `4d48f564-8845-4912-bbb3-723cebaebbc7`, status `success`, 2026-11-09 20:01 UTC.
- Commit `52f7192b4a1cbe37359f56de72e300e8fc1f7823` → Production deployment `0f1d33bb-739d-4758-9cb7-edb5a972ede1`, status `success`, 2026-11-09 20:06 UTC.
- Оба commit изменяли только пока не подключённый `src/manager/PlantCatalogManager.tsx`; `src/manager/ManagerApp.tsx` в main не импортировал его.
- Preview deployments для соответствующих feature branches были skipped с `preview_deployments_disabled`.

## 2026-11-09 — final CI result for plant Manager implementation

- Code commit `d53ba337c855e906873a1a7e27276e575e07559c` passed both GitHub workflows:
  - Blog & Studio validation: success — website lint, utility tests, website build, migration syntax/dry-run, Sanity Studio install/build.
  - Florial D1 migration validation: success — lint, website build, Pages Functions syntax, SQLite migration 0013 test.
- Later commit `b29803843eee4e2ded9e82705fad9320e5147718` contains documentation updates only; runtime code is unchanged from the fully validated code commit.
- CI does not validate live Sanity writes or live D1 migration; no Production data was changed.
- Preview deployment remains disabled and mobile acceptance remains open.

## Дополнение 2026-11-09 — UI media и AI ALT

- Редактор поддерживает выбор существующих Sanity assets через `PlantImageLibrary` и загрузку новых фотографий; обе операции доступны Owner/Manager/Seller.
- Поддерживается множественный выбор категорий и подкатегорий; основная категория задаётся отдельно, все ссылки сохраняются.
- При обычном редактировании неизменённый Portable Text сохраняет исходное форматирование; при ручном изменении текста он преобразуется в обычный Portable Text блок.
- AI использует Workers AI text model для описаний/переводов/SEO и Vision model для визуального ALT только основной фотографии. Остальные фотографии получают ALT вручную. Vision не определяет вид растения и не генерирует биологические свойства.
- Live D1 migration не применялась; изменения остаются в Draft PR #170.

## 2026-11-09 — PR #170 validation and deployment audit

- GitHub Actions at `495b873856202d9ab19e31d765bbe351dd66e16e`: Blog & Studio validation success; D1 migration validation success. Lint, website tests/build, Pages Functions syntax, SQLite migration test and Studio build passed.
- SQL test ran in isolated SQLite memory DB only. Live Cloudflare D1 `0013_manager_product_audit` remains unapplied.
- Pages Preview for PR branch is skipped because `preview_deployments_disabled`; no real preview/mobile acceptance.
- Two main commits `fb1d440251415fc31acfa31b216e82968aa2928c` and `52f7192b4a1cbe37359f56de72e300e8fc1f7823` changed only the currently unconnected `PlantCatalogManager.tsx` component. Both Pages Production deployments completed successfully; main `ManagerApp.tsx` does not import it, so the Manager UI/public behavior did not change. Full integration remains in Draft PR #170.
- Pages project still contains legacy environment variable names `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_PUBLISHABLE_KEY`. New code does not read them; they were not modified. Separate runtime usage audit is required before removal.
- No Seller profile found in live D1; Seller-session QA remains pending.

## 2026-11-09 — Manager растений: первая реализация в Draft PR #169

- В отдельной mainline-based feature branch подготовлен новый mobile-first Manager для dataset Sanity `plants`.
- Новые Pages Functions: `GET/POST /api/manager/plants`, `GET/PATCH /api/manager/plants/:id`, `POST /api/manager/plants/ai-enrich`, Owner-only `GET /api/manager/plant-audit`; общие функции — `plant-direct-lib.ts`.
- UI: `src/manager/PlantCatalogManager.tsx`; ManagerApp направляет все три роли в каталог, старый submissions workflow оставлен Owner-only архивом.
- Owner/Manager/Seller используют существующую D1 cookie session. Роли берутся из D1 profile; новая система не создаёт параллельную авторизацию.
- Sanity mutations ограничены dataset `plants`; создание idempotent, PATCH использует `ifRevisionID`; root legacy price/stockQuantity автоматически не переписываются.
- AI заполняет текст/переводы/SEO, не создаёт цены, SKU, варианты, остатки или ботанические сведения.
- Добавлена аддитивная SQL migration `0013_manager_product_audit` и SQLite regression test. Live D1 на момент read-only аудита остановлена на `0012_service_leads_manager`; migration 0013 не применялась.
- В live D1 обнаружены 1 активный Owner и 1 активный Manager; Seller profile не обнаружен. Реальные профили и данные не менялись.
- CI для PR #169 выполняется; Preview deployment настройкой Pages помечен как отключённый. Production rollout не выполнялся.
- Не затронуты Sanity schema/documents/assets, orders/checkout, irrigation dataset `production`, Header/menu/Footer, staff permissions, Cloudflare secrets/settings.

## 2026-11-09 — завершён read-only аудит цены/наличия растений

- `CategoryPage.tsx`: цена карточки растения — минимальная положительная `saleVariants[].priceEUR`; root price не используется. Наличие сначала берётся из root `stockStatus` (inStock/onRequest), затем из вариантов.
- `ProductPage.tsx`: цена и скидка выбранного размера берутся из варианта; статус/количество — вариант с root fallback.
- `CartPage.tsx`: цена варианта приоритетна, root price — fallback.
- `functions/api/orders.ts`: для plants обязателен `variantKey`; сервер проверяет цену по `saleVariants[].priceEUR`, отклоняет `outOfStock`, допускает `onRequest` с положительной ценой; фактический `stockQuantity` сейчас не проверяется. Order items сохраняют snapshot.
- `functions/api/manager/order-products.ts`: варианты растений выдаются отдельными selectable позициями; цена/наличие берутся из saleVariant.
- Спецификация уточнена: variant price — canonical; root price не синхронизировать автоматически; root stockStatus должен быть агрегатом для согласованности CategoryPage, но root stockQuantity не суммировать; mixed status в Manager list показывать отдельно.
- Дробный stockQuantity для растений не подтверждён; заказное количество integer 1–999.
- Это read-only аудит; runtime, Sanity, D1 и Production не менялись.

## 2026-11-09 — спецификация прямого мобильного Manager для растений

- Создана `docs/ROADMAP_MANAGER_PLANTS.md`: только Sanity dataset `plants`, роли Owner/Manager/Seller с direct create/edit/publish, Owner-only history и botanical fields, AI-enrich для всех ролей.
- Проверены текущие Manager files/API, D1 migrations, Sanity schema `product` / `plantSaleVariant`; read-only count: 36 опубликованных растений и 17 категорий.
- Зафиксировано, что текущий Manager ещё использует `catalog_submissions` и отдельный approval/publish workflow; текущий publish endpoint ограничен Owner/Manager и ровно одним sale variant; AI endpoint привязан к submission и не разрешает Seller.
- Отдельно отмечено несоответствие root `priceEUR` и variant prices в части legacy документов; storefront/cart/order price contract должен быть проверен до реализации.
- Это документационная работа в branch `docs/manager-plants-direct-management`; runtime, Sanity, D1 data/schema, staff permissions, orders и Production не изменялись. CI/deployment для этой ветки не заявляются.

## 2026-11-09 — приостановка CLS-оптимизации и возврат к предыдущему route layout (PR #163)

- PR #163 merged squash; merge commit `a12068bc3a8a4707f70e19abc76ecf382d98eabe`.
- Отменён только route-content height reservation из PR #156 в `src/App.tsx`.
- Отменён только SEO fallback image dimension helper из commit `9bd5d3f`: исходный fallback HTML возвращён к прежней разметке; helper и его изолированный тест удалены.
- Сохранены responsive images, Sanity API CDN, lazy route chunks, Hero LCP, исправление Manager PR #161 и все прочие функции.
- GitHub Actions D1 validation run `42652345312` и Blog/Studio validation run `42652345147` — success; lint, utility tests, website build, Pages Functions syntax, migration syntax/read-only dry-run и Sanity Studio build прошли.
- Cloudflare Pages Production deployment `6cab6c9b-7490-4b1e-8bb2-57fcc9c53070` — build/deploy success; aliases `florial-bg.com` и `www.florial-bg.com`.
- Browser Rendering вернул HTML главной; дальнейшие route requests были ограничены HTTP 429, поэтому полная browser route regression не подтверждена. Новые CLS/Lighthouse/INP измерения не проводились.
- Header, меню, Footer, Sanity, D1, API, Manager, checkout и Cloudflare configuration не изменялись. Заказы, оплаты и реальные заявки не создавались.

## 2026-11-09 — исправление отправки заявок на растения из Manager (PR #161)

- Исправлен серверный переход `draft → submitted` для роли `owner`: владелец теперь может отправить собственную новую заявку на проверку.
- Для `seller` сохранена и дополнительно проверена возможность отправлять только собственную заявку; продавец не может отправлять чужие заявки, переводить их в review/approval/rejection или публиковать.
- Матрица статусов вынесена в `canSetCatalogSubmissionStatus` в `functions/api/manager/_lib.ts`; endpoint `functions/api/manager/data.ts` использует единый helper. Права менеджера по-прежнему зависят от индивидуальных permissions.
- Добавлен `tests/catalog-submission-status.test.mjs`: шесть сценариев для owner, seller, manager и защищённых статусов публикации.
- PR #161 merged squash; merge commit `3f8a363ee60b6355209c36d821d50ab80267d806`.
- GitHub Actions: Blog and Studio validation run `42649059860` — success; D1 migration validation run `42649059911` — success. Проверки: lint, `npm test` (34 passed, 0 failed), Vite production build, Pages Functions syntax, read-only description migration dry-run, Sanity Studio build и D1 migration validation.
- Cloudflare Pages Production deployment retry `35abbc66-d88a-4492-8783-87f827642441` для merge commit завершился `success`; aliases `florial-bg.com` и `www.florial-bg.com` назначены. Первичная попытка `b60516f3-3980-403e-b499-37c13f60360d` завершилась transient `Unknown internal error occurred` на публикации Function; retry прошёл успешно.
- Не выполнялись D1 migrations или записи в Production D1; реальные заявки, профили сотрудников и события не изменялись. Sanity documents/assets/schema не изменялись. Не затрагивались Header, меню, Footer, корзина, checkout, заказы и публичный каталог.
- Отдельные авторизованные browser sessions Owner/Seller не использовались; фактический role matrix подтверждён unit tests, но не live submit тестовой заявкой. Тестовые заявки не создавались.

## 2026-11-09 — PR #156: reserve shared route content height and post-release CLS verification

- PR #156 merged into `main`: merge commit `70335b7064e6c61c9d53b4c3f3769fd91c8f5ee2`; changed only `src/App.tsx` (+8 lines).
- Added `shouldReserveRouteContentHeight` for category, product, service-detail, search and blog routes; the existing Suspense boundary now sits inside a shared `flex-grow min-h-screen` content wrapper for those routes. This keeps the Footer outside the initial viewport while route chunks/data resolve.
- Header, menu, Footer component, individual page components, page content, routes, SEO, product/cart/checkout/order/Manager logic, Sanity documents/schemas, D1, APIs, Cloudflare settings/rules/secrets and environment variables were not changed.
- CI passed: Florial D1 migration validation and Blog and Studio validation. Website lint/build, Pages Functions syntax, utilities tests, D1 read-only dry-run and Sanity Studio build all succeeded.
- Production deployment `5658ac34-ce79-440a-ac9b-57262ef13ba3` from `main` commit `70335b7064e6c61c9d53b4c3f3769fd91c8f5ee2` succeeded and owns aliases `florial-bg.com` and `www.florial-bg.com`.
- Controlled mobile CLS retest (390×844, CPU 4×, 150 ms, 10/1.5 Mbps, cache disabled, 3 runs): homepage median `0.0002`; irrigation category `0.3441`; product `0.0002`; blog `0.0002`; article `0.0143`. Before PR #156: `0.0002`, `1.0443`, `0.7005`, `0.6124`, `0.7805` respectively. Footer-driven shifts on product/blog/article are effectively eliminated; category improved by about 67%, but retains a separate `0.34385` shift in two of three runs whose source node is not exposed by the browser Performance API. Do not claim category CLS is fixed.
- Post-release smoke: all tested routes returned HTTP 200; zero failed images. Category plants 29/28 responsive srcsets; search 45/44; planting service 9/8; about 8/7; contacts 3/0; cart 1/0; irrigation category 32/31; product 4/3; blog 23/22; article 5/4. SPA category → product → Back → Forward navigation succeeded.
- Short pages `/about`, `/contacts`, `/cart` do not receive the `min-h-screen` route wrapper; the wrapper applies only to dynamic/long routes. Their page content and route rendering remain intact.
- Remaining: investigate category-specific CLS residual; repeat desktop CLS/INP and Lighthouse/field CrUX when available. This PR does not claim overall site speed or Core Web Vitals are fully optimized.

---
## 2026-11-09 — Controlled route CLS audit and stale-base deployment root cause

- Repeated controlled mobile route CLS capture on current Production (`390×844`, CPU 4×, 150 ms latency, 10 Mbps down / 1.5 Mbps up, browser cache disabled; 3 runs per route). Session-window grouping: 1-second gap, 5-second maximum window.
- Median session CLS: homepage `0.0002`; irrigation category `/category/vsichko-za-polivane` `1.0443`; product `/product/musa-banana` `0.7005`; blog `/blog` `0.6124`; article `/blog/montazh-podmyana-remont-razpruskvachi-nesebar` `0.7805`. Values reproduced in all three runs per route in this lab browser. These are lab measurements, not field CrUX data.
- The dominant layout-shift source is the `FOOTER` element on category, product, blog and article routes. Category also has an earlier shift from unidentified nodes. The repeated pattern is consistent with short route loading placeholders being replaced by full asynchronous page content in `src/App.tsx`, causing the Footer to move. Do not edit Footer.
- Confirmed the earlier Pages alias mismatch was caused by stale-base commits being deployed from `main`: commit `51ef6b56...` (MD2 rev35) has parent `612b4713...` and its tree predates PR #148–#152; commit `6a4eea12...` (MD2 rev41) has parent `2f35bf31...` and predates PR #152. Their successful Pages builds served older runtime bundles. This was not a browser cache issue.
- Current main chain is `a88ce6ca...` (PR #152 runtime) → `859dfb10...` (MD2 rev42) → `81114ccd...` (PR #154 documentation recovery). Current Production deployment `28d3d2c0-6046-4c75-8a2c-723b4e89c9eb` is successful and aliases `florial-bg.com` and `www.florial-bg.com`; it serves `index-DFmXNYJ3.js` with the correct PR #148–#152 runtime.
- No application code, Sanity documents/schemas, D1 data, order APIs, Manager, Header/menu/Footer, Cloudflare cache rules/settings/secrets or environment variables were changed during this CLS audit. The shared loading-area fix in `src/App.tsx` requires explicit user approval under MD2 rev42.
- Detailed report: `docs/performance/POST_OPTIMIZATION_ROUTE_CLS_2026-11-09.md`.

---
## 2026-11-09 — Production deployment recovery after Pages alias mismatch

- Audit found that `florial-bg.com` was serving deployment `2ea7f7f0-3340-4cea-b64d-0bd5e20c7fb2` from commit `51ef6b56f475232275dceb0a5ad94310cee9d768`, whose published bundle was the older `index-DVSEkUpQ.js` (742,368 B). The correct build from current `main` commit `859dfb10c75108d9a4609de424b420fa622bac68` was already available as deployment `146a68ed-b69b-46c8-b470-ff58ba1ae201` but did not hold the production aliases.
- Compared deployment assets: the correct deployment serves `index-DFmXNYJ3.js` (357,247 B), containing route-level chunks, responsive image helper widths including 160w/240w and the PR #152 Hero image implementation.
- Used the Cloudflare Pages deployment rollback operation to restore deployment `146a68ed-b69b-46c8-b470-ff58ba1ae201` to production. Rollback completed successfully; aliases now include `https://florial-bg.com` and `https://www.florial-bg.com`.
- Production smoke at 390×844: `/`, `/category/rastenia`, `/category/vsichko-za-polivane`, `/product/musa-banana`, `/search?q=контролер`, `/blog`, `/blog/montazh-podmyana-remont-razpruskvachi-nesebar`, `/services/zasazhdane-na-rasteniya` all HTTP 200.
- Responsive image checks: homepage 23 images/22 srcsets; plant category 29/28; irrigation category 32/31; product detail 4/3; search 45/44; blog 23/22; article 5/4; planting service 9/8. Zero failed images and zero browser JavaScript page errors. Homepage Hero has an eager high-priority Sanity image.
- No application source files, Sanity documents/schemas, D1 data, order APIs, Manager, Header/menu/Footer, Cloudflare settings, cache rules, secrets or environment variables were changed. Only the existing Pages deployment alias was rolled back to a previously successful build.
- Remaining: investigate why the later deployment from commit `51ef6...` produced an older runtime bundle; repeat controlled CLS capture on internal routes. The proposed shared loading-area change in `src/App.tsx` remains blocked pending explicit user approval under MD2 rev42. No shared layout or Footer changes made.

---
## 2026-11-09 — Homepage Hero LCP (PR #152)

- PR #152: [optimize homepage Hero LCP image](https://github.com/omaraandrey-dev/florial/pull/152), merge commit `a88ce6ca513abcad4b7ee107c441fa62ec570ec3`, Production deployment `6cad50d7-291a-4004-ae15-b77786f3d292` — success.
- Controlled PerformanceObserver capture confirmed the actual HomePage LCP element was the CSS Hero background PNG (1518×957, 2,704,931 B).
- Replaced only the background image with a decorative responsive `img` using the existing Sanity helper; `srcSet`, `sizes=100vw`, `auto=format`, `fit=max`, `q=75`, eager loading and `fetchPriority=high`. Same centered cover crop, same `rgba(247,248,241,0.68)` overlay and unchanged Hero section/content.
- Mobile profile 390×844, CPU 4×, 150 ms, 10/1.5 Mbps, cache disabled, 3 runs: LCP median 3,620→696 ms (−80.8%); image 2,704,931→17,439 B (−99.4%); CLS 0.00025→0.00025.
- Desktop profile 1440×900, same network/CPU profile, 3 runs: LCP median 3,908→912 ms (−76.7%); image 2,704,931→141,597 B (−94.8%); CLS 0.01417→0.01417.
- Browser selected 480w AVIF on mobile and 1518w AVIF on desktop. No preload hint added.
- CI: website/Studio validation `42604050648` and D1 validation `42604050707` — success.
- Additional regression finding: homepage CLS remains low, but category/product/blog/article routes show large shifts while async route content replaces short loading states. Category source inspection shows the Footer moving from the viewport to below the fold. Likely shared loading-area reservation issue in `src/App.tsx`; no fix applied because it affects shared layout and requires explicit approval. Report: `docs/performance/POST_OPTIMIZATION_HERO_LCP_2026-11-09.md`.
- Header logo (~656 KB), Header/menu/Footer, Cart/checkout, Manager, Sanity documents/schemas, D1 data, API/order logic and Cloudflare settings were not changed.

---

## 2026-11-09 — Sanity CDN и адаптивные изображения (PR #148–#150)

- PR #148: [responsive Sanity images](https://github.com/omaraandrey-dev/florial/pull/148), merge commit `0b72d45021230e7d286b42dfb116acd6ca47ee80`, Production deployment `113205bf-630b-4586-a873-223dac8a9140` — success. Общий helper `src/lib/sanityImage.ts` применён к HomePage cards, BlogSection, BlogPage, BlogPostPage/Portable Text, ServicePage и AboutPage.
- PR #149: [Sanity API CDN split](https://github.com/omaraandrey-dev/florial/pull/149), merge commit `606d7c8c26daee641a1890a786b54b1decda5340`, Production deployment `6b84da59-f2a8-4d8b-90a1-ed415d2272b9` — success. Public published content uses `sanityClient` / `publicPlantsClient` with `useCdn: true` and `perspective: 'published'`. Product/plant product price-stock queries, product search/details, delivery tariffs, Manager reads and order validation remain live via `sanityLiveClient` / `plantsClient` or direct server API.
- PR #150: [catalog and product images](https://github.com/omaraandrey-dev/florial/pull/150), merge commit `2f35bf3151f68ecb64288ba861b97b084d21b1c9`, Production deployment `100ac60e-28b9-4da3-8dc1-7197743844c4` — success. Responsive images added to CategoryPage, ProductPage and public product search; below-first-four category cards are lazy-loaded.
- Production helper uses Sanity responsive widths 160–1600w, `srcSet`, `sizes`, intrinsic dimensions, `fit=max`, `auto=format`, `q=75`. No Sanity documents/schema or data changed.
- Controlled `/category/rastenia` mobile profile: 390×844, CPU 4×, latency 150 ms, 10/1.5 Mbps, browser cache disabled, 3 runs. Median FCP 428→408 ms; DCL 575→562 ms; load event 691→691 ms. Do not interpret these small timing differences as a large page-speed gain.
- Category initial image-response capture: approximately 17.9 MB before PR #150 versus 1,081,732 B after (about 94% lower). Before: 26 original image responses/no srcSet. After: 28 of 29 DOM images have responsive srcSet; 17 images load initially, all 29 load after scroll, zero failed images. The post capture includes the untouched Header logo and an original social-preview image request. Details: `docs/performance/POST_OPTIMIZATION_CDN_AND_IMAGES_2026-11-09.md`.
- Read-only Sanity comparison: CDN cache policy 60 seconds; repeated simple query cache hits about 10–12 ms versus 116–140 ms against live API in the same browser session. Browser network confirms public content via `apicdn.sanity.io` and price/stock/delivery queries via live `api.sanity.io`.
- Cloudflare audit: hashed JS/CSS are `HIT` with year-long immutable cache; HTML remains `DYNAMIC` despite `s-maxage=300`. No custom Cache Rules/Page Rules found. No Cloudflare settings/rules/secrets changed.
- SPA mobile regression after PR #147: Home → Services → planting service; Back/Forward and scroll restoration within 20 px; no JS page errors or failed images. Product detail `/product/musa-banana` and public content routes render with no failed images.
- CI: PR #148 Blog/Studio runs `42600383444`, `42600375484` and D1 run `42600375557` — success; PR #149 Blog/Studio `42601448043` and D1 `42601447670` — success; PR #150 Blog/Studio `42602177767`, `42602171310` and D1 `42602171428` — success.
- Header logo (1547×581 PNG, about 656 KB) and HomePage Hero background intentionally remain unchanged; Header/menu/Footer layout was not touched. Header logo optimization requires separate approval.
- Lighthouse/CrUX, LCP, INP and CLS are still unmeasured. Public HTML edge caching remains a separate task; do not enable broad cache rules without path-specific exclusions for Manager, API, cart, checkout, orders and personalized routes.

---

## 2026-11-09 — Отложенная загрузка публичных страниц (PR #147)

- PR #147: https://github.com/omaraandrey-dev/florial/pull/147 — squash merge в `main`; merge commit `b35b5e499700d0330a7ea43ca1ca09e4f6cad7e8`.
- Изменён только `src/App.tsx`.
- `HomePage` остаётся в initial bundle. Десять остальных page components переведены на React.lazy named-export imports: AboutPage, CartPage, ContactsPage, ServicesListPage, ServicePage, CategoryPage, ProductPage, BlogPage, BlogPostPage, IrrigationSupportPage.
- Добавлена одна Suspense boundary вокруг route content. Header и Footer остаются снаружи; fallback использует существующую локализуемую строку `Зареждане на страницата...`. Route predicates, callbacks, state, Sanity fetches, props и SEO в самих страницах не менялись.
- CI Blog and Studio validation run `42592562970` — success (lint, utility tests, website build, migration syntax, read-only migration dry-run, Studio install/build). D1 validation run `42592563158` — success.
- Production Cloudflare Pages deployment `20836dfd-7536-4379-be50-2c865800c814` — success; deployed commit совпадает с merge commit; aliases `florial-bg.com`, `www.florial-bg.com`.
- Live direct-route smoke: homepage BG/RU/EN; /about; /cart (пустая корзина); /contacts; /services; planting service; irrigation delivery support; plant/equipment category roots; Rain Bird valve product; Trachycarpus product; /blog; Rain Bird article; search Rain Bird (130 results). Все 16 адресов отрендерили содержимое; Suspense/loading placeholders не остались.
- Production build chunks: `index` 388.90 kB raw / 106.91 kB gzip против предыдущего PR #146 `index` 620.15 kB raw / 163.82 kB gzip. Main entry уменьшился на 231.25 kB raw и 56.91 kB gzip (≈34.74% gzip). Отдельные lazy chunks: BlogPage 3.67/1.68 kB, ContactsPage 7.23/2.48 kB, BlogPostPage 8.67/3.27 kB, ServicesListPage 12.21/4.28 kB, CartPage 23.14/6.16 kB, IrrigationSupportPage 24.19/7.31 kB, ServicePage 26.27/8.35 kB, AboutPage 35.76/9.59 kB, ProductPage 46.80/12.52 kB, CategoryPage 47.41/12.60 kB (raw/gzip). Это build artifact gzip comparison, не live wire transfer и не общий page speed result.
- Полная SPA navigation/scroll restoration regression и post-release browser resource list после PR #147 не завершены; Firecrawl interaction в момент проверки вернул concurrency limit. Direct route rendering проверен.
- No Sanity schema/documents, D1, API, Manager, cart/checkout logic, Header/menu/Footer layout, Cloudflare settings/secrets changed. No real order created.

---

## 2026-11-09 — Отложенная загрузка Manager (PR #146)

- PR #146: https://github.com/omaraandrey-dev/florial/pull/146 — squash merge в `main`; merge commit `eef48358030cc04c7c8105f66b74013cfc20997a`.
- Изменён только `src/main.tsx`.
- Static import `ManagerApp` заменён на `lazy(() => import('./manager/ManagerApp'))`. Компонент загружается только при первоначальном URL `/manager` или `/manager/*`; добавлен небольшой Bulgarian Suspense fallback `Зареждане на панела за управление…`.
- Public branch `LanguageProvider + App`, точная route detection, Manager auth/session/API logic, permissions и интерфейс не менялись.
- CI Blog and Studio validation run `42591541092` — success (lint, utility tests, website build, migration syntax, read-only migration dry-run, Studio install/build). D1 validation run `42591541240` — success.
- Production Cloudflare Pages deployment `5ae924f2-29ba-446b-ab8c-be44e121eabb` — success; deployed commit совпадает с merge commit; aliases `florial-bg.com`, `www.florial-bg.com`.
- Live smoke: `/` BG и `/?lang=ru` рендерятся; `/manager` и `/manager/` показывают существующий болгарский экран входа. На public homepage loaded JS assets: `index-yNnEwJtM.js` и runtime; ManagerApp chunk отсутствует. На `/manager` загружается отдельный `ManagerApp-BJhBJlxh.js` (47,518 B transfer) и вызывается auth bootstrap endpoint. Вход не выполнялся, реальные данные не менялись.
- Single unthrottled remote-browser JS timing sample, viewport 1920×993: до изменения один main JS asset — 209,165 B transfer; после на public route index 160,495 B + runtime 656 B = 161,151 B, на 48,014 B (22.96%) меньше. Manager chunk 47,518 B загружается только на /manager. Это один desktop sample без CPU/network throttling и cache control, не controlled mobile baseline и не измерение общей скорости страницы.
- No changes to ManagerApp source, API, D1, Sanity, cart/checkout, Header/menu/Footer, Cloudflare settings/secrets.

---

## 2026-11-09 — Компактные карточки блога и устранение повторной загрузки (PR #145)

- PR #145: https://github.com/omaraandrey-dev/florial/pull/145 — squash merge в `main`; merge commit `6897cb1ad4ef4bb8429838c83f11c515ad9fec80`.
- Runtime files: `src/lib/blog.ts`, `src/components/Header.tsx`, `src/components/BlogSection.tsx`, `src/pages/BlogPage.tsx`, `src/pages/BlogPostPage.tsx`.
- Введена compact blog-card GROQ projection: `_id`, slug, publishedAt, cover URL/ALT/caption, BG/RU/EN title, shortDescription, coverAlt. Из list projection исключены Portable Text body, gallery, SEO и tags.
- Полная detail projection оставлена для одной статьи по slug; сохраняет все локализованные body, SEO, tags, cover и gallery.
- `fetchBlogPosts(limit)` использует in-memory promise cache на 60 секунд с отдельными ключами для top-3 и полного списка. Header и BlogSection запрашивают один и тот же top-3 promise; ошибки удаляют соответствующую запись cache, устаревший запрос не может удалить более новую запись.
- `/blog` и related articles используют compact cards. `BlogPostPage` загружает полный текст только для открытой статьи, а список похожих статей получает из compact projection.
- Sanity read-only: top-3 compact projection вернула 3 документа (ответ инструмента 4,668 символов); полный список — 22 документа (29,597 символов). Это длина вывода read-only query, не encoded network transfer.
- Full detail projection проверена на опубликованных статьях: `montazh-podmyana-remont-razpruskvachi-nesebar` — 47,544 символа; `rain-bird-oborudvane` — 35,000 символов. BG/RU/EN Portable Text, cover, gallery и SEO поля сохраняются; Sanity dataset `production`, project `bxvcy0qs`. Никаких Sanity writes/schema changes.
- CI Blog and Studio validation run `42590188304` — success: lint, utility tests, website build, migration syntax, read-only migration dry-run, Studio install/build. D1 validation run `42590188234` — success.
- Cloudflare Pages Production deployment `1f9145d2-7aeb-46e7-840d-e79af9e70a68` — success; deployed commit совпадает с merge commit; aliases `florial-bg.com` и `www.florial-bg.com`.
- Live rendered smoke BG/RU/EN: homepage — 3 article cards; `/blog` — 22 article links; Rain Bird article detail — full localized content, cover/gallery and related links; no blog loading placeholders. Header Portfolio menu was opened and displayed 3 recent article links plus full blog CTA.
- No visual/layout changes to Header/menu/Footer; no cart/checkout, Manager, D1, API, Sanity content/schema or Cloudflare configuration changes.
- Live PerformanceResourceTiming check after release: 8 Sanity API URLs, all distinct; one compact top-3 blogPost query (158 ms). Previous diagnostic had 9 Sanity requests including duplicate blog query. This confirms one duplicate request was removed. Cross-origin transferSize/encodedBodySize/decodedBodySize are 0; this is not a byte measurement or controlled baseline capture. Lighthouse/LCP/INP/CLS not measured; do not claim an overall speed percentage.

---

## 2026-11-09 — Post-release Sanity diagnostic after PR #142–#144

- Создан отчёт `docs/performance/POST_OPTIMIZATION_SANITY_DIAGNOSTIC_2026-11-09.md`.
- Remote browser не поддержал viewport 390×844, cache disable и throttling; Performance API cross-origin `transferSize=0` не подходит для подсчёта полного transfer.
- Дополнительные read-only Sanity fetch с `cache:no-store` измерили 1,077,038 B decoded response bodies across 9 requests. Не сравнивать с baseline encoded transfer и не указывать процент ускорения.
- Два одинаковых blogPost-запроса по 145,912 B каждый всё ещё выполняются при загрузке главной; обе проекции включают body и gallery. Следующий этап — единая compact blog-card projection.
- Lighthouse/LCP/INP и controlled CDP post-release measurement остаются открытыми.

---

## 2026-11-09 — Компактная загрузка категорий по требованию (PR #144)

- PR #144: https://github.com/omaraandrey-dev/florial/pull/144 — squash merge в `main`; merge commit `dd129898f207018e5124f7fa2604ff9a727ccd9a`.
- Изменён только `src/App.tsx`.
- Первоначальные equipment и plant category GROQ projections теперь возвращают компактный индекс: ID, name, локализованные имена, slug, sortOrder, parentId, image URL/ALT/TITLE и флаг типа каталога. Убраны полные description, SEO и helpBlock, а также полные переводы категорий.
- При открытии конкретного `/category/:slug` приложение выбирает корректный Sanity dataset (`production` или `plants`) и запрашивает полную запись категории: локализованные descriptions, SEO/H1/noIndex, helpBlock, изображение и иерархию.
- CategoryPage ожидает загрузку деталей до рендера. Добавлены cancellation guard при смене маршрута, защита от показа устаревшей категории и fallback на компактную категорию при ошибке detail-запроса.
- Сохранены данные, нужные Header/menu, HomePage, AboutPage, ProductPage breadcrumbs и CategoryPage subcategory cards: локализованные имена, slug, parentId, sortOrder, image URL/ALT/TITLE, isPlantCategory.
- Sanity read-only GROQ queries compact/detail проверены на project `bxvcy0qs`, datasets `production` и `plants`; обе выборки detail выполнились успешно. Никаких Sanity document/schema writes.
- CI PR #144: Blog and Studio validation run `42588551106` — success (lint, utility tests, website build, migration syntax, read-only migration dry-run, Sanity Studio install/build); D1 validation run `42588551110` — success.
- Cloudflare Pages Production deployment `d93cc80d-1475-49d1-a798-a08587b6b2dd` — success; deployed commit совпадает с merge commit; aliases `florial-bg.com` и `www.florial-bg.com`.
- Live rendered smoke: plant root `/category/rastenia` BG/RU/EN; irrigation root `/category/vsichko-za-polivane` BG/RU/EN; child categories `/category/palmi-yuki`, `/category/klapani`; categories with configured helpBlock `/category/rotorni-razprskvachi` BG/RU and `/category/tsitrusi` BG/EN. Confirmed localized H1/title/descriptions, images, category/product cards and help text; no category loading placeholder remained after client-side load.
- Не менялись Sanity schema/documents, product data/queries, search, cart/checkout, D1, API, Manager, Header/menu/Footer layout, Cloudflare settings/secrets. Real orders were not created.
- Post-release network transfer/Lighthouse/LCP/INP/CLS measurement for PR #144 not yet performed; no percentage improvement claimed.

---

## 2026-11-09 — Компактный каталог, детали товаров по требованию и 6 карточек на главной (PR #143)

- PR #143: https://github.com/omaraandrey-dev/florial/pull/143 — squash merge в `main`; merge commit `e7d33432b134825dc2fb065a8e254b363e73e67d`.
- Runtime-файлы: `src/App.tsx`, `src/pages/HomePage.tsx`.
- Главная: отсортированные категории растений и поливочного оборудования ограничены первыми 6 карточками в каждом блоке. Порядок и приоритет категорий сохранены. Добавлены локализованные CTA в полные каталоги `/category/rastenia` и `/category/vsichko-za-polivane`.
- Первоначальные GROQ-запросы товаров и растений стали компактными: поля карточек, цены, наличие, артикулы, категории и связи, нужные каталогам; для растений сохранены saleVariants и только четыре plantCare-поля, необходимые фильтрам. Из начальной загрузки убраны описания, галереи, SEO, manuals/catalog PDFs, спецификации, compatibility, care guides и связанные материалы.
- Полные записи оборудования и растений запрашиваются только при открытии detail route. Detail-запросы сохраняют поля ProductPage, включая галереи, Portable Text, SEO, характеристики, совместимые данные, состав комплектов, related products/content, plant care/care guide и sale variants. Для растений связанные услуги/статьи и рекомендованный irrigation product разрешаются при открытии растения.
- Полнотекстовый поисковый индекс загружается только на /search; сохранён поиск по названиям, описаниям, категориям и характеристикам оборудования. Ошибки отдельных поисковых датасетов и вторичных plant lookups обрабатываются независимо.
- Sanity read-only проверка GROQ: компактные equipment/plant projections, detail queries, kitComponents, recommended irrigation product и plant related-content запросы выполнены успешно на project `bxvcy0qs`, datasets `production` и `plants`. Никакие Sanity documents/schema не изменялись.
- CI PR #143: Blog and Studio validation run `42587640231` — success (lint, utility tests, website build, migration syntax, read-only migration dry-run, Sanity Studio install/build); D1 validation run `42587640149` — success.
- Cloudflare Pages Production deployment `7169a06c-cd7d-4184-b47c-083a9f3cdb2a` — success; deployed commit совпадает с merge commit; aliases `florial-bg.com` и `www.florial-bg.com`.
- Live rendered smoke: homepage BG/RU/EN — ровно 6 plant-category и 6 irrigation-category карточек + соответствующие catalog CTA; оба root catalog routes доступны; equipment product Rain Bird 100-PGA-9V; plant Trachycarpus detail BG/RU/EN и variants; irrigation kit detail и components; plant filters; search `Rain Bird` — 130 results. После ожидания client-side Sanity load промежуточные loading messages отсутствуют.
- Не проверялись реальный add-to-cart click, checkout/order creation, browser console и полная ручная SPA-регрессия. Реальные заказы не создавались.
- Измерение post-release transfer size / Lighthouse / LCP / INP для PR #143 не выполнялось. Не приписывать этому PR конкретный процент ускорения до повторного browser/network capture.
- Не менялись Sanity data/schema, D1, API, Manager, cart/checkout logic, Header/menu/Footer, Cloudflare settings/secrets или environment variables.

---

## 2026-11-09 — Оптимизация загрузки страниц услуг (PR #142)

- PR #142: https://github.com/omaraandrey-dev/florial/pull/142 — squash merge в `main`, commit `e9b49a42ee7cfdfd385cf7fce8706ab71c93b7bb`.
- Изменён только `src/App.tsx`: первоначальный GROQ-запрос услуг теперь загружает компактные поля для меню, главной, списка услуг и About; полные описание, hero, галерею, content blocks, related content, преимущества, этапы, CTA, форму и SEO запрашивает отдельный запрос на странице конкретной услуги.
- Сохранены локализованные имена/краткие описания BG/RU/EN, существующий slug, сортировка и специальный маршрут доставки. Добавлены состояния загрузки деталей и отмена устаревшего запроса при смене маршрута.
- CI PR #142: Blog and Studio validation run `42584605993` — success (lint, utility tests, website build, migration syntax check, read-only migration dry-run, Sanity Studio dependencies/install/build); D1 validation run `42584606037` — success.
- Cloudflare Pages Production deployment `001a7aeb-a6f7-4bd0-b963-d9a1f38f2ca0` — success; deployed commit совпадает с merge commit `e9b49a42ee7cfdfd385cf7fce8706ab71c93b7bb`; aliases `florial-bg.com` и `www.florial-bg.com` назначены.
- Live rendered smoke после ожидания client-side загрузки: услуга посадки открылась на BG/RU/EN с локализованным содержанием; страница `/services` доступна и отображает список услуг. Мгновенный scrape до завершения клиентского запроса показывал промежуточный текст «Зареждане на страницата...»; после ожидания 7 секунд полное содержимое получено. Browser console и ручной SPA-клик-тест в этой проверке не выполнялись.
- Не менялись товары/растения/категории, поиск, фильтры, корзина, checkout, Manager, Header/menu/Footer, Sanity schema/documents, D1 data, API и Cloudflare settings. В initial product/plant queries пока сохраняются тяжёлые поля; оптимизация каталога продолжается отдельным этапом.
- В Cloudflare Pages environment metadata обнаружены legacy-переменные с префиксом `SUPABASE`. Это не доказывает использование Supabase приложением и не относится к PR #142. Ничего не удалялось и не менялось; проверить ссылки в исходниках и согласовать отдельную очистку. Вопрос: разрешить ли отдельную проверку и удаление неиспользуемых legacy env vars после подтверждения отсутствия runtime-зависимостей?

---

## 2026-11-09 — MD2 rev33: homepage image optimization checkpoint

- Published new instruction edition `docs/ИНСТРУКЦИЯ(2)_FLORIAL_АКТУАЛЬНАЯ_09-11-2026_rev33.md`, commit `a4ff4c5652a03ecb282a474a28994e71b18b6dc9`.
- rev33 preserves rev32 and records PR #141, production deployment, CI, before/after mobile network measurements, remaining Lighthouse/LCP/desktop checks and the next Stage 1 consumer-map task.
- Previous MD2 editions remain intact; no historical instruction was overwritten.

## 2026-11-09 — Homepage responsive image optimization (PR #141)

- PR #141 merged squash in `main`: `b635aa4e307da86b11f70595f9da8a3c3d444074`; only `src/pages/HomePage.tsx` changed.
- Added responsive Sanity CDN image URLs for homepage service/plant-category/equipment-category cards (320–1200w), `srcSet`, `sizes`, `fit=max`, `auto=format`, `q=75`, explicit `loading=lazy`, `decoding=async`, and width/height. Existing layout, `object-cover`/`object-contain`, ALT/TITLE, links preserved. Hero CSS background intentionally unchanged.
- Production deployment `81b26460-1c58-408c-9cc3-c485e256ec45` — success; aliases `florial-bg.com` and `www.florial-bg.com`. Live BG/RU/EN home routes return HTTP 200. BG DOM: 38 img, 34 srcSet/sizes, 37 lazy (logo eager).
- Mobile initial-load network capture, 3 runs, same 390×844 / CPU 4× / 150 ms / 10 Mbps profile: total transfer median 12,929,319 bytes vs baseline 42,874,746 (≈−69.8%); image transfer median 8,980,844 vs 38,921,410 bytes (≈−76.9%). Sanity XHR stayed ~3.73 MB, as expected.
- Detailed measurement: `docs/performance/POST_OPTIMIZATION_HOME_IMAGES_2026-11-09.md`; baseline updated with before/after section.
- CI: Blog and Studio validation run `42582485634` success (lint, tests, website build, Sanity Studio build); D1 migration validation `42582485603` success.
- No changes to Sanity schema/documents, D1, API, checkout/cart, Manager, Header/menu/Footer, BlogSection, Cloudflare settings/secrets or production data. Full scroll-through visual review, post-optimization desktop run, Lighthouse/LCP/INP/CrUX remain outstanding.

## 2026-11-09 — Этап 0: первый baseline производительности Florial

- Создан отчёт `docs/performance/BASELINE.md` (commit `90ab9a2d62e5cdbe628f802e7d9a9205e8d5661e`) по реальным browser/network measurements Production главной.
- Mobile 390×844, CPU 4×, latency 150 ms, 10/1.5 Mbps, 3 прогона: медианы TTFB 163 ms, FCP 380 ms, DOMContentLoaded 553 ms, Load 554 ms. Desktop 1365×900, 3 прогона: TTFB 53 ms, FCP 136 ms, DOMContentLoaded 146 ms, Load 147 ms.
- CDP network capture: 42,874,746 bytes (≈40.89 MiB); изображения — 38.92 MB (90.8%), 10 Sanity XHR — 3.73 MB (8.7%), app JS — 207.5 KB, CSS — 12.1 KB.
- Подтверждены 38 image responses, преобладание оригинальных Sanity assets, 34 image elements с loading=auto, только 3 с явным lazy loading; Hero — CSS background PNG около 2.58 MiB.
- Полный equipment-products GROQ query передал около 3.33 MB и выполнялся около 9.8 s в мобильном throttled-профиле. Header и BlogSection дважды запрашивают один и тот же список трёх статей с body/gallery (около 145.9 KB каждый до транспортного сжатия).
- HTML в проверках имел `cf-cache-status: DYNAMIC`; fingerprinted JS/CSS — `HIT`, `max-age=31536000, immutable`.
- BG/RU/EN главные: HTTP 200, корректные lang/title/H1, `robots=index, follow`. Page errors и HTTP 4xx/5xx не обнаружены; тестовый браузер блокировал только Cloudflare Insights beacon.
- Lighthouse API вернул 429 (PageSpeed API quota=0); LCP entry не получен, INP и TBT не измерялись. Stage 0 отмечен как частично завершённый, эти ограничения явно зафиксированы.
- Обновлена `docs/ROADMAP_PERFORMANCE_OPTIMIZATION.md` (commit `10edcd57aef958a4d1d62d1ad611e619e6d65fdf`).
- Изменения только в документации. Runtime-код, Sanity schema/documents, D1, API, Manager, checkout, Cloudflare settings/secrets и Production data не менялись.

## 2026-11-09 — Internal links on five planting-service photos

- Sanity document `cfdbf22c-a7d9-480b-b88b-d1529a9389ef`, slug `zasazhdane-na-rasteniya`: assigned `contentBlocks[].image.linkUrl` for all five inline photos in their existing article order.
- Photo 1 → `https://florial-bg.com/category/rastenia` (plants dataset category `plants-root`).
- Photo 2 → `https://florial-bg.com/category/darveta-i-hrasti` (plants dataset category `plants-trees-shrubs`).
- Photo 3 → `https://florial-bg.com/category/soliteri-edrorazmerni` (plants dataset category `plants-solitaires`).
- Photo 4 → `https://florial-bg.com/category/tsvetya-i-rozi` (plants dataset category `plants-flowers`).
- Photo 5 → `https://florial-bg.com/category/kapkovo-napoyavane` (production dataset category `e577ef6b-d164-488f-b2f0-29ff7e8e7e9b`).
- All five category documents were found in their respective published Sanity datasets. Existing image assets, order, markers, ALT texts, main Hero image, article text and form were preserved.
- Before-write snapshot committed: `docs/backups/sanity-service-zasazhdane-na-rasteniya-before-category-image-links-2026-11-09.json` (GitHub commit `e4d2ee328e0096a48e6dee134238c95db4587744`).
- Draft was verified to contain the five requested URLs, then published. Published Sanity revision: `9Jlb6k9xfgGTkBekNEY2fH`.
- External live page fetch via web cache was unavailable in this run; therefore live click-through is not claimed. Sanity published-data verification passed.

## 2026-11-09 — Стандарт создания и редактирования услуг Florial

- Добавлены `docs/SERVICE_CONTENT_PLAYBOOK.md` (полный операционный стандарт) и `docs/PROMPT_SERVICE_CREATION_AND_EDITING.md` (готовый промпт для нового чата).
- Документы сохранены также в Library: `/Florial/SERVICE_CONTENT_PLAYBOOK.md` и `/Florial/PROMPT_SERVICE_CREATION_AND_EDITING.md`.
- Зафиксированы проверенные поля Sanity service, фактическая логика H1/H2/H3 и Portable Text/Markdown, SEO BG/RU/EN, ALT/linkUrl, inline image markers, relatedContent и service lead form.
- Создана следующая контрольная инструкция MD2 rev25; rev24 и предыдущие версии сохранены.
- Только документационные изменения: код, Sanity schema/documents, D1, API, Manager, checkout и Production не менялись.

---

## 2026-11-09 — Услуги: ссылки на изображения и связанные материалы

- PR #134 объединён в `main` (squash merge commit `627953676e0cef853704a648693e7cf57284bfcc`). Добавлены необязательные поля `linkUrl` к изображениям услуг (основное изображение, Hero, галерея, контентные блоки) и универсальный массив `relatedContent` с ссылками на услуги, статьи, товары и категории.
- Frontend `src/App.tsx`, `src/pages/ServicePage.tsx`, `src/types.ts`: ссылки изображений обрабатываются с локализацией внутренних URL; связанные материалы отображаются компактными адаптивными карточками с изображением слева и текстом справа. Добавлен маркер `__gallery:watering` для размещения фото в соответствующем разделе статьи.
- Sanity Studio schema deployed успешно: GitHub Actions run `42553313954`; проверено через Sanity schema API — поля `service.relatedContent` и `linkUrl` доступны в service/serviceContentBlock. Используется существующий Studio workspace `florial-admin`; новые Studio apps не создавались.
- Перед изменением Sanity опубликованного документа создан JSON snapshot: `docs/backups/sanity-service-zasazhdane-na-rasteniya-2026-11-09.json`. Попытка полного копирования dataset через Sanity CLI недоступна на текущем плане; резервная копия конкретной услуги сохранена в GitHub.
- Новая фотография капельного полива загружена в Sanity asset `image-3bfa49590b6f3271e64a2666411feeacf1f785c4-1152x1536-jpg`. Добавлена в существующую услугу `zasazhdane-na-rasteniya` в разделе «Поливане и грижи след засаждането», с BG/RU/EN ALT и ссылкой на `/services/avtomatizirano-kapkovo-napoyavane`. Основное фото, заменённое пользователем в Studio, сохранено без изменений.
- В опубликованную услугу добавлен локализованный абзац о капельном поливе на BG/RU/EN и блок связанных услуг: `profesionalno-zasazhdane-na-maslini` и `avtomatizirano-kapkovo-napoyavane`. Существующая форма заявки сохранена.
- CI: lint, utility tests, website build, Pages Functions syntax, read-only migration dry-run, Studio build и D1 validation — success. Sanity Studio validate run `42553145922` — success.
- Cloudflare Pages Production deployment `7a53b3b5-0898-48f2-a249-50f71617ae91` для merge commit — success; aliases `florial-bg.com` и `www.florial-bg.com`.
- Live smoke BG/RU/EN подтверждён: новая фотография присутствует, её ссылка открывает страницу капельного полива, обе связанные карточки локализованы, форма заявки присутствует. Header, меню, Footer, D1, Manager, API и URL услуги не менялись.

---


## 2026-11-09 — Выпущена инструкция Florial MD2 rev23

- Новая редакция `docs/ИНСТРУКЦИЯ(2)_FLORIAL_АКТУАЛЬНАЯ_09-11-2026_rev23.md` сохранена в GitHub main и Library `/Florial/ИНСТРУКЦИЯ(2)_FLORIAL_АКТУАЛЬНАЯ_09-11-2026_rev23.md`.
- Rev23 фиксирует переработку услуги посадки растений, PR #132/#133, успешный Production deployment `4b21e8f0-c841-4c7f-8488-f70c92845bef` и live smoke BG/RU/EN. Rev22 сохранена без перезаписи.

## 2026-11-09 — Переработана услуга «Посадка растений»

- Обновлён существующий Sanity document cfdbf22c-a7d9-480b-b88b-d1529a9389ef по адресу /services/zasazhdane-na-rasteniya; URL и категория planting сохранены.
- Существенно расширены BG/RU/EN тексты, H2/H3, bold/strong, списки, преимущества и этапы. Заполнены локализованные SEO title, meta description, keywords, H1, краткие описания и ALT изображений.
- Перенесены внутрь статьи четыре существующие фотографии; Hero оставлен главным изображением. Повторные ссылки на фото в верхней галерее убраны, сами Sanity assets сохранены.
- PR #132 merged d7ee50f55f4df03013f006ef47fe89ae31d56f3d; PR #133 merged c3b0d53d4c395d96881e4ab0f33d641caf10f32a. PR #133 также сохраняет прежние image group mapping услуг оливковых деревьев и автоматического полива.
- CI обеих веток: lint, tests, website build, Pages Functions syntax, read-only migration dry-run, Sanity Studio build — success. D1 validation workflows — success.
- Production deployment 4b21e8f0-c841-4c7f-8488-f70c92845bef — success. Live smoke BG/RU/EN: HTTP 200, H1/SEO, index/follow, изображения, преимущества, этапы и форма заявки проверены.
- Sanity schema, D1, Manager, orders, checkout, Header, меню и Footer не менялись; тестовые заявки не создавались.

## 2026-11-08 — Публикация услуги «Профессиональная посадка маслин»

- Создана и опубликована услуга Sanity `6afc3eff-944c-4085-a48c-38686999b0f3` по адресу `/services/profesionalno-zasazhdane-na-maslini`, категория `planting`, порядок 25.
- Подготовлены естественные BG/RU/EN тексты с H1/H2/H3, агротехнически скорректированной технологией посадки, преимуществами, этапами работы и CTA.
- Загружены четыре оригинальные фотографии; одна используется как Hero, три — внутри статьи. Заполнены локализованные ALT BG/RU/EN и SEO title/description/keywords.
- Настроена существующая форма заявок услуги через `/api/service-leads`; тестовую заявку не отправляли, чтобы не создавать реальный лид.
- PR #130: поддержка Markdown и Portable Text заголовков, выделений и списков в `ServicePage.tsx`; PR #131: более крупное отображение одиночных фотографий без обрезки и без повторного ALT в подписи. Оба PR объединены в `main`.
- GitHub Actions: lint, tests, website build, Pages Functions syntax, D1 read-only validation и Sanity Studio build — success.
- Cloudflare Pages Production deployment `afbaa0c5-3659-46bc-8998-8716f7c09fe7` — success. Live smoke BG/RU/EN: HTTP 200, H1, SEO metadata, index/follow, фотографии и форма заявки проверены.
- Существующие услуги, Sanity schema, D1, Manager, orders, checkout, Header, меню и Footer не изменялись.

## 2026-11-08 — Выпущена основная инструкция Florial MD2 rev22

- Создана новая контрольная редакция `docs/ИНСТРУКЦИЯ(2)_FLORIAL_АКТУАЛЬНАЯ_08-11-2026_rev22.md` и сохранена в Library: `/Florial/ИНСТРУКЦИЯ(2)_FLORIAL_АКТУАЛЬНАЯ_08-11-2026_rev22.md`.
- Rev22 фиксирует merge PR #129 (`01f21becb40d847270c83b12a3f54d37049d5c67`), успешный Production deployment `d0e2791b-401a-4c52-83f1-1e56d5fe5342`, CI, post-deploy smoke и оставшиеся задачи authenticated role matrix / retention. Предыдущая rev21 сохранена без перезаписи.
- Документы `TECHNICAL_PASSPORT.md`, `ROADMAP_SERVICES_AND_LEADS.md` и `CHANGELOG.md` актуализированы после merge; roadmap status дополнительно исправлен, чтобы не оставлять историческую отметку «PR #129 открыт».
- Отдельный аудит legacy Cloudflare environment variable names `SUPABASE_*` / `VITE_SUPABASE_*` остаётся открытым. Переменные не менялись и не удалялись.

---

## 2026-11-08 — Этап 6: PR #129 объединён и опубликован в Production

- PR #129 `fix: align delivery fee and sanitize seller permissions` объединён методом squash в `main`; merge commit: `01f21becb40d847270c83b12a3f54d37049d5c67`. PR закрыт со статусом merged.
- Перед merge актуальный HEAD ветки `fbaa97a4e4b6ace9c35a1a3553c4c07b832ef3e5` прошёл GitHub Actions: Blog and Studio validation run `42494862245` — success; Florial D1 migration validation run `42494837586` — success. В составе CI: 24/24 теста, lint, Vite build, Pages Functions syntax, read-only D1 migration validation, Sanity Studio build.
- Cloudflare Pages Production deployment `d0e2791b-401a-4c52-83f1-1e56d5fe5342` (short ID `d0e2791b`) для merge commit завершился success 08.11.2026 15:43:55 UTC; build и deploy stages — success; aliases `florial-bg.com` и `www.florial-bg.com`.
- Live smoke после deployment: главная, `/manager`, `/cart`, delivery page BG/RU/EN — HTTP 200. `/api/manager/service-leads` без авторизации — HTTP 401. Страница Manager показывает закрытую форму входа. Полная аутентифицированная матрица Owner/Manager/Seller не выполнена: отдельные сессии этих ролей недоступны.
- Delivery page BG/RU/EN показывает Каблешково 10 EUR и Поморие 15 EUR. Sanity опубликованный документ Каблешково `43fdc359-0e28-4410-83b3-a1902270345e` = 10 EUR; корзина и серверная проверка заказа согласованы.
- Изменения кода: `functions/api/manager/staff.ts` очищает manager-only права при переводе в Seller и запрещает выдачу таких прав Seller; `src/manager/ManagerApp.tsx` сбрасывает manager-only permission в форме создания Seller; `tests/service-leads-manager.test.mjs` покрывает регрессии. Изменено 9 файлов в PR.
- Production D1 не изменялась: migrations, профили сотрудников, заявки, события и заказы не затрагивались; новые тестовые заявки не создавались. Sanity schema не менялась; ранее изменён только один опубликованный deliveryZone документ Каблешково. Header, меню, Footer, checkout и глобальная оболочка не менялись.
- Retention: срок `retention_until` = 365 дней; автоматическое удаление/обезличивание не включено. Нужны отдельное решение владельца и правовая проверка. Не выполнять purge или анонимизацию без отдельного подтверждения.
- Cloudflare Pages project config содержит legacy переменные с именами `SUPABASE_*` / `VITE_SUPABASE_*`; статический поиск в репозитории ранее не выявил активного Supabase runtime-кода. Значения не раскрывались, настройки не менялись. Удаление этих переменных требует отдельной проверки workflow/config и отдельного согласования.
- Статус: **код PR #129 объединён и опубликован; техническая часть исправления Seller permissions и выравнивания доставки выполнена. Полное закрытие Этапа 6 остаётся открытым до authenticated role matrix и решения по retention.**

---

## 2026-11-08 — Выпущена инструкция Florial MD2 rev20

- В Library проекта `/Florial/ИНСТРУКЦИЯ(2)_FLORIAL_АКТУАЛЬНАЯ_08-11-2026_rev20.md` создана новая редакция на основе rev19; rev19 и rev18 сохранены без перезаписи.
- Rev20 фиксирует финальный PR HEAD `e96fc6d254dab3d35af7af2c49bdd0679bba5bef`, успешные CI runs `42494229489` и `42494215626`, 24/24 теста, UI/backend очистку manager-only permissions для Seller и тариф Каблешково 10 EUR.
- PR #129 открыт, не объединён; Production deployment кода не выполнялся. Retention cleanup не включён.

---

## 2026-11-08 — Этап 6: аудит прав Seller и тарифов доставки

- Подтверждена владельцем ручная приёмка Manager после этапа 5.
- Sanity dataset `production`: опубликован `feeEUR=10` для Каблешково (предыдущее значение 15 EUR); обновлён только документ `43fdc359-0e28-4410-83b3-a1902270345e`. Это приводит публичную страницу доставки к уже существовавшим 10 EUR в корзине и серверной проверке заказов. Поморие остаётся 15 EUR.
- В ветке `fix/stage-6-seller-permissions-delivery-fee` в `functions/api/manager/staff.ts` добавлена очистка `canManageCategorySeo`, `canViewServiceLeads`, `canManageServiceLeads` при переводе в Seller; запрет на назначение этих прав добавлен в создание и обновление Seller.
- В `tests/service-leads-manager.test.mjs` добавлены регрессионные проверки seller permission cleanup и соответствия тарифа Каблешково 10 EUR в корзине и серверной проверке.
- Production D1 не изменялась; существующие заявки/события/заказы/профили не изменялись. Автоматическая очистка заявок 365 дней не добавлялась. CI на code HEAD `061aa1d96eb7ed5697320a4b0b8bfcbc8205b69c` success: 24/24 теста, lint, Vite build, Pages Functions syntax, read-only D1 migration validation и Sanity Studio build. После синхронизации Manager UI и документации final PR HEAD `7973d5d46e8651d5e3d50faa5ee785f10b6d71f3` проходит повторный CI. Production deployment не выполнялся.
- Smoke: публичные услуги BG/RU/EN и доставка HTTP 200; Manager HTTP 200 с noindex; неавторизованный Manager API HTTP 401. Полный authenticated role matrix ещё не проверен.

---

## 2026-11-08 — Этап 5: подготовка Manager для заявок на услуги (PR #127)

- В отдельной ветке `feat/service-leads-manager-stage-5` создан PR #127 от текущего main commit `2516b3f4c60420e95a8b8a12400c373e9b0f9b16`.
- Добавлен защищённый API `functions/api/manager/service-leads.ts` для просмотра, поиска, фильтрации, карточки заявки, обновления статуса, назначения ответственного и внутренних комментариев. Записи аудируются в append-only `service_lead_events`.
- Добавлен адаптивный болгарский интерфейс `src/manager/ServiceLeadsManager.tsx`, подключён в существующий Manager через `src/manager/ManagerApp.tsx`.
- Добавлены отдельные права `canViewServiceLeads` / `canManageServiceLeads`; Owner имеет доступ по роли, Manager — только при выдаче владельцем, Seller запрещён. Управление требует права просмотра.
- Добавлена additive migration `0012_service_leads_manager` для назначения ответственного и permission JSON schema. Новые права у существующих сотрудников выключены. Существующие заявки и события сохраняются. Назначение ограничено активными профилями Owner/Manager; Seller исключён, так как не имеет доступа к заявкам.
- Добавлены regression tests `tests/service-leads-manager.test.mjs`; CI PR #127 завершился `success`; Production migration 0012 применена, deployment `82ac6348-f42c-4095-b81e-1d2b450d0fc0` завершился `success`.
- Перед началом этапа владелец подтвердил production end-to-end тест заявки: письмо владельцу и клиенту получено, мобильное отображение проверено. Read-only D1: 2 заявки, 4 события. PII не выгружалась.
- Не менялись Sanity, заказы, checkout, Header, меню, Footer, публичная оболочка и Cloudflare secrets/settings. Retention cleanup не включался.

## 2026-11-08 — Подтверждено владельцем: тестирование заявок и email

- Владелец отправил тестовую заявку с публичной страницы услуги.
- Владелец получил уведомление Florial, клиент получил письмо-подтверждение.
- Владелец проверил отображение клиентского письма на телефоне.
- В рамках отдельной read-only проверки Production D1 обнаружено 2 сохранённые заявки и 4 события истории; содержание персональных данных не выгружалось.
- Автоматическое retention cleanup по сроку 365 дней остаётся не реализовано и требует отдельного решения.

---
## 2026-11-08 — Фирменное письмо-подтверждение заявки клиенту

- В `functions/api/service-leads.ts` обновлён только HTML-шаблон клиентского подтверждения: добавлены официальный логотип Florial из существующего Sanity photo asset, локализованное название садового центра, адаптивная email-вёрстка и фирменные зелёные акценты.
- Добавлены кликабельные контакты: болгарский `+359 876 777 902`; русский/украинский/английский `+359 885 834 860`; WhatsApp `+380 67 480 7486`.
- Новый шаблон используется как при первой отправке, так и при повторной обработке idempotent-заявки. Текст подтверждения, номер заявки и название услуги сохранены.
- Уведомление владельцу, форма, D1, Manager, checkout, заказные письма, Header, меню и Footer не менялись. Тестовое Production письмо не отправлялось; доставка через Resend не подтверждена.
- PR #125 объединён squash commit `75ea099147714174e303e727cf67d091c05fb5dd`. Cloudflare Pages Production deployment `42cfb190-b961-4f6b-8883-2d9d78eab222` для этого commit завершился успешно (build/deploy success; `npm run build`); aliases `florial-bg.com` и `www.florial-bg.com` активны.
- После публикации выполнен live read-only smoke: `/services/avtomatichno-napoyavane` и варианты `?lang=ru`, `?lang=en` вернули HTTP 200, соответствующие `html lang=bg/ru/en`, `robots=index, follow`; форма присутствует в HTML. POST не выполнялся.
- CI PR #125: website + Studio validation `42471440144` — success; D1 migration validation `42471440098` — success; post-merge D1 migration validation `42473330879` — success.

---

## 2026-11-08 — Production D1 migration 0011_service_leads применена

- По явному разрешению владельца к Production D1 `5fbb0e47-8439-493c-821a-6945eef7d8b2` применена миграция `0011_service_leads` из `main` commit `c47c9d0033007c5fbe02a023efdd7851d34a03a0`.
- Marker: `0011_service_leads`, время `2026-11-08 10:16:39`.
- Созданы две таблицы, 6 индексов и 2 append-only triggers. Read-only проверка структуры и объектов успешна; обе таблицы пусты.
- Реальные заявки и тестовые данные не создавались; Production API и Resend не тестировались. Retention cleanup не реализован. Приём заявок end-to-end пока не подтверждён.
- Выпущена инструкция MD2 rev17 в Library; rev16 сохранена.

## 2026-11-08 — Выпущена инструкция Florial MD2 rev16

- В Library загружена `/Florial/ИНСТРУКЦИЯ(2)_FLORIAL_АКТУАЛЬНАЯ_08-11-2026_rev16.md`; предыдущая rev15 сохранена.
- Rev16 фиксирует merge PR #124, Production deployment и результаты live smoke BG/RU/EN, а также не применённую Production D1 migration `0011_service_leads`.

## 2026-11-08 — PR #124 объединён и опубликован (этап 4 ещё не готов к приёму заявок)

- PR #124 merged: `53ee65d6970dd3d3849853e6241cff652d1220a2`.
- Cloudflare Pages Production deployment `ccae6acc-3e39-47f3-8192-c4110240c080` — все стадии success; build command `npm run build`.
- В форму добавлено локализованное уведомление, что заявку получает и обрабатывает менеджер Florial; проверено на живой странице BG/RU/EN (HTTP 200, robots index/follow).
- CI на последнем PR HEAD: D1 validation, website + Studio validation, Sanity Studio validation — success.
- Migration `0011_service_leads` не применялась к Production D1; API не готов к реальным отправкам до её применения. Sanity schema/documents не менялись, тестовое письмо Resend не отправлялось.
- Автоматическое retention cleanup не реализовано; фото через сайт отложены, R2/Media Library не создавались.
- Этап 4 остаётся незавершённым до D1 migration, проверки email и retention procedure.

## 2026-11-08 — ЭТАП 4 В РАБОТЕ: заявки без checkbox согласия и без загрузки фотографий

- Рабочая ветка: `feat/service-leads-stage-4`, PR #124. Реализация не объединена и не опубликована.
- Подготовлена аддитивная D1 migration `0011_service_leads`: отдельные `service_leads` и append-only `service_lead_events`; предусмотрены idempotency key, notification states и срок хранения 365 дней. Поля consent/policy не включены. Migration НЕ применялась к Production D1.
- `POST /api/service-leads`: same-origin, ограничение JSON/body, rate limit через существующую `api_rate_limits`, honeypot, проверка активной Sanity-услуги, динамических полей, email/телефона и idempotency. Нет проверки checkbox, `consentText` или `privacyPolicyUrl`. Заказы и `catalog_submissions` не используются.
- `ServicePage.tsx` подключает локализованную форму BG/RU/EN без checkbox согласия и без ссылки на privacy policy; показывает номер заявки и поясняет, что клиент описывает проблему, а фотографию при необходимости отправляет после контакта через WhatsApp или другой мессенджер.
- **Фотографии через сайт отложены по решению владельца.** В форме нет file input/upload API, файлы не сохраняются в D1/Sanity. Будущий способ приватного хранения остаётся открытым; сейчас не создавать Sanity Media Library и не подключать R2.
- Из Sanity Studio schema и `src/types.ts` удалены `consentText` и `privacyPolicyUrl`, которые были добавлены в этой ветке, но не развёртывались. Sanity documents не изменялись.
- Для запроса клиента о расчёте/оказании услуги GDPR Art. 6(1)(b) может применяться как преддоговорные действия по просьбе субъекта, если фактическая цель соответствует этому основанию. Art. 13 GDPR независимо требует предоставить информацию о контролёре и обработке; это не checkbox согласия и не технический gate формы. Наличие/содержание privacy notice вне формы остаётся предметом отдельной правовой проверки; полное соответствие GDPR не заявляется.
- Письма владельцу и клиенту используют существующий `sendOrderEmail` из `functions/api/_lib/order-documents.ts`, переменные `RESEND_API_KEY`, `EMAIL_FROM`, `ORDER_NOTIFICATION_EMAIL`. Наличие имён переменных проверено; значения не раскрывались, реальное тестовое письмо не отправлялось.
- `retention_until` задаётся как 365 дней; автоматическое удаление/обезличивание не реализовано и не включено.
- Последние CI проверки до этих изменений были успешны на предыдущем HEAD; новая серия CI для текущего HEAD ожидается.
- Не менялись Production D1, Sanity documents, Cloudflare secrets/settings, Manager, orders, checkout, Header, меню, Footer. Production deployment не запускался. Этап 4 НЕ ЗАВЕРШЁН.
- Создана и проверена в Library новая инструкция `ИНСТРУКЦИЯ(2)_FLORIAL_АКТУАЛЬНАЯ_08-11-2026_rev15.md` (08.11.2026, rev15); rev14 сохранена без перезаписи.



## 2026-11-08 — Этап 3: перенос тарифов доставки на Sanity (подготовка к публикации)

- PR #120 создан: `feat: load delivery zones from Sanity` — https://github.com/omaraandrey-dev/florial/pull/120.
- `IrrigationSupportPage.tsx` больше не содержит статический список городов/цен: таблица читает активные `deliveryZone` из Sanity, сортирует по `sortOrder`, локализует названия и форматирует расстояния/тарифы. `servicesOrder.ts` использует Sanity delivery service и отключает временную отдельную карточку при наличии документа; `App.tsx` направляет delivery-layout на специальную страницу доставки.
- Существующий URL, тексты, CTA, изображения, контакты и SEO fallback сохранены; добавлены loading/error/empty состояния на BG/RU/EN.
- В Sanity опубликованы все 30 существующих зон. Поморие 15 EUR и Кошарица 10 EUR активированы по подтверждению владельца; устаревшие предупреждения RU/EN удалены. Дополнительно создан и опубликован один `service` с `serviceCategory=delivery`, `serviceLayout=delivery`, slug `dostavka-poliv`, `sortOrder=90`, локализованными названиями/описаниями и существующим изображением.
- Первоначальные CI PR #120: Studio/website validation run #477 — success; D1 migration validation run #483 — success. После добавления helper и документации проверки должны быть подтверждены на актуальном HEAD PR. D1/schema не менялись.
- PR открыт; Production merge/deployment ожидает отдельного согласования. Этап 3 пока не объявлен завершённым до live smoke test после публикации.

## 2026-11-08 — ЭТАП 2 ЗАВЕРШЁН: страницы услуг Sanity

- PR #116/#117/#118 merged в main; финальный commit `f23e80dc78910657547a996ff87c85b5075d6ac8`.
- Frontend query/types расширены Sanity service metadata и Hero/gallery; жёсткий slug ordering заменён на Sanity `sortOrder`.
- Страница услуги получила Hero, галерею, преимущества, этапы, CTA и UI-only форму заявки. Устранены повторы изображения, заголовков и разделов; RU/EN форма имеет локализованные подписи и корректные типы полей.
- CI PR checks (lint/tests/Vite build/Pages Functions syntax/read-only dry-run/Studio build) — success; main D1 validation `42448148467` — success.
- Cloudflare Pages Production deployment `407cef61-bc67-444f-ba84-48d46d99fcfa` — build/deploy success.
- Live smoke: BG/RU/EN service pages и services list HTTP 200, robots index/follow, локализованные headings/forms, 8 услуг в порядке Sanity sortOrder, 24 service URL entries в sitemap.
- Sanity documents не изменялись; 8 active services и 14 contentBlocks монтажа в Несебре сохранены. 30 deliveryZone drafts / 0 published.
- Владелец подтвердил Поморие 15 € и Кошарица 10 €; draft-флаги обеих зон остаются false до Этапа 3, где их следует активировать.
- Этап 2 завершён. Этап 3 (перенос доставки на deliveryZone) не начат.

## 2026-11-08 — Выпущена основная инструкция MD2 rev11

- В Library проекта Florial сохранён отдельный файл `/Florial/ИНСТРУКЦИЯ(2)_FLORIAL_АКТУАЛЬНАЯ_08-11-2026_rev11.md`.
- Фактический `created_at`: `2026-11-08T04:49:15Z`; номер редакции rev11 подтверждён поиском Library.
- Rev11 создана на основе rev10: сверху добавлена контрольная точка после завершения Этапа 2, ниже вся предыдущая редакция rev10 сохранена целиком. Rev10 и более ранние файлы не перезаписывались и не удалялись.
- Зафиксированы main commit `f23e80dc78910657547a996ff87c85b5075d6ac8`, PR #116–#118, Production deployment `407cef61-bc67-444f-ba84-48d46d99fcfa`, финальные smoke tests и подтверждённые владельцем тарифы Поморие 15 € / Кошарица 10 €.
- Документационные изменения GitHub для Этапа 2 подготовлены в PR #119; PR оставлен открытым до отдельного решения владельца о merge, поскольку merge запускает новый Production deployment.

## 2026-11-08 — Выпущена основная инструкция MD2 rev10

- В Library проекта Florial сохранён новый файл `/Florial/ИНСТРУКЦИЯ(2)_FLORIAL_АКТУАЛЬНАЯ_08-11-2026_rev10.md`.
- Редакция создана на основе rev9 с сохранением предыдущей инструкции и истории целиком; сверху добавлена контрольная точка после завершения Этапа 1 модели услуг и зон доставки Sanity.
- В rev10 зафиксированы GitHub main commit `938cdb132909106e5ff2a93407c81b8461fd265d`, PR #111–#114, результаты CI/Studio/Cloudflare Pages, 8 опубликованных service metadata и 30 deliveryZone drafts (0 published).
- Зафиксированы тарифные расхождения Поморие и Кошарица; обе зоны оставлены неактивными до решения владельца.
- В Library проверено фактическое создание файла: `created_at=2026-11-08T04:04:32Z`, номер редакции rev10. Старые файлы rev9 и ранее не перезаписывались и не удалялись.

## 2026-11-08 — ЭТАП 1 ЗАВЕРШЁН: модель услуг и deliveryZone в Sanity

- GitHub main base commit: `1de4822d54366ca8b38b750bf9cf979a087bc1b1`. Реализация схемы: PR #112 (merge `bc7ed03040a0639962c031508196062092f151bc`); совместимость существующих content blocks: PR #113 (merge `1de4822d54366ca8b38b750bf9cf979a087bc1b1`).
- GitHub Actions: Sanity Studio validation, Blog and Studio validation, D1 migration validation и Deploy Florial Sanity Studio run #89 завершились `success`. Cloudflare Pages check для текущего main commit также завершился `success`.
- Проверка Sanity Schema API подтвердила, что в действующей workspace `florial-admin` опубликованы поля service `sortOrder`, `serviceCategory`, `serviceLayout`; локализованные RU/EN `advantages`, `steps`, `leadForm`; расширенная BG leadForm; новый тип `deliveryZone`; локализованное `serviceContentBlock.translations.en/ru.imageAlt`.
- Все 8 существующих опубликованных услуг получили additive metadata и опубликованы: порядок 10–80, категории landscaping/planting/irrigation/lawn/maintenance, layout standard. Остальные поля не заменялись.
- Услуга монтажа в Несебър проверена после публикации: 14 `contentBlocks` сохранены.
- В Sanity Production созданы 30 draft-документов `deliveryZone` из действующей страницы доставки: локализованные BG/RU/EN названия, расстояния (км), текущие тарифы EUR, активность и sortOrder. Все 30 записей находятся в drafts; 0 опубликованных deliveryZone, поэтому текущая публичная страница не меняется.
- Две зоны намеренно оставлены `isActive=false` до подтверждения расхождений: Поморие — текущий код 15 €, ранее названо владельцем 20 €; Кошарица — текущий код 10 €, ранее названо владельцем 15 €. Другие текущие зоны и тарифы сохранены как в коде. Расстояния перенесены из текущей страницы и пока не являются независимо проверенными дорожными расстояниями.
- Обнаруженная ранее схема-несовместимость существующего `contentBlocks[].translations.en/ru.imageAlt` устранена аддитивным добавлением полей в `serviceContentBlock`; данные не удалялись.
- Runtime/frontend, публичные страницы услуг, `IrrigationSupportPage.tsx`, Header, меню, Footer, D1, заказы, checkout, Resend и Cloudflare secrets не менялись. Страница доставки остаётся на прежней реализации до Этапа 3.
- Следующий этап — Этап 2 (визуальные компоненты и страницы услуг). Этапы 2–6 остаются не начатыми.

## 2026-11-08 — Совместимость существующих переводов serviceContentBlock

- После аддитивного добавления новых полей в service и deliveryZone подготовка draft-изменений восьми услуг выявила существующее поле `contentBlocks[].translations.en/ru.imageAlt`, которое присутствует в документах, но отсутствовало в определении `serviceContentBlock`.
- Чтобы сохранить старые данные и разрешить публикацию drafts без потери информации, в `studio/schemaTypes/index.ts` добавлено необязательное локализованное поле `imageAlt` для EN/RU.
- Никакие значения `imageAlt` не удалялись и не переписывались. Drafts восьми услуг содержат только новые поля `sortOrder`, `serviceCategory`, `serviceLayout`; опубликованные документы пока не менялись.
- Изменение схемы аддитивное; PR ожидает validation и deployment существующей Studio.

## 2026-11-08 — Этап 1: модель услуг и зон доставки Sanity (в работе)

- В отдельной ветке расширен `service`: sortOrder, категория, layout, локализованные преимущества/этапы/форма заявки и расширенные настройки BG-формы.
- Добавлен документный тип `deliveryZone` для населённых пунктов, расстояний в км, тарифа EUR, локализованных названий/примечаний, активности и порядка.
- Подтверждено read-only: 8 опубликованных активных услуг; 14 contentBlocks у услуги монтажа в Несебър; live schema пока без новых полей и типа deliveryZone.
- Сверка действующих delivery rows выявила расхождения с ранее указанными владельцем тарифами: Pomorie 15 € в коде против 20 € от владельца; Kosharitsa 10 € в коде против 15 € от владельца. Значения не исправлялись.
- Изменения ожидают CI/PR review; публикация схемы и создание deliveryZone documents пока не выполнялись. Существующие Sanity documents не изменялись.

## 2026-11-08 — Создана дорожная карта системы услуг и заявок

- Добавлен `docs/ROADMAP_SERVICES_AND_LEADS.md`: шесть автономных промптов и последовательность этапов от модели услуг Sanity до сквозного тестирования.
- Зафиксированы решения владельца по доступам Owner/Manager, уведомлениям email, подтверждению клиенту, приватным фотографиям, отдельной модели delivery zones и сроку хранения заявок 365 дней.
- Адрес получателя уведомлений не включён в публичный документ; его следует задавать в серверной конфигурации.
- Обновлён технический паспорт. Изменения только документационные: runtime-код, Sanity, D1, Cloudflare configuration/secrets, Resend, заказы, checkout и публичные глобальные компоненты не менялись.
- Все шесть этапов имеют статус «НЕ НАЧАТ»; реализация не запускалась.

## 2026-11-07 — Зафиксировано правило выбора и выпуска редакций инструкции MD2

- Уточнено, что «инструкция AMD» в устной формулировке означает основную Markdown-инструкцию MD2 — семейство `ИНСТРУКЦИЯ(2).md`, а не отдельный формат AMD.
- История договорённости: исходное правило ведения `ИНСТРУКЦИЯ.md` зафиксировано 21.10.2026; 03.11.2026 подтверждено создание новой отдельной редакции без перезаписи старой.
- Для каждого нового чата обязательно искать редакции в Library и выбирать последнюю по метаданным даты создания (`created_at`), при совпадении даты — по наибольшему номеру `revN`.
- После каждой существенной технической работы создавать новый файл `ИНСТРУКЦИЯ(2)_FLORIAL_АКТУАЛЬНАЯ_YYYY-MM-DD_revN.md`, сохранять предыдущие редакции и обновлять технический паспорт/журнал.
- Обновлена только документация; runtime-код, Sanity, D1, Cloudflare configuration, заказы и Production не изменялись.

## 2026-11-07 — Публикация защиты публичных API и HTTP-заголовков (PR #110)

- PR #110 `security: harden public order and analytics APIs` объединён в `main` методом squash; merge commit: `aa514f8997a3f4faeba35483e86d0ef558a061f5`.
- GitHub Actions перед merge: run `42379786803` — lint, production build сайта и syntax-check Pages Functions; run `42379786810` — website lint/tests/build, migration syntax/dry-run и Sanity Studio build. Все job steps обоих runs завершились `success`.
- Production D1 `5fbb0e47-8439-493c-821a-6945eef7d8b2`: после явного разрешения владельца применена migration `0010_public_api_rate_limits`. Проверены таблица `api_rate_limits`, индекс `idx_api_rate_limits_expires`, четыре поля таблицы и marker в `schema_migrations` (applied_at: `2026-11-07 15:12:54`). Изменение аддитивное; существующие заказы и события не переписывались.
- Cloudflare Pages Production deployment `1651e652-2ff5-45d4-a89e-b53addfb07e4` для commit `aa514f8997a3f4faeba35483e86d0ef558a061f5` завершился: queued, initialize, clone_repo, build и deploy — `success`. Build command: `npm run build`; Vite build и компиляция Pages Functions завершились успешно. Live-домен `https://florial-bg.com` доступен для чтения.
- В production build выведено предупреждение Vite о размере основного JS chunk (789.57 kB до gzip, 201.36 kB gzip); сборка успешна. Code splitting — отдельная оптимизационная задача, не включённая в PR #110.
- Включены same-origin/JSON проверки, bounded request body (64 KiB orders; 4 KiB track), D1-backed rate limits (orders 5/15 min; track 90/min), общие security headers и immutable cache policy для `/assets/*`. В D1 сохраняется дневной SHA-256 digest IP, не исходный IP.
- Ограничения пострелизной проверки: доступный web-reader подтвердил открытие главной страницы, но не предоставляет сырые HTTP response headers и не выполняет безопасные POST-запросы к API. Поэтому фактические значения заголовков на ответах live-домена и негативные тесты `/api/orders` / `/api/track` отмечены как НЕ ПРОВЕРЕНО; не создавать тестовые заказы или события ради проверки. Требуется отдельный HTTP-клиент/проверка после релиза.
- CSP и Turnstile не включались. Turnstile требует создания widget и безопасной настройки sitekey/secret; CSP — предварительной инвентаризации реальных внешних источников.
- Затронутые файлы PR: `functions/api/_lib/public-api-security.ts`, `functions/api/orders.ts`, `functions/api/track.ts`, `functions/_middleware.ts`, `public/_headers`, `functions/migrations/0010_public_api_rate_limits.sql`, `CHANGELOG.md`, `docs/TECHNICAL_PASSPORT.md`.

## 2026-11-07 — Удалён дублирующий ключ category SEO

- В `src/lib/categorySeo.ts` удалено второе повторное объявление ключа `nipel-reduktiven-plastmasov-vanshna-rezba` из `additionalTerms`.
- Обе записи имели полностью идентичные значения `phrase.bg`, `phrase.ru`, `phrase.en`; оставлена первая запись. Отдельный ключ `nipel-plastmasov-vanshna-rezba` не изменялся.
- Проверена логика: `generateCategorySeo` получает локализованные термины через `TERMS[category.slug]`; затем использует существующие H1 или fallback, строит Meta Title и Meta Description. `Object.assign(TERMS, additionalTerms)` ранее повторно присваивал тому же slug то же значение, поэтому удаление второй записи не меняет SEO-вывод ни для BG, ни для RU, ни для EN.
- Sanity categories/documents, опубликованные SEO-поля, URL/slug, sitemap, D1, Cloudflare variables/secrets, Header, меню и Footer не менялись.
- Добавлен регрессионный тест `tests/category-seo.test.mjs`: проверяет BG/RU/EN генерацию для slug и подтверждает, что объявление slug встречается в `categorySeo.ts` ровно один раз.
- PR validation завершилась успешно: `Florial D1 migration validation` run `42376470863` — `npm ci`, lint, `npm run build`, Pages Functions syntax; `Blog and Studio validation` run `42376470827` — lint, unit tests, `npm run build`, migration syntax, read-only migration dry-run, Studio `npm ci` и build. Все шаги обоих workflow завершились `success`. Production не менялся: проверки выполнены в PR, merge и Production deployment не запускались.
- Изменение подготовлено в отдельной ветке; `main` и Production не изменяются до отдельного согласования merge.

## 2026-11-07 — Подтверждена новая Cloudflare Pages build command в Production

- Проверяемый GitHub main commit: `8aa11542feccde8fc8963f0840323da5795deec5`.
- Cloudflare Pages Production deployment: `dbdd20b5-02c5-4ee9-a019-13e63a9d978a`; все стадии `queued`, `initialize`, `clone_repo`, `build`, `deploy` — `success`.
- Build log подтвердил Node.js `22.23.4`, npm `10.9.9`, автоматическую установку по lockfile командой `npm clean-install --progress=false` и фактическую пользовательскую build command `npm run build`.
- Vite build завершился успешно (`built in 669ms`), затем Pages успешно опубликовал сайт. Это первая подтверждённая Production-сборка после переключения Cloudflare build command; lockfile не удалялся и повторный `npm install` не выполнялся.
- Остаётся предупреждение о дублирующемся ключе `nipel-reduktiven-plastmasov-vanshna-rezba` в `src/lib/categorySeo.ts:184` и `:211`. Сборка прошла; исправление отложено до отдельного сравнения обоих значений.
- Preview deployments отключены (`preview_deployment_setting=none`); последний Preview deployment удалён. Production branch `main` и Production deployments включены.
- Runtime-код, Sanity, D1, заказы, checkout, Header, меню, Footer и секреты не менялись.

## 2026-11-07 — Отключён автоматический Preview и стабилизирована сборка

- PR #106 объединён в `main` (squash commit `6cb33769641d91589772086bd9d78b1ada24bfa2`). Добавлены root `package-lock.json` и `studio/package-lock.json` (lockfileVersion 3), корневой `.nvmrc` со значением Node.js 22.
- Четыре существующих GitHub Actions переведены с `npm install` на `npm ci`: `blog-studio.yml`, `deploy-sanity-studio.yml`, `sanity-studio.yml`, `validate-d1-migration.yml`.
- Все три PR checks прошли успешно: D1 validation; Sanity Studio build; Blog and Studio validation с lint, tests, Vite build, Pages Functions syntax, read-only migration dry-run и Studio build.
- Cloudflare Pages project `florial`: `preview_deployment_setting=none`; последний Preview deployment `bd5be887-9f69-4d29-b3b7-a005b012d28c` удалён. Production branch `main` и Production deployments остались включены. Исторические Preview deployments массово не удалялись.
- Cloudflare build command установлена в `npm run build`, output directory `dist`. Cloudflare Pages автоматически выполняет `npm clean-install --progress=false` при наличии lockfile; в логах подтверждены Node.js 22.23.4 и npm 10.9.9. Новый build command требуется подтвердить следующим Production deployment.
- Deployment `1737c6de-8ab5-4180-9797-66a94e700a49` для merge commit `6cb33769641d91589772086bd9d78b1ada24bfa2` прошёл все стадии успешно, но его пользовательская build command ещё была старой, так как деплой стартовал до её переключения.
- Build выдал предупреждение о повторяющемся ключе `nipel-reduktiven-plastmasov-vanshna-rezba` в `src/lib/categorySeo.ts:184` и `:211`. Сборка успешна; предупреждение не исправлялось в рамках этой задачи.
- Не менялись runtime-код, Sanity, D1, заказы, корзина, checkout, Header, меню, Footer и секреты.

## 2026-11-07 — Read-only аудит состояния Florial и актуализация документации (rev6)

- Повторно проверены GitHub `main`, Cloudflare Pages Production, D1 и published perspective обоих Sanity datasets.
- GitHub HEAD: `730285f75d0ed049ab9b2ee210544eab5942d12d`. Production deployment: `ac8f035c-b4e7-4fc4-bc53-ec4e41329a42`, `success`; deployed commit совпадает с main. Последние 10 Production deployments успешны.
- Между checkpoint `f40ab75e9cb5888891337e73b683aadde5e402d9` и HEAD было 9 documentation-only commits; runtime source не менялся.
- Sanity `production`: 275 products, 54 categories, 3 brands, 8 services, 22 blog posts; product H1 BG/RU/EN заполнен у 82/275, BG Meta Title/Description — у 274/275; category SEO — 54/54 на BG/RU/EN.
- Sanity `plants`: 35 products, 17 categories; product SEO BG/RU/EN — 35/35; Portable Text descriptions BG 35/35, RU/EN 34/35; category SEO — 17/17. Всего 71 категории.
- D1: 11 application tables по SQL catalogue, 9 применённых migrations; 7 orders (3 non-test, 4 test), 26 order_events, 2 staff profiles, 8 submissions, 2 stock events, 662 site events. Личные данные не читались. D1 metadata API `num_tables=0` расходится с SQL catalogue.
- Найдены legacy Supabase variable names в Cloudflare Production/Preview. Активных Supabase SDK/runtime references статический поиск в текущем source не выявил, но это не абсолютное доказательство отсутствия косвенного/CI использования. Ничего не удалялось.
- Preview не имеет набора bindings/secrets, эквивалентного Production. Production credentials в Preview не переносились.
- Корневой `package-lock.json` отсутствует; build command удаляет lockfile и выполняет `npm install`. Рекомендовано отдельное планирование воспроизводимой сборки; pipeline не менялся.
- Создана Library-инструкция `ИНСТРУКЦИЯ(2)_FLORIAL_АКТУАЛЬНАЯ_07-11-2026_rev6.md` с новой контрольной точкой; исторический текст rev5 сохранён.
- Все проверки read-only; код, конфигурации, D1, Sanity и Production не изменялись. Live sitemap XML и поисковая индексация не подтверждены.

## 2026-11-06 — Ручное заполнение и публикация SEO карточек растений (Sanity plants)

- По прямому подтверждению владельца вручную подготовленные SEO-поля опубликованы для всех 35 карточек растений в dataset `plants`: BG `seo.h1/metaTitle/metaDescription`, RU и EN `translations.ru/en.seo.h1/metaTitle/metaDescription`.
- Для одной карточки «Маслина 3» дополнены отсутствовавшие локализованные названия: RU «Оливковое дерево 3», EN «Olive tree 3». Другие названия не менялись.
- Перед публикацией старые строковые значения полей `description` и `translations.*.description` преобразованы в Portable Text по текущему типу `richDescription`: один обычный текстовый блок со span; исходное содержимое каждого существовавшего поля сохранено дословно. Отсутствовавшие RU/EN описания карточки «Маслина 3» не создавались.
- Все 35 документов прошли доступную проверку Sanity со статусом valid; beta validator сообщает `complete=false`, поэтому часть custom checks им не выполняется. Публикация выполнена двумя партиями: 25 + 10 документов.
- Контроль published perspective: 35/35 карточек опубликованы; все 9 SEO-полей BG/RU/EN присутствуют; все Meta Title не длиннее 70 символов; у всех 35 карточек есть RU/EN названия; черновиков этих карточек не осталось. У 34 карточек подтверждены Portable Text описания BG/RU/EN; у «Маслина 3» опубликовано BG description, а RU/EN descriptions остались отсутствующими, как и до миграции.
- Проверка карточки «Ръката на Буда» подтвердила, что исходный болгарский текст описания сохранился дословно внутри Portable Text. Публичный frontend и Cloudflare Pages не менялись; это публикация контента Sanity, а не deployment сайта.
- Не менялись цены, изображения, характеристики растений, категории, slug, ассортимент, Header, меню, Footer, код приложения, Sanity schema, Cloudflare, D1 и интеграции. Документы оборудования в dataset `production` не затронуты.

## 2026-11-06 — Сводная контрольная точка документации и Production

- На момент первичной технической сверки latest code commit был `f40ab75e9cb5888891337e73b683aadde5e402d9`; после обновления документов latest documentation commit `0e067562c14f4c24ee1b62e56ed6f77aa101d164` прошёл Cloudflare Pages Production deployment `6231673f-cf91-4c73-9ca0-8ba5f93cbf26` со статусом `success`; runtime-код не менялся.
- Последний Cloudflare Pages Production deployment: `29bcf868-2447-4902-8f00-8a6158b696c7`, commit `f40ab75e9cb5888891337e73b683aadde5e402d9`, статус `success`; aliases: `https://florial-bg.com` и `https://www.florial-bg.com`.
- Этот deployment включает актуальный код product SEO, category SEO, sitemap/About/noIndex, навигацию и иерархию заголовков; после него в main выполнялись только документационные commits.
- Создана новая Library-версия основной инструкции: `ИНСТРУКЦИЯ(2)_FLORIAL_АКТУАЛЬНАЯ_06-11-2026_rev5.md`; rev4 сохранена без перезаписи. В `docs/TECHNICAL_PASSPORT.md` добавлена сводная контрольная точка и уточнены статусы публикации product/category SEO, About sitemap и plant noIndex. `studio/SCHEMA_CHANGELOG.md` обновлён: productSeoFields опубликован в обеих workspace.
- Live XML sitemap и фактическая переиндексация поисковыми системами остаются отдельными непроверенными пунктами.
- Массовое заполнение H1/Meta Title/Meta Description карточек товаров не выполнялось; не запускать без владельца, preview и отдельного подтверждения в Manager.

## 2026-11-05 — Исправлен источник noIndex для болгарской версии растений в sitemap (Production deployed)

- В запросе `plantProducts` файла `functions/sitemap.xml.ts` поле `noIndex` теперь читается из корневого `seo.noIndex`, как это предусмотрено схемой и публичной страницей товара.
- Проверки переводов RU и EN оставлены без изменений: `translations.ru.seo.noIndex` и `translations.en.seo.noIndex`.
- Исправление устраняет риск, при котором включённый болгарский noIndex мог не учитываться генератором sitemap. Опубликованные документы Sanity не изменялись.
- Изменён только генератор sitemap; Header, меню, Footer, маршрутизация, товары, категории, услуги, статьи, корзина, checkout и базы данных не затронуты.
- Кодовый commit в `main`: `a6e0b33a09d181f59c2e1b6500199074964d193a`. GitHub Actions run `42079947210` для итогового commit `d820577ed675f684d38b18b186e93d4fe5b4bb89` завершился `success`: Install dependencies, Lint, Build website и Syntax-check Pages Functions — все шаги успешны. Cloudflare Pages Production deployment `d435d877-77de-44ef-96eb-19fa1dcb797f` для того же итогового commit завершился `success`; aliases: `https://florial-bg.com` и `https://www.florial-bg.com`. Прямое чтение `https://florial-bg.com/sitemap.xml` через доступный web-инструмент завершилось ошибкой доступа, поэтому содержимое live XML и фактическое количество URL не подтверждены.

## 2026-11-05 — Страница About добавлена в XML sitemap (Production deployed)

- В статический список URL генератора `functions/sitemap.xml.ts` добавлен маршрут `/about`.
- Используется существующий `addLocalizedUrls`: sitemap формирует BG `/about`, RU `/about?lang=ru`, EN `/about?lang=en`, hreflang alternates и x-default.
- Изменён только генератор sitemap; содержимое страницы About, маршруты приложения, Header, меню, Footer, Sanity и D1 не затронуты.
- Прямой commit в `main`: `8fb68fafb52a0d0fb582ddd99b6b185eacf4e391`. Изменение включено в успешный Production deployment latest main commit `f40ab75e9cb5888891337e73b683aadde5e402d9`, deployment `29bcf868-2447-4902-8f00-8a6158b696c7`.
- PR #105 был создан ошибочно в feature-ветке и не объединён; маршрут `/about` уже находится в main. Не объединять PR #105 как повтор без проверки diff.
- Содержимое live sitemap и фактическое количество URL отдельно не подтверждены: доступный инструмент не смог прочитать XML; требуется отдельная проверка HTTP/XML и hreflang.

## 2026-11-05 — Единый SEO-стандарт карточек товаров (PR #104 merged; Pages and Sanity schema deployed; SEO data pending)

- Добавлен общий генератор H1, Meta Title и Meta Description для товаров двух каталогов Florial: поливочное оборудование и растения; BG/RU/EN.
- Meta Title использует `|`, ограничение 70 символов и локализованное имя садового центра; длинные названия сокращаются только по границе слова. Геолокация сначала определяется по описанию товара и существующим SEO-текстам, а при отсутствии упоминания распределяется детерминированно. География ограничена Несебър, Равда, Слънчев бряг, Свети Влас, Поморие, Бургас, Ахелой, Каблешково и Кошарица; Созопол исключён.
- В Sanity schema добавлен отдельный `productSeoFields`; существующие plant `seo.title/description` сохранены как legacy. Категорийные и общие SEO-схемы не менялись.
- ProductPage и Cloudflare middleware используют локализованный H1; plant GROQ projection теперь получает корневое SEO.
- Добавлен owner-only раздел Manager с предварительным просмотром и явным подтверждением массовой записи активных SEO-полей. Серверная запись идёт через Sanity API с revision guard; секрет остаётся на сервере.
- Добавлены тесты генератора `tests/product-seo.test.mjs`.
- Read-only аудит Sanity: 275 товаров оборудования и 35 растений. На момент проверки старые metaTitle/metaDescription имелись у 274/275 товаров оборудования; legacy title/description — у 34/35 растений. RU/EN названия и shortDescription доступны у 275/275 equipment и 34/35 plants. Новые H1 не заполнены; Sanity documents не изменялись.
- PR #104 объединён в `main` commit `4d1957f190f1676b1de688c376698043c3d1978e`. GitHub Actions workflow #437 завершился успешно: lint, unit tests, Vite build, Pages Functions syntax, read-only migration dry-run и Studio build; Sanity Studio validation workflow #100 также успешно собрал обе workspace. D1 validation workflow #392 прошёл успешно; D1 schema не менялась.
- Cloudflare Pages Production deployment `22e6631b-af13-4818-97df-22317c83c816` успешно завершён для commit `4d1957f190f1676b1de688c376698043c3d1978e`; production aliases: `https://florial-bg.com` и `https://www.florial-bg.com`.
- Read-only Sanity schema verification после merge подтвердила `productSeoFields` в обоих активных workspace: `production` / `florial-admin` и `plants` / `plants`. В типе присутствуют `h1`, `metaTitle` (warning при длине более 70), `metaDescription`, а legacy `title`/`description` сохранены скрытыми и read-only. Существующая Studio не заменялась и новое приложение не создавалось.
- Schema `productSeoFields` опубликована в обеих workspace. Документы Sanity не изменялись; массовая запись H1/Meta Title/Meta Description не запускалась. Её можно выполнить только владельцу из Manager после просмотра preview и отдельного подтверждения.

## 2026-11-05 — Исправлена иерархия заголовков главной страницы и Footer

- На главной странице секции растений, оборудования для полива и блога/портфолио переведены с H2 на H3; заголовки категорий растений и карточек статей переведены с H3 на H4.
- Заголовок секции профессиональных решений остаётся H3; карточки услуг остаются H4; категории оборудования остаются H4.
- В общем Footer «За нас» изменён с H4 на H2, «Контакти» и заголовок социальных сетей — с H4 на H3. CTA-заголовок контактов оставлен H3.
- Изменены только уровни HTML-заголовков и документация; тексты, CSS-классы, внешний вид, порядок, ссылки, Header, меню, Sanity и базы данных не менялись.
- Файлы: `src/pages/HomePage.tsx`, `src/components/BlogSection.tsx`, `src/components/Footer.tsx`, `docs/TECHNICAL_PASSPORT.md`, `CHANGELOG.md`.
- Требуются Preview build и проверка структуры заголовков в BG/RU/EN; production не обновлялся.

## 2026-11-05 — Ссылки бургерного меню доступны в DOM без клика

- В `src/components/Header.tsx` убран условный mount основного меню и четырёх accordion-панелей; элементы остаются в DOM после монтирования Header, а закрытое состояние задаётся атрибутом `hidden`.
- Добавлены связанные `aria-controls` и ID для основного меню и групп навигации. Существующие `aria-expanded`, обработчики кликов, классы, тексты, порядок и локализованные href сохранены.
- Динамические ссылки категорий, услуг и последних статей по-прежнему появляются после загрузки соответствующих данных; для проверки DOM нужно дождаться загрузки.
- Зафиксировано ограничение SPA: навигация доступна в DOM после выполнения React, но не появляется в сыром HTML до запуска JavaScript. SSR/prerender не входит в эту правку.
- Не изменялись Header.css, Footer, маршруты, Sanity schema/documents, Cloudflare D1, middleware, sitemap, каталог, корзина и checkout. Production deployment не выполнялся.
- Cloudflare Pages Preview build и deploy завершились успешно после исправления выявленного первой сборкой лишнего JSX closing `div`. Preview: `https://480e6a1c.florial.pages.dev`, deployment `480e6a1c-7f1b-451a-88cb-1db8159487fe`, commit `f481c6eac45ffec184116e24d48884204ed33168`.
- Проверка Preview после ожидания динамической загрузки: до открытия меню в nav обнаружено 45 ссылок; BG/RU/EN — по 45 ссылок, HTTP 200. Все RU href содержат `?lang=ru`, EN href — `?lang=en`, BG href не содержат языковой query.
- `npm run lint` и `npm test` отдельно не запускались. Production deployment не выполнялся.

## 2026-11-05 — Полное отображение изображения категории

- Исправлен фотоблок верхней части страницы категории в `src/pages/CategoryPage.tsx`: `object-cover` заменён на `object-contain`, чтобы изображение категории оборудования или растения отображалось целиком без обрезки.
- Пропорции фотоблока и desktop-компоновка 2/3 + 1/3 сохранены; если пропорции исходной фотографии отличаются, допускаются свободные поля внутри блока.
- В `docs/TECHNICAL_PASSPORT.md` закреплено правило: изображения верхнего блока всех категорий должны использовать `object-contain`; не путать с отдельными правилами изображений карточек подкатегорий, товаров и услуг.
- Sanity documents/assets, D1, Cloudflare settings, Header, меню и Footer не менялись. Изменение кода включено в Production deployment latest main `f40ab75e9cb5888891337e73b683aadde5e402d9`.

## 2026-11-05 — Уточнение единого стандарта всех каталогов

- Уточнено в `docs/TECHNICAL_PASSPORT.md`, что единая семантика H1/H2/H3 и desktop/mobile-компоновка обязательны для всех страниц категорий Florial: оборудование (`production`) и растения (`plants`), во всех локалях BG/RU/EN.
- Зафиксировано: H2 только у реально отображаемых непосредственных подкатегорий; H3 — у карточек товаров и растений; desktop — текст около 2/3 и изображение справа около 1/3; mobile — изображение скрыто, текст на всю ширину.
- При отсутствии изображения пустая колонка не создаётся; для изображения используются локализованные ALT/title. Новые шаблоны должны переиспользовать единый стандарт.
- Изменены только `docs/TECHNICAL_PASSPORT.md` и `CHANGELOG.md`. Код сайта, Sanity schema и документы, D1, Cloudflare, Header, меню и Footer не менялись.

## 2026-11-05 — Завершение локализованных helpBlock для всех категорий

- Повторная сверка Sanity выявила, что предыдущая запись о завершении массовой публикации была преждевременной: на момент начала этой операции в dataset `production` существовало 40 черновиков из 54 категорий оборудования, ещё 2 пилотные категории уже были опубликованы; в dataset `plants` все 17 категорий были опубликованы, но отдельных черновиков для них не было.
- Созданы недостающие черновики для 12 категорий оборудования и 17 категорий растений. Для новых черновиков изменялись только `helpBlock.title`, `helpBlock.text` и соответствующие поля локализаций `en` и `ru`; существующие CTA-подписи и `buttonUrl` не перезаписывались.
- По прямому поручению владельца опубликованы все 52 черновика оборудования и все 17 черновиков растений. Две пилотные категории оборудования были опубликованы ранее. Всего подтверждено 54/54 опубликованных категорий оборудования и 17/17 категорий растений; черновиков категорий не осталось.
- Проверка опубликованной перспективы Sanity подтвердила наличие BG/RU/EN title и text у всех 71 категорий, наличие локализованных CTA-подписей у всех 71 категорий и географическое упоминание целевого региона в каждом языке.
- География текстов ограничена зоной обслуживания от Бургаса до Свети Власа: Бургас, Несебър, Равда, Слънчев бряг, Свети Влас, Ахелой, Поморие, Кошарица, Каблешково и ближайшие населённые пункты. Упоминания Созополя/Sozopol/Созополя отсутствуют в опубликованных helpBlock всех 71 категорий.
- Проверки после публикации: 54 категории оборудования и 17 категорий растений доступны в perspective `published`; отсутствуют категории без BG/RU/EN title/text; отсутствуют категории без географии в любом из трёх языков; отсутствуют упоминания Созополя; отсутствуют оставшиеся черновики категорий.
- В рамках этой операции не менялись товары, цены, изображения, slug, SEO metadata, иерархия и порядок категорий, схема Sanity, frontend, Header, меню, Footer, корзина, checkout, D1 и серверные функции. Публикация Sanity-контента не является frontend deployment.
- Предыдущая запись о якобы завершённой публикации заменена этой фактической записью после повторной проверки живых данных Sanity.

## 2026-11-05 — Пилотная редакционная переработка helpBlock: растения и локальное SEO

- В Sanity опубликованы новые оригинальные тексты BG и смысловые адаптации RU/EN для четырёх категорий: «Маслини», «Палми и юки», «Роторни разпръсквачи» и «Електромагнитни клапани».
- Для растительных категорий содержание стало предметным: выбор вида и сорта, условия болгарского Черноморского побережья, ветер, зимняя защита, дренаж, посадка и первоначальный уход.
- Для оборудования раскрыты конкретные технические факторы: радиус, сектор, расход и давление для роторных дождевателей; тип клапана, 24 V AC / 9 V DC, направление потока, мембрана, катушка и управляющая проводка для электромагнитных клапанов.
- В тексты естественно включена география фактического обслуживания: Несебър, Равда, Слънчев бряг, Свети Влас, Поморие, Кошарица, Ахелой, Каблешково и Бургас. Географические упоминания распределены по релевантным категориям, без механического списка в каждом блоке.
- Проверены и сохранены релевантные CTA: статья о маслинах, услуга посадки растений, статья о монтаже/ремонте дождевателей и статья об электромагнитных клапанах.
- Read-only проверка опубликованной перспективы Sanity подтвердила все четыре блока и поля BG/RU/EN, включая buttonUrl. Изменялись только поля helpBlock этих четырёх документов.
- Не изменялись SEO-поля категорий, товары, цены, изображения, slug, noIndex, маршруты, схема Sanity, Header, меню, Footer, корзина, checkout, D1 и серверные функции.
- Это пилотный этап на четырёх категориях. Массовая переработка остальных 67 блоков не выполнялась и требует оценки владельцем качества примеров.

## 2026-11-05 — Редакционная SEO-генерация и публикация всех категорий

- Выполнена редакционная генерация и публикация SEO для 71 категории: 54 категории оборудования в Sanity dataset `production` и 17 категорий растений в dataset `plants`.
- Подготовлено 213 локализованных наборов BG/RU/EN. Для каждой локали заполнены H1, Meta Title, Meta Description и keywords.
- Активные SEO-поля и редакционные `suggested` сохранены в соответствующих локализованных объектах Sanity; версия редакционного генератора — `assistant-editorial-v1`.
- После публикации read-only проверка опубликованной перспективы подтвердила полноту всех 71 категорий по трём языкам и всем четырём SEO-полям. Meta Title: 14–58 символов; Meta Description: 57–153 символа.
- Существующие legacy-поля и другие данные категорий не удалялись и не изменялись. В процессе были отдельные schema validation warnings на старых полях; они не использовались как основание для удаления данных.
- Зафиксирован редакционный стандарт: BG как исходная коммерческая версия; EN/RU — смысловая адаптация; анализ реального ассортимента и брендов; естественная терминология; уникальность; ограниченное и обоснованное использование географии; отсутствие выдуманных характеристик.
- Отличие от программного генератора PR #92: текущая редакционная версия не тождественна детерминированному словарю `src/lib/categorySeo.ts`. Для будущего развития Manager рекомендованы режимы полной генерации, заполнения пропусков и сравнения с редакционным эталоном; стандартный запуск должен сохранять предложения в `seo.suggested` и не публиковать активные поля автоматически.
- Не выполнялись отдельная проверка live HTML meta-тегов и проверка переиндексации Google. Не затронуты Header, меню, Footer, маршруты, товары, цены, slug, noIndex, корзина, checkout и заказы.

## 2026-11-05 — Единый генератор SEO категорий и Manager

- Добавлен общий модуль `src/lib/categorySeo.ts`: локализованные правила BG/RU/EN, словарь терминов по фактическим категориям полива и растений, генерация H1/Meta Title/Meta Description, резервные формулировки и ограничение длины Meta Description.
- Для страниц категорий подключено утверждённое поле H1: React CategoryPage и Cloudflare Middleware используют общий resolver. Варианты из `seo.suggested` публичной страницей не используются.
- В Manager добавлен раздел «Категории» с двумя режимами: полная генерация предложений для всех категорий и заполнение только тех SEO-полей, где пусты и утверждённое значение, и прежнее предложение.
- Добавлен защищённый Cloudflare endpoint `/api/manager/category-seo`: авторизация через существующую D1 Manager session, проверка права `canManageCategorySeo`, чтение Sanity datasets `production` и `plants`, пакетная запись только в `seo.suggested` с revision guard.
- Добавлено новое право `canManageCategorySeo`; владелец имеет доступ через owner bypass, менеджер получает доступ только после назначения права владельцем. D1 migration не требуется: разрешения хранятся в JSON и нормализуются сервером.
- Проверочный read-only запрос Sanity подтвердил 54 категории в `production` и 17 категорий в `plants` (включая корневую категорию растений). Данные категорий не изменялись.
- Генератор работает по локальным языковым правилам и словарю; внешняя AI-служба не подключалась. Массовая генерация не запускалась.
- Предложения просматриваются и редактируются в существующей Sanity Studio в поле «Предложение за SEO». Для публикации редактор вручную переносит проверенные значения в утверждённые поля H1/Meta Title/Meta Description соответствующего языка; одного изменения статуса предложения недостаточно для публикации. Публичный сайт использует только утверждённые поля.
- Проверки GitHub Actions (lint, tests, build, Pages Functions syntax, migration dry-run и Studio build) завершились успешно; Cloudflare Pages Preview опубликован успешно. PR #92 объединён в `main`. Production deployment подтверждается отдельной проверкой после merge.
- Исправлен заголовок Manager на болгарский: «Работа с категории». Header, меню, Footer, маршруты, товары, цены, корзина, checkout и опубликованные SEO-поля не изменялись.

## 2026-11-05 — Публикация единой схемы SEO категорий

- PR #91 объединён в main (merge commit `64249cdf595f2bb9b9ca25bbe0b35ba8f8f41eae`).
- Существующая многорабочая Sanity Studio успешно опубликована штатным workflow `.github/workflows/deploy-sanity-studio.yml`: сборка прошла, CLI подтвердил `Deployed 2/2 schemas` и `Success! Studio deployed`.
- Адрес действующей Studio: https://florial-admin-bg.sanity.studio/
- Read-only проверка подтвердила тип `categorySeoFields` в datasets `production` и `plants`, включая H1, Meta Title, Meta Description и блок `suggested`.
- Документы категорий не изменялись; SEO-значения не генерировались и не заполнялись. Массовая миграция не запускалась.
- Workflow `.github/workflows/sanity-studio.yml` оставлен только для проверки сборки; публикация выполняется единственным штатным workflow `deploy-sanity-studio.yml`.

## 2026-11-05 — Единая схема SEO категорий (этап 1)

- Добавлен отдельный тип `categorySeoFields`, используемый только категориями оборудования в dataset `production` и категориями растений в dataset `plants`. Общий `seoFields` для товаров, услуг и других документов не менялся.
- Для каждой языковой версии категории предусмотрены утверждаемые поля `h1`, `metaTitle`, `metaDescription`; сохранены существующие `noIndex` и `keywords`.
- Добавлен отдельный объект `suggested` для чернового предложения: H1, Meta Title, Meta Description, дата генерации, версия генератора и статус `needsReview/approved`. Предложения не подменяют действующие SEO-поля.
- Схема аддитивная по структуре данных: документы Sanity не мигрировались и не записывались. Публикация Studio и массовое заполнение категорий не выполнялись.
- Для этой проверки в `.github/workflows/sanity-studio.yml` добавлена валидация сборки Studio при открытии/обновлении PR в `main`; workflow только собирает обе Studio и не выполняет deployment.
- Не затронуты frontend, middleware, URL категорий, Header, меню, Footer, каталог товаров, корзина, checkout и Cloudflare D1.

## 2026-11-05 — SEO-поля болгарской версии категорий растений

- В schema категории растений dataset plants добавлено корневое поле seo типа seoFields для основной болгарской версии. SEO EN/RU остаётся в translations.en.seo и translations.ru.seo.
- GROQ-запрос категорий растений теперь также выбирает seo; CategoryPage использует его для BG и локальные SEO-объекты для EN/RU. Документы Sanity не изменялись.

## 2026-11-05 — Локализованные метаданные изображений категорий и SEO категорий

- Для изображений категорий оборудования и растений добавлены необязательные поля title BG/EN/RU; существующие ALT BG/EN/RU сохранены. Изменение ограничено двумя типами category и не расширяет метаданные всех остальных изображений.
- GROQ-запросы обеих Sanity datasets передают ALT/title в тип CategoryItem. Главная (карточки растений и оборудования) и карточки подкатегорий используют локализованный ALT; если он не заполнен, используется локализованное имя категории. Title показывается только при наличии редакторского значения, без дублирования имени.
- Для страниц категорий подключены SEO-поля текущего языка: корневой SEO для BG и translations.en/ru.seo для соответствующего языка. Учитывается локальный noIndex.
- Для plant categories SEO EN/RU берётся из translations.en/ru.seo; отдельным дополнением в этом же изменении добавлено корневое поле seo для BG.
- Новые поля схемы требуют публикации существующей Sanity Studio. Документы категорий не изменялись и ALT/title автоматически не заполнялись. Header, меню, Footer, товары, корзина, checkout и D1 не затронуты.

## 2026-11-04 — Полное отображение изображений категорий поливочного оборудования на главной

- В фотоблоке карточек раздела «Продажба на поливно оборудване» для изображений установлен режим `object-contain` на мобильных и desktop-экранах: исходная фотография показывается целиком без обрезки.
- Фон фотоблока изменён на белый, чтобы свободное пространство вокруг фотографий выглядело нейтрально. Увеличение изображения при наведении убрано, чтобы края не обрезались.
- Высота фотоблока, карточки, сетка и поведение изображений в секциях растений и услуг не менялись. Изменён только блок категорий поливочного оборудования в `src/pages/HomePage.tsx` и этот журнал.

## 2026-11-04 — Порядок и плотность блока продажи поливочного оборудования на главной

- Витрина категорий на главной странице отсортирована по коммерческому приоритету: «Всичко за поливане», готовые комплекты, контролери, разпръсквачи, дюзи, клапани, шахти, капково напояване, филтри, тръби и фитинги, други компоненти. Остальные категории автоматически остаются после приоритетного списка и сохраняют прежнюю сортировку.
- На широких desktop-экранах сетка категорий расширена с четырёх до пяти колонок; мобильная сетка из трёх колонок и промежуточная сетка из четырёх колонок сохранены.
- Уменьшен отступ под заголовком блока примерно на треть. Нижнее свободное пространство после карточек сокращено примерно наполовину.
- Изменены только `src/pages/HomePage.tsx` и `CHANGELOG.md`. Header, меню, Footer, страницы каталога, Sanity-документы, D1, корзина, checkout и API не затрагивались.

## 2026-11-04 — Уточнение Sanity document type в migration script

- Проверка фактически опубликованных схем Sanity подтвердила, что тип документа называется product и в dataset production, и в dataset plants (в коде Studio переменная-константа plantProduct описывает plant workspace schema, но schema name — product).
- Исправлен migration script: он ищет _type == product в обоих datasets. Live migration не запускалась; Sanity документы не менялись.

## 2026-11-04 — Исправления preview комплектов и обратной совместимости описаний

- Исправлен preview kitComponent: Sanity custom preview получает значения через поля preview.select, поэтому явно выбираются productRef, quantity и unit; компонент читает эти props напрямую. Сохранённые значения количества не меняются.
- Для переводов оборудования RU/EN возвращено прежнее поле description типа text; добавлено отдельное поле formattedDescription типа Portable Text. Старые строки и drafts сохраняются без преобразования, поэтому schema validation больше не ожидает массив в legacy-поле.
- Карточка товара предпочитает formattedDescription, а при его отсутствии показывает старый description. Plant translations остаются на прежней Portable Text схеме.
- Скрипт миграции использует Sanity document type product в обоих datasets (production и plants). В production он записывает только новое formattedDescription, не перезаписывая RU/EN legacy strings; в plants преобразует старые строковые описания в существующие Portable Text поля. Режим по умолчанию остаётся read-only dry-run.
- Изменения ограничены PR #85. Sanity documents/assets и D1 не изменялись; миграция не запускалась; main и production сайта не обновлялись.

## 2026-11-04 — Форматированные описания и состав готовых комплектов (Studio schema опубликована)

- Добавлены общий рендерер Portable Text для карточек оборудования и растений с обратной совместимостью строковых описаний, безопасными ссылками и сохранением языка при SPA-переходах.
- Добавлена общая Sanity-схема richDescription для BG/RU/EN; существующие поля сохранены. Миграция данных оформлена отдельным скриптом с dry-run по умолчанию и двойным подтверждением для live-записи после экспорта резервных копий.
- Добавлена модель kitComponents для товаров категории «Готови комплекти за автоматично поливане»: ссылка на обычный товар, положительное дробное количество, единица pcs/m и локализованная заметка.
- Состав запрашивается отдельным GROQ detail-запросом только при открытии карточки комплекта; каталожные, поисковые и связанные выборки не расширялись. Цены и расчёт стоимости комплекта не менялись.
- Изменения frontend и схем находятся в ветке `feature/rich-descriptions-kit-components-2026-11-04`; владелец проверил обе карточки на Cloudflare Preview. Studio schema опубликована 04.11.2026 через GitHub Actions run `41837585278` в существующее приложение `florial-admin-bg` (Studio App ID `fdy0ldwl717qtp5pikl7715l`), подтверждено `Deployed 2/2 schemas`.
- После публикации read-only Sanity schema API подтвердил `richDescription` в обоих workspace и `product.kitComponents` только в `production`; дробное quantity допускается. В проекте по-прежнему зарегистрировано одно Studio-приложение.
- Sanity документы, assets, цены и dataset содержимое не изменялись; миграция описаний не запускалась. `main` пока не обновлён; frontend-код остаётся в preview PR.
- Добавлены unit-тесты на конвертацию, plain text, безопасность ссылок, дробные количества и обработку отсутствующих/неактивных компонентов. Website lint/build, 6 тестов, Studio build и read-only migration dry-run прошли успешно.

## 2026-11-04 — Локализация заголовка продажи оборудования на главной странице

- Заголовок блока поливочного оборудования заменён с каталожного на коммерческий: BG «Продажба на поливно оборудване», RU «Продажа оборудования для полива», EN «Irrigation Equipment Sales».
- Изменение ограничено заголовком блока на главной странице в `src/pages/HomePage.tsx` и этой записью журнала. Карточки категорий, другие секции, Header, меню, Footer и остальные страницы не менялись.
- Изменение находится в ветке `design/homepage-hero-garden-background`; `main` и Production не обновлялись.

## 2026-11-04 — Упрощение карточек и заголовков главной страницы Florial

- В hero-блоке главной страницы светлая маска фонового фото снижена с 78% до 68%, чтобы изображение было заметнее. Абзац о Florial сделан почти чёрным (`#11150F`) и полужирным для контраста.
- Подпись над блоком услуг заменена на болгарское «Извършваме дейности» (для русской и английской локализаций предусмотрены соответствующие подписи). Заголовок «Професионални решения за градината» и ссылка «Всички услуги» сохранены.
- Карточки услуг упрощены: оставлены изображение и название услуги; удалены нижняя строка, разделитель, цена/«По оферта», пояснение о бесплатной доставке и кнопка «Детайли».
- Удалена кнопка «Разгледайте всички растения» из секции растений; карточки категорий растений и их ссылки сохранены.
- Удалена кнопка «Всички продукти за напояване» из блока каталога; заголовок и карточки категорий оборудования сохранены.
- Заголовок блог-секции изменён на «Блог и портфолио» (EN: «Blog & Portfolio»).
- Изменены только `src/pages/HomePage.tsx`, `src/components/BlogSection.tsx` (компонент используется на главной странице) и этот журнал. Header, меню, Footer, другие страницы, Sanity, API и базы данных не затрагивались.
- Требуются CI/build и визуальная проверка Preview на desktop/mobile. `main` и Production не обновлялись.

## 2026-11-04 — Доработка дизайна главной страницы Florial

- В hero-блоке главной страницы усилена видимость фоновой фотографии: непрозрачность светлой маски уменьшена с 88% до 78%; текст описания сделан более контрастным.
- В блоке услуг уменьшены верхний и нижний вертикальные отступы примерно вдвое; подпись «Нашите услуги и готови комплекти» уменьшена и выровнена слева, кнопка «Всички услуги» размещена справа на той же строке; заголовок «Професионални решения за градината» оставлен по центру.
- В секции растений удалена вспомогательная подпись «Градински център Флориал».
- Заголовок каталога заменён на болгарский «Каталог за поливно оборудване» и выровнен по центру; вспомогательная надпись «Изберете категория» удалена. Кнопка перехода ко всему оборудованию сохранена.
- Удалена надпись «Florial» над заголовком блога. Поиск по репозиторию подтвердил, что `BlogSection` используется только на главной странице.
- Изменения затрагивают только `src/pages/HomePage.tsx`, `src/components/BlogSection.tsx` (компонент используется только на главной) и этот журнал. Header, меню, Footer, остальные маршруты, каталог, данные Sanity и API не менялись.
- Требуются CI/build и визуальная проверка Preview на desktop/mobile; `main` и production не обновлялись.

## 2026-11-04 — Ненавязчивый фон первого блока главной страницы

- В первый hero-блок `src/pages/HomePage.tsx` добавлено фоновое изображение садового проекта, загруженное в Sanity dataset `production`.
- Для сохранения читаемости текста используется светлый слой поверх изображения (88% непрозрачности); изображение остаётся едва заметным фоном.
- Изменение ограничено первым блоком `HomePage`: H1, подзаголовок, описание и кнопка остаются поверх фона. Остальные секции, маршруты, общие стили, Header, меню и Footer не менялись.
- Проверить production build и визуально оценить первый блок на компьютере и телефоне после preview deployment.

## 2026-11-04 — Компактная шапка для компьютеров

- Для широких экранов (от 1025 px) высота строки шапки уменьшена: min-height 72 px и вертикальные отступы 6 px вместо прежних 120 px и 16 px.
- Логотип уменьшен до 64 px по высоте с сохранением пропорций; текстовый fallback также уменьшен.
- Поиск выровнен по высоте 42 px, кнопки корзины и меню — 40 px; иконки уменьшены до 20 px.
- Изменения ограничены desktop media query в Header.css и CSS-классами для двух вариантов иконки меню/текстового логотипа в Header.tsx. Мобильные правила, порядок и функции элементов, содержимое меню и Footer не меняются.
- Требуется CI/build, Cloudflare Preview и ручная проверка владельцем на компьютере; production не обновляется до отдельного согласования merge.

## 2026-11-04 — Выравнивание логотипа в мобильной шапке

- В портретной и альбомной мобильной ориентации логотип садового центра увеличен до высоты 40 px — вровень с корзиной и кнопкой меню.
- Сохранено естественное соотношение сторон изображения: ширина логотипа теперь рассчитывается автоматически по высоте, без сжатия в узкой фиксированной колонке.
- Логотип сдвинут немного левее, а расстояние до поиска уменьшено; поиск, корзина, меню и структура шапки не менялись.
- Изменения ограничены мобильными правилами src/components/Header.css и этой записью журнала.

## 2026-11-04 — Выравнивание высоты мобильного поиска и удаление крестика очистки

- В портретной и альбомной мобильной ориентации внешний блок поиска установлен на высоту 40 px — вровень с блоком корзины и кнопкой меню.
- Поле ввода и кнопка запуска поиска выровнены по высоте внутреннего контейнера; сохранены ввод текста, отправка по Enter и запуск по зелёной кнопке.
- Поле изменено с type=search на type=text, чтобы браузер не показывал встроенный крестик очистки, отнимавший место у запроса.
- Изменены только Header.tsx, Header.css и CHANGELOG.md; структура шапки, поиск на уровне приложения, меню, корзина, Footer и данные не менялись.
- Требуется повторная проверка CI/build и визуальная проверка на мобильном устройстве.

## 2026-11-04 — Адаптивная шапка: мобильный поиск и горизонтальная ориентация

- Увеличена полезная ширина поля поиска на узких мобильных экранах: уменьшены боковые отступы поисковой иконки, внутренние отступы поля и ширина зелёной кнопки со стрелкой.
- Для компактного мобильного ряда уточнены пропорции логотипа, поиска, корзины и кнопки меню без изменения их функций и порядка.
- Добавлены отдельные CSS-правила для мобильной горизонтальной ориентации (ширина до 1024 px, высота viewport до 600 px): шапка возвращается к компактным мобильным размерам независимо от срабатывания breakpoint md; текстовая кнопка поиска остаётся иконкой.
- Изменения ограничены src/components/Header.tsx, новым src/components/Header.css и этим журналом. Структура меню, поведение поиска/корзины, Footer, desktop layout, данные Sanity/D1 и API не меняются.
- Требуются production build, проверка GitHub Actions и ручная проверка на телефоне в портретной и альбомной ориентации; до этих проверок изменение не считать опубликованным.

## 2026-11-04 — Приоритет серий форсунок в витрине поливочного каталога

- В очереди категории «Дюзи» установлена последовательность Rain Bird: сначала все R-VAN, затем HE-VAN, затем VAN, после них остальные форсунки.
- Существующее чередование шести приоритетных категорий в каталоге «Всичко за поливане» сохранено; внутри очереди форсунок применяется только дополнительная сортировка по серии.
- Сортировка распознаёт обозначения в названии товара и SKU, не изменяет документы Sanity и не затрагивает цены, наличие, карточки, пагинацию или главную страницу.
- Изменён только алгоритм формирования порядка товаров в `src/pages/CategoryPage.tsx`.

## 2026-11-04 — Исправление конфигурации каталога товаров в Manager

- Причина `Sanity catalogue is not configured.` подтверждена в production Pages project: код Manager требовал server-side `SANITY_PROJECT_ID`, тогда как в конфигурации присутствовал `VITE_SANITY_PROJECT_ID`.
- `ManagerEnv` и `GET /api/manager/order-products` теперь поддерживают `SANITY_PROJECT_ID` как приоритетный источник и безопасный fallback на уже существующий `VITE_SANITY_PROJECT_ID`; `SANITY_API_TOKEN` по-прежнему читается только на сервере.
- Не менялись значения секретов, Sanity документы/Assets, D1, роли/права, заказы, checkout, корзина и публичные компоненты сайта.
- Проверка production API и ручной выбор товара владельцем/менеджером фиксируются отдельно после публикации.

## 2026-11-04 — Manager: редактирование состава заказа, замены и документы

- В форме редактирования заказа количество 0 трактуется как удаление позиции. В сохранённом составе остаются только позиции с положительным количеством; пустой состав не допускается, чтобы случайно не превратить заказ в заказ без товаров.
- При сохранении состава `order_events` фиксирует добавленные/удалённые позиции, изменение количества и согласованной цены с item snapshot в metadata. Исходная запись заказа и его номер/дата/статусы/оплата сохраняются; текущие суммы пересчитываются в целых EUR центах.
- Добавлен защищённый поиск товаров для заказа в Sanity datasets `production` (оборудование) и `plants` (растения/варианты). Для растений выбор выполняется по конкретному `saleVariants` варианту. Согласованная цена записывается в snapshot заказа и далее не зависит от последующих изменений каталога.
- В карточке заказа предусмотрены скачивание PDF, отправка актуального состава клиенту отдельным письмом без вложения и отправка копии PDF на рабочую почту Florial.
- PDF и Resend helpers вынесены в общий серверный модуль `functions/api/_lib/order-documents.ts`; checkout использует тот же модуль. Не создаётся отдельная почтовая инфраструктура.
- Добавлены события истории `order_item_added`, `order_item_removed`, `order_item_qty_changed`, `order_item_price_changed`, `pdf_downloaded` и `order_email_sent`.
- Изменения находятся в отдельной feature-ветке; Production deployment, отправка реальных писем и ручная проверка с тестовым заказом ещё не выполнялись. D1 schema/data не изменялись; migration не требуется. Header, меню, Footer, публичный каталог и checkout-процесс оформления заказа не менялись.

## 2026-11-04 — SEO: серверная защита Florial Manager от индексации

- Для `/manager` и всех вложенных маршрутов middleware сохраняет SPA fallback, но добавляет HTTP-заголовок `X-Robots-Tag: noindex, nofollow, noarchive`.
- В HTML Manager серверно устанавливается/заменяется meta robots с `noindex, nofollow, noarchive` до запуска JavaScript; публичный `index.html`, robots.txt и SEO публичных страниц не меняются.
- Проверено по коду: `public/robots.txt` разрешает обход сайта, а sitemap генерируется только из документов Sanity (категории, товары, услуги и публикации); маршрут Manager в генератор не включён.
- Проверена серверная защита Manager API: защищённые endpoints используют `requireUser` и сессию в Cloudflare D1. SEO-директивы не являются заменой авторизации.

## 2026-11-03 — Manager: управление заказов Florial

- Создан отдельный адаптивный экран заказов с поиском, фильтрами по статусу, оплате, тестовым заказам и датам, пагинацией и подробной карточкой.
- Добавлены редактирование данных клиента и позиций, пересчёт в целых EUR центах, отдельные статусы обработки и оплаты, внутренние заметки, отмена и архивирование.
- Физическое удаление ограничено явно помеченными тестовыми заказами; сервер запрещает удаление реальных заказов. Только четыре согласованных FL-TEST-20261103-01…04 получают `is_test=1`.
- Добавлены разрешения `canViewOrders`, `canEditOrders`, `canDeleteTestOrders`; owner имеет полный доступ, активный manager получает утверждённые права, seller исключён.
- Добавлены D1 migration `0008_manager_orders` и независимый журнал `order_events`. Публичные страницы, Header, меню, Footer, checkout, Sanity и реальные заказы не меняются.

## 2026-11-03 — Manager: директно управление на количеството растения

- Добавено е отделно разрешение `canEditPlantStock` („Промяна на количеството на растенията“); по подразбиране то е изключено и може да бъде назначено от собственика. Собственикът винаги има достъп.
- В Manager добавен самостоятелен екран за наличности: търсене по име, латинско име и SKU, филтър по категории/подкатегории; всеки вариант на продажба се показва отделно с текущото количество.
- След избор на позиция каталогът се скрива и остава форма за въвеждане на ново цяло неотрицателно количество. Записът променя остатъка директно в Sanity без workflow за одобрение.
- API проверява разрешение на сървъра, актуалната Sanity revision и целостта на количества; паралелни изменения приводят к конфликту вместо перезаписи устаревшего документа.
- Добавлена аддитивная D1 migration `0007_plant_stock_events.sql` и журнал pending/success/failed для фиксации инициатора, растения/варианта и старого/нового количества.
- Не изменялись публичные страницы, Header, меню, Footer, checkout, заказы и существующие записи Sanity. PR #73 объединён, Production D1 migration применена, Production deployment завершён успешно.
- Владелец после публикации сообщил, что панель в целом работает. Это первичная пользовательская проверка; полная формальная матрица всех ролей и конфликтов `_rev` отдельно не фиксировалась.

## 2026-11-03 — Упрощение рабочих экранов Manager для растений

- После выбора растения в форме добавления высоты или изменения цены каталог выбора скрывается; остаётся только выбранное растение и соответствующая форма. Кнопка «Избери друго растение» возвращает к каталогу.
- Для owner/manager организованы отдельные рабочие действия: заявки на растения, добавление растения, добавление высоты и изменение цены. Заявки показываются единым списком без разбиения на три фильтра.
- Сохранена отдельная навигация к заказам, сотрудникам и аналитике. Публичные Header, меню, Footer, каталог, checkout, данные Sanity и записи D1 не изменялись.
- Доступ к просмотру и обработке заявок остаётся под контролем действующих разрешений; права существующих сотрудников не расширялись.
- PR #73 объединён в `main` (squash commit `a07d0e54240b9ac86df51925e2988d35bb3e4f0a`); GitHub Actions checks завершились успешно.
- Production D1 migration `0007_plant_stock_events` применена и проверена: marker присутствует в `schema_migrations`, таблица `catalog_stock_events` создана. Существующие профили сохранены; `canEditPlantStock` добавлено с выключенным значением по умолчанию.
- Cloudflare Pages Production deployment `a70924e3-3e85-43a6-a2e5-e1b70ffa9ea6` (short ID `a70924e3`) завершился успешно; commit `a07d0e54240b9ac86df51925e2988d35bb3e4f0a` опубликован на `florial-bg.com`.
- Владелец сообщил 03.11.2026, что после публикации всё выглядит работающим. Полная формальная матрица тестов всех ролей и сценария конфликта `_rev` отдельно не фиксировалась.

## 2026-11-03 — Исправление загрузки каталога растений в Manager

- Исправлена GROQ-проекция в `functions/api/manager/plant-catalog.ts`: вычисляемое поле категории теперь задаётся корректным строковым ключом `"categoryId": category->_id`.
- Причина подтверждена Cloudflare Real-time Logs: Sanity возвращал HTTP 400 `queryParseError` (`string literal expected`) на поле `categoryId`; Pages Function преобразовывала эту upstream-ошибку в HTTP 502 для интерфейса.
- Изменение ограничено синтаксисом запроса чтения каталога. D1, разрешения сотрудников, документы Sanity, варианты и цены растений не изменяются.
- Требуется сборка, проверка production endpoint и ручное подтверждение загрузки каталога в Manager.

## 2026-11-03 — Диагностика ответа Sanity в Manager plant catalogue API

- Для запросов к Sanity dataset `plants` добавлено безопасное серверное логирование неуспешного upstream-ответа: HTTP status/statusText, content-type и ограниченный фрагмент тела ответа.
- Перед логированием фрагмент ограничивается 600 символами; распространённые формы Bearer/API-токенов и полей token/secret/password/authorization маскируются. Сессионные cookie, заголовки запроса, данные растений и фотографии не логируются.
- Ошибка загрузки каталога остаётся JSON HTTP 502, теперь содержит `requestId` и этап `sanity_catalog_query`; подробности ответа Sanity доступны только в Cloudflare Real-time Logs по requestId.
- Логирование охватывает все вызовы Sanity query внутри plant-catalog endpoint; stage выставляется непосредственно перед upstream-запросом.
- Не менялись D1 schema/records, роли и права, Sanity документы/assets, публичный каталог и другие страницы сайта. Изменён только диагностический путь API и документация.
- Commit: `2bafb18a668da4d1d79e79586dd8fa4fca4057ce`. Production deployment и ручная проверка причины ожидаются.

## 2026-11-03 — Manager plant catalogue API 502 diagnostics

- Wrapped the complete plant-catalog Pages Function handler so unexpected D1, session, permission, Sanity, and request-processing exceptions return a JSON error with a request ID and processing stage instead of Cloudflare's HTML 502 response.
- Added safe server-side diagnostics with the request ID, stage, error type, and a bounded error message; no session tokens, passwords, plant payloads, or image contents are logged.
- Added explicit stage markers for origin validation, session authentication, staff permission lookup, and Sanity catalogue loading.
- Hardened the internal D1 session-identity endpoint so database/authentication exceptions are converted to a controlled JSON response.
- No staff permissions, D1 schema or records, Sanity documents, plant catalogue data, or public storefront behavior were changed.

## 2026-11-03 — Каталог за избор на растение в Manager

## 2026-11-03
- Improved Manager plant catalogue loading errors: detect non-JSON API responses and avoid showing a false empty-catalogue message when loading fails.

- Вместо автоматично да се избира първото растение, екранът за промяна първо показва каталог за избор.
- Добавено е търсене по име, латинско име и SKU; показват се всички съвпадащи растения като отделни карти.
- Добавена е навигация по йерархията на категориите и подкатегориите от Sanity с разгъване и сгъване.
- Едва след избор на конкретна карта се показва формата за добавяне на размер или промяна на цена.
- Общият компонент за избор се използва от Seller, Manager и Owner според техните съществуващи права.
- API на каталога връща научното име и основната категория и включва активни растения без варианти, за да може към тях да се добави първи размер.
- Интерфейсът на новия поток за избор и промяна е на български. Данните, процесът на одобрение/публикуване и публичният каталог не се променят.

## 2026-11-03 — Миниатюры фотографий в Manager

- В форме продавца объединён просмотр сохранённых фотографий, выбранных из библиотеки Florial/Sanity и добавленных с устройства.
- Добавлены счётчик выбранных фотографий из лимита 10 и крестик на каждой миниатюре.
- Снятие сохранённой фотографии сначала отмечается локально; изменение применяется к черновику только после сохранения. Отправка заявки блокируется при несохранённых изменениях фотографий.
- В карточке проверки владельца/менеджера фотографии отображаются компактными миниатюрами с крестиком; выбор главного изображения и ALT-поля сохранены.
- Исключение фото из заявки/карточки не удаляет исходный Sanity Asset.
- Изменены только внутренние компоненты Manager и документация. Публичный каталог, Header, меню, Footer, checkout, права и D1 schema/data не затрагивались.

## 2026-11-03 — Полная расшифровка результатов ботанической проверки

- Диагностическое окно после GBIF/AI теперь показывает не только итоговые характеристики, но и данные идентификации: название продавца, таксономическое совпадение GBIF, кандидатов по фотографии и названию, результаты анализа фото, ранг, уверенность, источник и предварительный характер определения.
- Отображаются предложенные характеристики растения, руководство по уходу, уверенность ИИ по отдельным полям и предупреждение об ограничениях данных.
- Полный объект результата проверки доступен в раскрываемых технических подробностях.
- Предыдущие исправления обработки успешного `workflow.output` и вложенного JSON из `workflow.error.message` сохранены.
- Публичный сайт, права, D1 данные, Sanity документы и изображения не изменялись.

## 2026-11-03 — Исправление диагностики Cloudflare Workflow

- В PlantPublicationEditor исправлено чтение результата успешной ботанической проверки: данные извлекаются из workflow.output, где Cloudflare Workflow возвращает careDraft и diagnostics.
- Исправлена обработка ошибки Workflow: интерфейс раскрывает JSON, вложенный в error.message, и показывает исходный HTTP-код, тип ошибки, этапы AI/GBIF, модель, выбранный таксон и подробности каждого этапа.
- Ключи диагностических полей отображаются понятными русскими подписями вместо необработанных имён полей API.
- Публичные страницы, роли и права, записи D1, документы и assets Sanity не менялись.
- Production build/deployment для commit ba750d0c27eeba0e30a6e482d22ac47529e7d291 завершены успешно; deployment ID 4a921314-46c2-4b9f-acde-2b8e63464923.

## 2026-11-03 — Упрощение Manager для продавца и владельца; диагностические окна AI/GBIF

- В src/manager/ManagerApp.tsx кабинет продавца организован как стартовый экран с тремя действиями: добавить растение, изменить размер/вариант, изменить цену. Формы отображаются только после выбора соответствующего действия.
- Форма создания растения больше не открывает общую библиотеку изображений автоматически. Кнопка «Избери от галерията Florial» монтирует библиотеку только по запросу; локальные фотографии можно выбрать с устройства, включая мобильную камеру/системный picker.
- Для владельца/уполномоченного менеджера заявки разделены на три фильтра: новые растения, изменение размеров/вариантов и изменение цен. Подробности выбранной заявки и история действий показываются только после выбора заявки.
- functions/api/manager/enrich-plant.ts возвращает структурированные диагностические этапы при успешной подготовке AI-черновика; при ошибке сохраняется диагностический код, этап, модель и техническое пояснение.
- functions/api/manager/enrich-plant-care.ts сохраняет этапы ботанической проверки в plantCareResearch.diagnostics и возвращает результат проверки вместе с состоянием Workflow.
- PlantPublicationEditor.tsx показывает закрываемое диагностическое окно после AI-подготовки и ботанической проверки: этапы, модель, результаты GBIF/фото, сформированные характеристики и технические детали. Ошибки не скрываются за одним общим сообщением.
- Не изменялись публичные страницы, header, меню, footer, корзина, checkout, роли/права сотрудников, D1-схема/данные, Sanity-документы и изображения. Изменения ограничены Manager UI и диагностическими ответами API.
- Требуется production build/deployment confirmation и ручная проверка под реальными seller/owner сессиями.

## 2026-11-03 — Manager: разграничение прав в редакторе растений

- В `src/manager/PlantPublicationEditor.tsx` редактор теперь учитывает `canEditPlantCard`: без этого права поля формы блокируются, действия AI/GBIF-подготовки и удаления фото недоступны.
- Для профиля с `canPublishPlant`, но без `canEditPlantCard`, отображается пояснение на болгарском: такой сотрудник может проверять/публиковать уже подготовленную и одобренную карточку, но не редактировать её и не запускать AI/GBIF.
- Публикация остаётся отдельным действием и доступна вне заблокированной формы при наличии соответствующего права.
- Технические этапы AI-диагностики в `functions/api/manager/enrich-plant.ts` переведены на болгарский язык.
- Назначенные ранее права менеджера не менялись. В частности, `canEditPlantCard=false` сохранено; D1 и Sanity не изменялись.

## 2026-11-03 — Завършена локализация на ботаническите резултати в Manager

- Преведени са останалите руски фрагменти в резултатите от AI/GBIF: алтернативно предположение по снимка, резултат при потвърдена таксономия и неубедителна снимка, етикет на анализа и липсващо име.
- Диагностичният етап за анализ на снимка и примерът за ботаническо обяснение в AI prompt са приведени на български.
- Направена е повторна проверка на основните Manager UI компоненти и AI/GBIF endpoint-и за известни руски остатъчни фрази; не са открити съвпадения от проверявания набор.
- Не са променяни права, бизнес логика, AI/GBIF критерии, данни в D1/Sanity или публичните компоненти.
- Финалната Production build/deploy проверка се очаква за последния code commit.

## 2026-11-03 — Последни езикови корекции в Manager

- Довършена е локализацията на диагностичния етап за зареждане на снимка от хранилището в `functions/api/manager/enrich-plant.ts`.
- Съобщението за предварителното условие за ботаническа проверка в `functions/api/manager/enrich-plant-care.ts` е изцяло на български.
- Предупреждението за визуализация на снимките в `src/manager/PlantPublicationEditor.tsx` е редактирано на естествен български.
- Не са променяни алгоритми, права, статуси, данни в D1/Sanity или публични компоненти на сайта.
- Последващата Production build/deploy проверка се проследява по последния commit след тези корекции.

## 2026-11-03 — Финална проверка на лимита снимки и текстовете на Manager

- Добавена е клиентска проверка за максимум 10 снимки в редактора на публикуваната растителна карта; ограничението вече се проверява както в UI, така и при сървърното обогатяване, ботаническата проверка и публикуването.
- Остатъчните съобщения на руски/английски от AI/GBIF endpoint-ите, които могат да се покажат на служителя, са приведени към български език.
- Проверена е Production D1 таблицата `orders` само чрез агрегирана заявка: има 1 поръчка със статус `new`. Данните на клиента не са прочетени или променяни.
- Панелът за поръчки остава read-only: текущият checkout създава статус `new`, но няма утвърден работен процес и набор от последващи статуси. Не са добавяни произволни действия за промяна на статуса.
- Не са променяни записи в D1/Sanity, роли и права, checkout или публичните части на сайта.

## 2026-11-03 — Довършена българска локализация на AI/GBIF диагностиката в Manager

- Съобщенията за грешки от AI подготовката и ботаническата проверка са приведени към български език, включително липсваща AI конфигурация, невалидна/изтекла сесия, липсваща заявка, ограничения на снимките, недостъпност на GBIF и изискване за приемане на лиценз на модел за изображения.
- Променени са само текстове на съобщенията; логиката на AI, GBIF, разрешенията и обработката на заявките не е променяна.
- Не са променяни записи в D1 или Sanity.

## 2026-11-03 — Дополнение Manager: постраничная загрузка библиотеки изображений

- Общая библиотека Sanity Assets теперь загружается страницами по 100 изображений.
- В Manager добавлена кнопка «Зареди още снимки»; поиск выполняется по уже загруженным изображениям, список можно расширять следующими страницами.
- Endpoint `GET /api/manager/image-library` принимает проверенный числовой `offset`; чтение остаётся ограниченным активной сессией и правами каталога.
- Удаление или изменение исходных Sanity Assets не выполняется.

## 2026-11-03 — Manager: лимит фотографий, AI-проверка и просмотр заказов

- Лимит изображений растения увеличен с 8 до 10 на уровне формы Manager и серверных проверок AI-подготовки, ботанической проверки и публикации. Лимит размера одного файла остаётся 10 MB; допустимые форматы — JPEG, PNG и WebP.
- Русские фрагменты в интерфейсе ботанической проверки заменены болгарскими; подсказки для AI-кандидатов ботанического имени теперь запрашивают пояснения на болгарском языке.
- Добавлена вкладка «Поръчки» для owner и manager. Она показывает последние до 100 заказов из Cloudflare D1, включая контактные данные покупателя, позиции, доставку, оплату и суммы.
- Добавлен защищённый read-only endpoint `GET /api/manager/orders`. Доступ ограничен активными профилями owner/manager; endpoint не изменяет заказ и не меняет его статус. Изменение статусов заказов не реализовано.
- Данные D1 и Sanity не изменялись. Новые миграции не добавлялись. Header, публичное меню, Footer, каталог и checkout не затрагивались.
- Сквозная проверка вкладки под реальной owner/manager-сессией ещё требуется; Production-заказ для теста не создавался.

## 2026-11-03 — Назначены дополнительные права действующему менеджеру

- По явному подтверждению владельца в Production D1 обновлён существующий активный профиль менеджера; роль не менялась, новый сотрудник не создавался.
- Включены `canManageStaff`, `canDelegatePermissions`, `canReviewPlantSubmissions`, `canApprovePlantSubmission`, `canPublishPlant`.
- Сохранены прежние права на создание растений, варианты и цены. `canEditPlantCard` и `canViewAnalytics` оставлены выключенными.
- Изменение проверено повторным чтением профиля и записано в `catalog_staff_permission_events` с владельцем как инициатором.
- Делегирование ограничено собственным набором прав менеджера; управление персоналом — созданными им профилями.

## 2026-11-03 — Manager: модель прав, одобрение/публикация и проверка интерфейса

- Завершена серверная модель из 10 независимых разрешений для ролей owner, manager и seller. Владелец имеет полный доступ; manager действует только в пределах персональных прав.
- Разделены полномочия управления сотрудниками и делегирования прав. Менеджер может управлять созданными им профилями; создавать других менеджеров и назначать им права может только при наличии `canDelegatePermissions`, причём только в пределах собственных разрешений.
- Одобрение заявок и окончательная публикация в Sanity выполняются разными действиями с отдельными серверными проверками. Для изменений вариантов и цен существующих растений также разделены approval и publication; повторная публикация защищена от дублирования.
- В интерфейсе Manager обновлены болгарские подписи и сообщения. Исправлен фильтр формы создания продавца: права `canEditPlantCard` и `canReviewPlantSubmissions`, как и остальные manager-only права, больше не предлагаются роли seller.
- Production D1 проверена только чтением: migration marker `0006_manager_permissions` присутствует; таблица журнала разрешений и текущие профили доступны. Существующие профили не изменялись. У действующего manager новые права проверки, одобрения, публикации, управления персоналом и делегирования пока выключены — владелец должен назначить их отдельно.
- Cloudflare Pages build и deployment commit `c0de678185067715f15c52c2c32188762c552fbd` завершились успешно; deployment ID `f24b2b66-d386-476c-989f-38be085b67fc`, production aliases `florial-bg.com` и `www.florial-bg.com`.
- Ручной end-to-end тест с отдельными owner/manager/seller учётными записями остаётся необходимым. В ходе этой работы данные сотрудников, заявки, заказы и документы Sanity не менялись.

## 2026-11-03 — Устранено кратковременное отображение главной при прямом переходе

- Маршрут из текущего URL теперь определяется до первого рендера React, а не после него в `useEffect`; прямые ссылки на категории, услуги, товары, корзину, контакты и поиск больше не должны сначала показывать главную страницу.
- Пока каталог и услуги загружаются, для прямых переходов на динамические страницы показывается состояние загрузки вместо главной страницы.
- Обработчик `popstate` использует тот же разбор URL, сохраняя навигацию браузера «Назад» и «Вперёд».
- Изменён только `src/App.tsx`; Header, меню, Footer, данные Sanity, D1 и интеграции не затрагиваются.
- Сборка и production deployment подлежат проверке после PR.

## 2026-11-03 — Ссылка на Facebook в подвале сайта

- В Footer добавлена отдельная компактная ссылка на официальную страницу Florial в Facebook: https://www.facebook.com/share/19guUXVgFC/.
- Заголовок блока локализован на болгарский, русский и английский; ссылка открывается в новой вкладке с безопасными атрибутами.
- Изменён только компонент Footer; Header, меню, контакты, навигация, каталог, базы данных и интеграции не затрагивались.
- Сборка, проверки GitHub Actions и production deployment должны быть подтверждены после PR.

## 2026-11-03 — Supabase исключён из рабочей архитектуры; утверждена целевая модель прав Manager

- Технический паспорт обновлён: Supabase полностью запрещён для дальнейшей разработки, проверок, чтения данных, тестов, резервирования и rollback. Единственная рабочая база — Cloudflare D1 через binding `DB`; каталог/медиа — Sanity; серверная логика — Cloudflare Pages Functions/Workers; email — Resend.
- Исторические Supabase references в старых разделах/миграциях обозначены как архив предыдущей реализации, а не как разрешённая инструкция.
- Зафиксирован безопасный план отключения старой интеграции: статический аудит исходников и конфигурации, удаление неиспользуемого SDK/кода, проверка сборки и production, затем удаление старых variables/secrets и отдельное решение о pause/delete старого внешнего проекта. Никаких обращений к Supabase при этом не выполнять.
- Зафиксирована целевая модель Manager: владелец назначает индивидуальные права; менеджер может создавать растения, утверждать заявки продавцов и окончательно публиковать растения в открытый каталог в пределах выданных прав; менеджер может создавать другого менеджера и делегировать только подмножество собственных делегируемых прав, включая аналитику только при наличии соответствующего права.
- Это изменение документации. Код, D1, Sanity, Cloudflare bindings/secrets и публичный сайт не менялись. Реализация новой матрицы прав и физическое отключение старых переменных — отдельные следующие этапы.

## 2026-11-03 — Manager: исправление сохранения фотографий и библиотека изображений

- Исправлена причина `Invalid return columns`: D1 endpoint преобразует стандартный клиентский `select: "*"` в безопасный `RETURNING id`; явные неизвестные столбцы по-прежнему отклоняются.
- Добавлен авторизованный GET endpoint `/api/manager/image-library`, который читает до 100 изображений из Sanity dataset `plants` и возвращает только безопасные метаданные и CDN URL.
- В форме приёмки растений продавец может искать и выбирать существующие фотографии из общей библиотеки Sanity либо загружать новые. Для заявки действует общий предел 8 фотографий.
- Выбранные из библиотеки активы сохраняются в обычном `payload.images`; публикация продолжает использовать существующий формат `assetId`/URL. Новые таблицы, D1 migrations и изменения Sanity schema не требуются.
- Авторство старых Sanity assets не хранится, поэтому библиотека общая для dataset `plants`, а не персональная по сотрудникам. Файлы Sanity не удаляются при исключении фотографии из заявки.
- Не изменялись существующие записи D1/Sanity, каталог, корзина, оформление заказа, Header, menu и Footer. Production end-to-end проверка выполняется после deployment и ручного теста продавцом.

## 2026-11-02 — Исправление первичного создания owner в Cloudflare Workers

- Причина сбоя на этапе `password_hash`: Web Crypto в Cloudflare Workers отклоняет PBKDF2 с числом итераций выше 100 000; прежнее значение 310 000 приводило к исключению до записи профиля.
- Для новых паролей установлено 100 000 итераций PBKDF2-SHA-256 — максимальное значение, поддерживаемое текущим runtime Cloudflare Workers. Индивидуальная случайная соль 16 байт и формат хранения не изменены.
- Добавлена серверная проверка допустимого диапазона итераций, чтобы неподдерживаемое значение не приводило к неясному сбою Web Crypto.
- `verifyPassword` продолжает использовать число итераций, сохранённое рядом с конкретным хешем; существующие хеши не перезаписываются.
- Read-only проверка production D1 перед исправлением показала 0 профилей сотрудников и 0 owner, поэтому миграция/перехеширование существующих паролей не требуются.
- Изменения затрагивают только серверную функцию вычисления хеша и документацию. D1, Cloudflare secrets/bindings, Supabase, Sanity, каталог, Header, menu, Footer и checkout не изменяются.
- Ограничение безопасности: 100 000 — компромисс из-за лимита runtime, а не универсальная рекомендация для новых платформ. При смене runtime или KDF следует отдельно пересмотреть параметры хеширования и совместимость.

## 2026-11-02 — начало миграции операционных данных с Supabase на Cloudflare D1

- Добавлена D1-схема для заказов, аналитики, сотрудников, сессий, заявок растений и аудита.
- Добавлены серверные Pages Functions для D1-авторизации сотрудников по email и постоянному паролю, создания/управления сотрудниками и одноразовой первичной настройки owner.
- Пароли обрабатываются PBKDF2-SHA-256 с индивидуальной солью; сессии хранятся в D1, cookie HttpOnly/Secure/SameSite=Strict; вход имеет rate limiting.
- Заказы и события аналитики переведены на D1; Sanity остаётся источником актуальных цен и каталога.
- Фотографии заявок переводятся в Sanity Assets dataset plants; проверяются JPEG/PNG/WebP и сигнатура файла.
- Добавлен D1 compatibility adapter для существующих manager workflows, чтобы сохранить optimistic locking, статусы и audit events при поэтапной миграции.
- Существующие тестовые записи Supabase не копируются и не удаляются. Supabase не должен получать новые записи после production cutover; отключение оставлено на отдельный rollback-период.
- Создана EU D1 database florial-db (UUID 5fbb0e47-8439-493c-821a-6945eef7d8b2), применены SQL-миграции 0001–0005, включая ограничение одной owner-учётной записи, production Pages binding DB добавлен без изменения существующих secrets.
- Добавлена первая настройка owner в интерфейсе; MANAGER_BOOTSTRAP_SECRET ещё не установлен, owner пока не создан.
- PR #60 объединён в `main` (commit `f1ff703025b5d60538c0d9c3b6050d36b458964a`); Cloudflare Pages Production deployment `6d823f6b-4d1c-487c-b89d-b12c28c2d906` завершился успешно, aliases включают основной домен.
- GitHub Actions подтвердил lint, Vite build, синтаксис Pages Functions и сборку Sanity Studio. Первичный owner ещё не создан; `MANAGER_BOOTSTRAP_SECRET` нужно добавить перед первичной настройкой.
- Изменения выполняются без правок Header, menu, Footer, публичной навигации и Sanity schemas.

## 2026-11-02 — Checkout: способы получения, оплаты и расчёт доставки

- В публичной корзине активны самовывоз из магазина и, для заказов с растениями, доставка с обязательным указанием населённого пункта и согласованием способа/стоимости по телефону.
- Курьерская доставка оборудования и Econt отображаются как будущая возможность и не могут быть выбраны. Устаревшие фиксированные тарифы населённых пунктов удалены из интерфейса и API; после интеграции стоимость должна рассчитываться по тарифам перевозчика.
- Единственный активный способ оплаты — `pay_in_store` (оплата в магазине). Наложенный платёж, банковский перевод и онлайн-оплата картой показаны как неактивные будущие варианты. API отклоняет неизвестные/неактивные способы оплаты.
- API принимает только `pickup` и `agree`; согласование доставки доступно только если в заказе есть растения. Сервер повторно проверяет эти ограничения независимо от интерфейса.
- В `public.orders` добавлены nullable-поля `delivery_fee` и `total`. Для самовывоза сохраняются 0 и подтверждённая сумма; для доставки растений до согласования тарифа оба поля остаются NULL, чтобы не выдавать стоимость товаров за окончательную сумму.
- Письмо заказа и PDF-подтверждение разделяют стоимость товаров и доставку; при согласовании доставки итог обозначен как ожидающий подтверждения.
- SQL migration: `supabase/migrations/20261102190000_add_order_delivery_fee_and_total.sql`; владелец выполнил её в Supabase, структура таблицы проверена после применения. Существующие заказы не переписывались.
- Header, меню, Footer, Manager, Sanity и существующие записи заказов не менялись.

## 2026-11-02 — Сохранение покупательской корзины

- Корзина публичного магазина теперь автоматически восстанавливается из localStorage при запуске приложения и сохраняется после каждого изменения.
- Сохраняются товары оборудования, растения и выбранные варианты продажи растений; добавление, изменение количества, удаление и очистка продолжают использовать существующую общую корзину.
- В браузере хранится версионированный снимок минимально необходимых данных товара. Ошибки доступа к хранилищу, переполнение и повреждённый JSON не блокируют работу магазина.
- Очистка корзины после оформления заказа остаётся привязанной к успешному ответу /api/orders; при ошибке отправки содержимое остаётся в корзине.
- Серверная проверка актуальных цен и наличия через Sanity не менялась. Supabase, Sanity, Cloudflare secrets, Manager, header, menu и footer не затрагивались.
- Ограничение: localStorage сохраняет корзину в том же браузере и профиле устройства; синхронизация между разными устройствами и браузерами не входит в эту реализацию.

## 2026-11-02 — Управление на растений и права сотрудников

- Карточка растения показывает только заполненные ботанические характеристики; пустые значения и статус пригодности «нужна проверка» скрыты. Коммерческие характеристики выбранного варианта продажи отображаются отдельно.
- В Manager добавлены независимые права сотрудника на создание растения, добавление варианта и изменение цены. Для новых сотрудников по умолчанию разрешено только создание растения.
- Добавлен серверный поток заявок на добавление размера/варианта и изменение цены существующего растения. Изменения применяются только после одобрения владельцем и проверки актуальной ревизии Sanity-документа. Владелец видит параметры нового варианта или сравнение старой и новой цены; продавец может искать растение по названию или SKU.
- Технические подробности диагностики AI остаются на сервере и не выводятся в обычном интерфейсе Manager.
- Существующие документы Sanity не изменяются автоматически; каталог меняется только по одобренной заявке. Существующие сценарии каталога production сохранены в RLS.
- Header, меню, footer, корзина и checkout не затрагиваются.
- Дополнительно исправлен ответ owner-only endpoint управления сотрудниками: API теперь возвращает все три флага `permissions`, которые использует интерфейс переключателей. Без этого сервер сохранял права, но экран не получал их для отображения и изменения.
- Удалено хранение и отображение полного JSON-ответа ботанического Workflow в браузере. Клиент показывает обычный статус/ошибку; серверная диагностика остаётся в Cloudflare Functions logs.


## 2026-11-01 — Verify Workflow-to-Pages route and production deployment

- Updated Worker `florial-plant-care-workflow` was deployed separately (deployment ID `ec92531b847f489e973f21c78696103f`, version tag `d7e658388df34ab594d00d1a889b2fc6`); workers.dev and preview subdomains remain disabled.
- A synthetic Workflow probe called the new `https://florial.pages.dev/api/manager/enrich-plant-care/process` route and received the expected structured HTTP 403 `Owner access required`. This confirms the Worker can reach the Pages Function through the project hostname; the fake owner was rejected before submission lookup or data writes. The probe instance was deleted.
- Production Pages deployment for main commit `1f8a97da5ef0473463832eaf25549a79c7b0a492` initially hit a Cloudflare internal publish error; the same deployment was retried and completed successfully as `ee6b8700-99bd-4343-8164-b4a6300496b7` (all stages success).
- This validates Worker-to-Pages routing and deployment, not the full AI/GBIF flow. The two earlier real runs remain errored; a new owner-triggered run is still required to confirm AI Vision, GBIF, care generation and saving `plantCareResearch`.
- No existing submission or plant data was changed by the synthetic probe.

## 2026-11-01 — Reduce plant AI photo input and route Workflow to Pages project hostname

- Both plant AI stages now send only the first selected photo (the main image) to Workers AI Vision. Additional seller photos remain preserved in the submission/product and are not sent for AI analysis.
- Diagnostic metadata distinguishes the one image sent to AI from the total number of selected photos.
- The background Workflow now calls the confirmed stable Pages project hostname `https://florial.pages.dev` instead of the custom domain `https://florial-bg.com`, avoiding the custom-domain route that returned plain HTTP 502 from the Worker. The project hostname is confirmed by the Cloudflare Pages project configuration.
- No Supabase SQL migration, Sanity schema/document change, photo deletion, or changes to Header/menu/Footer were made.
- End-to-end botanical processing must be re-tested after deployment; the route change is intended to resolve the Worker-to-Pages 502 but is not considered proven until a real Workflow reaches completion.

## 2026-11-01 — Временная диагностика ботанической проверки растений

- В редакторе растения добавлен временный диагностический блок под кнопкой «Проверить и предложить характеристики»: отображаются endpoint, безопасные параметры запроса, HTTP-статус и полный JSON-ответ сервера; токен авторизации в блок не попадает.
- Ответ можно скопировать для дальнейшего разбора. Если HTTP-ответ не получен, интерфейс показывает клиентскую ошибку и отмечает, что серверный ответ отсутствует.
- Endpoint возвращает диагностические этапы фотоанализа, подбора кандидатов по обычному названию, проверки GBIF, генерации ухода и сохранения заявки. Для ошибок AI/GBIF показываются этап и техническая причина без вывода секретов.
- Диагностика не меняет правила принятия ботанических значений, публикации или коммерческие поля. Схемы Sanity, таблицы Supabase и данные заявок не мигрируются.
- Блок временный; после установления причины его можно удалить или заменить компактным журналом ошибок.
 
## 2026-11-01 — Seller plant intake validation and photo-based botanical cross-check

- В форме продавца обязательны фотография, цена в EUR с ДДС, высота растения при продаже, объём контейнера, категория, тип растения и количество. Черновики можно сохранять неполными; отправка на проверку блокируется до заполнения всех обязательных данных.
- Добавлена серверная проверка PostgreSQL trigger перед переходом новой заявки растения в `submitted`: проверяются тип, категория, числовые значения и наличие фактически загруженного файла в закрытом Storage bucket. Клиентская проверка дублирует серверную; обход интерфейса не позволяет отправить неполную заявку.
- AI-ботаническая проверка анализирует до трёх фотографий независимо от латинского имени продавца, предлагает вероятный вид/кандидатов и сравнивает результат с названием продавца. Кандидаты проверяются через GBIF; `Plantae`, higher-rank и fuzzy-совпадения не считаются подтверждением вида.
- Если имя продавца не подтверждено, но визуальный кандидат получил точное принятое совпадение GBIF, AI может предложить агротехнические характеристики по этому кандидату с явной пометкой о предварительном характере. При противоречии имени и фото владелец видит предупреждение и может вручную принять предложенное латинское имя.
- Владелец остаётся единственным лицом, принимающим/отклоняющим ботаническое имя и агротехнические предложения. Фото-распознавание и AI confidence не являются независимым подтверждением; GBIF подтверждает таксономию, но не агротехнические свойства.
- Добавлена возможность запустить ботаническую проверку по фото даже без латинского имени продавца. Коммерческие поля и публикация не изменяются ботаническим AI.
- Добавлена SQL migration `20261101173649_require_complete_plant_submission.sql`; она только добавляет trigger и функцию валидации, не переписывает существующие заявки или товары. Применена к Supabase production: migration version `20261101173649`; активный trigger подтверждён read-only запросом. Число заявок `catalog_submissions` после применения — 6; строки не изменялись.
- PR #56 объединён в `main`, merge commit `4da94c347fb89d7de48a9e2c3e9063a383b79e52`. CI run `41332093561` (lint, build, migration syntax, Studio build) и Cloudflare Pages production check завершились успешно; deployment ID `807cec79-44f1-4532-8a19-8307360d42bd`.
- После проверки формы уточнено поведение черновиков: продавец может сохранить заявку без имени, категории и остальных обязательных полей. Все семь обязательных полей проверяются только при отправке на проверку — и на клиенте, и PostgreSQL trigger.
- Финальная версия с обязательными полями продавца, фото-ботанической проверкой и ручным принятием/отклонением каждой агротехнической рекомендации опубликована в production: commit `84492e36aeac8b1d10942c9aa419ca5c2ae0331c`, Cloudflare deployment `83f95518-b2df-41dd-b82a-47897bbad149`; build/deploy успешны, production aliases включают `florial-bg.com` и `www.florial-bg.com`.
- Агротехнические предложения не переносятся в карточку автоматически. Владелец выбирает «Приеми» или «Отхвърли» отдельно для каждого поля; принятые значения сохраняются только после проверки и сохранения финальной карточки. Публикация остаётся отдельным действием.
- Ручной сквозной тест владельцем (загрузка заявки → распознавание фото → сверка GBIF → проверка/отклонение характеристик) ещё не выполнен.

## 2026-11-01 — Plant sale details and separate botanical research

- Исправлено отображение коммерческих параметров растения: публичная карточка теперь читает название выбранного варианта, высоту продажи и объём контейнера из `saleVariants`; сохранён fallback на legacy `plantCare.saleFormat`.
- Добавлен отдельный owner-only endpoint `/api/manager/enrich-plant-care`: проверяет научное название через GBIF Species API и только при точном принятом совпадении вида запускает отдельный AI-запрос для предложений по уходу.
- Результат сохраняется отдельно в `catalog_submissions.payload.plantCareResearch`; исходная заявка, основной AI-черновик и сохранённая публикация не перезаписываются. При отсутствии точного таксономического совпадения агротехнические поля не генерируются.
- В Manager добавлена отдельная кнопка проверки, статус таксономии, ссылка/URL записи GBIF и самооценка уверенности AI. Уверенность AI не считается независимым ботаническим подтверждением.
- GBIF используется только для таксономической проверки; его API не содержит надёжных садоводческих рекомендаций. Черноморская пригодность всегда остаётся `needsVerification` до проверки владельцем.
- При изменении набора фото или создании нового основного AI-черновика устаревший результат ботанического исследования сбрасывается. Сохранённая владельцем публикация имеет приоритет и не перезаписывается исследовательскими подсказками.
- Нет SQL migration, Sanity schema change, Sanity document migration, изменений данных Supabase вне JSONB payload заявки, Header/menu/Footer, корзины или checkout.
- PR #54 merged: `735f85bbbee74d071d98e2fa2b2087db92648c0d`; CI run `41328095983` success; Cloudflare production deployment `c795cd8c-c0da-4d6f-9672-f0fc29706769` success.

## 2026-11-01 — AI для растений: подробные описания и локальное SEO Florial

- Расширен промпт генерации: подробные ботанические и практические описания на BG/RU/EN с естественной языковой адаптацией.
- Зафиксирована география: Несебър — основная локальная привязка; Равда, Слънчев бряг, Свети Влас, Кошарица, Поморие и Бургас — зона обслуживания; Созопол исключён.
- Добавлены отдельные SEO title и meta description для болгарского, русского и английского языков. Существующая Sanity-схема уже поддерживает локализованные SEO-поля; миграция не требуется.
- Лимит JSON-ответа увеличен с 4096 до 8192 токенов для более объёмного трёхъязычного результата.
- AI может предложить параметры взрослой высоты, зимостойкости и пригодности для Черноморского побережья только при достаточной уверенности; эти предложения остаются обязательными для проверки владельцем.
- Не меняются цены, SKU, коммерческие варианты, наличие, исходная заявка, SQL, Sanity-документы и публичные страницы. Нет миграций Supabase или изменений Sanity schema.

## 2026-11-01 — Исправление AI-модели и отбор фотографий в Manager

- Текстовая генерация переведена на активную модель Workers AI `@cf/meta/llama-3.3-70b-instruct-fp8-fast`; JSON Mode и лимит `max_tokens: 4096` сохранены. Модель проверена прямым запросом Cloudflare с `response_format: { type: 'json_object' }`.
- Владелец может исключать отдельные или все фотографии из карточки растения. Исходный `payload.images` продавца и файлы в приватном Storage остаются нетронутыми; выбранный набор хранится отдельно в `payload.reviewImages`.
- При изменении набора фотографий прежние AI-черновик и финальная карточка сбрасываются, чтобы ALT и главный индекс не относились к старому набору.
- AI может подготовить текстовую карточку без фото; сохранение черновика без изображений допускается, публикация по-прежнему требует хотя бы одну фотографию.
- Нет SQL migration, Sanity schema change, удаления Storage-файлов или изменений публичного каталога.

## 2026-11-01 — Надёжный JSON-ответ AI при подготовке карточки растения

- Текстовая генерация переведена на модель Workers AI с поддержкой JSON Mode; ответ запрашивается в режиме `json_object`.
- Для длинной карточки задан явный лимит `max_tokens: 4096` вместо низкого значения по умолчанию, чтобы JSON не обрывался посреди объекта.
- Vision-анализ фотографий и текстовая генерация используют отдельные модели; диагностика записывает соответствующую модель для этапа сбоя.
- Коммерческие поля, исходная заявка, SQL-схема, Sanity и публичный каталог не меняются.

## 2026-11-01 — Устойчивый разбор ALT по фотографиям в Manager

- Vision-модель теперь получает запрос на одно короткое описание на болгарском обычным текстом, без обязательного JSON в ответе.
- Текстовая модель формирует BG/RU/EN ALT-массивы на основе видимых наблюдений по фотографиям.
- Это устраняет остановку процесса на этапе разбора изображения, если vision-модель возвращает обычный текст вместо JSON.
- Коммерческие данные, исходная заявка, SQL-схема и Sanity не меняются.

## 2026-11-01 — Диагностика ошибок AI в Manager

- Владелец теперь получает этап сбоя AI-подготовки: загрузка фотографии, анализ конкретной фотографии, разбор ответа модели, генерация текстов, разбор JSON или сохранение черновика.
- Для сбоя возвращаются диагностический ID, машинный код ошибки, понятное пояснение и ограниченный технический ответ модели.
- Ошибки AI записываются в существующий журнал `catalog_submission_events` как `ai_draft_failed`; при успешной подготовке остаётся существующее событие `ai_draft_generated`.
- В журналах не сохраняются фотографии, base64, токены доступа или значения секретов. Записываются только этап, номер фотографии, имя модели, код ошибки и ограниченный текст ошибки.
- Повторная генерация не запускается автоматически. Исправление не меняет исходную заявку продавца, карточку публикации, схему Supabase, Sanity или публичный каталог.

## 2026-11-01 — Owner review before AI preparation

- Restored a full editable plant-card review for the owner while a seller submission is still submitted or in_review; the owner can inspect and correct seller-provided fields before any AI request.
- The owner explicitly starts AI preparation with the button in the review editor. The reviewed name, botanical name, category, SKU, description and sale-variant data are sent as authoritative input; AI drafts product copy, translations, SEO, image ALT text and cautious care suggestions.
- AI remains opt-in and is never called when a seller saves or submits a form, when the owner opens a request, or when a page is refreshed. An existing AI draft is reused and the UI prevents accidental regeneration.
- AI output is stored separately in payload.aiDraft; the seller payload is preserved. The owner saves the reviewed final card separately in payload.publication; approval is enabled only after this card is saved.
- The publication endpoint now allows saving the prepared card during owner review, but publishing remains restricted to approved / publish_failed. The owner must approve first; the public catalog is not changed by AI generation or card preparation.
- Price, SKU, sale height, pot volume, stock status and stock quantity are copied from owner-reviewed input and are not generated by AI. No SQL migration, Sanity schema change, public-site change or existing data migration is required.

## 2026-11-01 — AI preparation of plant product drafts (Stage 1) — merged to main

- Added an owner-only Cloudflare Pages endpoint `/api/manager/enrich-plant`. It reads the seller's private submission photos from the existing Supabase Storage bucket and uses a Cloudflare Workers AI vision model to draft Bulgarian, Russian and English product text, localized image alt text, SEO and suggested care characteristics.
- The AI result is stored separately as `catalog_submissions.payload.aiDraft`; the seller's original submission payload and any owner-reviewed `publication` remain separate. Generation is limited to approved plant submissions and records an audit event.
- Extended the existing owner publication editor to generate, inspect and edit localized alt text, plant care values and a Bulgarian care note. Existing plant schema already supports `plantCare`, `careGuide`, and localized image alt fields; no Sanity schema migration or content migration is required.
- Extended the existing publish endpoint to write localized image alt fields, `plantCare`, and `careGuide` to the plant document. Price, SKU, sale height, pot volume, stock status and stock quantity are copied from the seller submission and are not generated by AI.
- The model is instructed to leave minimum winter temperature, mature height and Black Sea suitability for manual verification. AI output is a draft only; owner review and the existing explicit publish action remain mandatory.
- **Deployment prerequisite:** Cloudflare Pages project `florial` still requires the Workers AI binding `AI` in Production before the endpoint can run. The model license has now been accepted and a direct inference test succeeded. The account remains on Workers Free: no paid plan, payment card, or billing upgrade is authorized. If the free daily allowance is exhausted, requests must stop/fail until the allowance resets; do not enable paid usage.
- PR #47 was merged into `main` as commit `3718bf9e47727bf561d7ad9e6d8e3d054ac480fe`. Cloudflare Pages production deployment `5331f7a7-206d-4fd2-ab0a-b62d66f0ec5e` completed successfully and is aliased to `https://florial-bg.com` and `https://www.florial-bg.com`.
- The Workers AI model license was accepted and a direct inference test succeeded. The Pages project still has no `AI` binding in Production or Preview, so the deployed enrichment endpoint returns a configuration error until the binding is added. Remain on Workers Free; do not enable paid billing or add a payment card.
- No Supabase migration, Sanity document mutation, public Header/menu/Footer, public catalogue layout, cart, checkout or order changes were included.

## 2026-11-01 — Sanity category keys and analytics period “Today”

- Added a unique `_key` to every category reference generated by the owner plant-publication endpoint, preventing Sanity Studio's “Missing keys” warning on newly published plants.
- Repaired the already-published “Маслина 3” document by adding stable unique keys to its two existing category references. Category references and all other product fields were preserved; the updated document was published and re-read successfully.
- Added the owner Analytics period “Today”. It uses the current Bulgaria calendar day from 00:00 in `Europe/Sofia`, while the existing rolling 7/30/90-day periods remain unchanged.
- Added an additive Supabase migration to update the owner-only aggregate RPC. It reads the existing `site_events` table and returns aggregate results only; no event rows, RLS policies, or visitor data are changed.
- Changes are isolated to Manager analytics, the plant-publication endpoint, documentation, and one additive SQL migration. Public Header/menu/Footer, public catalogue, cart, checkout, and orders are not changed.
- The new SQL migration must be applied to production Supabase after the code PR is reviewed and merged. Production deployment and end-to-end verification remain pending.

## 2026-11-01 — Florial Manager: финальная карточка растения и публикация в Sanity (PR #45, ожидает ревью)

- Добавлена owner-only форма окончательной проверки одобренной заявки: название, ботаническое имя, URL slug, тип и категория растения, описание, SKU, вариант продажи, цена EUR с ДДС, наличие и количество.
- Владелец может выбрать главную фотографию, проверить все фотографии из закрытого Supabase Storage и задать BG alt-текст. Добавлены необязательные поля переводов EN/RU и SEO.
- Финальная версия сохраняется отдельно в `payload.publication`; исходные данные сотрудника и его фотографии не перезаписываются.
- Добавлен серверный endpoint `POST /api/manager/publish-plant`: он проверяет bearer-сессию и активную роль owner, переносит фотографии в Sanity Assets, создаёт документ `product` в dataset `plants`, перечитывает его и только затем ставит `published`.
- Повторная публикация использует сохранённый Sanity document ID и asset IDs. При ошибке заявка получает `publish_failed`; исходные фото остаются в Supabase для повторной попытки.
- Используются существующие поля таблицы `catalog_submissions` и JSONB payload; SQL migration не требуется. Sanity schema не меняется. Sanity document ID хранится в `payload.publication.sanityDocumentId`, поскольку действующее ограничение БД резервирует `target_document_id` для заявок типа update.
- Проверка Cloudflare Pages project `florial` (01.11.2026): в Production env bindings присутствуют `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` и публичные `VITE_SANITY_*`, но отсутствует серверный Secret `SANITY_API_TOKEN`. Подключённый Sanity management connector позволяет работать с dataset из административного инструмента, однако не предоставляет токен серверной функции сайта. До добавления отдельного Cloudflare Production Secret публикация безопасно вернёт 503 и оставит статус `approved`. Preview secrets не добавляются.
- PR #45: https://github.com/omaraandrey-dev/florial/pull/45. GitHub Actions run `41300128784` завершился success (lint, website build, migration syntax, Studio build). Cloudflare Pages Preview deployment для актуального head `6aae07ed2ea22770579f2c4ddcb8982624b4a262` завершился success (`https://feature-florial-manager-plan.florial.pages.dev`). Preview не содержит server-side Supabase secrets, поэтому функциональный Manager smoke test не выполнялся. PR не объединён; production deployment не выполнялся. Публичные страницы, Header/menu/Footer, checkout и заказы не менялись.

## 2026-11-01 — Florial Manager: мобильная приёмка и проверка растений (PR #44, объединён в main)

- Категория растения выбирается из актуального списка Sanity dataset `plants`; корневая категория «Всички растения» исключена. В payload сохраняются ID категории и её болгарское название.
- В форме сотрудника добавлены предварительный просмотр выбранных фотографий, удаление снимка до загрузки и понятный статус загрузки. Допускается до 8 изображений размером до 10 MB каждое.
- После успешной загрузки путь каждой фотографии сохраняется в payload заявки отдельно; отправка на проверку недоступна, пока остаются несохранённые фотографии.
- Добавлена карточка просмотра заявки с основными полями растения, варианта продажи, цены, наличия, описания и фотографиями из закрытого Supabase Storage.
- Одобрение требует подтверждения; владелец может отклонить заявку с обязательной причиной; менеджер/владелец могут вернуть её на исправление.
- PR #44: https://github.com/omaraandrey-dev/florial/pull/44; merge commit `60890351509b1a4c7916596adc2bb573eccd7484`. Cloudflare Pages production deployment `ba4845b0-5846-480b-9b22-74e380bf6ec6` завершился успешно.
- SQL migration и изменение Sanity schema не требуются. Данные Sanity/Supabase не мигрировались и не удалялись; Header/menu/Footer и публичные страницы не затрагивались.

## 2026-11-01 — Florial Manager: owner-only analytics

- Added owner-only Analytics tab to `/manager`: page views, phone/WhatsApp clicks, language breakdown, popular pages, and daily page-view chart.
- Added 7/30/90-day periods with daily grouping in `Europe/Sofia`.
- Added migration `supabase/migrations/20261101100000_add_owner_site_analytics.sql`; its RPC returns aggregate JSON only and enforces the active owner role.
- Frontend calls the RPC through the current Supabase session. No privileged key is included in browser code and no new Cloudflare bindings are required.
- Reuses existing `public.site_events`; no collection schema or stored events are changed, and no additional visitor data is collected.
- Migration is prepared in the feature branch but has not been applied to production Supabase. The tab needs that migration before data can load.
- Public Header/menu/Footer, catalog, cart, checkout, orders, Sanity, and Cloudflare secrets are unchanged.

## 2026-11-01 — Florial Manager: управление сотрудниками владельцем

- Добавлен отдельный раздел «Сотрудники» внутри закрытого `/manager`; вкладка отображается только для активной роли `owner`.
- Владелец может создавать Auth-учётные записи с email, первоначальным паролем и ролью `seller`/`manager`, просматривать список, менять роль, задавать новый пароль и отключать/восстанавливать доступ.
- Добавлена Cloudflare Pages Function `GET/POST/PATCH /api/manager/staff`: сервер проверяет действующую Supabase-сессию и активный профиль `owner`; административный Auth API вызывается только с серверным `SUPABASE_SERVICE_ROLE_KEY`.
- При отключении сотрудника профиль сохраняется, а RLS helper `private.has_catalog_role` немедленно перестаёт считать его активным. История заявок и ссылки на Auth user не удаляются.
- Физическое удаление учётной записи не выполняется: существующие заявки ссылаются на Auth user, поэтому безопасный вариант — отключить доступ и сохранить аудит.
- Не добавлялись Preview secrets, не менялись существующие Cloudflare bindings, Sanity, публичные Header/menu/Footer, checkout или таблицы заказов. SQL migration не требуется: используются существующие `catalog_staff_profiles` и RLS.
- Ограничение Supabase Auth: стандартный endpoint `auth.updateUser({ password })` остаётся доступен авторизованному пользователю напрямую. В Manager не предоставляется self-service смена/восстановление пароля; строгая блокировка прямого вызова требует отдельной архитектуры авторизации и не считается выполненной этой задачей.
- Изменения подготовлены в PR #41: https://github.com/omaraandrey-dev/florial/pull/41. Ветка основана на актуальном `main` без отставания; GitHub сообщает `mergeable=true`. GitHub Actions run/status для актуального head пока не возвращён; PR не объединён, production deployment не выполнялся.

## 2026-11-01 — Florial Manager: объединение и production rollout

- PR #39 объединён в `main`: merge commit `7d13d25ad7f8f1396d1033a221813058bef28f6b`. Первоначальный конфликтующий PR #38 закрыт без объединения.
- GitHub Actions validation run `41287365219` завершился успешно: lint, website build, migration syntax check, Sanity Studio build.
- Cloudflare Pages production deployment `98ba0318-dfc6-419a-9906-62e90f7980de` завершился успешно; deployment связан с merge commit и production branch `main`.
- Supabase migration `create_florial_manager` применена к production project `shzbflgqfffgzzgpwjxt`, version `20261101080656`.
- Проверено: созданы три таблицы Manager, 6 table RLS policies, 4 Storage policies, helper function, review RPC и один private bucket `florial-manager-intake`.
- Проверено: staff profiles, submissions и audit events пока пусты; Auth users/roles не создавались.
- Production Cloudflare secrets/variables не менялись; Preview secrets не добавлялись. Sanity documents и datasets не изменялись.
- Security Advisor: предупреждения по `orders` и `site_events` без RLS policies соответствуют существующей модели deny-by-default; предупреждение по SECURITY DEFINER RPC ожидаемо, поскольку функция проверяет роль manager/owner внутри себя.
- До фактического входа требуется создать Auth user владельца и назначить ему роль `owner`; email-уведомление и авторизация не прошли сквозной пользовательский тест.
## 2026-11-01 — Florial Manager: первая версия приёмки растений

- Добавлен отдельный закрытый маршрут `/manager`, изолированный от публичной оболочки Header/Footer.
- Реализованы Supabase Auth login, роли `seller`, `manager`, `owner`, форма черновика растений, загрузка фотографий в private Storage и журнал заявок.
- Добавлена Cloudflare Pages Function для уведомления владельца через существующий Resend.
- Добавлена additive SQL migration для staff profiles, submissions, audit events, RLS и private Storage.
- GitHub Actions validation: lint, website build, migration syntax check и Sanity Studio build — успешно.
- Preview secrets не добавлялись. Production Supabase migration будет применена отдельно после merge; пользователи и роли ещё не созданы.
- Автоматическая публикация в Sanity и изменение существующих карточек не входят в первую версию.

## 2026-11-01 — Plant checkout integration and verified production order flow

- Merged PR #36 (`6bc3ee305cc1f50a23d3df036cf628af54704556`) to add plant sale variants to the shared cart while preserving the existing irrigation-equipment cart behavior.
- Added server-side Sanity validation for plant variants in dataset `plants`; irrigation products continue to be validated against `production`.
- Persisted selected plant variant metadata in the existing Supabase `orders.items` JSONB payload; no database schema migration or data rewrite.
- Plant orders use pickup or delivery arranged individually with Florial; equipment-only checkout retains its existing delivery options.
- Production deployment `1ae5a537-6628-4ce0-bf02-97171a5df490` completed successfully.
- Owner manually confirmed production orders on Bulgarian, Russian and English interfaces; PDF generation and delivery of email to both administrator and customer succeeded.
- Updated `docs/TECHNICAL_PASSPORT.md` with the current architecture, order flow, deployment checkpoint, verification scope and remaining unknowns.
- No Sanity schema/document, Supabase schema/data, header, menu or footer changes in PR #36.

## Unreleased — Add plant variants to the shared shopping cart

- Preserve the existing irrigation-equipment cart and checkout flow; extend cart line identity so different sale variants of the same plant remain separate items.
- Add a plant add-to-cart action below the existing WhatsApp enquiry, carrying the selected Sanity sale variant and quantity.
- Display selected plant size, height, container volume and variant price in the shared cart.
- Validate plant product and variant prices server-side against Sanity dataset `plants`; continue validating irrigation equipment against dataset `production`.
- Store catalog and selected variant details in the existing `orders.items` JSONB payload; no Supabase schema or data migration.
- For baskets containing plants, offer pickup or delivery to be agreed with Florial; retain existing courier rates and validation unchanged for equipment-only baskets.
- No changes to header, menu, footer, Sanity documents, Sanity schemas, or existing equipment product pricing logic.

## 2026-11-01 — Коммерческая карточка растения и запрос варианта

- Добавлена аддитивная схема plantSaleVariant: название размера на BG/EN/RU, SKU, высота при продаже, объём контейнера, цена в EUR, старая цена, статус и количество на складе.
- Для растения предусмотрен массив saleVariants; существующие поля plantCare.saleFormat, priceEUR, oldPriceEUR, stockStatus и их значения сохранены.
- Карточка растения показывает выбранный вариант, его размеры, цену и наличие. Устаревшие общие цены растения не используются как цена продажи; если у варианта нет подтверждённой цены, показывается «Цена по запросу».
- Запрос формируется для WhatsApp с названием растения, выбранным размером (или пожеланием к размеру) и количеством. Добавлена локализация BG/RU/EN.
- В списке растений цена выводится от минимальной подтверждённой цены варианта либо «Цена по запросу»; цены оборудования остаются без изменений.
- GROQ-запрос каталога растений расширен полями вариантов и VAT. Данные 30 опубликованных растений, цены, остатки, Sanity/Supabase documents, заказы, header, меню и footer не изменялись.
- Изменения выполняются в отдельной ветке; схема Sanity не развёртывалась и production не публиковался.

## 2026-11-01 — Умные фильтры каталога растений

- Добавлены локальные фильтры на страницах каталога растений: поиск по названию и ботаническому имени, тип растения, освещение, потребность в воде, пригодность для Черноморского побережья и зимоустойчивость.
- Фильтры работают только с заполненными и подтверждёнными значениями; растения с неполными характеристиками остаются в общем каталоге и не исключаются, пока соответствующий фильтр не выбран.
- Для зимоустойчивости используются фактические минимальные температуры из карточек растений; выбор порога показывает растения, выдерживающие эту температуру или более низкую.
- Добавлены счётчик результатов, сброс фильтров, адаптивная раскрывающаяся панель и локализация BG/RU/EN.
- Сохранены существующие карточки, сортировка по названию, категории, SEO, навигация, цены и CTA. Не изменялись Sanity, Supabase, схемы, header, меню, footer и оформление заказа.
- Ценовой фильтр не добавлялся: цены каталога требуют отдельного подтверждения владельца.
- Изменения ограничены `src/pages/CategoryPage.tsx` и этим журналом.

## 2026-11-01 — Plant product detail: structured care profile and cross-links

- Added a responsive plant-care profile to plant product pages, with localized labels and visual indicators for light and water needs, plus frost temperature, mature height, foliage, flowering, planting season, Black Sea coast suitability, and sale format.
- Rendered the Bulgarian Sanity care guide consistently on Bulgarian, Russian, and English product pages, preserving headings, emphasis, lists, and links.
- Added discount percentage and savings display only when the old price is greater than the current price.
- Resolved `relatedContentBySlug` entries to published services and blog posts in the production dataset, preserving optional link labels and localized card content.
- Resolved `recommendedIrrigation.productSlug` to an existing irrigation equipment product when a matching product is present.
- Updated all 30 published plant documents in Sanity dataset `plants`: `oldPriceEUR: 4000`, drip irrigation recommendation linked to `rain-bird-xfd-2333-100`, and related service slug `avtomatizirano-kapkovo-napoyavane`. Existing price, VAT, availability, descriptions, translations, and plant-care values were preserved.
- Header, menu, footer, and global navigation were not modified.

## 2026-11-01 — Расширение модели каталога растений

- Расширена схема dataset plants: plantCare, careGuide, recommendedIrrigation, relatedContentBySlug, isFeatured и oldPriceEUR.
- В productType добавлены значения типов растений при сохранении существующего значения plant и строкового типа поля.
- Существующие mainImage и gallery не изменялись; GROQ теперь передаёт галерею с локализованными alt-полями в уже поддерживаемый ProductPage формат. Карточка использует ALT из Sanity на выбранном языке.
- Frontend распознаёт все поддерживаемые типы растений для каталожной навигации и карточки товара; sitemap также включает новые значения productType.
- plantDetails.scientificName помечено deprecated/hidden/readOnly; поле не удалялось. В GROQ оставлено только plantDetails.availabilityNote.
- Проверка опубликованного dataset plants: 30 товаров, 17 категорий; root scientificName заполнен у всех 30, gallery пока отсутствует у всех 30.
- Контент Sanity не изменялся. Миграция scientificName не запускалась, так как опубликованные документы не нуждаются в переносе.
- Studio build, deployment и production проверка ожидают выполнения на feature-ветке и отдельного подтверждения активной Studio schema. Sanity Manage подтверждает, что `fdy0ldwl717qtp5pikl7715l` — единственное Studio приложение проекта; API пока показывает только legacy schema record для plants, поэтому deployment не запускался.

## 2026-10-31 — Complete RU/EN translations for irrigation kits and category

- Published complete Russian and English localizations for the 13 irrigation products that previously had no translated product names: localized names, short descriptions, full product descriptions, kit contents, component quantities, installation notes, water-flow/pressure requirements where present, and SEO titles, descriptions and keywords.
- Published Russian and English localization for the category `Готови комплекти за автоматично поливане`, including category name, description and SEO metadata.
- Preserved Bulgarian source content, product prices, VAT settings, images, slugs, product/category references and other existing fields. No schema, frontend, Supabase, header, menu or footer changes.
- Verified that all 13 target products have RU/EN names, short descriptions, full descriptions and localized SEO title/description; verified that no equipment category is missing RU/EN names or descriptions.

## 2026-10-31 — Sitemap: indexability and multilingual URL accuracy

- Exclude catalog documents when their Bulgarian/global SEO setting has `noIndex: true`.
- Include RU/EN product, category, service and plant URLs only when the translation exists and that language's SEO setting does not disable indexing.
- Include blog translations only when title, short description, body, SEO title and SEO description are present.
- Add `lastmod` and hreflang alternates only for localized URLs included in the sitemap.
- Sitemap remains dynamic from Sanity `production` and `plants`. No Sanity/Supabase data, header, menu, footer or store structure changed.

## 2026-10-31 — Связанные услуги и статьи на карточках товаров

- В схему товара добавлено отдельное поле Sanity «Свързани услуги и материали» с reference-ссылками на типы `service` и `blogPost`.
- Существующее поле `relatedProducts` («Свързани продукти») оставлено без изменений и продолжает использоваться только для товарных рекомендаций.
- Карточка товара выводит до четырёх выбранных активных услуг и опубликованных статей с локализованными заголовками, описаниями, изображениями и ссылками на соответствующие страницы.
- Существующий программный блок для клапанов/клапанных боксов сохранён как fallback, пока в Sanity не назначены ссылки в новом поле.
- Типа документа `portfolio` в текущей схеме нет; медиатип `photo` не используется как ссылка на страницу.
- Обновлён App ID в CLI на единственное приложение Studio, возвращённое текущим Sanity project; hostname и два workspace сохранены.
- Изменения не мигрируют и не перезаписывают документы Sanity, не меняют товары, `relatedProducts`, header, меню или footer. Schema deployment и production build должны быть подтверждены GitHub Actions и повторной проверкой Sanity API.

## 2026-10-31 — Исправление списка подкатегорий на страницах каталога

- На странице категории отображаются только её непосредственные дочерние категории из дерева Sanity.
- Удалён fallback, который при отсутствии дочерних категорий показывал соседние категории с тем же родителем. Это устраняет посторонние ссылки в «Други компоненти за поливане», «Готови комплекти», «Шахти», «Клапани» и других конечных категориях.
- Рекурсивное отображение настоящих вложенных категорий и список основных категорий на корневой странице «Всичко за поливане» сохранены.
- Изменён только алгоритм подкатегорий в `src/pages/CategoryPage.tsx`; документы Sanity/Supabase, header, меню и footer не затрагивались.
- Проверка сборки будет выполнена GitHub Actions для этой рабочей ветки.

## 2026-10-31 — Упрощение раскрывающегося меню «Поливни системи»

- В меню поливного оборудования теперь отображаются только 10 основных категорий — непосредственные дочерние категории Sanity-корня «Всичко за поливане».
- Убрано рекурсивное раскрытие подкатегорий в Header; вложенные категории по-прежнему доступны на страницах соответствующих категорий.
- Сохранены ссылка «Цялото оборудване за поливане», сортировка, локализация названий и переходы на страницы категорий.
- Фильтр по ID родительской категории исключает категории растений из отдельного dataset и независимые категории без родителя.
- Изменён только Header и этот журнал. Данные Sanity/Supabase, структура каталога, страницы категорий, шапка, footer и остальные разделы меню не изменялись.
- Сборка будет проверена в GitHub Actions после отправки изменений в отдельную ветку.

## 2026-10-31 — Sanity blogPost: исправление валидации ссылок

- Исправлена валидация URL в Portable Text-ссылках: разрешены относительные URL и схемы http, https, mailto, tel.
- Frontend `src/components/BlogContent.tsx` не изменялся: относительные ссылки уже поддерживаются; контактные ссылки по-прежнему исключаются из отображения согласно действующей логике блога.
- Данные статей, идентификаторы документов, каталог и Supabase не изменялись.
- Сборки ожидают выполнения GitHub Actions; production deploy не выполнялся.

## 2026-10-31 — Программная перелинковка клапанов и клапанных боксов с услугами Florial

- Добавлен отдельный компонент `ValveServiceCrosslink`: локализованный информационный блок появляется только на карточках электромагнитных клапанов 24 V/9 V и клапанных шахт.
- Для электромагнитных клапанов добавлена ссылка на статью о монтаже, диагностике, очистке и замене клапанов; для клапанных шахт — ссылка на существующую услугу ремонта и обслуживания поливных систем.
- Тексты и ссылки локализованы на болгарский, русский и английский. Используется существующее изображение обложки статьи.
- Блок размещён на странице товара перед рекомендациями товаров.
- Изменения ограничены frontend-кодом и журналом изменений. Sanity, Supabase, схемы, товары, категории, header, меню и footer не изменялись.

## 2026-10-30 — Поддержка вложенных категорий любой глубины

- В src/App.tsx видимость категорий теперь вычисляется с подъёмом от назначенных товаров по всей цепочке родителей; категории с товарами в потомках не исчезают из каталога.
- В src/pages/CategoryPage.tsx вложенные категории выводятся рекурсивно; на странице категории в первую очередь показываются её собственные дочерние ветки, а для конечной категории сохраняются ссылки на соседние категории.
- Изменения ограничены отображением дерева каталога; документы Sanity и общие элементы сайта не изменялись.

## 2026-10-29 — Restore additional image-and-text blocks on service pages
- Render regular Sanity `contentBlocks` with an image, title and/or text at the bottom of the service page, after the existing call-to-action section.
- Respect each block's image position and Bulgarian/Russian/English title and text fields; retain localized image alt text and responsive layout.
- Keep special `__gallery:...` marker blocks in their existing article sections so the irrigation installation photo groups are not duplicated or moved.
- No Sanity documents, site-wide header, menu, footer, or unrelated pages were changed.

## 2026-10-29 — Related product recommendations on product pages
- Extended the existing Sanity product query to fetch each product's `relatedProducts` references and the fields required for recommendation cards.
- Added a localized “Често купувани заедно” / “С этим товаром покупают” / “Frequently bought together” card section to the product detail page only, with product image, name, SKU, VAT-inclusive price, product link, and add-to-cart action.
- Kept the existing “Съвместими продукти” block separate. No header, navigation, footer, or other page layouts were changed.
- Automatically populated `relatedProducts` references for existing irrigation products in Sanity using category/subcategory and product-name heuristics as an editable first pass; review and refine manually.

## 2026-10-29 — Automatic irrigation installation service gallery and localized SEO
- Imported 14 original photos from the Bulgarian DROP installation page into the existing Sanity production dataset, preserving source attribution and adding Bulgarian, Russian and English alt text.
- Grouped the photos as intro, trench excavation, pipework, sprinkler/drip equipment, and automation/controller sections. The service renderer places each photo group within the corresponding part of the article instead of appending unrelated images at the end.
- Kept the existing service copy intact; improved BG/RU/EN meta titles, descriptions and keywords, with indexability enabled for all three translated versions.
- Updated the service query to fetch localized image alt text and gallery metadata, and ensured translated section titles render as semantic H2 headings.
- No header, navigation structure, footer, catalog, orders or unrelated Sanity documents were changed.

## 2026-10-29 — Consistent service ordering and delivery-page breadcrumbs
- Added one shared service-ordering rule for the homepage, the All Services page, and the navigation menu: landscape design, planting, automatic irrigation, rolled turf, site landscaping, drip irrigation, irrigation repair and maintenance, automatic irrigation installation in Nessebar, then equipment delivery and engineer consultation.
- Added the custom delivery/engineer page as the ninth service entry in all three places. Future service records are placed after the nine prioritized services and use a stable alphabetical fallback order.
- Added visible localized breadcrumbs to the delivery/engineer page: Home → All services → current service.
- No Sanity or Supabase documents were changed.

## 2026-10-29 — Localize navigation labels
- Use the existing `localize()` helper for service names, irrigation equipment categories, and plant categories in the mobile navigation menu.
- Preserve Bulgarian source names as a fallback when a translation is missing; links, menu structure, styling, and open/close behavior remain unchanged.
- No Sanity or Supabase data was modified.

## 2026-10-29 — Normalize service slugs for Sanity Studio
- Standardized the service schema on Sanity's native `slug` type to match the active Studio schema and most existing service documents.
- Converted the two published service slugs that were plain strings into Sanity slug objects, preserving their exact URL values. Full document snapshots were saved before editing; comparisons confirmed no other fields changed.
- Verified the latest hosted Studio build and deployment workflow succeeded on commit `4e3980e2bcbda7923733024e2244eb6630b4c6e1`.
- The Studio schema API still omits six service fields present in source, so the unknown-field warnings require further investigation; deployment success is not treated as proof that the schema snapshot synchronized.

## 2026-10-29 — Sanity Studio: устранение ложноположительного деплоя

- В run `40828538433` сборка прошла, но CLI v4 показал интерактивный выбор hostname; в CI это не приводило к фактической загрузке Studio, хотя workflow получил статус success.
- Исправлен `.github/workflows/deploy-sanity-studio.yml`: deployment задаёт существующий hostname явно (`--url florial-admin-bg`).
- Убраны шаги `undeploy`, которые завершались `Nothing to undeploy` и не удаляли записи из Sanity Manage. Очистка приложений считается завершённой только после проверки списка Studios.
- Целевой вариант — существующая Studio `Florial — Каталог и настройки` с двумя workspace: `florial-admin` (dataset `production`) и `plants` (dataset `plants`). Не создавать новые datasets и не удалять документы.
- Каталог, растения, услуги, переводы, медиа и заказы в этой операции не изменялись. Следующий шаг — проверить новый запуск и фактические активные схемы.

## Unreleased — Consolidate Sanity Studio and schema deployment
- Verified that the latest schema-only workflow run completed successfully but wrote legacy schema records (`_.schemas.florial-admin` and `_.schemas.plants`); it did not update the active Studio-deployed schema snapshots.
- Updated `.github/workflows/deploy-sanity-studio.yml` to build the existing multi-workspace Studio, deploy the canonical app identified by `studio/sanity.cli.ts` using the current Sanity CLI, and only after successful deployment undeploy the two verified duplicate hosted app IDs.
- The canonical app deployment must succeed before duplicate removal begins. If build/deploy fails, the workflow stops before removal, preserving the previous hosted apps as rollback options.
- Hosted Studio removal does not delete Sanity datasets or Content Lake documents. No catalog, service, plant, order, or customer documents are intentionally modified by this workflow.
- Final completion is conditional on the latest GitHub Actions result and a fresh Sanity API check confirming one remaining app and the expected active schema fields. Do not treat the workflow's success alone as proof of schema synchronization.

## 2026-10-29 — Make phone destinations explicit in analytics reports
- Updated the analytics SQL report to label phone-click counts with the exact destination number (`+359 876 777 902` or `+359 885 834 860`) and the WhatsApp number, grouped by day and interface language.
- Added a compact report comparing the two phone numbers over the last 30 days. The number is derived from the existing event type, so no database schema change or additional visitor data is required.

## 2026-10-29 — Enable first-party analytics storage
- Applied the `site_events` schema to the production Supabase project `florial-shop` using the reviewed migration: event types and languages are constrained, page paths are limited to 200 characters, and indexes support time/event reports.
- Enabled RLS and confirmed that `anon` and `authenticated` cannot read or write analytics events; `service_role` can insert events for the server-side `/api/track` function.
- Confirmed the Cloudflare Pages production configuration has `SUPABASE_URL` pointing to the intended Supabase project and that `SUPABASE_SERVICE_ROLE_KEY` is configured. Secret values were not displayed.
- Existing first-party client tracking, `/api/track`, SQL reporting query, and unpublished BG/RU/EN privacy draft remain in place. A live POST from the public site and rate-limit configuration are still pending verification.
## Unreleased — Repair Sanity schema deployment for service translations
- Update the existing Studio workflow to deploy the `florial-admin` schema and the existing Florial Studio application after a successful build on changes to `studio/**`.
- Fail clearly when `SANITY_AUTH_TOKEN` is not configured; do not create a new Studio or workspace.
- No Sanity Content Lake documents are modified by this workflow change.

## Unreleased — About page sales sections
- Add localized plant-sales and irrigation-equipment sections after the automatic-irrigation service block on the About page.
- Link section headings and category images to the existing Sanity catalog roots for plants and irrigation equipment; use existing category images with localized geographic alt/title text.
- No Sanity or Supabase documents were modified.

## Unreleased
- Fix About page routing by rendering `/about` before other route and not-found checks.

## 2026-10-28 — Уточнение страницы «За нас» и категорий
- Расширена страница «За нас» на болгарском, русском и английском: добавлены полные тематические разделы о ландшафтном проектировании, посадке растений и озеленении, автоматическом поливе, рулонном газоне, этапах работы и географии услуг.
- Дублирующая верхнеуровневая категория «Електромагнитни клапани» исключена из отображаемых категорий каталога и меню. Документ Sanity и связанные товары не удаляются; подкатегории «Електромагнитни клапани 24 V» и «Електромагнитни клапани 9 V» остаются под «Клапани».
- Изменения не затрагивают данные Sanity и Supabase.

## Unreleased — Fix `/about` middleware routing
- Allow `/about` through the Cloudflare Pages middleware instead of returning the edge-generated 404 page.
- Add localized Bulgarian, Russian, and English SEO metadata and canonical/hreflang URLs for the About page.

## Unreleased — About page service navigation
- Link the five About page service headings and matching service images to their published `/services/<slug>` pages.
- Load service images from the existing Sanity service records and add localized image `alt`/`title` text with relevant Black Sea coast locations.
- No Sanity or Supabase data was modified.

## 2026-11-01 — Fix direct access to Florial Manager

- Fixed the Pages middleware route handling so `/manager` and nested `/manager/*` requests pass through to the SPA entry selected by `src/main.tsx` instead of receiving the public site's custom 404 response.
- The change is isolated to `functions/_middleware.ts`; public Header, menu, Footer, public routes, Supabase data, Sanity data and Cloudflare environment variables are unchanged.
- Validation and production deployment status are to be recorded after the pull request checks and merge.


## 2026-11-01 — Plant intake validation and independent photo identification

- Seller plant drafts can now be saved without a name or category; the mandatory-field gate applies only when submitting for owner review.
- Submission requires an uploaded photo, plant type, category, positive EUR price, sale height, container volume, and an explicitly entered integer quantity (0 or greater). The same rules are enforced by the active Supabase trigger.
- Photo Vision analysis no longer receives the seller's Latin name in its prompt, reducing anchoring bias. The visual candidate and seller-entered name are evaluated independently and then checked against GBIF.
- Owner review shows the seller name, visual candidate(s), GBIF match status, and provisional horticultural suggestions. AI-generated botanical values are never published automatically.
- Supabase migration is tracked in Git as `20261101173649_require_complete_plant_submission.sql`, matching the applied production migration version. No existing submissions were changed.
- Production deployment for commit `e57f214ebc0d4477d12f11b7f7b61bc9c30931f6` succeeded: `c7042ff6-04fb-4d47-ae75-d9450cc27883`; aliases include `https://florial-bg.com` and `https://www.florial-bg.com`.
- Manual owner end-to-end verification with a new seller submission and real plant photos remains pending.


## 2026-11-01 — Explicit owner decision for AI care suggestions

- Botanical research results are displayed separately from editable plant-care fields. AI values are no longer copied into the owner draft automatically.
- The owner can accept or reject each proposed care value individually. Accepted values are copied into the editable publication draft; rejected values are not applied. Publishing still requires the normal owner save and separate publish action.
- Existing manually entered/published care fields are preserved and are not overwritten by new research results.
- Production deployment for this refinement: `efb8572c-f64d-49c2-85c9-60b947ff8223`, commit `d65920914b01ba46c5e8a1c1202c5d3f1c4c8a30`, build and deploy stages successful.

## 2026-11-01 — Выбор ботанического имени и устойчивые ошибки проверки

- Первая AI-подготовка теперь возвращает до трёх отдельных вариантов латинского биноминального названия на основе названия, типа, категории и описания продавца. Фотографии не используются для генерации этих вариантов.
- Поле `scientificName` больше не заполняется догадкой текстовой модели. Варианты показываются владельцу отдельно; выбранный вариант передаётся вместе с фотографиями в `/api/manager/enrich-plant-care` для независимого визуального анализа и проверки таксономии через GBIF.
- Подтверждённое GBIF название сохраняется в AI-черновике только после проверки; при несоответствии фотографии и имени выбранное владельцем имя не подменяется автоматически.
- Добавлен общий обработчик неожиданных исключений ботанической функции: этап, безопасная техническая деталь и request ID возвращаются JSON; серверный журнал не содержит токенов или содержимого фотографий.
- Проверены production binding Workers AI и прямой inference-тест обеих моделей. Тест использовал синтетический текст и пустой тестовый пиксель, а не реальное растение; end-to-end Manager workflow требует отдельной проверки владельцем.
- Изменения затрагивают только Manager AI plant preparation/research и документацию. SQL/Sanity migrations, существующие заявки, опубликованные товары, Header/menu/Footer и checkout не менялись.
- Для AI-черновиков, созданных до этого обновления, добавлена отдельная кнопка получения латинских вариантов. Сервер дописывает только `scientificNameCandidates` в существующий `aiDraft` с optimistic lock; описания, фотографии, цены, исходная заявка и финальная публикация не перезаписываются.


## 01.11.2026 — durable botanical inspection workflow

- Replaced the long synchronous Manager request for plant-care inspection with a Cloudflare Workflows job. The Pages endpoint validates the owner, persists a per-job random token and workflow ID in the existing submission payload, then returns HTTP 202.
- Added a private Cloudflare Worker florial-plant-care-workflow with a Workflow entrypoint, retry handling and status endpoint. The Worker is not exposed through workers.dev; it is called through the Pages service binding PLANT_CARE_WORKFLOW.
- The Workflow invokes the protected Pages process route. That route validates the per-job token against the current submission and re-checks the active owner role before running the existing photo, GBIF and Workers AI logic.
- Added owner-authenticated status polling to /api/manager/enrich-plant-care; the Manager UI polls until the Workflow completes or reports an error, then reloads the saved submission.
- Fixed placeholder plant names such as “Эта страница”: the server now falls back to the saved AI draft / submission name. Non-Latin botanical labels are no longer sent to GBIF as if they were Latin binomials; they enter the common-name candidate flow.
- No Supabase SQL migration, Sanity schema/document change, new paid Cloudflare plan, payment method, or public site navigation change. Existing submission data is extended only with a plantCareJob object for the active job/result status; seller payload, prices, publication data and photos are preserved.
- Production Cloudflare Pages binding PLANT_CARE_WORKFLOW was added while preserving existing environment variables and the Workers AI AI binding. Worker source is stored under workers/plant-care-workflow/.
- Validation still required: run a real Manager inspection with the existing Thuja submission and confirm the Workflow completes, the plantCareResearch result is saved, and the UI displays the suggestions. A successful deployment alone does not prove end-to-end AI/GBIF completion.

- Follow-up hardening: Workflow event payload accepts object or JSON-string form; successful processing is idempotent if the Workflow retries after the database save.


## 2026-11-02 — Устойчивый разбор ответа ботанического Vision AI

- В `functions/api/manager/enrich-plant-care.ts` усилен разбор ответа Cloudflare Workers AI Vision: сначала принимается чистый JSON, затем извлекается первый полный JSON-объект с учётом вложенности и кавычек.
- Если Vision-модель всё же возвращает невалидный JSON, её текстовый ответ нормализуется текстовой моделью `@cf/meta/llama-3.3-70b-instruct-fp8-fast` в JSON Mode. Исходный визуальный анализ не повторяется, фотография по-прежнему передаётся только одна — главная.
- Инструкция Vision-модели уточнена: один JSON-объект без Markdown и пояснений; температура снижена до 0.
- В диагностические этапы добавляется `vision_json_repair` при успешном восстановлении формата. При ошибке исходного Vision-ответа данные заявки не изменяются.
- Не менялись Workflow/Worker, UI Manager, Sanity, Supabase, существующие заявки и фотографии, Header/menu/Footer.
- Требуется подтвердить Cloudflare Pages production build/deploy и затем выполнить ручной end-to-end запуск владельцем.


## 2026-11-02 — Восстановлена курьерская доставка оборудования инженером Florial

- В checkout восстановлен активный способ `courier` для заказов, содержащих только оборудование для полива. Покупатель выбирает населённый пункт из прежнего списка, видит прежний тариф и указывает обязательный адрес.
- Восстановлены прежние тарифы: Слънчев бряг — бесплатно; Несебър, Свети Влас, Тънково, Равда, Кошарица, Ахелой, Александрово, Оризаре, Гюльовца, Медово, Порой, Каблешково — 10 EUR; Поморие, Каменар, Лъка, Баня, Бата, Гълъбец, Габерово — 15 EUR; Дъбник — 17 EUR; Горица, Белодол, Емона, Страцин, Обзор — 20 EUR; Приселци, Козичино, Раковсково, Паницово — 25 EUR.
- Курьерская доставка обозначает доставку оборудования инженером Florial, а не интеграцию Econt. Для корзины с растениями (включая смешанную) вместо неё доступно только индивидуальное согласование доставки с Florial; город обязателен, адрес необязателен, стоимость и итог остаются NULL до согласования.
- Серверная функция повторно проверяет тип корзины, населённый пункт и адрес, не доверяя клиентским тарифам. Для courier сохраняет подтверждённый тариф в `delivery_fee` и сумму в `total`; для растений сохраняет NULL до согласования; самовывоз остаётся бесплатным.
- Способы оплаты не менялись: активна только оплата в магазине. Supabase схема и существующие 18 заказов не изменялись. Header, menu, Footer и Manager не затрагивались.

## 2026-11-02 — Диагностика первичного создания владельца Florial Manager

- В `functions/api/manager/auth/bootstrap.ts` добавлена обработка неожиданных исключений с request ID и безопасным этапом выполнения (`configuration`, `origin_check`, `owner_lookup`, `request_body`, `password_hash`, `owner_insert`). В журнал записываются только ID запроса, этап, тип и ограниченное сообщение ошибки; пароль, bootstrap secret, соль и хеш пароля не логируются.
- Ошибки конфигурации, same-origin, неверного одноразового секрета, валидации и уже существующего owner сохраняют отдельные HTTP-ответы; неожиданные сбои возвращают HTTP 500 с кодом проверки и этапом, не раскрывая SQL-детали клиенту.
- В Manager UI добавлен разбор текстового ответа сервера, отображение HTTP-статуса, этапа и request ID; сетевой сбой получает отдельное понятное сообщение.
- Под полем постоянного пароля явно показано ограничение 12–128 символов; клиентское поле теперь также ограничено максимумом 128.
- Не менялись D1 schema/data, Cloudflare secrets/bindings, Sanity, Supabase, каталог, публичные маршруты, Header, menu, Footer и checkout. Owner не создавался автоматически; bootstrap остаётся одноразовым.
- Сборка и Production deployment фиксируются после выполнения GitHub Actions и Cloudflare Pages для этого изменения.

## 2026-11-03 — Визуальные карточки подкатегорий каталога растений

- На страницах категорий растений текстовые ссылки-плашки заменены адаптивной сеткой карточек с фотографией, названием и переходом в соответствующую категорию.
- На мобильных устройствах отображаются две карточки в ряд; на широких экранах сетка расширяется до трёх или четырёх колонок.
- Используются существующие изображения и фактические дочерние категории из Sanity dataset `plants`; порядок категорий и отдельные SEO-страницы сохранены.
- Для оборудования полива внешний вид подкатегорий не меняется. Header, меню, Footer, маршруты, товары, Sanity-документы и база данных не изменяются.

## 2026-11-03 — Granular Florial Manager permissions and staff delegation

- Replaced the three-flag-only Manager permission model with ten independent permissions: plant creation, final-card editing, variant creation, price editing, submission review, approval, Sanity publication, staff management, permission delegation, and analytics.
- Owner role bypasses individual flags and retains full administrative access. Managers receive only explicitly assigned permissions.
- Managers may create staff accounts only when `canManageStaff` is granted. Creating another manager and delegating permissions additionally requires `canDelegatePermissions`.
- Server-side delegation validates every requested permission against the actor's own permissions. Managers can manage only staff accounts they directly created; owner accounts cannot be modified through the staff endpoint.
- Added a staff permission audit table recording the actor, target, action, previous permissions, new permissions and timestamp.
- Added additive D1 migration `0006_manager_permissions.sql`: nullable `created_by`, normalized permission JSON for existing profiles, strict JSON boolean triggers, staff indexes and permission audit table. Existing profiles, passwords, sessions, submissions and published catalog documents were preserved.
- Applied migration `0006_manager_permissions` to Production D1 and verified its migration marker, new column, indexes, triggers, audit table and normalized permissions for both existing profiles.
- Added server-side permission checks to submission queries and transitions, review/return actions, approval, plant-card preparation, botanical AI preparation, catalog changes, analytics and Sanity publication. The UI hides actions without the corresponding permission, but API checks remain authoritative.
- Managers with `canCreatePlant` can create and submit their own drafts. `canApprovePlantSubmission` and `canPublishPlant` remain separate actions; publication still requires an approved submission.
- Staff-management controls now support permission assignment within the manager's own delegated rights. Seller role cannot receive review, final-card editing, approval, publication, staff-management, delegation or analytics permissions.
- No public storefront, navigation, header, footer, cart, checkout, orders, Sanity schemas or existing plant/product documents were changed. Legacy Cloudflare Supabase variables were not modified.
- Production build verification is tracked against the latest main deployment; functional login/role testing still requires an authenticated owner session.

### Permission workflow hardening — 03.11.2026

- Split existing-plant variant/price requests into two server-enforced transitions: `submitted/in_review → approved` requires `canApprovePlantSubmission`; `approved/publish_failed → published` requires `canPublishPlant`.
- Added idempotent retry detection for variant insertion and price updates, so a Sanity write followed by a failed D1 status update can be safely confirmed on retry.
- Editing a previously approved or failed plant publication card now resets the submission to `in_review`, clears prior approval/publication markers and requires a fresh approval before publication.
- Generic Manager data updates can no longer set protected publishing states or approve existing-plant changes outside the dedicated catalog API.
- Central permission evaluation now blocks manager-only permissions for the seller role. Staff demotion from manager to seller automatically removes manager-only permissions and records the change.
- Tightened submission event access, notification ownership, image-library and image-upload permissions; retained owner bypass for all Manager operations.
- Confirmed Production D1 migration 0006 remains additive; no test staff or catalog submissions were created.

### Production release — 03.11.2026

- Cloudflare Pages Production deployment completed successfully for `main` commit `b1ccfe7aeb076118bac5c2924ec95fb9fd89e279` (deployment `dcde054a-b193-42cb-99a9-941bad9b3ae4`); build and deploy stages succeeded and Pages Functions are included.
- Remaining Russian Manager interface and surfaced API error text were translated into Bulgarian.
- Authenticated owner/manager/seller role-matrix tests remain to be completed in the live Manager panel. No test staff or catalog records were created.


## 2026-11-04 — Восстановление checkout и каталог товаров в Manager

- Исправлена структура production D1 trigger `trg_orders_order_created`: в INSERT явно добавлен `actor_name`; состав столбцов и значений теперь совпадает со схемой `order_events`.
- Добавлена аддитивная миграция `0009_fix_order_created_trigger.sql`. Она заменяет только триггер создания события и отмечает миграцию; существующие заказы и события не переписываются.
- В checkout добавлен JSON-обработчик неожиданных серверных исключений с request ID; клиент корректно разбирает не-JSON ответы и HTTP-статус.
- В Manager добавлен каталог для добавления позиций: выбор оборудования/растений, переход по категориям и подкатегориям Sanity, затем выбор конкретного товара или варианта растения.
- Повторное добавление того же товара/варианта увеличивает количество существующей строки.
- Поиск по точному имени или SKU больше не является обязательным действием; API сохраняет защищённый поиск как вспомогательный режим.
- Header, меню, Footer, публичный каталог, корзина и её визуальная структура не менялись.
- Production D1 migration `0009_fix_order_created_trigger` applied 04.11.2026; Pages production deployment `7ad8eeef-8ab7-4abe-b4f8-96cd0ebe4978` succeeded. Manual owner confirmation of checkout and both email deliveries remains pending.


## 2026-11-04 — Компактный мобильный дизайн каталогов

- Для категорий поливочного оборудования и растений введено единое компактное отображение подкатегорий: миниатюра слева, название справа, адаптивная сетка из двух колонок на телефонах.
- Для иерархических подкатегорий оборудования добавлены компактные карточки с существующими изображениями Sanity, если изображение задано; структура и порядок категорий не меняются.
- Сетка товаров на страницах категорий теперь показывает две колонки на мобильных экранах; на широких экранах сохраняется расширение до трёх/четырёх колонок.
- Уменьшены мобильные отступы и высота изображений/типографика карточек для комфортного размещения двух товаров в строке.
- Изменения ограничены `src/pages/CategoryPage.tsx` и этим журналом. Header, меню, Footer, маршруты, поиск, фильтры, сортировка, данные Sanity, корзина, checkout и база D1 не изменялись.

## 2026-11-04 — Иерархия категорий, пагинация и компактные карточки каталога

- На главной странице каталога поливочного оборудования отображаются только категории верхнего уровня; дочерние категории показываются только после открытия родительской категории. Убрано рекурсивное раскрытие всех уровней на одной странице.
- Для непосредственных подкатегорий оборудования и растений используется единый компактный формат: миниатюра слева, название справа, адаптивная сетка.
- Для каталога оборудования добавлена пагинация по 20 товаров с переходом назад/вперёд и диапазоном отображаемых товаров. При смене категории, списка товаров или фильтров растений текущая страница сбрасывается; каталог растений пагинацией не ограничивается.
- Карточки оборудования и растений уплотнены: название сразу под изображением, затем краткое описание, цена, кнопка «Виж детайли» и категория мелким однострочным текстом с обрезкой длинных названий. Строка о включённом ДДС из карточки удалена.
- Статус наличия отображается небольшой точкой: зелёная для inStock, синяя для onRequest; для outOfStock и неизвестных значений точка не выводится. Для растений учитываются статусы вариантов продажи, если статус товара не задан как inStock или onRequest.
- Сохранено отображение старой цены при наличии корректной более высокой oldPriceEUR; логика ценовых вариантов растений и переход к карточке товара сохранены.
- Изменения ограничены src/pages/CategoryPage.tsx и CHANGELOG.md. Header, меню, Footer, схемы и данные Sanity, корзина, checkout, Manager, D1 и серверные функции не изменялись.

## 2026-11-04 — Пагинация растений и приоритетная выкладка каталога

- В каталоге растений убран отдельный текстовый заголовок «Подкатегории»; после названия категории и описания сразу отображаются карточки её дочерних категорий.
- Пагинация по 20 карточек включена для растений и сохранена для оборудования. Диапазон отображаемых позиций и количество страниц рассчитываются после применённых фильтров.
- Переключение «Назад» / «Напред» прокручивает к началу сетки новых карточек, а не к началу всей страницы.
- Основные категории оборудования отсортированы в заданном коммерческом порядке: готовые комплекты, контроллеры, разпръсквачи, дюзи, клапани, шахти, капково напояване, тръби и фитинги, филтри, други компоненти. Новые неизвестные категории остаются после заданных.
- В общей витрине «Всичко за поливане» товары шести приоритетных групп (контроллеры, готовые комплекты, разпръсквачи, дюзи, клапани, шахти) чередуются по кругу, чтобы равномерно попадать на первые страницы. Остальные товары идут после исчерпания приоритетных групп.
- Изменения касаются только src/pages/CategoryPage.tsx и CHANGELOG.md; данные Sanity, схемы, корзина, оформление заказов, Manager, Header, меню и Footer не изменялись.

## 2026-11-04 — Заполнение изображениями карточек каталога

- Карточки подкатегорий оборудования теперь используют изображение на всю ширину и высоту своего визуального блока (`object-cover`), с лёгким скруглением углов; убрана прежняя маленькая миниатюра внутри отдельной серой рамки.
- В карточках товаров оборудования и растений убраны внутренние отступы вокруг изображения. Само изображение занимает всю доступную высоту фотоблока; для сохранения полного вида товара оставлен `object-contain`, поэтому узкие вертикальные изображения масштабируются по высоте без обрезания.
- Изменены только карточки каталога в `src/pages/CategoryPage.tsx` и запись журнала. Данные Sanity и логика магазина не затрагивались.


## 2026-11-04 — Возврат компактных карточек категорий поливочного оборудования

- Исправлено отображение категорий на главной странице каталога поливочного оборудования: вместо крупных фотоплиток снова используется тот же компактный формат, что и в каталоге растений — миниатюра слева, название справа и стрелка перехода.
- Сохранена сетка из двух колонок на мобильных экранах, с адаптивным расширением до трёх и четырёх колонок на более широких экранах. Размер миниатюр, скругления, рамка, интервалы и hover-состояния соответствуют карточкам категорий растений.
- Сохранён заданный коммерческий порядок категорий оборудования; изменён только способ их визуального отображения.
- Карточки товаров растений и оборудования уже формируются одним общим шаблоном в src/pages/CategoryPage.tsx; этот единый шаблон сохранён. Цена растений по вариантам продажи и цена оборудования из карточки товара продолжают рассчитываться по своим типам данных, без изменения бизнес-логики.
- Изменён только src/pages/CategoryPage.tsx и этот журнал. Header, меню, Footer, данные и схемы Sanity, D1, корзина, checkout, Manager и серверные функции не затрагивались.


## 2026-11-04 — Выравнивание блоков главной страницы и единый формат изображений

- В desktop-версии блока услуг подпись «Извършваме дейности», заголовок «Професионални решения за градината» и ссылка «Всички услуги» выстроены в одну горизонтальную линию; мобильное расположение сохранено.
- В заголовке секции растений название остаётся слева, а поясняющий текст на широких экранах выравнивается справа на одной высоте; на мобильных устройствах сохраняется вертикальное расположение.
- Изображения карточек услуг, доставки и категорий поливочного оборудования приведены к принципу карточек растений: полноширинный верхний фотоблок, адаптивная высота и заполнение области через object-cover.
- Изменён только `src/pages/HomePage.tsx` и этот журнал. Header, меню, Footer, данные и схемы Sanity, D1, маршруты, каталог, корзина, checkout и серверные функции не изменялись.


## 2026-11-05 — SEO и локализованные метаданные официального логотипа

- Для документа Sanity типа `photo` предусмотрены локализованные названия `title/titleEn/titleRu` и ALT внутри `image.alt/image.altEn/image.altRu`. Существующее `seoDescription` (BG) сохранено; отдельные SEO description EN/RU не добавляются.
- Запрос логотипа получает локализованные ALT и названия, резервные title/alt из Sanity Asset metadata и реальные размеры изображения.
- Header использует локализованный ALT и title, доступное название ссылки на главную страницу локализовано; добавлены intrinsic width/height и eager loading для небольшого изображения в шапке. Визуальная разметка и CSS шапки не менялись.
- В JSON-LD Organization добавлен logo как ImageObject с подтверждённым абсолютным URL и размерами файла; обновлено описание изображения Open Graph в базовом HTML.
- Изменения ограничены Header.tsx, App.tsx, src/types.ts, схемой photo, middleware, index.html и документацией. Меню, Footer, дизайн шапки, каталог, корзина, checkout, D1 и опубликованные документы Sanity не изменялись.
- Документ официального логотипа заполнен и опубликован: BG/RU/EN title и ALT; существующий BG SEO description сохранён. Опубликованная Sanity-схема подтверждена через schema API.
- Дополнительно проверены метаданные самого Sanity Asset: исходное имя файла `florial-logo-gardencenter.png`, asset title и description на BG заполнены, `altText` пока пуст. GROQ теперь также получает эти asset-level поля как fallback; OG image alt для стандартного логотипа формируется на языке страницы, а для отдельного page image сохраняется title страницы.

- Production release: PR #88 объединён в `main` (commit `9faeef8a9daf60258e3bf59483099d14cb1f8320`); Cloudflare Pages deployment `efa67989-b723-468b-88ea-7036e9b77715` завершился `success`, алиасы включают `https://florial-bg.com` и `https://www.florial-bg.com`.


## 2026-11-05 — Общий блок консультации для категорий оборудования и растений

- Унифицирован нижний блок помощи на страницах обеих веток каталога: поливочное оборудование и растения. Убрано ограничение, скрывавшее блок для plant categories.
- В Sanity `helpBlock` предусмотрены болгарские title/text/buttonLabel, переводы EN/RU и отдельный `buttonUrl` для внутренней страницы услуги или статьи.
- Для plant categories GROQ-запрос теперь также получает `helpBlock`; тип `CategoryItem` расширен полем `buttonUrl`.
- Ссылка допускает только внутренние адреса `/services/*` и `/blog/*`. Если адрес не задан или некорректен, применяется резервная услуга по типу каталога: монтаж автоматического полива для оборудования и засаждане на растения для растений.
- Изменения не затрагивают Header, меню, Footer, карточки товаров, корзину, checkout, Manager, D1 и существующие SEO-поля. Содержимое документов Sanity будет заполняться отдельно после подтверждения опубликованной схемы обоих datasets.


## 2026-11-05 — Публикация блоков помощи для всех категорий каталога

- PR #94 объединён в `main` (commit `d0e526b8361ef860b63f2a5c821b5f39db55eed1`).
- Production deployment Cloudflare Pages `6491a004-a7ea-4810-8b84-607057a2f4f9` завершился со статусом `success`; опубликована версия сайта с изменениями категории.
- В Sanity опубликованы локализованные `helpBlock` для всех 54 категорий оборудования в dataset `production` и всех 17 категорий растений в dataset `plants`.
- Каждый блок содержит BG title/text/buttonLabel, полные переводы EN/RU и внутренний `buttonUrl`. Read-only проверка подтвердила 71/71 полных блока.
- Проверены все 7 уникальных CTA-маршрутов: существующие услуги по автоматическому и капковому поливу, услуга по засаждане на растения и четыре профильные статьи для разпръсквачи, програматори, клапани и маслини.
- Для пальм и остальных категорий растений без профильной статьи пока используется услуга «Засаждане на растения». После публикации статей по отдельным видам достаточно заменить `helpBlock.buttonUrl` соответствующей категории.
- SEO, изображения, цены, описания, товары, Header, меню, Footer, корзина и оформление заказа не изменялись.


## 2026-11-05 — Уникализация заголовков helpBlock категорий оборудования

- В Sanity dataset `production` исправлены заголовки 30 категорий оборудования, для которых ранее повторялись общие формулировки: резьбовые фитинги, контроллеры, компрессионные соединения, капкови компоненти и дюзи.
- Для каждой из 30 категорий заданы отдельные BG/RU/EN заголовки, соответствующие фактическому назначению подкатегории.
- Изменения сохранены как 30 черновиков и затем успешно опубликованы через Sanity. Обновлялись только `helpBlock.title`, `helpBlock.translations.en.title` и `helpBlock.translations.ru.title`.
- Тексты helpBlock, переводы текстов, CTA labels, `buttonUrl`, SEO, изображения, товары, цены и иерархия категорий не изменялись.
- Итоговая read-only проверка Sanity: 54/54 уникальных заголовка оборудования и 17/17 уникальных заголовков растений; все 71 категории имеют BG/RU/EN title/text и внутренний CTA URL.
- Географическая проверка: 71/71 блоков содержит региональное упоминание на каждом из трёх языков; упоминаний Созополя/Sozopol — 0. Регион ограничен Бургасом, Несебром, Равдой, Слънчев бряг, Свети Власом, Ахелоем, Поморием, Кошарицей, Каблешково и ближайшими населёнными пунктами.
- После публикации черновиков не осталось. Изменения относятся только к содержимому Sanity; код сайта, схема, Cloudflare Pages, Header, меню, Footer, каталог товаров, корзина, checkout и D1 не изменялись. Новый frontend deployment не требуется.


## 2026-11-05 — Восстановление CHANGELOG и исправление helpBlock главной категории

- Восстановлено полное содержимое `CHANGELOG.md` из последней полной версии до ошибочной замены файла (commit `5a09cd7b072b5b7642dd0654ed74dea6b41d3525`).
- Добавлена запись о корректировке helpBlock главной категории «Всичко за поливане» в Sanity dataset `production`: обновлены BG/RU/EN title и text; CTA labels, `buttonUrl` и блок подкатегории «Други компоненти за поливане» сохранены.
- Публикация категории подтверждена повторным чтением Sanity perspective `published`. Изменения сайта и Cloudflare Pages deployment не требовались.
- Добавлены обязательные правила заполнения helpBlock новых категорий в технический паспорт: назначение категории, самостоятельные BG/RU/EN тексты, релевантный CTA, проверка иерархии и опубликованного результата.


## 2026-11-05 — SEO-заголовки подкатегорий и изображение категории на desktop

- Названия непосредственных подкатегорий оборудования и растений в карточках каталога размечены семантическим заголовком H2. Заголовки товаров остаются H3, главный заголовок страницы — H1.
- Блок заголовка и краткого описания категории на широких экранах использует сетку 2/3 + 1/3: справа показывается собственное изображение категории из Sanity с локализованными ALT/title через существующий helper getCategoryImageText.
- Изображение категории скрыто на мобильных экранах; при отсутствии изображения сохраняется полноширинный текстовый блок без пустой колонки.
- Используются уже загружаемые поля imageUrl, imageAlt*, imageTitle*; запросы Sanity, документы и схема не изменялись. Header, меню, Footer, товары, корзина, checkout, Manager и D1 не затрагивались.


## 2026-11-09 — Новая услуга «Засаждане на лавандула» опубликована

- В Sanity Production (`bxvcy0qs/production`) создан и опубликован новый документ `service`: ID `4ee02515-24f2-42b7-8fc7-e98d5e75ffcf`, slug `zasazhdane-na-lavandula`, `serviceCategory=planting`, `serviceLayout=standard`, `sortOrder=27`, `isActive=true`. До создания проверено отсутствие документа с таким slug; существующие 10 услуг не изменялись. Для нового документа backup прежней записи не применим; после публикации сохранён отдельный JSON snapshot.
- Созданы BG Portable Text и RU/EN Markdown версии; H1 задан через локализованный `hero.title`. Заполнены краткие описания, преимущества, этапы, CTA, SEO metaTitle/metaDescription/keywords и `noIndex=false` для трёх языков.
- Hero использует существующий Sanity asset `image-ae47127869479bd2d8d0bfd01e7b2a4676923d-896x1195-jpg` (реальный asset ID: `image-ae47127869479bd2d8d0bfd01e7b2a4676923d-896x1195-jpg`); ALT заполнен на BG/RU/EN. Новые изображения не загружались, schema и frontend не менялись.
- `relatedContent` ссылается на существующие услуги `zasazhdane-na-rasteniya` и `avtomatizirano-kapkovo-napoyavane`. Форма локализована BG/RU/EN; технические имена полей `name`, `phone`, `email`, `location`, `details` сверены с `normalizeLeadFields`. Endpoint `/api/service-leads` не менялся.
- Production live smoke через Firecrawl: BG/RU/EN — HTTP 200; локализованные H1, title, description, `robots=index, follow`; hero image, related cards и все поля формы отображаются. Реальная заявка не отправлялась, запись в D1 и email delivery не тестировались.
- Изменения только в Sanity content и документации. GitHub source code, Sanity schema, D1, API, Manager, Cloudflare settings, Header, меню, Footer и Cloudflare Pages deployment не изменялись. Новая сборка/деплой не требовались.

## 2026-11-09 — Новая услуга «Засаждане на палми»

- В Sanity Production (`bxvcy0qs/production`) создана и опубликована новая услуга: document ID `5fd92607-19dd-44ae-b546-01e841f835c9`, slug `zasazhdane-na-palmi`, категория `planting`, layout `standard`, sortOrder 28, active.
- Подготовлены болгарская версия Portable Text и локализованные RU/EN версии Markdown. H1 задан через `hero.title`; заполнены краткие описания, преимущества, этапы, CTA, форма и SEO title/description/keywords для трёх языков; `noIndex=false`.
- Пользовательская фотография использована как главное изображение Hero и карточки услуги. Новый Sanity asset: `image-962060f9e538f42cef2b5ae405a50df59e1d78bf-1536x1147-jpg` (1536×1147); ALT заполнен на BG/RU/EN.
- `relatedContent` ссылается на существующие услуги общей посадки растений `zasazhdane-na-rasteniya` и монтажа автоматической поливной системы в Несебре `montaj-avtomatichni-polivni-sistemi-nesebar`.
- Материал адаптирован к Южному Черноморью: выбор вида по микроклимату и зимним температурам, почва и дренаж, сохранение корневого кома, глубина посадки, позиционирование крупных пальм, временное укрепление, полив, обрезка и зимняя защита. Не добавлялись фиксированные цены, гарантии приживаемости или обещания наличия подъёмной техники.
- Существующий endpoint `/api/service-leads` и имена полей формы `name/phone/email/location/details` сохранены. Реальная заявка не отправлялась; D1 insert и email delivery end-to-end не тестировались.
- Live smoke Firecrawl: BG/RU/EN — HTTP 200; локализованные title/description, `robots=index, follow`, Hero image и содержимое статьи отображаются. Страница `/services` показывает карточку «Засаждане на палми» с правильным изображением и ссылкой.
- JSON snapshot опубликованного документа: `docs/backups/sanity-service-zasazhdane-na-palmi-2026-11-09.json`.
- Изменения только в Sanity content и документации. GitHub application code, Sanity schema, D1, API, Manager, Cloudflare settings, Header, меню, Footer и Cloudflare Pages deployment не изменялись. Новая сборка/деплой не требовались.

## 2026-11-09 — Фотографии внутри статьи «Засаждане на палми»

- В опубликованном Sanity service document `5fd92607-19dd-44ae-b546-01e841f835c9` три ранее добавленных изображения перенесены из верхней галереи в `contentBlocks` с использованием существующего механизма inline image groups.
- Размещение: `trenches` — «Оглед и подготовка на терена»; `equipment` — «Професионално засаждане на палмата»; `watering` — «Първоначално поливане и последващи грижи». Для RU/EN добавлены соответствующие сопоставления заголовков в `src/pages/ServicePage.tsx`.
- Заполнены ALT на BG/RU/EN. Assets сохранены без повторной загрузки: `image-8c4ff55932116280da42f95d3b346d9ead9007f7-3072x4096-jpg`, `image-bd788671f48fd731e23fb193e5f30fba4851991f-995x995-png`, `image-4c5e0022877738ae9339e51226a77e743a5f703e-1243x1243-jpg`.
- Верхняя gallery очищена после переноса ссылок, чтобы не показывать дубликаты; все три asset references сохранены в contentBlocks. Pre-edit JSON backup: `docs/backups/sanity-service-zasazhdane-na-palmi-before-inline-gallery-2026-11-09.json`; post-edit snapshot: `docs/backups/sanity-service-zasazhdane-na-palmi-after-inline-gallery-2026-11-09.json`.
- Schema Sanity не менялась; новые поля Title не добавлялись. Изменён только section-heading mapping существующего inline gallery renderer в `src/pages/ServicePage.tsx`.
- CI/Production результат будет зафиксирован после проверки.
 
## 2026-11-09 — Production deployment inline-фотографий пальм (PR #138)

- PR #138 объединён в `main`: merge commit `b08469b5ee8cc3ee8ae1878865237f03339e83c6`.
- Cloudflare Pages project `florial`: Production deployment `19748523-6a55-4d5e-bb28-bd69b2b131fc`, статус `success`, branch `main`, commit `b08469b5ee8cc3ee8ae1878865237f03339e83c6`; URL deployment `https://19748523.florial.pages.dev`.
- Production smoke на `florial-bg.com/services/zasazhdane-na-palmi`: BG/RU/EN HTTP 200, `robots=index, follow`, локализованные H1/title. Все три фото отображаются в статье после соответствующих разделов, ALT совпадает с языком страницы.
- Mobile smoke 390px: HTTP 200, все три изображения найдены в DOM, три inline image sections; верхняя повторная галерея отсутствует.
- CI: `Florial D1 migration validation` run #636 — success; `Blog and Studio validation` run #594 — success, включая website lint, utility tests, website build, migration syntax/dry-run и Sanity Studio build.
- Production deployment и live HTML подтверждают, что код и Sanity content синхронизированы. Реальные заявки не отправлялись; форма и D1/email end-to-end не тестировались.

## 2026-11-09 — Ограничение блока услуг на главной странице

- `src/pages/HomePage.tsx`: после существующей сортировки `getOrderedServiceEntries(services)` главная страница отображает только первые 6 элементов через `.slice(0, 6)`.
- Кнопка «Всички услуги» без изменений ведёт на `/services`; полная страница услуг и данные Sanity не ограничиваются.
- Сохранены существующий порядок `sortOrder`, fallback-карточка доставки, локализация BG/RU/EN, ссылки и оформление карточек.
- Изменение касается только количества карточек в домашнем блоке. Запрос Sanity и объём загружаемых данных не менялись; это сокращает число рендеримых карточек/изображений, но не объём сетевой загрузки услуг.
- Header, меню, Footer, SEO, Sanity, D1, API, Manager и checkout не затронуты.
- GitHub PR #140 merged squash; main commit `45aa522094420bdae31de47c593a5901a79723ae`.
- CI: Blog and Studio validation run `42577200758` — success (lint, website tests, website build, migration syntax/dry-run, Studio dependency install and Studio build); D1 migration validation run `42577200732` — success (lint, website build, Pages Functions syntax).
- Cloudflare Pages Production deployment `f0130655-d3e3-4695-a22b-717f1fb9e081` for commit `45aa522094420bdae31de47c593a5901a79723ae` completed successfully at `2026-11-09T07:07:42Z`; aliases `florial-bg.com` and `www.florial-bg.com`.
- Code and production deployment are verified. Browser-level live card-count/click-through smoke was not performed in this run.


## 2026-11-09 — Florial performance optimization roadmap v1.0

- Создан основной документ `docs/ROADMAP_PERFORMANCE_OPTIMIZATION.md` (commit `b238f063bae150f21615c6eac66795c736094956`).
- Зафиксированы статические наблюдения исходников: начальные GROQ-запросы App, повторный fetch последних публикаций из Header и BlogSection с избыточной проекцией body/gallery, Sanity clients с `useCdn: false`, статические импорты App/Manager/pages, необходимость измерить изображения и cache headers.
- Определены этапы 0–7: baseline; оптимизация данных главной; карточные GROQ projections/блог; изображения; Sanity CDN/cache; code splitting; остальные страницы; регрессия/Production.
- Baseline Lighthouse/Core Web Vitals, Network waterfall, cache headers и payload ещё не измерены. Статический аудит не является доказательством фактического узкого места.
- Runtime-код, Sanity, D1, API, Cloudflare settings/secrets и Production не менялись. Следующая точка — Этап 0.
- Создана контрольная инструкция MD2 rev31; rev30 и предыдущие редакции сохранены.


## 2026-11-09 — CLS follow-up: intrinsic dimensions for SEO fallback image

- Runtime commit `9bd5d3fb268d7dec9c3dab330e8039987ec78718` on `main`: `perf: prevent SEO fallback image CLS`.
- Changed runtime files: `functions/_middleware.ts` (adds intrinsic dimensions to the SEO fallback image emitted by `documentBody`), new `functions/lib/sanityImageDimensions.ts`, and new `tests/sanity-image-dimensions.test.mjs`.
- The helper accepts only HTTPS URLs on `cdn.sanity.io/images/`, parses the original `-WIDTHxHEIGHT.ext` asset suffix, validates positive safe integers, and returns width/height attributes. It does not infer dimensions for arbitrary URLs or dimensionless assets.
- The test file covers square, landscape and portrait assets, query parameters, non-Sanity URLs, missing dimensions and zero dimensions.
- GitHub Actions run `42635382574` (Florial D1 migration validation) completed successfully. Its steps included dependency installation, lint, website build and Pages Functions syntax check. This push-triggered run did not execute `npm test`; the new unit tests still require the PR validation workflow.
- Cloudflare Pages Production deployment `88fd47db-3990-4447-813e-be6b12a42028` completed with status `success`, from commit `9bd5d3fb268d7dec9c3dab330e8039987ec78718`; aliases `florial-bg.com` and `www.florial-bg.com`.
- This is a targeted image-geometry mitigation, not proof that the category CLS residual is fixed. No new controlled CLS measurement was obtained after this deployment. Desktop CLS, Lighthouse and INP remain unmeasured.
- A live scrape returned HTTP 200 and the client-rendered category shell, but did not expose the pre-JavaScript response needed to verify the fallback image attributes. Do not treat this as raw-HTML or CLS verification.
- Source inspection confirms the mobile CategoryPage category image is hidden below the desktop breakpoint; subcategory/product images use fixed-size containers. The initial server fallback is generated separately by `documentBody`. A browser trace is still required to identify whether the remaining shift comes from the fallback image, the client replacing fallback markup, asynchronous category detail, or another element.
- No Sanity data/schema, D1 data/migrations, Manager, orders, checkout, API contracts, Header, menu, Footer component or Cloudflare settings/secrets were changed by this commit.


## 2026-11-09 — Production browser-rendering diagnostics after SEO image fix

- Cloudflare Browser Rendering was used as an independent browser path after the Firecrawl CDP session quota became unavailable. All observations below are unthrottled lab runs, not Lighthouse or field CrUX.
- With JavaScript disabled, the live category route returned HTTP 200, the SEO fallback H1 was present, the loading placeholder was absent, and the fallback image HTML contained the original `width="1254" height="1254"` attributes. This confirms the middleware fix is present in the initial server HTML.
- Category route, 3 fresh sessions each at mobile 390×844 and desktop 1365×900, cacheTTL=0: mobile CLS `0`, `0.0002631`, `0.0002631` (median `0.0002631`); desktop CLS `0.0148097` in all three runs (median `0.0148097`).
- Homepage: 3 mobile runs CLS `0.0002631` each; 3 desktop runs `0.0148097` each. Blog and service detail: one mobile/desktop run each with the same corresponding values. The known blog article route also returned HTTP 200 and had mobile `0.0002631` / desktop `0.0148097`.
- Mobile shifts were limited to the Header search form changing from x=108.69/w=169.27 to x=119.5/w=158.45 (390 px viewport). Desktop shifts were the shared Header/content geometry: content wrapper y=73/h=827 to y=77/h=823, and Header search form x=323.39/y=15 to x=344.81/y=17. No Footer node appeared among shift sources. This is a small shared desktop shift (CLS < 0.1), not category-specific.
- Browser-rendering LCP medians: category mobile `0.872 s`, category desktop `0.812 s`; homepage mobile `1.692 s`, homepage desktop `1.504 s`. FCP medians: category mobile `0.532 s`, category desktop `0.324 s`; homepage mobile `1.296 s`, homepage desktop `0.836 s`. These values are unthrottled and environment-specific; do not compare directly with the earlier 4× CPU / 150 ms network test or label them Lighthouse scores.
- Event Timing returned no user-interaction entries because the diagnostic did not perform trusted user interactions. INP is therefore not measured. Long Task observations are not a substitute for INP.
- The previous controlled profile (390×844, CPU 4×, 150 ms latency, 10/1.5 Mbps, cache disabled) was not reproducible through this browser-rendering endpoint. Keep the previous controlled post-fix comparison marked pending until repeated with that same profile.
- Docs PR #159 merged as `180a07d356305cc927f185cc748c615c345a48c9`; its Production deployment `9a70fddc-ce74-4743-9cd3-dedc5a9703c8` completed successfully and aliases were assigned.

## 2026-11-11 — Production release и live smoke политики конфиденциальности

- PR #197 успешно объединён в `main`; merge commit `ac03b992cbdd8a7393e39528cc1ceb0594001d6b`.
- GitHub Actions для PR #197: Lint, website tests, website build, migration syntax, read-only D1 dry-run и Studio build — success.
- Cloudflare Pages Production deployment `a8425737-e658-48b2-87a2-c471447a5789` для commit `ac03b992...` завершился со статусом success; aliases `florial-bg.com` и `www.florial-bg.com` назначены.
- Live smoke `maxAge=0`: `/privacy-policy`, `?lang=ru`, `?lang=en` — HTTP 200; языки BG/RU/EN, локализованные H1/title/description, `index, follow`, self-canonical и hreflang BG/RU/EN/x-default подтверждены в HTML.
- Главная страница HTTP 200; ссылка Footer на `/privacy-policy` подтверждена. `/sitemap.xml` HTTP 200 и содержит три локализованных URL политики.
- Ранее полученный HTTP 404 относился к предыдущему deployment до merge middleware fix; после Production deployment повторный smoke успешен.
- Открыто: юридическая проверка текста в Болгарии; подтверждение регистрационного адреса и transfer safeguards; автоматическое удаление service leads в коде не реализовано и не заявляется.

---


## 2026-11-11 — Единый GitHub-центр документации Florial

- Установлена модель: GitHub repository `omaraandrey-dev/florial`, branch `main` — единственное постоянное хранилище технических знаний. ChatGPT Library и параллельные копии исключены.
- Добавлены `AI_INSTRUCTIONS.md`, `docs/AI/START_HERE.md`, `docs/AI/WORK_PROTOCOL.md`, `docs/AI/MASTER_SPEC.md`, `docs/AI/OPEN_QUESTIONS.md`; README указывает единый порядок входа.
- Исторические Supabase migrations и Supabase-only analytics документы архивированы в `docs/archive/supabase/`. Старые Manager setup/mobile QA/architecture документы помечены как исторические.
- Статическая проверка: package.json не содержит Supabase SDK; поиск `@supabase/supabase-js` не дал результатов; `.env.example` содержит только публичные Sanity параметры. Это не live audit Cloudflare variables.
- Runtime-код, Sanity documents/schema, Cloudflare settings/secrets/deployments, D1 schema/data, Resend и глобальные компоненты сайта не менялись.
- Изменения выполняются в отдельной ветке `docs/github-single-source-of-truth`; merge и Production deployment не выполнялись на момент записи.


## 2026-11-12 — Комплексный аудит восьми перенесённых услуг

- Перед редактированием созданы восемь структурированных JSON-снимков опубликованных документов Sanity Production: `docs/backups/sanity-services-pre-audit-2026-11-12/<document-id>.json`. В каждом снимке сохранены исходные `_id`, `_rev`, slug, языковые поля, assets, ссылки, CTA и поля формы. JSON-файлы повторно прочитаны из GitHub и проверены на корректный разбор и соответствие ID. Процедура фактического восстановления в Production не выполнялась.
- В Sanity Production обновлены существующие документы (без создания дублей и без изменения ID/slug): монтаж/ремонт разпръсквачи; монтаж/настройка програматори; монтаж/ремонт електромагнитни клапани; ремонт и модернизация систем; годишна профилактика; изграждане на цветни лехи; топиарна резитба; подмяна на тревна площ.
- BG Portable Text и RU/EN Markdown обновлены согласованно. Исправлены смысловая иерархия H2/H3, коммерческие формулировки, локальная адаптация к Южному Черноморью, сезонные/технические объяснения и SEO title/description/keywords. Все три языковые версии оставлены индексируемыми; noIndex не включён.
- Удалены неподтверждённые обещания сроков выполнения, минимальной площади, ценовых пакетов и гарантий из обновлённых материалов. Неизвестные коммерческие условия не подменялись выдуманными значениями.
- Сохранены прежние slug, hero/gallery asset references, CTA, формы и технические имена полей. Сравнение с резервными копиями подтвердило совпадение slug, ссылок на изображения, CTA и leadForm для всех восьми документов.
- В relatedContent добавлены проверенные категории и существующие услуги/статья. Число карточек ограничено 3–4 наиболее релевантными элементами на услугу. Для цветников и топиарной резитбы добавлены контекстные ссылки на опубликованные категории растений dataset `plants` (цветя и рози, многогодишни цветя, сезонни цветя, растения за жив плет, иглолистни дървета и храсти).
- Визуальные assets не заменялись. ALT BG/RU/EN обновлены там, где описание было пустым или сводилось к одному артикулу; для product/valve gallery добавлены предметные описания. Самостоятельных image TITLE полей в схеме service нет; новые поля не создавались.
- Выявлено и исправлено ограничение frontend: `ServicePage.tsx` ранее не рендерил Portable Text link annotations и Markdown links в описании. Добавлена безопасная обработка внутренних/внешних ссылок с локализацией внутренних URL через `localizedHref`; остальные компоненты и маршрутизация не менялись.
- Кодовый commit: `e3c794dd406410413d4ca6da29a719e8a713207a` (`src/pages/ServicePage.tsx`). Runtime/schema/API/D1/Cloudflare settings/secrets не менялись.
- Первичный live scrape подтвердил рендер содержимого и ссылок на 7 страницах; первая страница в одном scrape вернула только loading placeholder и требует повторной проверки. BG/RU/EN, mobile layout, форма заявки и production deployment после frontend commit ещё требуют финального smoke. Не отправлялись реальные заявки.


## 2026-11-12 — Final verification follow-up for service audit

- Final Sanity Production read confirmed all 8 service documents published under their original IDs and slugs. BG/RU/EN H1, SEO title and meta description are present for all 24 language variants; meta titles are unique within each language (8/8), and `noIndex=false` for all variants.
- ALT BG/RU/EN is non-empty for every inspected hero, primary image and gallery image across the eight services. Existing assets were preserved. A pixel-level visual inspection of every source photo was not completed; no photo was replaced. The current images were checked in the rendered page output and their existing context/ALT reviewed.
- Live rendered smoke was completed for all 8 service routes in BG/RU/EN (24 variants). All routes rendered content rather than a loading placeholder after cache-busted retries. Localized category/service/blog links were verified; plant categories resolve from the separate `plants` dataset.
- Published product references were verified active in the production catalog. Controller service related cards now include the controllers category and three actual controller products. Solenoid valve service includes the valve category and two actual solenoid-valve products. The existing BG inline product links remain intact; product cards provide localized product links in RU/EN as well.
- Live rendered forms and CTA sections remain present on the checked pages. No real service enquiry was submitted. Mobile screenshot-level layout and form submission end-to-end were not tested.
- Cloudflare Pages build and Production deployment succeeded for code commit `e3c794dd406410413d4ca6da29a719e8a713207a`; latest deployment for documentation commit `a4fa14d1381d171b8097489ff8fb425e174911ec` also reached `success` and carries the custom domains. Further docs-only commits followed; their final deployment status is checked separately.
- Read-only Cloudflare configuration review reconfirmed legacy Supabase-named variables in Preview and Production. The existing 11.11 static audit recorded no Supabase references in 115 runtime/source/workflow files and no SDK dependency; the variables were not changed. The repeated finding is recorded in `docs/AI/OPEN_QUESTIONS.md` for separate owner-approved cleanup.
- No Sanity schema, code architecture, API, D1, Resend, Cloudflare bindings/settings/secrets or global site components were intentionally changed. The only runtime code change is the inline-link renderer in `src/pages/ServicePage.tsx`.


## 2026-11-13 — Production sitemap и структурированные данные Google (PR #257 объединён и опубликован)

- Read-only Production audit: live `/sitemap.xml` HTTP 200; 1 312 уникальных URL, 438 основных URL и 874 локализованных URL; повторов нет. Sitemap покрывает 325 товаров, 71 категорию, 21 услугу, 14 статей блога и основные статические страницы.
- Sanity published inventory: 275 irrigation products, 50 plant products, 54 irrigation categories, 17 plant categories, 21 active services, 14 published blog posts — всего 431 объект. Количество основных URL совпадает с опубликованными документами.
- Выявлено: 143/275 irrigation products не имеют полной пары локализованных RU/EN metaTitle/metaDescription; 19/50 plant products имеют root `priceEUR`, не совпадающий с первым sale variant. У четырёх категорий нет активных товаров/дочерних категорий; пока сохранены в sitemap.
- Live raw HTML для kumquat подтверждал ошибочную цену 3 000 EUR в initial HTML/JSON-LD при цене первого sale variant 25 EUR. PR #257 выносит product offer helpers, формирует Offer/AggregateOffer из saleVariants и исправляет fallback price в initial HTML.
- PR #257 добавляет Schema.org Service, BlogPosting, CollectionPage/ItemList, уважение Sanity noIndex на сервере и клиенте, согласование product hreflang с переводами и тесты.
- Изменения в ветке `feat/google-seo-schema-audit`; отчёт: `docs/audits/2026-11-13-sitemap-and-structured-data-audit.md`. PR #257 squash-merged в `main`, merge commit `1e5344a6faa8053f2020f1f3fbdb03f1200a149e`. На точном PR head `6a9db96989f065cc930e3e2fa0e1e04f44450bf8` Blog and Studio runs `43433210752` (#1121) и `43433196806` (#1120), D1 validation run `43433196666` (#1432) — success. Cloudflare Pages Production deployment `e3408322-80c3-4663-9dcd-48d8feec3e42` на точном merge commit прошёл build и deploy — success. Production smoke без JavaScript для `/product/citrus-japonica-kumquat`: HTTP 200, index/follow, self-canonical, Product Offer price 25 EUR (вместо прежних 3 000 EUR). Повторная выборка остальных маршрутов на основном домене была ограничена Browser Rendering rate limit 429; Google Search Console recrawl/indexing не подтверждены.
- Sanity documents/schema, D1, Cloudflare settings/secrets и Resend не изменялись. Production deployment выполнен после merge. Firecrawl не использовался; live sitemap и raw HTML получены через Cloudflare Browser Rendering.

- Дополнительно выполнено точное set-to-set сравнение URL: все 325 товарных, 71 категорийный, 21 service и 14 article URL из опубликованных Sanity slugs совпадают с живым sitemap; для каждого типа missing=0, extra=0, duplicate slug paths=0.

- Дополнительный Preview smoke без JavaScript: irrigation category и plant category возвращают CollectionPage + ItemList по 20 элементов; service detail возвращает Service; blog article возвращает BlogPosting с датами, изображением, publisher и inLanguage.
- Выявлено и исправлено: RU/EN версии `/terms` показывали болгарский юридический проект с notice, но оставались indexable, хотя sitemap включал только BG. Server middleware и TermsPage теперь ставят noindex для RU/EN; BG остаётся индексируемой.

- Контентный аудит H1: 193/275 irrigation products не имеют отдельного `seo.h1` в BG/RU/EN (страницы используют name fallback); 143 из этих 193 также не имеют полного RU/EN metaTitle/metaDescription; один товар `irritec-iq20120f0n20b` не имеет BG metaTitle/metaDescription. Все 50 растений и 71 категории имеют H1 и meta-поля на BG/RU/EN. У трёх услуг отсутствует `hero.title` во всех локалях: `avtomatizirano-kapkovo-napoyavane`, `dostavka-poliv`, `montaj-avtomatichni-polivni-sistemi-nesebar`. Требуется отдельная редакционная работа и Sanity backup; данные не менялись.


## 2026-11-16 — Rain Bird 3500 isolated evaluator

- PR #336 (HE-VAN conversational bridge), #337 (3500 manufacturer arc/radius evidence audit) and #338 (directional head-to-head validation) were squash-merged sequentially into `main`; final merge commit for this series: `e7dee6cb585638dcf492c3c261ca65480ab08a48`.
- PR #339 adds the first isolated Rain Bird 3500 evaluation path in `src/lib/irrigation/rainBird3500RotorEngine.mjs` with declarations and regression tests. It uses exact D42378 pressure/nozzle pairs, accepts only 180° arcs, and reports sampled coverage, directional head-to-head and sampled overspray separately.
- Hydraulics, precipitation uniformity and body/nozzle/package compatibility remain `not_evaluated`. The module does not generate rotor positions, does not activate customer recommendations and does not modify Sanity, D1, Cloudflare settings, Resend or Production.
- No 5000 MPR engine or customer recommendation was added. The disputed 25%/35% radius-reduction statements are not applied.
- PR #339 CI is running on exact head `8d22f8ccc22c96b6cd0fec552da6ec6de3534be8`; merge and deployment are not yet confirmed.


## 2026-11-16 — Rain Bird 3500 evaluator and candidate generator integrated

- PR #339 merged to `main` as `adc5fa447cbc2ca4577654b88a2cc055a29ec48a`: isolated evaluator using exact Rain Bird D42378 pressure/nozzle points, nozzle pressure explicitly distinguished from source pressure, 180° half-circle only, sampled geometry coverage, directional head-to-head and sampled overspray.
- PR #339 exact-head CI passed: Blog/Studio run `43846600240`; D1 validation run `43846600229`. Post-merge `main` CI passed for SHA `adc5fa447cbc2ca4577654b88a2cc055a29ec48a`: Blog/Studio `43846981309`; D1 `43846981312`.
- PR #340 merged to `main` as `9da44168e6c7d877ac914a8dc7dde13fd2129b95`: separate deterministic 3500 candidate generator using a radius/2 position grid, boundary samples, eight 45° direction bearings and greedy sampled set-cover. Same-coordinate duplicate rotors are prevented. The selected candidate is checked by the independent evaluator.
- PR #340 exact-head CI passed: Blog/Studio run `43847530293`; D1 validation run `43847530296`. Post-merge `main` CI for SHA `9da44168e6c7d877ac914a8dc7dde13fd2129b95` was still running at the time of this documentation update.
- Candidate generation is heuristic, not a global optimizer. It is not customer-facing and is not a certified design. Geometry exclusions, non-180° arcs, interpolation, radius reduction, hydraulics, DU/SC, package compatibility and catalogue/cart integration remain out of scope.
- No 5000 MPR engine or recommendation was added. No Sanity, D1 schema/data, Cloudflare settings/secrets, Resend or manual Production changes were made. Production deployment status is not asserted by this record.


## 2026-11-16 — Rain Bird 3500 synthetic geometry invariance tests

- PR #342 merged as `78784ff2685851bd3287b4cf7829d342d2c747fe`.
- Added automated regression cases for mirrored and 90°/180°/270° rotated orthogonal L-shapes, and finer target sampling at 0.5 m, 0.25 m and 0.125 m. Tests assert exact D42378 operating point preservation, 180°-only generated sectors, unique IDs/physical coordinates and explicit non-hydraulic status.
- Exact-head CI passed: Blog/Studio run `43848342270`; D1 validation run `43848342194`.
- These are synthetic software invariance tests, not engineer-approved reference layouts, field measurements or proof of uniformity/hydraulic feasibility. No runtime algorithm change, customer-facing integration, Sanity/D1 write, Cloudflare settings/secrets, Resend or manual Production change was made.


## 2026-11-16 — Rain Bird 3500 bounded search-resolution controls

- PR #344 merged as `a125b851ca8205bd001850c09614af11306e8fe2`.
- Candidate search can now be run with bounded deterministic presets: position spacing factor 0.25, 0.5 or 1.0 × exact D42378 throw radius (default 0.5); direction increments 15°, 30° or 45° (default 45°). Target sample spacing remains independently controlled by `sampleStepM`.
- Unsupported search values fail closed; existing candidate/sample caps remain active. These are numerical search discretization controls, not manufacturer performance/spacing rules.
- Exact-head CI passed: Blog/Studio run `43849172350`; D1 validation run `43849172390`. Post-merge main CI for `a125b851ca8205bd001850c09614af11306e8fe2` was running when this entry was prepared.
- No change to the 180°-only manufacturer evidence gate, exact pressure/nozzle lookup, R-VAN/HE-VAN solver or customer flow. No 5000 MPR engine; no Sanity/D1 data, Cloudflare settings/secrets, Resend or manual Production changes.


## 2026-11-16 — Irrigation engineer assistant paused; resume handoff recorded

- Owner paused the irrigation-engineering assistant / Rain Bird 3500 work to focus on other Florial website areas. This is a pause, not cancellation.
- Added the authoritative resume handoff: `docs/AI/PAUSED_WORK_IRRIGATION_ENGINEER_ASSISTANT_2026-11-16.md`, linked from `docs/AI/START_HERE.md`.
- At checkpoint, PR #347 (stage 5) and PR #348 (stage 6) were in main; observed main SHA `ac705db95e87e2cd51fe74e70d15128d2833b5f7`.
- PR #349 (stage 7 site context / whole-site overspray) was fetched as `open`, `merged=false`, head `efd03a2d7b850e37e19599e28e8d509c266636e0`; previous merge attempt timed out / returned 405. It is intentionally left untouched. Do not retry merge, close, retarget or modify it until the owner explicitly resumes this task.
- No runtime code, Sanity data/schema, D1 data/schema, Cloudflare configuration/secrets, Resend or Production deployment was changed by this pause handoff.
- On resumption, fetch current main and reread the mandatory docs, then verify PR #349 and reconcile all stage documentation before continuing stage 8. The handoff contains the exact sequence and roadmap.

## 2026-11-16 — Rain Bird 3500 site-context stage 7 integration sync

- PR #349 exact current head before documentation synchronization: `efd03a2d7b850e37e19599e28e8d509c266636e0`.
- Runtime/test changes were unchanged after the verified code commit `b64f6f18cdac31c0fa29064dfd2b20719a688b03`; the current head also passed Blog/Studio validation run `43860117598` and D1 validation run `43856450266`.
- The PR branch was behind the current `main` by five documentation-only commits. The three shared history documents were synchronized from current `main` before integrating stage 7, preserving the current pause handoff and all unrelated website documentation.
- Site-context stage 7 remains preliminary: sampled overspray policy checks only; candidate search does not yet optimize around forbidden zones; 0.25 m sampled containment is not an exact/continuous proof. No Production or live-service writes.

## 2026-11-16 — PR #349 merged: Rain Bird 3500 whole-site context stage 7

- PR #349 successfully merged into `main`; GitHub reports `merged=true`, closed, merge commit `1ddd1d99dd6cf086303c09ff2f856e96db84a8e6`.
- Before merge, PR branch was synchronized with current main's five documentation-only commits; all existing main documentation was preserved and stage-7 records retained.
- Main now contains confirmed site-context validation/classification, optional evaluator/generator integration, TypeScript declarations, regression tests and the stage-7 audit.
- Exact code CI passed: Blog/Studio `43855876224`, D1 `43855891392`; later documentation-only PR head Blog/Studio `43860117598`, D1 `43856450266` also passed. No Production deployment or live-service writes.
- Engineering workstream remains paused after stage 7. Stage 8 overspray-aware candidate optimization and all documented engineering validation gates remain open.


## 2026-11-18 — Responsive Footer redesign (PR pending)

- Переработан публичный Footer: мобильная версия использует компактный верхний блок CTA (звонок и WhatsApp), затем раскрывающиеся группы; на планшете — две колонки, на desktop — четыре информационные группы.
- Устранено визуальное повторение крупного контактного CTA и длинного списка ссылок: номера, WhatsApp, адрес и юридические ссылки собраны в соответствующие разделы; география обслуживания и copyright вынесены в нижнюю строку.
- Сохранены локали BG/RU/EN, существующие телефонные номера и WhatsApp URL, локализованные href, tracking events, Facebook URL и событие открытия настроек аналитики.
- Ссылки на «Всички услуги», «Контакти» и «За нас» используют проверенные маршруты приложения. Не добавлялись неизвестные slug категорий/услуг.
- Затронуты `src/components/Footer.tsx` и новый `src/components/Footer.css`. Sanity, D1, Cloudflare settings/secrets, Resend, Header, основное меню и маршрутизация не изменялись.
- Проверка: код и маршруты сверены с `main` SHA `1716996c487c3dbfa6995b4eaa7a617cb90ad480`; локальная сборка/тесты и CI ещё не подтверждены. Production deployment не выполнялся.
- Дополнение по замечаниям владельца: добавлена ссылка Instagram `https://www.instagram.com/florial_garden`; вместо общей ссылки на главную добавлены отдельные ссылки на опубликованные корневые категории растений (`/category/rastenia`, Sanity plants) и поливного оборудования (`/category/vsichko-za-polivane`, Sanity production). Подписи локализованы BG/RU/EN; BG: «Онлайн магазин за растения», «Онлайн магазин за поливно оборудване». Описание компании вычитано и уточнено на естественном болгарском языке.


## 2026-11-18 — Product Schema live validator evidence

- Schema.org Validator fetched and parsed the corrected PR Preview equipment and plant pages. Both reported 5 items, 0 errors and 0 warnings: Organization 1, BreadcrumbList 2, Product 2.
- The extra Product/BreadcrumbList objects on Preview are explained by canonical-host mismatch: server markup points to the canonical Production URL, client markup points to the Preview URL. Current Production equipment baseline reports 3 items, 0 errors/warnings: Organization 1, BreadcrumbList 1, Product 1. This Production check is the pre-PR runtime, not the corrected code.
- Official Google Rich Results Test loaded but required Google login and reCAPTCHA (“Something went wrong — Log in and try again”). No Google result was generated. Google Rich Results validation remains pending; owner-authenticated browser run is needed.
- Exact evidence and next steps are recorded in the active Google Shopping roadmap and stage-1 audit. No runtime, Production, Sanity, D1 or Google settings changed.


## 2026-11-19 — Manager orders workspace accordion and status overview

- Reworked the Bulgarian Manager orders screen into a single vertical list. Selecting an order expands its full details directly below that order; the separate right-hand details column is removed. The expanded card closes with the explicit OK control. Saving an edited order also closes the card after the API confirms success.
- The page starts with a compact two-column, four-stage status table (new, processing, preparing, ready for handover). Search, status, payment, test/real, sort and date filters are hidden until Филтър is opened; Приложи филтъра applies draft selections and closes the panel.
- Order status labels use distinct lifecycle colors. A completed order is green only when its payment status is paid; otherwise it remains amber. New orders are red.
- /api/manager/orders includes aggregate counts for real orders in the four active workflow states. Manager navigation displays the current new-real-order count as a red badge. Existing order permissions, edit actions, payment flow, PDF/email actions, audit history and D1 records remain unchanged.
- Regression test: tests/manager-orders-workspace.test.mjs. No D1 schema/data migration, Sanity, Cloudflare configuration/secrets, Resend, checkout or public storefront changes.
- Verification status: source and static regression assertions added on branch feat/manager-orders-workspace-accordion; exact-head GitHub Actions and Production deployment remain pending. No live order was created, edited, deleted, emailed or otherwise modified.


## 2026-11-20 — Align Manager PWA icon with Florial droplet logo

- Replace the unrelated green leaf-only Manager app icon with the official Florial water-drop/leaf artwork sourced from `public/favicon.png`.
- Keep the storefront favicon unchanged. Document `public/favicon.png` as the authoritative Manager icon artwork and explicitly distinguish it from the unrelated `public/favicon.svg` mark.
- Preserve PNG install fallbacks at 192×192 and 512×512 and provide SVG equivalents; update manifest references only to verified matching assets.
- Android launcher icon refresh remains a post-deployment device check because launchers may cache installed app artwork.
- Source artwork is currently 64×64; enlarged exports do not increase source detail. A higher-resolution/vector master remains a future asset improvement if the owner supplies/confirms one.
- No Production settings, Sanity, D1 data, orders or storefront branding changed.


## 2026-11-23 — Blog index performance remediation (PR #510 merged and deployed)

- PR #510 squash-merged into main at f0913f3d379c718bc140d539e5b66beb7411a8f2; exact PR head d32e6717de33aec4d1b10ca59f49002ceba35e3f. Blog/Studio validation run 45267333166 and D1 validation run 45267333146 both succeeded. Cloudflare Pages Preview deployment 905e4a1d-f586-439e-abb9-f48802b5f177 succeeded. Cloudflare Pages Production deployment b7fd5ab1-4628-46b4-90af-8d6dd1853674 succeeded from the merge commit; aliases https://florial-bg.com and https://www.florial-bg.com are attached.
- Production Browser Rendering HTML smoke (390×844 mobile viewport) passed for BG, RU and EN: localized title/intro, all four category labels, localized Filters control, footer and blog-specific preconnects to bxvcy0qs.apicdn.sanity.io and cdn.sanity.io are present; the loading skeleton is absent after content load.
- Reduced initial blog-route work by skipping the unrelated full equipment and plant category-index queries; Header's compact data projections remain. Added viewport-reserving loading skeletons, route-specific Sanity CDN preconnects, narrower responsive image sizes and Sanity card-image quality 68.
- Exact-head Blog/Studio and D1 CI passed; Preview and Production deployments succeeded. No Sanity, D1, Cloudflare settings/secrets, Resend, Footer, Header/menu or global CSS changes.
- **Measurement boundary:** no matched post-change PSI/Lighthouse result is available yet. Do not claim the baseline score 79 or CLS 0.337 improved until the same mobile profile is rerun. Screenshot/interaction QA also remains open because Browser Use credits were unavailable.
- Detailed evidence: docs/audits/2026-11-23-blog-performance-remediation.md.


## 2026-11-24 — Equipment category SSR Catalog v1 (PR #531)

- Added a server-rendered equipment catalogue to the initial HTML response for published irrigation-equipment categories in Sanity dataset `production`. The existing interactive React catalogue, filtering and pagination remain in place; plant SSR remains unchanged.
- Root category `vsichko-za-polivane` uses the React-compatible six-category round-robin and R-VAN → HE-VAN → VAN nozzle priority. The CollectionPage ItemList follows the same ordered entries.
- **Raw first-response verification passed:** GitHub Actions workflow `Equipment SSR Preview smoke`, run `45466157907` (push) and run `45466168466` (pull request), exact source revision `17aefbb2781d24b401310d759dbe9cb678b4e945`. The Node.js test uses native `fetch()` and does not execute page JavaScript. BG, RU and EN responses each contained 20 server-rendered product cards; all product URLs matched the CollectionPage ItemList order and locale suffixes were preserved.
- **Exact-head CI passed:** Blog and Studio validation run `45466168536`; D1 migration validation run `45466168430`. The website test step reported 483 passed / 0 failed; app and Pages Functions type-check, lint, website build, read-only migration dry-run, Studio type-check/build and D1 validation passed. No migration was applied.
- Cloudflare Pages Preview deployment `34fe3142-5306-4391-afb5-d195691361a4` succeeded from exact revision `17aefbb2781d24b401310d759dbe9cb678b4e945`.
- PR #531 is ready for merge. Production deployment is not yet claimed; it must be checked after merge. No Sanity writes, D1 data/schema changes, Cloudflare settings/secrets, orders, email, or Production configuration changes were made.


## 2026-11-24 — SSR Catalog v1 merged and verified in Production (PR #531)

- PR #531 squash-merged into `main` as `39e756fe63993557ee7702dee4eaefc6c8111b14`. Main was verified to point to the merge commit.
- The exact merge commit was published successfully by Cloudflare Pages Production deployment `d558f601-ebc0-495c-ac2a-a900214a60ca`; canonical aliases `https://florial-bg.com` and `https://www.florial-bg.com` were attached.
- **Production raw first-response smoke passed:** GitHub Actions run `45466953350` on main commit `e976f107a3fad4fe6fc1b0804c90ce444d61a3cc`, using Node native `fetch()` against `https://florial-bg.com` without executing page JavaScript. BG/RU/EN each returned 20 server-rendered equipment cards; product-link order matched CollectionPage ItemList and locale suffixes were preserved.
- Preview deployment `3346af33-2918-46e6-aae9-6a175f84c6e2` succeeded from PR head `03a48c23a654160577ad130bf424650c34bac820`. Exact code-bearing PR revision `17aefbb2781d24b401310d759dbe9cb678b4e945` passed 483/483 tests, app/Pages Functions type-check, lint, website build, read-only migration dry-run, Studio type-check/build and D1 validation.
- A main-branch smoke workflow now verifies first-response SSR on Production as well as Preview. No Sanity writes, D1 data/schema changes, Cloudflare settings/secrets, orders, email or other Production configuration changes were made.
- **SSR Catalog v1 is closed.** The separate Search Console noindex/canonical discrepancies affecting other URLs remain a distinct SEO follow-up.


## 2026-11-24 — SSR Content v1 roadmap created

- Added `docs/roadmaps/SSR_CONTENT_V1_ROADMAP_2026-11-24.md` for the sequential server-rendering workstream across public content pages.
- Owner-approved order: homepage first; then services directory and service details; blog index; portfolio; individual articles/projects; contacts; About; final cross-route BG/RU/EN regression.
- Each phase requires raw first-HTTP-response evidence without JavaScript, exact-SHA CI and deployment evidence. Existing published Sanity service/blog/portfolio documents remain protected; no Sanity writes are authorized by this roadmap.
- Initial homepage phase is in read-only technical discovery. No application code, Sanity content/schema, Cloudflare configuration/secrets, D1 data/schema or Production settings were changed in this documentation step.


## 2026-11-24 — SSR Content v1 Phase 1 homepage discovery

- Read-only inspection of `src/pages/HomePage.tsx`, `src/App.tsx` and `functions/_middleware.ts` confirms the root route currently inserts only a localized H1 and short paragraph into the initial HTML. Homepage sections and their Sanity data are loaded by client-side effects.
- Recorded the existing section order, data projections, curated product-selection rules, category selection, service ordering and pinned blog teaser behavior in `docs/audits/2026-11-24-ssr-content-v1-phase-1-homepage-discovery.md`.
- Next: complete the remaining read-only middleware/component inspection, then implement bounded server rendering and raw BG/RU/EN first-response tests without changing Sanity content or the shared Header/Footer shell.
- No application code or live service data/configuration was changed in this discovery step.



---

## 2026-12-04 — Sanity CDN image URL normalization — initial pre-merge checkpoint (superseded)

> Historical checkpoint only: the pending-review status below was accurate when this entry was written and was superseded by the later PR #592 merge and Production deployment record near the top of this changelog. Do not use this entry as the current release status.

- Added one shared Sanity image URL builder in `src/lib/sanityImageUrl.mjs`. Sanity image URLs now normalize to `w` (maximum 1600px), `fit=max`, `auto=format`, and `q=75`; stale `fm` and `h` constraints are removed. Non-Sanity URLs remain unchanged.
- Applied the shared builder to SSR product/plant/service/blog/category/homepage/about renderers, middleware image srcsets/preloads, Open Graph and Twitter metadata, Product/BlogPosting/Organization image data, static logo metadata, React public pages, Manager previews, order/service-lead email imagery, and the order-PDF logo fetch (PNG-preserving resize). GROQ `asset->url` projections remain unchanged.
- Added/updated regression coverage for pre-parameterized URLs, metadata dimensions, SSR output, and representative public/Manager image slots. First CI run exposed stale fixed-JPG expectations; those tests were updated to the new `auto=format` contract.
- PR #592 targets `main` from `fix/sanity-image-cdn-transform-main-2026-12-04`; it is not merged. No Production deployment, Sanity document/asset mutation, Cloudflare binding/secret, DNS, or D1 change was made.
- **Acceptance still pending:** final green CI, Preview validation, and browser Network inspection of 5–6 representative pages. The transform policy does not by itself prove every response is below 300 KB; measure actual response sizes and compare complete Sanity logs after several days.


## 2026-12-30 — Annual irrigation maintenance blog article revised and published

- Updated Sanity Production blog document `blogPost-godishna-poddruzhka-avtomatichni-sistemi` (slug `godishna-poddruzhka-avtomatichni-sistemi`) with aligned Bulgarian, Russian and English editorial copy.
- Preserved the approved annual service terms in all locales: up to 6 irrigation zones or up to 10 decares; Basic from €270; Standard from €420; Premium from €620. The Standard package retains three additional visits (May, summer, September); Premium retains eight additional visits (four summer, two spring, two autumn) and twice-monthly monitoring.
- Clarified seasonal start-up/winterisation, inspections, cleaning, adjustments, minor repairs excluding materials/equipment, and separately agreed major repairs. Replaced generic SEO titles/descriptions and short descriptions; removed placeholder homepage links and the obsolete price-confirmation caveat.
- Existing slug, cover image, inline image assets and localized image ALT fields were preserved. Published readback confirmed revision `AfAWD4LX6orDJ3ln9940B2`.
- Pre-edit full-document backup: `docs/backups/sanity/2026-12-30-blog-godishna-poddruzhka-avtomatichni-sistemi-before-edit.json`; backup commit `d93f1aaeeacab269c14761bfca299e00367bd7d1` on `develop`.
- No code, schema, D1, Cloudflare configuration/secrets, DNS or other Sanity documents were changed. Public rendered-page/browser QA remains pending; Firecrawl is unavailable until 2027-01-05 and Browser Use was not used.


## 2027-01-02 — Sveti Vlas irrigation article and service editorial refinement

- Updated and published Sanity Production blog document `blogPost-bc75c3c7-f1e3-4f7d-b23f-b96347a3006a` (slug `polivno-oborudvane-sveti-vlas`), published revision `lteIC3OhwOVWTrtfp0sPl6`. Reworked BG/RU/EN copy to focus on equipment sales and category discovery; added six existing category image assets and internal category links (rotors, spray sprinklers, controllers, valves, dripline and ready-made kits). Kept the two ready-made kit product links in the article only. Added links to the Sveti Vlas installation service, repair/modernisation service and Irrigation Assistant. Preserved the existing cover image and slug.
- Updated and published Sanity Production service document `service-1d526b02-b9ef-422e-9ff2-60b0ff859d5e` (slug `avtomatichno-napoyavane-sveti-vlas`), published revision `lteIC3OhwOVWTrtfp0sPl6`. Reworked the BG Portable Text description and RU/EN descriptions around site assessment, design, installation and commissioning; added a dedicated diagnostics/repair/maintenance section linked to existing service `remont-modernizatsiya-polivni-sistemi`; added the Irrigation Assistant link; removed the two kit references from service relatedContent and replaced them with the equipment article and repair service. Preserved the main service image, slug, lead form and SEO indexability.
- Added three existing repair/irrigation photos to the service gallery, with localized ALT text that retains their actual source context (Nessebar / Sunny Beach / general garden) and does not claim those examples were completed in Sveti Vlas.
- Both documents were fully snapshotted before editing on backup branch `backup/sanity/2027-01-02-sveti-vlas-local-pages-before-edit`: article backup commit `9bde0a09c7adbde4990e57fba9d271c989cef295`; service backup commit `fb880cc25e19e118b533d4a291f51457f24bdfd2`. Source revisions were article `DCiK9rM0OwzwUCtJKNflmw` and service `AfAWD4LX6orDJ3ln9DBFUi`.
- Post-publication readback confirmed all three article locales have six category images and links to all six categories, both kits, the service, repair service and Irrigation Assistant. Service readback confirmed its gallery, repair and assistant links, related-content references, and preserved lead form. No schema, application code, Cloudflare settings, D1, DNS or secrets were changed.
- Public rendered-page and visual QA remains pending until Firecrawl availability is rechecked from 2027-01-05; no Browser Use or cache purge was performed.
