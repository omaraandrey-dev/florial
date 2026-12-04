import { useEffect, useMemo, useState } from 'react'
import { managerApi } from '../lib/managerApi'
import { getSanityImageProps } from '../lib/sanityImage'
import type { PlantCategory } from './plantCategories'

type IntakeImage = { path: string; url?: string; assetId?: string; name: string; size: number; type: string }
type PreviewImage = { name: string; url: string }
type Variant = Record<string, unknown>
type DiagnosticReport = { title: string; status: 'success' | 'error'; summary: string; steps: Array<Record<string, unknown>>; changes?: Array<{ label: string; value: string }>; technical?: string }
const diagnosticStageNames: Record<string, string> = {
  request_validated: 'Проверка исходных данных', request_validation: 'Проверка запроса', manager_auth: 'Проверка доступа',
  vision_json_repair: 'Подготовка ответа анализа изображения', vision_image_1: 'Анализ фотографии', image_analysis: 'Анализ фотографий',
  common_name_candidates: 'Поиск вариантов ботанического названия', generate_common_name_candidates: 'Поиск вариантов ботанического названия',
  gbif_taxonomy: 'Проверка таксономии в GBIF', care_generation: 'Подготовка характеристик растения',
  text_generation: 'Создание описаний и SEO', generate_text: 'Создание описаний и SEO', parse_text_result: 'Проверка ответа ИИ',
  save_submission: 'Сохранение результата', draft_saved: 'Сохранение AI-черновика', completed: 'Завершение проверки',
  workflow_error: 'Ответ фоновой задачи', ai_error: 'Ошибка искусственного интеллекта',
}
const diagnosticFieldNames: Record<string, string> = {
  model: 'Модель ИИ', selectedTaxon: 'Определённый таксон', detail: 'Подробности этапа', httpStatus: 'HTTP-код ответа',
  name: 'Тип ошибки', responseParsed: 'Ответ модели распознан', plantNameProvided: 'Название растения указано',
  scientificNameProvided: 'Латинское название указано', selectedImageCount: 'Выбрано фотографий', imageCountSentToAI: 'Фотографий передано ИИ',
  imageCountAnalysed: 'Фотографий проанализировано', candidateCount: 'Найдено кандидатов', commonNameCandidateCount: 'Кандидатов по названию',
  acceptedCommonNameCandidateCount: 'Принято кандидатов по названию', sellerAccepted: 'Название продавца принято GBIF',
  visualAccepted: 'Кандидат по фотографии принят GBIF', visualSuggestedScientificName: 'Название, предложенное по фотографии',
  generatedCareFieldCount: 'Подготовлено характеристик', careGuideGenerated: 'Руководство по уходу создано', careSource: 'Источник определения растения',
  generatedName: 'Сформированное название', scientificNameCandidateCount: 'Предложено латинских названий',
  generatedAltCount: 'Создано ALT-текстов', generatedTranslationLanguages: 'Подготовлены языки', careFieldCount: 'Полей ухода подготовлено',
  changedFields: 'Изменённые поля черновика', savedTo: 'Место сохранения результата', diagnosticId: 'Идентификатор диагностики',
  stageLabel: 'Этап обработки', code: 'Код ошибки', imageNumber: 'Номер фотографии', reason: 'Причина', confidence: 'Уверенность',
  rank: 'Таксономический ранг', matchType: 'Тип совпадения', url: 'Ссылка на запись GBIF',
}
const diagnosticFieldName = (key: string) => diagnosticFieldNames[key] || key.replace(/([A-Z])/g, ' $1').replace(/_/g, ' ').replace(/^./, (value) => value.toLocaleUpperCase('ru'))
const diagnosticText = (value: unknown): string => value == null ? '—' : typeof value === 'boolean' ? (value ? 'Да' : 'Нет') : Array.isArray(value) ? value.map((item) => String(item)).join(', ') : typeof value === 'object' ? JSON.stringify(value, null, 2) : String(value)

type Submission = {
  id: string
  title: string
  sku: string | null
  payload: Record<string, unknown>
  status: string
  created_at: string
  updated_at: string
}

type Draft = {
  name: string
  slug: string
  scientificName: string
  productType: string
  categoryId: string
  sku: string
  shortDescription: string
  description: string
  variantName: string
  heightCm: string
  containerVolumeL: string
  priceEUR: string
  stockStatus: string
  stockQuantity: string
  mainImageIndex: number
  imageAlts: string[]
  imageAltsEn: string[]
  imageAltsRu: string[]
  plantCare: { light: string; waterNeeds: string; minWinterTempC: string; blackSeaCoast: string; adultHeightCm: string; foliageType: string; floweringSeason: string[]; plantingSeason: string[] }
  careGuide: string
  isFeatured: boolean
  nameEn: string
  shortDescriptionEn: string
  descriptionEn: string
  nameRu: string
  shortDescriptionRu: string
  descriptionRu: string
  seoTitle: string
  seoDescription: string
  seoTitleEn: string
  seoDescriptionEn: string
  seoTitleRu: string
  seoDescriptionRu: string
}

type Props = {
  submission: Submission
  categories: PlantCategory[]
  images: PreviewImage[]
  imagesLoading: boolean
  accessToken: string
  onSaved: (images?: IntakeImage[]) => Promise<void>
  onPublished: () => Promise<void>
  publishError?: string | null
  canPublish: boolean
  canEdit: boolean
  reviewMode?: boolean
}

const productTypes = [
  ['plant', 'Растение'],
  ['tree', 'Дърво'],
  ['shrub', 'Храст'],
  ['flower', 'Цвете'],
  ['perennial', 'Многогодишно растение'],
  ['indoor', 'Стайно растение'],
  ['citrus', 'Цитрус'],
  ['palm', 'Палма'],
  ['conifer', 'Иглолистно растение'],
  ['fruit', 'Плодово растение'],
  ['succulent', 'Сукулент'],
  ['climber', 'Катерливо растение'],
  ['ornamentalGrass', 'Декоративна трева'],
  ['groundcover', 'Почвопокривно растение'],
  ['bulb', 'Луковично растение'],
  ['herb', 'Билка'],
  ['aquatic', 'Водно растение'],
  ['other', 'Друг вид растение'],
] as const

const inputClass = 'mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-3 text-base text-stone-800 outline-none transition focus:border-lime-700 focus:ring-2 focus:ring-lime-100'
const labelClass = 'block text-sm font-semibold text-stone-700'

function slugify(value: string) {
  const transliteration: Record<string, string> = {
    а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ж: 'zh', з: 'z', и: 'i', й: 'y',
    к: 'k', л: 'l', м: 'm', н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u',
    ф: 'f', х: 'h', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'sht', ъ: 'a', ь: 'y', ю: 'yu', я: 'ya',
  }
  return value.toLocaleLowerCase('bg-BG')
    .split('')
    .map((character) => transliteration[character] ?? character)
    .join('')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96)
}

function numberText(value: unknown) {
  return typeof value === 'number' && Number.isFinite(value) ? String(value) : ''
}

