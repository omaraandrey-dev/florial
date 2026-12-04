# Rain Bird product-description article cross-links — 2026-12-03

## Result

Published a short closing paragraph with a localized inline link to the Rain Bird brand/history article in the rich descriptions of 85 active Rain Bird products in Sanity Production.

Article:
- Slug: `rain-bird-istoriya-na-markata`
- BG: https://florial-bg.com/blog/rain-bird-istoriya-na-markata
- RU: https://florial-bg.com/blog/rain-bird-istoriya-na-markata?lang=ru
- EN: https://florial-bg.com/blog/rain-bird-istoriya-na-markata?lang=en

## Scope

| Product group | Count | Included categories |
|---|---:|---|
| Nozzles | 26 | Spray nozzles and R-VAN rotary nozzles |
| Sprinklers | 20 | Static and rotor sprinklers |
| Controllers | 22 | Battery, indoor and outdoor controllers |
| Solenoid valves | 17 | 9 V and 24 V valves |
| **Total** | **85** | |

Products were selected from active published `product` documents where the referenced brand is Rain Bird and the primary category belongs to one of the four requested groups. Other Rain Bird product groups (fittings, drip irrigation, valve boxes, sensors, etc.) were excluded.

## Localized copy

- BG: “Вижте историята на Rain Bird и философията на марката за разумно използване на водата в нашата статия.”
  - Link: `/blog/rain-bird-istoriya-na-markata`
- RU: “Познакомьтесь с историей Rain Bird и подходом компании к разумному использованию воды в нашей статье.”
  - Link: `/blog/rain-bird-istoriya-na-markata?lang=ru`
- EN: “Learn about Rain Bird’s history and its approach to using water wisely in our article.”
  - Link: `/blog/rain-bird-istoriya-na-markata?lang=en`

The text was kept short and neutral, following the Humanizer guidance. Each locale has its own link target so language selection is preserved.

## Sanity implementation

- Project: `bxvcy0qs`
- Dataset: `production`
- Document type: `product`
- Fields updated:
  - `description`
  - `translations.en.formattedDescription`
  - `translations.ru.formattedDescription`
- Each update appended one Portable Text paragraph with an inline link annotation after the existing final paragraph.
- 85 documents were patched in batches of 25, 25, 25 and 10. All 85 patch operations succeeded.
- All 85 drafts were checked for the expected BG/RU/EN link targets and then published in batches of 25, 25, 25 and 10.
- Published-perspective readback confirmed 85/85 documents, all three localized links at the end of their descriptions, and no missing locale descriptions.
- Raw-perspective draft check returned 0 matching drafts after publication.

## Live Production verification

Fresh page fetches returned HTTP 200 and showed the new link in the rendered description on:
- Nozzle: https://florial-bg.com/product/rain-bird-15-cst
- Rotor sprinkler: https://florial-bg.com/product/y34001
- Controller: https://florial-bg.com/product/rain-bird-esp-9v-1
- 9 V solenoid valve: https://florial-bg.com/product/h01040
- Russian nozzle page: https://florial-bg.com/product/rain-bird-15-cst?lang=ru
- English nozzle page: https://florial-bg.com/product/rain-bird-15-cst?lang=en

These are representative live checks, not a claim that all 85 URLs were fetched individually.

## Backup and rollback

Backup manifest:
`docs/backups/sanity/2026-12-03-rain-bird-product-article-link-before-edit.json`

It records each document ID, revision, slug, category, original Portable Text array lengths and original final block keys. The edit was strictly append-only: no original array item was replaced or deleted. To roll back, remove the uniquely keyed appended BG/EN/RU blocks from the three fields listed above. This is a rollback manifest rather than a full export of all 85 product documents.

## Unchanged systems and fields

- No code, Sanity schema or Studio configuration changes.
- No product name, short description, specifications, price, stock, images, SEO fields, product references or other description text was intentionally changed.
- No Cloudflare Pages deployment, Cloudflare settings/secrets, D1, Resend or DNS changes.
