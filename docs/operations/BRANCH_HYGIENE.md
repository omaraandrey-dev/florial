# Florial — единая схема веток разработки и Production

**Обновлено:** 2026-12-04 (актуализация refs и переходных PR)  
**Репозиторий:** `omaraandrey-dev/florial`

## Постоянные ветки

### `develop` — единая ветка развития сайта
Вся разработка Florial ведётся последовательно в одной постоянной ветке: SSR, магазин, растения, поливочное оборудование, услуги, блог, SEO, Manager, checkout, интеграции и технические улучшения.

Обычные отдельные ветки `feature/*`, `fix/*`, `docs/*` для новых задач не создавать. Перед началом задачи проверить HEAD `develop`, открытые изменения и рабочее дерево. Не перезаписывать незавершённую работу.

### `main` — Production
`main` содержит только принятые и проверенные изменения. Cloudflare Pages Production публикуется из `main`.

## Релизный поток

1. Разработка и интеграция изменений выполняются в `develop`.
2. Перед релизом выполняются type-check, lint, tests, build, применимые Studio/D1 проверки, Preview deployment и raw HTTP/functional smoke.
3. Создаётся один PR `develop → main` с перечнем изменений и доказательствами exact-SHA.
4. Merge выполняется после review и согласования владельца.
5. Проверяются Production deployment, точный commit SHA и необходимые Production smoke tests.
6. `develop` синхронизируется с новым `main` без force-push и потери новых коммитов.

Незавершённый код не переносить в Production ради упрощения ветвления. Не выполнять force-push в `main` или `develop`.

## Переход от прежней модели

- Уже существующие task-specific PR/ветки являются переходными исключениями только пока они открыты. PR #543 объединён 25.11.2026 (merge commit `7465914b61f859768b073d1f678f9d22161e9ba6`) и больше не является исключением.
- До закрытия текущих переходных PR не создавать новые независимые рабочие ветки.
- Старые ветки не удалять массово, не сравнивать и не восстанавливать без прямого запроса владельца.
- После завершения текущих PR вся новая разработка ведётся только в `develop`; релиз — через PR в `main`.

## Устаревший временный PR — закрыт

- Общие документы редактируются последовательно, одним потоком, с проверкой полного diff.
- PR #409 закрыт владельцем 2026-11-28. Считать его временной/устаревшей веткой, не использовать его diff, Preview или commits как актуальную основу.
- Ограничение на редактирование общих документов из-за PR #409 снято. Продолжать обычную последовательную работу с актуальными документами на `develop`.
- Уникальные инструкции, SSR roadmap и task-specific audits можно обновлять отдельно, не затрагивая перечисленные файлы.
- Не выполнять cherry-pick/merge из временной ветки PR #409. Исторические записи в аудитах сохраняются как история и не задают текущий workflow.

## Состояние на 2026-11-25

- `main` HEAD после PR #546: `1b18d7ae7db06f8d656d539b28037889f99d8d94`.
- PR #546 — SSR `/contacts` — squash-merged; Cloudflare Pages Production deployment `b91055ec-3e33-4a7e-aa3c-8024c02b30fc` завершился успешно с точного merge SHA.
- `develop` синхронизирована с Production `main` merge-коммитом `30499dabd413590ceb3e975f1be760a37a6ea32a` без force-push; tree совпадает с main.
- Production raw HTML smoke `/contacts` завершён: BG/RU/EN — 3/3 HTTP 200; SSR content, localized cards, opening hours, GardenStore JSON-LD и canonical подтверждены.
- PR #409 закрыт, не объединён; ветка и исторический diff не используются в текущей работе.


## Состояние после reconciliation — 2026-12-01

- Production `main`: `77d1789da91887a7b6329692041d0f08fae6d1af`.
- Development `develop`: merge commit `1ad090806b36aface4b61e118d5ea1e8d96273a4`; parents: prior develop `63793bf90841cad525bcab9192f63caa6c1b7e0e` and main `77d1789da91887a7b6329692041d0f08fae6d1af`.
- At synchronization, GitHub compare reported 25 ahead / 0 behind; `main` is an ancestor of `develop`.
- Recovery branch: `backup/develop-pre-reconciliation-2026-12-01` at the original develop SHA.
- Exact-head GitHub Actions run `46627787867` passed: 625/625 tests, application/Pages type-check, lint, website build, route manifest, read-only migration dry-run, Studio type-check/build.
- Cloudflare Pages Preview deployment `8e16aa86-b085-47ad-b205-6471876cb35c` succeeded from the exact merge SHA. Production branch remains `main`; Preview includes `develop`.
- PR #575 is merged; superseded PR #572 is closed without merge. The static navigation regression test is retained in `develop`.
- No force-push, reset, rebase or history rewrite was used. Production `main` was not changed by reconciliation.
- Branch-protection settings are **NOT CONFIRMED**: the connected GitHub integration received 403 for branch-protection reads; repository rulesets query returned an empty list. An authorized administrator must verify required protections/checks in GitHub Settings.