function makeDraft(submission: Submission): Draft {
  const payload = submission.payload
  const saved = payload.publication && typeof payload.publication === 'object'
    ? payload.publication as Record<string, unknown>
    : payload.aiDraft && typeof payload.aiDraft === 'object' ? payload.aiDraft as Record<string, unknown> : {}
  const originalVariant = (payload.saleVariants as Variant[] | undefined)?.[0] || {}
  const savedVariant = (saved.saleVariants as Variant[] | undefined)?.[0] || {}
  const name = String(saved.name ?? payload.name ?? submission.title ?? '')
  const images = (payload.images as IntakeImage[] | undefined) || []
  const savedAlts = Array.isArray(saved.imageAlts) ? saved.imageAlts as string[] : []
  const savedAltsEn = Array.isArray(saved.imageAltsEn) ? saved.imageAltsEn as string[] : []
  const savedAltsRu = Array.isArray(saved.imageAltsRu) ? saved.imageAltsRu as string[] : []
  const savedPlantCare = saved.plantCare && typeof saved.plantCare === 'object' ? saved.plantCare as Record<string, unknown> : {}
  // Botanical research remains separate until the owner explicitly accepts a suggestion.
  const plantCare = savedPlantCare
  const translations = saved.translations && typeof saved.translations === 'object'
    ? saved.translations as Record<string, Record<string, unknown>>
    : {}
  const en = translations.en || {}
  const ru = translations.ru || {}
  const seo = saved.seo && typeof saved.seo === 'object' ? saved.seo as Record<string, unknown> : {}
  const seoEn = en.seo && typeof en.seo === 'object' ? en.seo as Record<string, unknown> : {}
  const seoRu = ru.seo && typeof ru.seo === 'object' ? ru.seo as Record<string, unknown> : {}
  const stockStatus = String(savedVariant.stockStatus ?? originalVariant.stockStatus ?? 'onRequest')
  return {
    name,
    slug: String(saved.slug || slugify(name)),
    scientificName: String(saved.scientificName ?? payload.latinName ?? ''),
    productType: String(saved.productType ?? payload.productType ?? ''),
    categoryId: String(saved.categoryId ?? payload.categoryId ?? ''),
    sku: String(saved.sku ?? submission.sku ?? ''),
    shortDescription: String(saved.shortDescription ?? ''),
    description: String(saved.description ?? payload.description ?? ''),
    variantName: String(savedVariant.name ?? originalVariant.name ?? ''),
    heightCm: numberText(savedVariant.saleHeightCm ?? originalVariant.saleHeightCm),
    containerVolumeL: numberText(savedVariant.containerVolumeL ?? originalVariant.containerVolumeL),
    priceEUR: numberText(savedVariant.priceEUR ?? originalVariant.priceEUR),
    stockStatus: stockStatus === 'preorder' ? 'onRequest' : stockStatus,
    stockQuantity: numberText(savedVariant.stockQuantity ?? originalVariant.stockQuantity ?? 1),
    mainImageIndex: Number.isInteger(saved.mainImageIndex) ? Number(saved.mainImageIndex) : 0,
    imageAlts: images.map((_, index) => String(savedAlts[index] || name + ' — снимка ' + (index + 1))),
    imageAltsEn: images.map((_, index) => String(savedAltsEn[index] || name + ' — plant photo ' + (index + 1))),
    imageAltsRu: images.map((_, index) => String(savedAltsRu[index] || name + ' — фотография растения ' + (index + 1))),
    plantCare: { light: String(plantCare.light || ''), waterNeeds: String(plantCare.waterNeeds || ''), minWinterTempC: numberText(plantCare.minWinterTempC), blackSeaCoast: String(plantCare.blackSeaCoast || 'needsVerification'), adultHeightCm: numberText(plantCare.adultHeightCm), foliageType: String(plantCare.foliageType || ''), floweringSeason: Array.isArray(plantCare.floweringSeason) ? plantCare.floweringSeason as string[] : [], plantingSeason: Array.isArray(plantCare.plantingSeason) ? plantCare.plantingSeason as string[] : [] },
    careGuide: String(saved.careGuide || ''),
    isFeatured: saved.isFeatured === true,
    nameEn: String(en.name || ''),
    shortDescriptionEn: String(en.shortDescription || ''),
    descriptionEn: String(en.description || ''),
    nameRu: String(ru.name || ''),
    shortDescriptionRu: String(ru.shortDescription || ''),
    descriptionRu: String(ru.description || ''),
    seoTitle: String(seo.title || ''),
    seoDescription: String(seo.description || ''),
    seoTitleEn: String(seoEn.title || ''),
    seoDescriptionEn: String(seoEn.description || ''),
    seoTitleRu: String(seoRu.title || ''),
    seoDescriptionRu: String(seoRu.description || ''),
  }
}

function toPublication(draft: Draft, categories: PlantCategory[] = []) {
  const numeric = (value: string) => value.trim() === '' ? null : Number(value)
  const translations: Record<string, Record<string, unknown>> = {
    bg: {
      name: draft.name.trim(),
      shortDescription: draft.shortDescription.trim(),
      description: draft.description.trim(),
    },
  }
  if (draft.nameEn.trim() || draft.shortDescriptionEn.trim() || draft.descriptionEn.trim() || draft.seoTitleEn.trim() || draft.seoDescriptionEn.trim()) {
    translations.en = {
      name: draft.nameEn.trim(),
      shortDescription: draft.shortDescriptionEn.trim(),
      description: draft.descriptionEn.trim(),
      seo: { title: draft.seoTitleEn.trim(), description: draft.seoDescriptionEn.trim() },
    }
  }
  if (draft.nameRu.trim() || draft.shortDescriptionRu.trim() || draft.descriptionRu.trim() || draft.seoTitleRu.trim() || draft.seoDescriptionRu.trim()) {
    translations.ru = {
      name: draft.nameRu.trim(),
      shortDescription: draft.shortDescriptionRu.trim(),
      description: draft.descriptionRu.trim(),
      seo: { title: draft.seoTitleRu.trim(), description: draft.seoDescriptionRu.trim() },
    }
  }
  translations.bg.seo = { title: draft.seoTitle.trim(), description: draft.seoDescription.trim() }
  return {
    name: draft.name.trim(),
    slug: draft.slug.trim(),
    scientificName: draft.scientificName.trim(),
    productType: draft.productType,
    categoryId: draft.categoryId,
    categoryName: categories.find((category) => category._id === draft.categoryId)?.name || '',
    sku: draft.sku.trim(),
    shortDescription: draft.shortDescription.trim(),
    description: draft.description.trim(),
    mainImageIndex: draft.mainImageIndex,
    imageAlts: draft.imageAlts.map((alt) => alt.trim()),
    imageAltsEn: draft.imageAltsEn.map((alt) => alt.trim()),
    imageAltsRu: draft.imageAltsRu.map((alt) => alt.trim()),
    plantCare: { light: draft.plantCare.light || null, waterNeeds: draft.plantCare.waterNeeds || null, minWinterTempC: draft.plantCare.minWinterTempC.trim() ? Number(draft.plantCare.minWinterTempC) : null, blackSeaCoast: draft.plantCare.blackSeaCoast || 'needsVerification', adultHeightCm: draft.plantCare.adultHeightCm.trim() ? Number(draft.plantCare.adultHeightCm) : null, foliageType: draft.plantCare.foliageType || null, floweringSeason: draft.plantCare.floweringSeason, plantingSeason: draft.plantCare.plantingSeason },
    careGuide: draft.careGuide.trim(),
    saleVariants: [{
      name: draft.variantName.trim(),
      saleHeightCm: numeric(draft.heightCm),
      containerVolumeL: numeric(draft.containerVolumeL),
      priceEUR: numeric(draft.priceEUR),
      stockStatus: draft.stockStatus,
      stockQuantity: numeric(draft.stockQuantity),
    }],
    translations,
    isFeatured: draft.isFeatured,
    seo: { title: draft.seoTitle.trim(), description: draft.seoDescription.trim() },
  }
}