# Florial — единая схема веток разработки и Production

**Обновлено:** 2026-11-25 (после PR #546)  
**Репозиторий:** `omaraandrey-dev/florial`

## Постоянные ветки

### `develop` — единая ветка развития сайта
Вся разработка Florial ведётся последовательно в одной постоянной ветке: SSR, магазин, растения, поливочное оборудование, услуги, блог, SEO, Manager, checkout, интеграции и технические улучшения.

Обычные отдельные ветки `feature/*`, `fix/*`, `docs/*` для новых задач не создавать. Перед началом задачи проверить HEAD `develop`, открытые изменения и рабочее дерево. Не перезаписывать незавершённую работу.

### `main` — Production
`main` содержит только принятые и проверенные изменения. Cloudflare Pages Production публикуется из `main`.

## Релизный поток

1. Разработка и интеграция изменений выполняются в `develop`.
2. Перед релизом выполняются type-check, lint, tests, build, применимые Studio/D1 проверки, Preview deployment и raw HTTP/functional smoke.
3. Создаётся один PR `develop → main` с перечнем изменений и доказательствами exact-SHA.
4. Merge выполняется после review и согласования владельца.
5. Проверяются Production deployment, точный commit SHA и необходимые Production smoke tests.
6. `develop` синхронизируется с новым `main` без force-push и потери новых коммитов.

Незавершённый код не переносить в Production ради упрощения ветвления. Не выполнять force-push в `main` или `develop`.

## Переход от прежней модели

- Уже существующие task-specific PR/ветки являются переходными исключениями только пока они открыты. PR #543 объединён 25.11.2026 (merge commit `7465914b61f859768b073d1f678f9d22161e9ba6`) и больше не является исключением.
- До закрытия текущих переходных PR не создавать новые независимые рабочие ветки.
- Старые ветки не удалять массово, не сравнивать и не восстанавливать без прямого запроса владельца.
- После завершения текущих PR вся новая разработка ведётся только в `develop`; релиз — через PR в `main`.

## Устаревший временный PR — закрыт

- Общие документы редактируются последовательно, одним потоком, с проверкой полного diff.
- PR #409 закрыт владельцем 2026-11-28. Считать его временной/устаревшей веткой, не использовать его diff, Preview или commits как актуальную основу.
- Ограничение на редактирование общих документов из-за PR #409 снято. Продолжать обычную последовательную работу с актуальными документами на `develop`.
- Уникальные инструкции, SSR roadmap и task-specific audits можно обновлять отдельно, не затрагивая перечисленные файлы.
- Не выполнять cherry-pick/merge из временной ветки PR #409. Исторические записи в аудитах сохраняются как история и не задают текущий workflow.

## Состояние на 2026-11-25

- `main` HEAD после PR #546: `1b18d7ae7db06f8d656d539b28037889f99d8d94`.
- PR #546 — SSR `/contacts` — squash-merged; Cloudflare Pages Production deployment `b91055ec-3e33-4a7e-aa3c-8024c02b30fc` завершился успешно с точного merge SHA.
- `develop` синхронизирована с Production `main` merge-коммитом `30499dabd413590ceb3e975f1be760a37a6ea32a` без force-push; tree совпадает с main.
- Production raw HTML smoke `/contacts` завершён: BG/RU/EN — 3/3 HTTP 200; SSR content, localized cards, opening hours, GardenStore JSON-LD и canonical подтверждены.
- PR #409 закрыт, не объединён; ветка и исторический diff не используются в текущей работе.

 
## Документационные коммиты и шум CI (2026-12-03)

- Связанные изменения Changelog, roadmap, Open Questions и операционных инструкций собирать в один пакет и фиксировать одним коммитом на завершённую задачу/сеанс.
- Не создавать отдельный коммит на каждое дополнение одной и той же записи и не дублировать заголовки текущего события в последовательных коммитах.
- Для документационного интеграционного PR использовать Squash Merge, чтобы в main попадала одна итоговая запись.
- Не переписывать существующую историю develop и не применять force-push ради удаления прежнего шума. Исторические коммиты сохраняются; правило действует на новые изменения.
- GitHub Actions используют commit-aware gate: docs-only обновление не запускает повторную тяжёлую проверку, если последний релевантный кодовый commit уже проверялся в этом PR. При отсутствии доказательства предыдущей проверки gate запускает CI.
- Cloudflare Pages build watch paths уже исключают обычную документацию; не менять их без нового подтверждённого случая ненужной Preview-сборки.