export default function PlantPublicationEditor({
  submission, categories, images, imagesLoading, accessToken, onSaved, onPublished, publishError, canPublish, canEdit, reviewMode = false,
}: Props) {
  const [draft, setDraft] = useState<Draft>(() => makeDraft(submission))
  const [savedFingerprint, setSavedFingerprint] = useState('')
  const [slugTouched, setSlugTouched] = useState(false)
  const [saving, setSaving] = useState(false)
  const [publishing, setPublishing] = useState(false)
  const [enriching, setEnriching] = useState(false)
  const [suggestingNames, setSuggestingNames] = useState(false)
  const [botanicalNameSuggestions, setBotanicalNameSuggestions] = useState<Array<Record<string, unknown>>>([])
  const [careResearching, setCareResearching] = useState(false)
  const [careSuggestionDecisions, setCareSuggestionDecisions] = useState<Record<string, 'accepted' | 'rejected'>>({})
  const hasPublication = Boolean(submission.payload.publication)
  const plantCareResearch = submission.payload.plantCareResearch && typeof submission.payload.plantCareResearch === 'object' ? submission.payload.plantCareResearch as Record<string, unknown> : null
  const researchCareValues = plantCareResearch?.plantCare && typeof plantCareResearch.plantCare === 'object' ? plantCareResearch.plantCare as Record<string, unknown> : null
  const [updatingImages, setUpdatingImages] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [diagnosticReport, setDiagnosticReport] = useState<DiagnosticReport | null>(null)

  useEffect(() => {
    const next = makeDraft(submission)
    setDraft(next)
    setBotanicalNameSuggestions([])
    setCareSuggestionDecisions({})
    const hasSaved = !!(submission.payload.publication && typeof submission.payload.publication === 'object')
    setSavedFingerprint(hasSaved ? JSON.stringify(toPublication(next, categories)) : '')
    setSlugTouched(!!(submission.payload.publication as Record<string, unknown> | undefined)?.slug)
    setError('')
    setNotice('')
  }, [submission.id, submission.updated_at, categories])

  const imageFiles = (Array.isArray(submission.payload.reviewImages) ? submission.payload.reviewImages : submission.payload.images) as IntakeImage[] | undefined || []
  const imageCountMatches = images.length === imageFiles.length
  const hasAiDraft = !!(submission.payload.aiDraft && typeof submission.payload.aiDraft === 'object')
  const savedAiDraft = submission.payload.aiDraft && typeof submission.payload.aiDraft === 'object'
    ? submission.payload.aiDraft as Record<string, unknown>
    : null
  const savedScientificNameCandidates = Array.isArray(savedAiDraft?.scientificNameCandidates)
    ? (savedAiDraft.scientificNameCandidates as Array<Record<string, unknown>>).filter((candidate) => typeof candidate.scientificName === 'string' && candidate.scientificName.trim())
    : []
  const scientificNameCandidates = botanicalNameSuggestions.length > 0 ? botanicalNameSuggestions : savedScientificNameCandidates
  const currentPublication = useMemo(() => toPublication(draft, categories), [draft, categories])
  const currentFingerprint = JSON.stringify(currentPublication)
  const isSaved = savedFingerprint !== '' && savedFingerprint === currentFingerprint
  const categoryGroups = useMemo(() => {
    const groups = new Map<string, PlantCategory[]>()
    for (const category of categories) {
      const group = category.parent?.name || 'Основни категории'
      groups.set(group, [...(groups.get(group) || []), category])
    }
    return Array.from(groups.entries())
  }, [categories])

  const update = <K extends keyof Draft>(key: K, value: Draft[K]) => {
    setDraft((current) => ({ ...current, [key]: value }))
  }

  const acceptCareSuggestion = (field: string, value: unknown) => {
    setDraft((current) => {
      const plantCare = { ...current.plantCare }
      switch (field) {
        case 'light': plantCare.light = String(value); break
        case 'waterNeeds': plantCare.waterNeeds = String(value); break
        case 'minWinterTempC': plantCare.minWinterTempC = numberText(value); break
        case 'adultHeightCm': plantCare.adultHeightCm = numberText(value); break
        case 'foliageType': plantCare.foliageType = String(value); break
        case 'floweringSeason': plantCare.floweringSeason = Array.isArray(value) ? value.map(String) : []; break
        case 'plantingSeason': plantCare.plantingSeason = Array.isArray(value) ? value.map(String) : []; break
      }
      return { ...current, plantCare }
    })
    setCareSuggestionDecisions((current) => ({ ...current, [field]: 'accepted' }))
    setNotice('Предложението е прието в редактираната карта. Проверете стойността и запазете финалната версия.')
  }

  const rejectCareSuggestion = (field: string) => {
    setCareSuggestionDecisions((current) => ({ ...current, [field]: 'rejected' }))
  }

  const validate = (requireImages = false) => {
    if (draft.name.trim().length < 2) return 'Въведете име на растението.'
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(draft.slug.trim())) return 'URL адресът трябва да съдържа малки латински букви и тирета.'
    if (!draft.productType) return 'Изберете тип на растението.'
    if (!draft.categoryId || !categories.some((category) => category._id === draft.categoryId)) return 'Изберете валидна категория от Sanity.'
    if (draft.variantName.trim().length < 2) return 'Въведете име на търговския вариант.'
    if (draft.heightCm && (!Number.isFinite(Number(draft.heightCm)) || Number(draft.heightCm) < 0)) return 'Проверете височината.'
    if (draft.containerVolumeL && (!Number.isFinite(Number(draft.containerVolumeL)) || Number(draft.containerVolumeL) <= 0)) return 'Обемът на контейнера трябва да е положително число.'
    if (draft.priceEUR && (!Number.isFinite(Number(draft.priceEUR)) || Number(draft.priceEUR) <= 0)) return 'Цената трябва да е по-голяма от 0 EUR.'
    if (draft.stockQuantity && (!Number.isInteger(Number(draft.stockQuantity)) || Number(draft.stockQuantity) < 0)) return 'Количеството трябва да е цяло число от 0 нагоре.'
    if (draft.stockStatus === 'inStock' && (!draft.priceEUR || Number(draft.priceEUR) <= 0)) return 'За налично растение въведете цена или изберете „По заявка“.'
    if (draft.stockStatus === 'inStock' && Number(draft.stockQuantity || 0) < 1) return 'При статус „В наличност“ количеството трябва да е поне 1.'
    if (imageFiles.length > 10) return 'Една продуктова карта може да съдържа максимум 10 снимки.'
    if (imageFiles.some((image) => !['image/jpeg', 'image/png', 'image/webp'].includes(image.type))) return 'За публикуване използвайте JPG, PNG или WebP. HEIC снимките първо трябва да бъдат преобразувани в JPG.'
    if (requireImages && imageFiles.length === 0) return 'За публикуване е необходима поне една снимка.'
    if (!imageCountMatches || imagesLoading) return 'Преди запазване всички избрани снимки трябва да са достъпни за преглед.'
    if (imageFiles.length > 0 && (draft.mainImageIndex < 0 || draft.mainImageIndex >= imageFiles.length)) return 'Изберете основна снимка.'
    return ''
  }

  const researchPlantCare = async () => {
    if (!hasAiDraft || hasPublication || imageFiles.length === 0 || imagesLoading) return
    setCareResearching(true); setError(''); setNotice(''); setDiagnosticReport(null)
    const reviewInput = { name: draft.name.trim(), scientificName: draft.scientificName.trim() }
    let hasDetailedReport = false
    try {
      const response = await fetch('/api/manager/enrich-plant-care', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + accessToken },
        body: JSON.stringify({ submissionId: submission.id, reviewInput }),
      })
      const result = await response.json().catch(() => ({})) as Record<string, unknown>
      if (!response.ok || typeof result.workflowId !== 'string') {
        const steps = Array.isArray(result.diagnostics) ? result.diagnostics as Array<Record<string, unknown>> : []
        hasDetailedReport = true
        setDiagnosticReport({ title: 'Ботаническая проверка', status: 'error', summary: String(result.error || 'Не удалось запустить проверку.'), steps, technical: diagnosticText(result.detail) })
        throw new Error(String(result.error || 'Не удалось запустить фоновую проверку.'))
      }
      const workflowId = result.workflowId
      for (let attempt = 0; attempt < 180; attempt += 1) {
        await new Promise((resolve) => setTimeout(resolve, 1500))
        const statusUrl = '/api/manager/enrich-plant-care?submissionId=' + encodeURIComponent(submission.id) + '&workflowId=' + encodeURIComponent(workflowId)
        const statusResponse = await fetch(statusUrl, { headers: { Authorization: 'Bearer ' + accessToken } })
        const statusBody = await statusResponse.json().catch(() => ({})) as Record<string, unknown>
        if (!statusResponse.ok) throw new Error(String(statusBody.error || 'Не удалось получить состояние проверки.'))
        const workflow = statusBody.status && typeof statusBody.status === 'object' ? statusBody.status as Record<string, unknown> : {}
        const state = String(workflow.status || '')
        if (state === 'complete' || state === 'completed') {
          const workflowOutput = workflow.output && typeof workflow.output === 'object' ? workflow.output as Record<string, unknown> : {}
          const careDraft = (workflowOutput.careDraft && typeof workflowOutput.careDraft === 'object' ? workflowOutput.careDraft : statusBody.careDraft) as Record<string, unknown> || {}
          const identity = careDraft.identity && typeof careDraft.identity === 'object' ? careDraft.identity as Record<string, unknown> : {}
          const plantCare = careDraft.plantCare && typeof careDraft.plantCare === 'object' ? careDraft.plantCare as Record<string, unknown> : {}
          const diagnosticSteps = Array.isArray(workflowOutput.diagnostics) ? workflowOutput.diagnostics : statusBody.diagnostics
          const steps = Array.isArray(diagnosticSteps) ? diagnosticSteps as Array<Record<string, unknown>> : []
          const careLabels: Record<string, string> = {
            light: 'Освещённость', waterNeeds: 'Потребность в воде', minWinterTempC: 'Минимальная зимняя температура',
            adultHeightCm: 'Взрослая высота', foliageType: 'Тип листвы', floweringSeason: 'Период цветения',
            plantingSeason: 'Период посадки', blackSeaCoast: 'Пригодность для Черноморского побережья',
          }
          const changes = Object.entries(plantCare)
            .filter(([, value]) => value != null && value !== '' && !(Array.isArray(value) && value.length === 0))
            .map(([key, value]) => ({ label: careLabels[key] || key, value: diagnosticText(value) }))
          const addIdentityDetail = (key: string, label: string) => {
            const value = identity[key]
            if (value != null && value !== '' && !(Array.isArray(value) && value.length === 0)) changes.unshift({ label, value: diagnosticText(value) })
          }
          addIdentityDetail('canonicalName', 'Таксон, выбранный для характеристик')
          addIdentityDetail('submittedName', 'Латинское название из заявки')
          addIdentityDetail('suggestedScientificName', 'Предложенное латинское название')
          addIdentityDetail('status', 'Результат сопоставления названия и фотографии')
          addIdentityDetail('photoAssessment', 'Оценка соответствия фотографии')
          addIdentityDetail('sellerGbif', 'Результат проверки названия продавца в GBIF')
          addIdentityDetail('visualGbif', 'Результат проверки кандидата по фотографии в GBIF')
          addIdentityDetail('visualCandidates', 'Кандидаты, распознанные по фотографии')
          addIdentityDetail('nameCandidates', 'Кандидаты, предложенные по названию')
          addIdentityDetail('visualResults', 'Результаты анализа фотографии')
          addIdentityDetail('visualSuggestedScientificName', 'Основное название по фотографии')
          addIdentityDetail('rank', 'Таксономический ранг')
          addIdentityDetail('confidence', 'Уверенность сопоставления GBIF')
          addIdentityDetail('matchType', 'Тип совпадения GBIF')
          addIdentityDetail('careSource', 'Источник для подготовки характеристик')
          addIdentityDetail('careIsProvisional', 'Определение предварительное')
          addIdentityDetail('imageCountAnalysed', 'Проанализировано фотографий')
          if (careDraft.careGuide) changes.push({ label: 'Предложенное руководство по уходу', value: diagnosticText(careDraft.careGuide) })
          if (careDraft.confidence) changes.push({ label: 'Уверенность ИИ по каждой характеристике', value: diagnosticText(careDraft.confidence) })
          if (careDraft.careDataNotice) changes.push({ label: 'Важное ограничение результата', value: diagnosticText(careDraft.careDataNotice) })
          hasDetailedReport = true
          setDiagnosticReport({
            title: 'Результат ботанической проверки',
            status: 'success',
            summary: 'Проверка завершена. Ниже показаны таксономические совпадения, кандидаты по фотографии и названию, предложенные характеристики и уровень уверенности. Это рекомендации ИИ; перед публикацией их необходимо проверить.',
            steps: [...steps, { stage: 'completed', ok: true }],
            changes,
            technical: diagnosticText(careDraft),
          })
          await onSaved()
          return
        }
        if (state === 'errored' || state === 'failed' || state === 'terminated') {
          const detail = workflow.error
          const parseErrorEnvelope = (value: unknown): Record<string, unknown> => {
            if (value && typeof value === 'object') return value as Record<string, unknown>
            if (typeof value === 'string') {
              try { const parsed = JSON.parse(value); return parsed && typeof parsed === 'object' ? parsed as Record<string, unknown> : { message: value } }
              catch { return { message: value } }
            }
            return { message: 'Сервер не вернул подробное описание ошибки.' }
          }
          let parsed = parseErrorEnvelope(detail)
          if (typeof parsed.message === 'string') {
            const nested = parseErrorEnvelope(parsed.message)
            if (nested.response || nested.diagnostics || nested.httpStatus) parsed = { ...parsed, ...nested, workflowErrorName: parsed.name }
          }
          const responseBody = parsed.response && typeof parsed.response === 'object' ? parsed.response as Record<string, unknown> : parsed
          const rawSteps = Array.isArray(responseBody.diagnostics) ? responseBody.diagnostics as Array<Record<string, unknown>> : []
          const steps = [
            ...(parsed.httpStatus != null || parsed.workflowErrorName || parsed.name
              ? [{ stage: 'workflow_error', ok: false, httpStatus: parsed.httpStatus, name: parsed.workflowErrorName || parsed.name }]
              : []),
            ...rawSteps,
          ]
          const technical = rawSteps.length
            ? rawSteps.map((step) => step.detail).filter((value) => value != null && value !== '').map(diagnosticText).join('\n')
            : diagnosticText(responseBody.detail || parsed.message || detail)
          const message = String(responseBody.error || parsed.error || parsed.message || 'Ботаническая проверка завершилась с ошибкой.')
          hasDetailedReport = true
          setDiagnosticReport({ title: 'Ботаническая проверка', status: 'error', summary: message, steps, technical })
          throw new Error('Проверка завершилась с ошибкой. Подробности находятся в диагностическом окне.')
        }
      }
      throw new Error('Проверка всё ещё выполняется. Обновите карточку позже; повторно запускать задачу не нужно.')
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err))
      if (!hasDetailedReport) setDiagnosticReport({ title: 'Ботаническая проверка', status: 'error', summary: err instanceof Error ? err.message : String(err), steps: [], technical: 'Подробный ответ сервера не получен.' })
    } finally { setCareResearching(false) }
  }

  const removeImage = async (index: number) => {
    const image = imageFiles[index]
    if (!image) return
    if (!window.confirm('Да премахна ли тази снимка от продуктовата карта? Оригиналният файл и първоначалната заявка на продавача ще останат запазени. AI-черновата и финалната карта ще бъдат обновени.')) return
    const nextImages = imageFiles.filter((_, imageIndex) => imageIndex !== index)
    const nextPayload = { ...submission.payload, reviewImages: nextImages, aiDraft: null, publication: null, plantCareResearch: null }
    setUpdatingImages(true); setError(''); setNotice('')
    try {
      const { data, error: updateError } = await managerApi.from('catalog_submissions')
        .update({ payload: nextPayload, updated_at: new Date().toISOString() })
        .eq('id', submission.id).eq('status', submission.status).eq('updated_at', submission.updated_at)
        .select('id').maybeSingle()
      if (updateError) throw updateError
      if (!data) throw new Error('Заявката е променена. Обновете екрана и опитайте отново.')
      setSavedFingerprint('')
      await onSaved(nextImages)
      setNotice(nextImages.length === 0
        ? 'Всички снимки са изключени от картата. ИИ може да подготви текстовете без снимки; за публикуване ще е необходима поне една снимка.'
        : 'Снимката е премахната от картата. Оригиналната заявка на продавача е запазена; подгответе AI-черновата отново.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не успяхме да премахнем снимката от продуктовата карта.')
    } finally { setUpdatingImages(false) }
  }

  const generateAiDraft = async () => {
    if (draft.name.trim().length < 2) { setError('Проверете името на растението преди подготовката с ИИ.'); return }
    if (!draft.categoryId || !categories.some((category) => category._id === draft.categoryId)) { setError('Изберете и проверете категорията преди подготовката с ИИ.'); return }
    if (draft.priceEUR.trim() && (!Number.isFinite(Number(draft.priceEUR)) || Number(draft.priceEUR) <= 0)) { setError('Проверете цената. Тя трябва да е положителна сума в EUR.'); return }
    if (draft.stockQuantity.trim() && (!Number.isInteger(Number(draft.stockQuantity)) || Number(draft.stockQuantity) < 0)) { setError('Проверете складовото количество.'); return }
    if (draft.stockStatus === 'inStock' && (!draft.priceEUR.trim() || Number(draft.priceEUR) <= 0 || Number(draft.stockQuantity || 0) < 1)) { setError('За налично растение въведете положителна цена и количество поне 1.'); return }
    if (draft.heightCm.trim() && (!Number.isFinite(Number(draft.heightCm)) || Number(draft.heightCm) < 0)) { setError('Проверете височината при продажба.'); return }
    if (draft.containerVolumeL.trim() && (!Number.isFinite(Number(draft.containerVolumeL)) || Number(draft.containerVolumeL) <= 0)) { setError('Проверете обема на контейнера.'); return }
    if (draft.variantName.trim().length < 2) { setError('Проверете името на варианта за продажба.'); return }
    setEnriching(true); setError(''); setNotice(''); setDiagnosticReport(null)
    try {
      const categoryName = categories.find((category) => category._id === draft.categoryId)?.name || ''
      const response = await fetch('/api/manager/enrich-plant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + accessToken },
        body: JSON.stringify({
          submissionId: submission.id,
          reviewInput: {
            name: draft.name.trim(),
            scientificName: draft.scientificName.trim(),
            productType: draft.productType,
            categoryId: draft.categoryId,
            categoryName,
            sku: draft.sku.trim(),
            description: draft.description.trim(),
            saleVariants: [{
              name: draft.variantName.trim(),
              saleHeightCm: draft.heightCm.trim() ? Number(draft.heightCm) : null,
              containerVolumeL: draft.containerVolumeL.trim() ? Number(draft.containerVolumeL) : null,
              priceEUR: draft.priceEUR.trim() ? Number(draft.priceEUR) : null,
              stockStatus: draft.stockStatus,
              stockQuantity: draft.stockQuantity.trim() ? Number(draft.stockQuantity) : null,
            }],
          },
        }),
      })
      const result = await response.json().catch(() => ({})) as {
        error?: string
        draft?: Record<string, unknown>
        diagnostics?: Array<Record<string, unknown>>
        diagnostic?: Record<string, unknown>
        requestId?: string
      }
      if (!response.ok || !result.draft) {
        const diagnostic = result.diagnostic || {}
        const steps = Object.keys(diagnostic).length ? [{ ...diagnostic, stage: diagnostic.stage || 'ai_error', ok: false }] : []
        setDiagnosticReport({ title: 'Подготовка карточки с ИИ', status: 'error', summary: result.error || 'Не удалось подготовить AI-черновик.', steps, technical: diagnosticText(diagnostic.technical || diagnostic.hint) })
        throw new Error(result.error || 'Не удалось подготовить AI-черновик. Подробности находятся в диагностическом окне.')
      }
      const generated = result.draft
      const changes = [
        { label: 'Название растения (BG)', value: diagnosticText(generated.name) },
        { label: 'Краткое и полное описание', value: 'Созданы' },
        { label: 'Переводы', value: 'BG, EN, RU' },
        { label: 'ALT-тексты фотографий', value: diagnosticText(Array.isArray(generated.imageAlts) ? generated.imageAlts.length : 0) },
        { label: 'SEO', value: generated.seo && typeof generated.seo === 'object' ? 'Подготовлены заглавие и описание' : 'Не возвращены' },
        { label: 'Ботанические свойства', value: generated.plantCare && typeof generated.plantCare === 'object' ? diagnosticText(Object.keys(generated.plantCare as Record<string, unknown>).length) + ' полей' : 'Не возвращены' },
        { label: 'Руководство по уходу', value: generated.careGuide ? 'Подготовлено' : 'Не подготовлено' },
      ]
      setDiagnosticReport({ title: 'Результат подготовки карточки с ИИ', status: 'success', summary: 'ИИ подготовил черновик и сохранил его в заявке. Коммерческие поля — цена, SKU, размер и количество — не генерировались и остались из данных продавца.', steps: Array.isArray(result.diagnostics) ? result.diagnostics : [], changes })
      setDraft(makeDraft({ ...submission, payload: { ...submission.payload, aiDraft: result.draft, publication: undefined } }))
      setSlugTouched(false); setSavedFingerprint('')
      setNotice('ИИ подготви текстовете, ALT описанията и предложените грижи. Проверете ботаническите данни и запазете финалната версия.')
      await onSaved()
    } catch (err) { setError(err instanceof Error ? err.message : 'Възникна грешка при AI подготовката.') }
    finally { setEnriching(false) }
  }

  const suggestBotanicalNames = async () => {
    setSuggestingNames(true); setError(''); setNotice('')
    try {
      const categoryName = categories.find((category) => category._id === draft.categoryId)?.name || ''
      const response = await fetch('/api/manager/enrich-plant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + accessToken },
        body: JSON.stringify({
          submissionId: submission.id,
          reviewInput: {
            name: draft.name.trim(),
            scientificName: draft.scientificName.trim(),
            productType: draft.productType,
            categoryId: draft.categoryId,
            categoryName,
            description: draft.description.trim(),
          },
        }),
      })
      const result = await response.json().catch(() => ({})) as { error?: string; draft?: Record<string, unknown> }
      if (!response.ok || !result.draft) throw new Error(result.error || 'Не успяхме да получим варианти за ботаническото име.')
      const candidates = Array.isArray(result.draft.scientificNameCandidates)
        ? result.draft.scientificNameCandidates as Array<Record<string, unknown>>
        : []
      setBotanicalNameSuggestions(candidates)
      setNotice(candidates.length
        ? 'ИИ предложи варианти. Изберете един, след което стартирайте ботаническата проверка на снимките и проверката в GBIF.'
        : 'ИИ не успя да предложи надеждно латинско име. Въведете го ръчно или уточнете името на растението.')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Не успяхме да предложим ботаническо име.')
    } finally { setSuggestingNames(false) }
  }

  const request = async (action: 'save' | 'publish') => {
    const validationError = validate(action === 'publish')
    if (validationError) { setError(validationError); return }
    setError('')
    setNotice('')
    if (action === 'publish' && !isSaved) {
      setError('Първо запазете окончателните данни за продукта.')
      return
    }
    if (action === 'publish' && !window.confirm('Публикуване в публичния каталог на Florial? След потвърждение растението ще стане видимо в магазина.')) return

    if (action === 'save') setSaving(true)
    else setPublishing(true)
    try {
      const response = await fetch('/api/manager/publish-plant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + accessToken },
        body: JSON.stringify(action === 'save'
          ? { action, submissionId: submission.id, publication: currentPublication }
          : { action, submissionId: submission.id }),
      })
      const result = await response.json().catch(() => ({})) as { error?: string; documentId?: string }
      if (!response.ok) throw new Error(result.error || 'Не успяхме да изпълним действието.')
      if (action === 'save') {
        setSavedFingerprint(currentFingerprint)
        setNotice('Финалната версия е запазена. Проверете я и натиснете „Публикувай в каталога“, когато сте готови.')
        await onSaved()
      } else {
        setNotice('Растението е публикувано в каталога. Документ: ' + (result.documentId || 'потвърден'))
        await onPublished()
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Възникна неочаквана грешка.')
      if (action === 'publish') await onSaved().catch(() => undefined)
    } finally {
      setSaving(false)
      setPublishing(false)
    }
  }

  return (
    <>
    <section className="rounded-2xl border border-lime-300 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-semibold">{reviewMode ? 'Проверка на заявката и подготовка на картата' : 'Окончателна проверка преди публикуване'}</h2>
          <p className="mt-1 text-sm text-stone-600">{reviewMode ? 'Първо проверете и поправете подадените от продавача данни. След това стартирайте ИИ с бутона по-долу. ИИ не се изпълнява автоматично и не променя търговските данни.' : 'Одобрената заявка е отделена от окончателните данни за продукта. Промените тук не редактират първоначалната заявка на служителя.'}</p>
        </div>
        <span className="rounded-full bg-lime-100 px-3 py-1 text-xs font-semibold text-lime-900">{isSaved ? 'Финалната версия е запазена' : 'Има неприключени промени'}</span>
      </div>

      {publishError && <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">Последен опит за публикуване: {publishError}</div>}
      {error && <div role="alert" className="mt-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">{error}</div>}
      {notice && <div role="status" className="mt-4 rounded-xl border border-lime-200 bg-lime-50 p-3 text-sm text-lime-900">{notice}</div>}
      {!canEdit && canPublish && <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 p-3 text-sm text-sky-950">Този профил може да преглежда и публикува вече подготвена и одобрена карта, но няма право да редактира данните или да стартира AI/GBIF проверки. За подготовка и редакция е необходим достъп „Подготовка и редактиране на продуктови карти“.</div>}

      <div className="mt-5 rounded-xl border border-lime-200 bg-lime-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold text-lime-950">Подготовка на картата с помощта на ИИ</h3>
            <p className="mt-1 text-sm text-lime-900">След като проверите данните, натиснете бутона. ИИ ще подготви BG/RU/EN текстове, SEO и предложения за грижи; ALT ще бъде създаден само за снимките, които са оставени в картата.</p>
          </div>
          <button type="button" disabled={!canEdit || enriching || saving || publishing || updatingImages || imagesLoading || hasAiDraft} onClick={() => void generateAiDraft()} className="rounded-xl bg-lime-800 px-4 py-3 text-sm font-semibold text-white disabled:opacity-50">
            {enriching ? 'Подготовка…' : hasAiDraft ? 'ИИ вече подготви картата' : 'Подготви картата с ИИ'}
          </button>
        </div>
        {hasAiDraft && <p className="mt-2 text-xs text-lime-950">ИИ-черновикът вече е създаден. Пълното генериране не се повтаря, за да се запази черновикът и да не се изразходва квота.</p>}
        {canEdit && hasAiDraft && scientificNameCandidates.length === 0 && <button type="button" disabled={suggestingNames || enriching || careResearching || saving || publishing} onClick={() => void suggestBotanicalNames()} className="mt-3 rounded-xl border border-violet-300 bg-white px-4 py-2.5 text-sm font-semibold text-violet-900 disabled:opacity-50">{suggestingNames ? 'Търсене на латински варианти…' : 'Предложи латински имена'}</button>}
        <p className="mt-2 text-xs text-lime-900">Цена, SKU, височина при продажба, обем на саксията, наличност и количество се вземат от проверените от вас данни и не се генерират от ИИ.</p>
      </div>
      <div className="mt-4 rounded-xl border border-sky-200 bg-sky-50 p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold text-sky-950">Проверка на ботаническите характеристики</h3>
            <p className="mt-1 text-sm text-sky-900">AI независимо анализира до три снимки и предлага вероятен вид. Системата сравнява предположението с името на продавача и проверява латинските кандидати чрез GBIF. След това AI може да предложи агротехнически характеристики за ваша проверка.</p>
          </div>
          <button type="button" disabled={!canEdit || !hasAiDraft || hasPublication || Boolean(plantCareResearch) || careResearching || enriching || saving || publishing || imageFiles.length === 0 || imagesLoading} onClick={() => void researchPlantCare()} className="rounded-xl bg-sky-800 px-4 py-3 text-sm font-semibold text-white disabled:opacity-50">
            {careResearching ? 'Проверка…' : 'Проверете и предложете характеристики'}
          </button>
        </div>
        {careResearching && <p className="mt-3 text-sm text-sky-900">Проверката се изпълнява като отделна сървърна задача. Състоянието се обновява автоматично; не е необходимо да я стартирате повторно.</p>}
        {plantCareResearch && (() => {
          const identity = (plantCareResearch.identity as Record<string, unknown> | undefined) || {}
          const photoAssessment = String(identity.photoAssessment || 'inconclusive')
          const suggestedName = String(identity.visualSuggestedScientificName || '')
          const visualCandidates = Array.isArray(identity.visualCandidates) ? identity.visualCandidates as Array<Record<string, unknown>> : []
          const sellerGbif = (identity.sellerGbif as Record<string, unknown> | null | undefined) || null
          const otherVisualCandidates = visualCandidates.filter((candidate) => String(candidate.scientificName || '') !== suggestedName)
          const taxonomyLabel = identity.status === 'verified'
            ? 'Таксономия подтверждена GBIF'
            : identity.status === 'photo_name_mismatch'
              ? 'Внимание: името на продавача не съвпада с анализа на снимката'
              : identity.status === 'photo_candidate_suggested'
                ? 'Има алтернативно предположение според снимката'
                : identity.status === 'taxonomy_verified_photo_inconclusive'
                  ? 'GBIF потвърди името; снимката не позволи точно определяне'
                  : 'Необходимо е уточняване на ботаническото име'
          const photoLabel = photoAssessment === 'match'
            ? 'Снимката визуално съответства на името'
            : photoAssessment === 'mismatch'
              ? 'Възможно несъответствие между снимката и името'
              : photoAssessment === 'multiple'
                ? 'По снимките са получени различни предположения'
                : photoAssessment === 'candidate_only'
                  ? 'Името на продавача не е потвърдено; има кандидат според снимката'
                  : 'ИИ не успя уверено да определи вида по снимката'
          return <div className="mt-3 rounded-lg border border-sky-200 bg-white p-3 text-sm text-sky-950">
            <p className="font-semibold">{taxonomyLabel}</p>
            <p className="mt-2"><span className="font-semibold">Име от продавача:</span> {String(identity.submittedName || draft.scientificName || 'не е посочено')}</p>
            <p className="mt-1"><span className="font-semibold">Анализ на снимката:</span> {photoLabel}</p>
            {sellerGbif && sellerGbif.accepted !== true && <p className="mt-1 text-xs text-amber-800">GBIF не потвърди видовото име, посочено от продавача{sellerGbif.rank ? ' (получен ранг ' + String(sellerGbif.rank) + ')' : ''}. Този резултат не се счита за потвърждение на вида.</p>}
            {suggestedName && <p className="mt-1"><span className="font-semibold">Предположение на ИИ според снимката:</span> {suggestedName}</p>}
            {otherVisualCandidates.length > 0 && <p className="mt-1 text-xs text-slate-600">{suggestedName ? 'Други варианти: ' : 'Варианти според снимките: '}{otherVisualCandidates.map((candidate) => String(candidate.scientificName || '')).filter(Boolean).join(' · ')}</p>}
            {suggestedName && suggestedName !== draft.scientificName && <button type="button" onClick={() => update('scientificName', suggestedName)} className="mt-3 rounded-lg border border-sky-300 px-3 py-2 text-xs font-semibold text-sky-900">Поставете предложеното латинско име (проверете и запазете ръчно)</button>}
            <p className="mt-2">{String(identity.canonicalName || '')}</p>
            {identity.url && <p className="mt-1 break-all text-xs text-slate-600">{String(identity.url)}</p>}
            <p className="mt-1 text-xs text-slate-600">Основа на агротехническите предложения: {String(identity.careTaxon || 'не е потвърдена')}. {identity.careIsProvisional === true ? 'Предложенията са предварителни: ботаническото име трябва да бъде потвърдено от собственика.' : ''}</p>
            <p className="mt-1 text-xs text-slate-600">Проверени снимки: {String(identity.imageCountAnalysed || 0)}</p>
            <p className="mt-1 text-xs text-slate-600">Оценка на увереността на ИИ: {Object.entries((plantCareResearch.confidence as Record<string, string> | undefined) || {}).map(([key, value]) => key + ': ' + value).join(' · ') || 'няма получена оценка'}</p>
            <p className="mt-2 text-xs text-slate-600">GBIF проверява таксономията, но не и агротехническите характеристики. AI разпознаването на снимката и увереността на модела са предварителни оценки, а не независимо ботаническо потвърждение. Проверете всички стойности и името преди запазване и публикуване.</p>
          </div>
        })()}
      </div>
      {researchCareValues && <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
        <h4 className="font-semibold text-amber-950">Предложени ботанически характеристики от AI</h4>
        <p className="mt-1 text-xs text-amber-900">Предложенията не са приложени автоматично. Приемете всяка стойност поотделно или отхвърлете я. Приетите стойности се прехвърлят в редактираната карта, но се публикуват само след вашето запазване и отделно одобрение.</p>
        <div className="mt-3 space-y-2">
          {Object.entries(researchCareValues).filter(([field, value]) => field !== 'blackSeaCoast' && value !== null && value !== '' && !(Array.isArray(value) && value.length === 0)).map(([field, value]) => {
            const labels: Record<string, string> = { light: 'Светлина', waterNeeds: 'Нужда от поливане', minWinterTempC: 'Минимална зимна температура', adultHeightCm: 'Височина на възрастното растение', foliageType: 'Тип листна маса', floweringSeason: 'Сезон на цъфтеж', plantingSeason: 'Сезон на засаждане' }
            const enums: Record<string, string> = { sun: 'Пълно слънце', partialShade: 'Полусянка', shade: 'Сянка', low: 'Ниска', medium: 'Средна', high: 'Висока', evergreen: 'Вечнозелено', deciduous: 'Листопадно', spring: 'Пролет', summer: 'Лято', autumn: 'Есен', winter: 'Зима', yearRound: 'Целогодишно' }
            const formatted = Array.isArray(value) ? value.map((item) => enums[String(item)] || String(item)).join(', ') : (field === 'minWinterTempC' ? String(value) + ' °C' : field === 'adultHeightCm' ? String(value) + ' см' : enums[String(value)] || String(value))
            const currentCareValue = (draft.plantCare as unknown as Record<string, unknown>)[field]
            const alreadyApplied = Array.isArray(value)
              ? JSON.stringify(currentCareValue) === JSON.stringify(value)
              : field === 'minWinterTempC' || field === 'adultHeightCm'
                ? String(currentCareValue ?? '').trim() !== '' && Number(currentCareValue) === Number(value)
                : String(currentCareValue ?? '') === String(value)
            const decision = careSuggestionDecisions[field] || (alreadyApplied ? 'accepted' : undefined)
            return <div key={field} className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-amber-200 bg-white p-3">
              <div className="min-w-0"><p className="text-xs font-semibold text-stone-600">{labels[field] || field}</p><p className="text-sm text-stone-900">{formatted}</p></div>
              {decision === 'accepted' ? <span className="text-xs font-semibold text-emerald-700">Прието в черновата</span> : decision === 'rejected' ? <span className="text-xs font-semibold text-stone-500">Отхвърлено</span> : <div className="flex gap-2">
                <button type="button" onClick={() => acceptCareSuggestion(field, value)} className="rounded-lg bg-lime-800 px-3 py-2 text-xs font-semibold text-white">Приеми</button>
                <button type="button" onClick={() => rejectCareSuggestion(field)} className="rounded-lg border border-stone-300 px-3 py-2 text-xs font-semibold text-stone-700">Отхвърли</button>
              </div>}
            </div>
          })}
        </div>
      </div>}
      <form className="mt-5 space-y-5" onSubmit={(event) => { event.preventDefault(); void request('save') }}>
        <fieldset disabled={!canEdit} className="space-y-5 disabled:opacity-90">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>Име на растението (BG) *<input className={inputClass} value={draft.name} onChange={(event) => {
            const value = event.target.value
            setDraft((current) => ({ ...current, name: value, slug: slugTouched ? current.slug : slugify(value) }))
          }} required /></label>
          <div>
            <label className={labelClass}>Ботаническо име<input className={inputClass} value={draft.scientificName} onChange={(event) => update('scientificName', event.target.value)} placeholder="Olea europaea" /></label>
            {scientificNameCandidates.length > 0 && <div className="mt-2 rounded-lg border border-violet-200 bg-violet-50 p-3">
              <p className="text-xs font-semibold text-violet-950">ИИ предлага възможни латински имена</p>
              <p className="mt-1 text-xs text-violet-900">Изберете най-подходящото. Това е предположение по името и описанието на продавача, а не ботаническо потвърждение. След избора снимките и името ще бъдат проверени отделно чрез GBIF.</p>
              <div className="mt-2 space-y-2">
                {scientificNameCandidates.map((candidate, index) => {
                  const candidateName = String(candidate.scientificName)
                  const confidence = String(candidate.confidence || 'low')
                  const confidenceLabel = confidence === 'high' ? 'висока' : confidence === 'medium' ? 'средна' : 'ниска'
                  const selected = draft.scientificName.trim().toLowerCase() === candidateName.toLowerCase()
                  return <button key={candidateName + '-' + index} type="button" onClick={() => update('scientificName', candidateName)} className={'block w-full rounded-lg border px-3 py-2 text-left ' + (selected ? 'border-violet-500 bg-white ring-1 ring-violet-300' : 'border-violet-200 bg-white')}>
                    <span className="flex flex-wrap items-center justify-between gap-2"><span className="font-semibold text-slate-900">{candidateName}</span><span className="text-xs text-slate-600">Оценка на увереността на ИИ: {confidenceLabel}{selected ? ' · избрано' : ''}</span></span>
                    {typeof candidate.reason === 'string' && candidate.reason && <span className="mt-1 block text-xs text-slate-600">{candidate.reason}</span>}
                  </button>
                })}
              </div>
            </div>}
          </div>
          <label className={labelClass}>URL адрес (slug) *<input className={inputClass} value={draft.slug} onChange={(event) => { setSlugTouched(true); update('slug', event.target.value.toLowerCase()) }} required /></label>
          <label className={labelClass}>Тип на растението *<select className={inputClass} value={draft.productType} onChange={(event) => update('productType', event.target.value)} required><option value="">Изберете тип</option>{productTypes.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
          <label className={labelClass}>Категория *<select className={inputClass} value={draft.categoryId} onChange={(event) => update('categoryId', event.target.value)} required><option value="">Изберете категория</option>{categoryGroups.map(([group, items]) => <optgroup key={group} label={group}>{items.map((item) => <option key={item._id} value={item._id}>{item.name}</option>)}</optgroup>)}</select></label>
          <label className={labelClass}>Артикул / SKU<input className={inputClass} value={draft.sku} onChange={(event) => update('sku', event.target.value)} /></label>
          <label className={labelClass}>Кратко описание (BG)<textarea className={inputClass} rows={3} value={draft.shortDescription} onChange={(event) => update('shortDescription', event.target.value)} /></label>
          <label className={labelClass}>Пълно описание (BG)<textarea className={inputClass} rows={5} value={draft.description} onChange={(event) => update('description', event.target.value)} /></label>
        </div>

        <div className="rounded-xl border border-stone-200 p-4">
          <h3 className="font-semibold">Вариант за продажба</h3>
          <div className="mt-3 grid gap-4 sm:grid-cols-2">
            <label className={labelClass}>Размер / вариант *<input className={inputClass} value={draft.variantName} onChange={(event) => update('variantName', event.target.value)} required /></label>
            <label className={labelClass}>Височина при продажба (см)<input className={inputClass} type="number" min="0" step="1" value={draft.heightCm} onChange={(event) => update('heightCm', event.target.value)} /></label>
            <label className={labelClass}>Обем на контейнера (литри)<input className={inputClass} type="number" min="0.1" step="0.1" value={draft.containerVolumeL} onChange={(event) => update('containerVolumeL', event.target.value)} /></label>
            <label className={labelClass}>Цена с ДДС (EUR)<input className={inputClass} type="number" min="0.01" step="0.01" value={draft.priceEUR} onChange={(event) => update('priceEUR', event.target.value)} placeholder="Празно = по запитване" /></label>
            <label className={labelClass}>Наличност<select className={inputClass} value={draft.stockStatus} onChange={(event) => update('stockStatus', event.target.value)}><option value="inStock">В наличност</option><option value="onRequest">По заявка</option><option value="outOfStock">Изчерпан</option></select></label>
            <label className={labelClass}>Количество на склад<input className={inputClass} type="number" min="0" step="1" value={draft.stockQuantity} onChange={(event) => update('stockQuantity', event.target.value)} /></label>
          </div>
          <p className="mt-3 text-xs text-stone-500">Крайната потребителска цена се публикува с включено ДДС. Статусът „По заявка“ може да се използва без посочена цена.</p>
        </div>

        <div className="rounded-xl border border-stone-200 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-semibold">Фотографии за каталога ({imageFiles.length})</h3>
            <span className="text-xs text-stone-500">{imagesLoading ? 'Зареждане…' : imageCountMatches ? 'Всички снимки са достъпни' : 'Не всички снимки могат да бъдат отворени'}</span>
          </div>
          {imageFiles.length === 0 && <p className="mt-3 rounded-lg bg-amber-50 p-3 text-sm text-amber-900">Няма избрани снимки за продуктовата карта. Можете да подготвите и запазите текстовете без снимки. За публикуване в каталога ще е необходима поне една снимка.</p>}
          {!imageCountMatches && imageFiles.length > 0 && !imagesLoading && <p className="mt-3 text-sm text-red-700">Не публикувайте, докато всички снимки не се визуализират успешно.</p>}
          <div className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-5">
            {images.map((image, index) => (
              <div key={image.url} className="min-w-0 rounded-xl border border-stone-200 bg-white p-2">
                <div className="relative aspect-square overflow-hidden rounded-lg bg-stone-100">
                  <img {...getSanityImageProps(image.url, '100vw', 480)} alt={image.name} className="h-full w-full object-cover" />
                  <button type="button" title="Премахни снимката от картата" aria-label="Премахни снимката от картата" disabled={updatingImages || enriching || saving || publishing} onClick={() => void removeImage(index)} className="absolute right-1 top-1 grid h-7 w-7 place-items-center rounded-full bg-white/95 text-lg font-bold leading-none text-red-700 shadow disabled:opacity-50">×</button>
                </div>
                <div className="space-y-2 pt-2">
                  <label className="flex items-center gap-2 text-xs font-semibold"><input type="radio" name={'main-image-' + submission.id} checked={draft.mainImageIndex === index} onChange={() => update('mainImageIndex', index)} /> Основна снимка</label>
                  <label className={labelClass}>Alt текст (BG)<input className={inputClass} value={draft.imageAlts[index] || ''} onChange={(event) => update('imageAlts', draft.imageAlts.map((alt, altIndex) => altIndex === index ? event.target.value : alt))} /></label>
                  <label className={labelClass}>Alt text (EN)<input className={inputClass} value={draft.imageAltsEn[index] || ''} onChange={(event) => update('imageAltsEn', draft.imageAltsEn.map((alt, altIndex) => altIndex === index ? event.target.value : alt))} /></label>
                  <label className={labelClass}>Alt текст (RU)<input className={inputClass} value={draft.imageAltsRu[index] || ''} onChange={(event) => update('imageAltsRu', draft.imageAltsRu.map((alt, altIndex) => altIndex === index ? event.target.value : alt))} /></label>
                </div>
              </div>
            ))}
          </div>
        </div>

        <details className="rounded-xl border border-stone-200 p-4">
          <summary className="cursor-pointer font-semibold">Преводи (по избор)</summary>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className={labelClass}>Име (EN)<input className={inputClass} value={draft.nameEn} onChange={(event) => update('nameEn', event.target.value)} /></label>
            <label className={labelClass}>Име (RU)<input className={inputClass} value={draft.nameRu} onChange={(event) => update('nameRu', event.target.value)} /></label>
            <label className={labelClass}>Кратко описание (EN)<textarea className={inputClass} rows={3} value={draft.shortDescriptionEn} onChange={(event) => update('shortDescriptionEn', event.target.value)} /></label>
            <label className={labelClass}>Кратко описание (RU)<textarea className={inputClass} rows={3} value={draft.shortDescriptionRu} onChange={(event) => update('shortDescriptionRu', event.target.value)} /></label>
            <label className={labelClass}>Описание (EN)<textarea className={inputClass} rows={5} value={draft.descriptionEn} onChange={(event) => update('descriptionEn', event.target.value)} /></label>
            <label className={labelClass}>Описание (RU)<textarea className={inputClass} rows={5} value={draft.descriptionRu} onChange={(event) => update('descriptionRu', event.target.value)} /></label>
          </div>
        </details>

        <details className="rounded-xl border border-stone-200 p-4"><summary className="cursor-pointer font-semibold">Характеристики и грижи за растението</summary><p className="mt-2 text-xs text-amber-800">Предложенията на ИИ трябва да бъдат проверени. Не попълвайте минимална зимна температура или височина на възрастно растение без надежден източник.</p><div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className={labelClass}>Светлина<select className={inputClass} value={draft.plantCare.light} onChange={(event) => update('plantCare', { ...draft.plantCare, light: event.target.value })}><option value="">Не е посочено</option><option value="sun">Пълно слънце</option><option value="partialShade">Полусянка</option><option value="shade">Сянка</option></select></label>
          <label className={labelClass}>Нужда от поливане<select className={inputClass} value={draft.plantCare.waterNeeds} onChange={(event) => update('plantCare', { ...draft.plantCare, waterNeeds: event.target.value })}><option value="">Не е посочено</option><option value="low">Ниска</option><option value="medium">Средна</option><option value="high">Висока</option></select></label>
          <label className={labelClass}>Листна маса<select className={inputClass} value={draft.plantCare.foliageType} onChange={(event) => update('plantCare', { ...draft.plantCare, foliageType: event.target.value })}><option value="">Не е посочено</option><option value="evergreen">Вечнозелено</option><option value="deciduous">Листопадно</option></select></label>
          <label className={labelClass}>Пригодност за Черноморието<select className={inputClass} value={draft.plantCare.blackSeaCoast} onChange={(event) => update('plantCare', { ...draft.plantCare, blackSeaCoast: event.target.value })}><option value="needsVerification">Непроверено</option><option value="suitable">Подходящо</option><option value="notSuitable">Неподходящо</option></select></label>
          <label className={labelClass}>Минимална зимна температура (°C)<input className={inputClass} type="number" value={draft.plantCare.minWinterTempC} onChange={(event) => update('plantCare', { ...draft.plantCare, minWinterTempC: event.target.value })} /></label>
          <label className={labelClass}>Височина на възрастното растение (см)<input className={inputClass} type="number" min="0" value={draft.plantCare.adultHeightCm} onChange={(event) => update('plantCare', { ...draft.plantCare, adultHeightCm: event.target.value })} /></label>
          <label className={labelClass}>Сезон на цъфтеж (spring, summer, autumn, winter)<input className={inputClass} value={draft.plantCare.floweringSeason.join(', ')} onChange={(event) => update('plantCare', { ...draft.plantCare, floweringSeason: event.target.value.split(',').map((v) => v.trim()).filter(Boolean) })} /></label>
          <label className={labelClass}>Сезон на засаждане (добавете yearRound при нужда)<input className={inputClass} value={draft.plantCare.plantingSeason.join(', ')} onChange={(event) => update('plantCare', { ...draft.plantCare, plantingSeason: event.target.value.split(',').map((v) => v.trim()).filter(Boolean) })} /></label>
        </div><label className={labelClass + ' mt-4'}>Ръководство за отглеждане (BG)<textarea className={inputClass} rows={5} value={draft.careGuide} onChange={(event) => update('careGuide', event.target.value)} /></label></details>
        <details className="rounded-xl border border-stone-200 p-4">
          <summary className="cursor-pointer font-semibold">SEO и допълнителни настройки</summary>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <label className={labelClass}>SEO заглавие (BG)<input className={inputClass} maxLength={160} value={draft.seoTitle} onChange={(event) => update('seoTitle', event.target.value)} /></label>
            <label className={labelClass}>SEO описание (BG)<textarea className={inputClass} rows={3} maxLength={320} value={draft.seoDescription} onChange={(event) => update('seoDescription', event.target.value)} /></label>
            <label className={labelClass}>SEO title (EN)<input className={inputClass} maxLength={160} value={draft.seoTitleEn} onChange={(event) => update('seoTitleEn', event.target.value)} /></label>
            <label className={labelClass}>SEO description (EN)<textarea className={inputClass} rows={3} maxLength={320} value={draft.seoDescriptionEn} onChange={(event) => update('seoDescriptionEn', event.target.value)} /></label>
            <label className={labelClass}>SEO заголовок (RU)<input className={inputClass} maxLength={160} value={draft.seoTitleRu} onChange={(event) => update('seoTitleRu', event.target.value)} /></label>
            <label className={labelClass}>SEO описание (RU)<textarea className={inputClass} rows={3} maxLength={320} value={draft.seoDescriptionRu} onChange={(event) => update('seoDescriptionRu', event.target.value)} /></label>
            <label className="flex items-center gap-2 text-sm font-semibold"><input type="checkbox" checked={draft.isFeatured} onChange={(event) => update('isFeatured', event.target.checked)} /> Препоръчано растение</label>
          </div>
        </details>

        </fieldset>
        <div className="flex flex-wrap gap-3">
          {canEdit && <button type="submit" disabled={saving || publishing || (reviewMode && !hasAiDraft)} className="rounded-xl bg-stone-800 px-5 py-3 font-semibold text-white disabled:opacity-50">{saving ? 'Запазване…' : reviewMode ? 'Запази подготвената карта' : 'Запази финалната версия'}</button>}
          {!reviewMode && canPublish && <button type="button" disabled={!isSaved || saving || publishing} onClick={() => void request('publish')} className="rounded-xl bg-lime-800 px-5 py-3 font-semibold text-white disabled:opacity-50">{publishing ? 'Публикуване…' : 'Публикувай в каталога'}</button>}
        </div>
      </form>
    </section>
      {diagnosticReport && <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-3" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setDiagnosticReport(null) }}>
        <section role="dialog" aria-modal="true" aria-labelledby="diagnostic-title" className="max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl">
          <div className="flex items-start justify-between gap-3">
            <div><h2 id="diagnostic-title" className="text-lg font-semibold text-stone-900">{diagnosticReport.title}</h2><p className="mt-2 text-sm text-stone-600">{diagnosticReport.summary}</p></div>
            <button type="button" onClick={() => setDiagnosticReport(null)} aria-label="Затвори диагностиката" className="rounded-full border border-stone-300 px-3 py-1 text-xl leading-6 text-stone-600">×</button>
          </div>
          <div className="mt-4">
            <h3 className="text-sm font-semibold">Етапи на обработката</h3>
            {diagnosticReport.steps.length === 0 ? <p className="mt-2 text-sm text-stone-500">Списокът с етапи не е върнат от сървъра.</p> : <ol className="mt-2 space-y-2">
              {diagnosticReport.steps.map((step, index) => <li key={index} className="rounded-xl border border-stone-200 p-3">
                <div className="flex flex-wrap items-center justify-between gap-2"><span className="text-sm font-semibold">{diagnosticStageNames[String(step.stage || '')] || String(step.stage || 'Етап')}</span><span className={'text-xs font-semibold ' + (step.ok === false ? 'text-red-700' : 'text-emerald-700')}>{step.ok === false ? 'Неуспешно' : 'Успешно'}</span></div>
                <dl className="mt-2 grid gap-x-4 gap-y-1 sm:grid-cols-2">{Object.entries(step).filter(([key, value]) => !['stage', 'ok'].includes(key) && value != null && value !== '').map(([key, value]) => <div key={key} className="min-w-0"><dt className="text-[11px] uppercase tracking-wide text-stone-500">{diagnosticFieldName(key)}</dt><dd className="break-words whitespace-pre-wrap text-xs text-stone-800">{diagnosticText(value)}</dd></div>)}</dl>
              </li>)}
            </ol>}
          </div>
          {diagnosticReport.changes && diagnosticReport.changes.length > 0 && <div className="mt-4"><h3 className="text-sm font-semibold">Какво е намерено или подготвено</h3><dl className="mt-2 space-y-2">{diagnosticReport.changes.map((change, index) => <div key={index} className="rounded-lg bg-stone-50 p-3"><dt className="text-xs font-semibold text-stone-500">{change.label}</dt><dd className="mt-1 break-words whitespace-pre-wrap text-sm text-stone-900">{change.value}</dd></div>)}</dl></div>}
          {diagnosticReport.technical && diagnosticReport.technical !== '—' && <details className="mt-4 rounded-xl border border-stone-200 p-3"><summary className="cursor-pointer text-sm font-semibold">Технические подробности</summary><pre className="mt-2 whitespace-pre-wrap break-words text-xs text-stone-600">{diagnosticReport.technical}</pre></details>}
          <div className="mt-5 flex justify-end"><button type="button" onClick={() => setDiagnosticReport(null)} className="rounded-xl bg-stone-800 px-5 py-2.5 text-sm font-semibold text-white">Закрыть</button></div>
        </section>
      </div>}
    </>
  )
}

