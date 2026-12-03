import React, { useState, useEffect, useMemo, useRef } from 'react'
import { useI18n } from '../lib/i18n'
import type { CategoryItem, PlantSaleVariant, Product } from '../types'
import { applyPageSeo, setStructuredData } from '../lib/seo'
import { resolveInitialPlantVariantKey } from '../lib/plantCatalogUtils'
import { buildPlantCategoryBreadcrumbs } from '../lib/productBreadcrumbs'
import { handleInternalLinkClick, localizedHref } from '../lib/navigation'
import { getProductImageText } from '../lib/productImageSeo'
import { getSanityImageProps } from '../lib/sanityImage'
import { resizeSanityImageUrl } from '../lib/sanityImageUrl.mjs'
import { ValveServiceCrosslink } from '../components/ValveServiceCrosslink'
import { RichText } from '../components/RichText'
import { KitComponents } from '../components/KitComponents'
import { preferFormattedDescription, toPlainText } from '../lib/richTextUtils.mjs'
import { buildProductOffer } from '../lib/productJsonLd.mjs'

const PLANT_PRODUCT_TYPES = new Set([
  'plant', 'tree', 'shrub', 'flower', 'perennial', 'indoor', 'citrus',
  'palm', 'conifer', 'fruit', 'succulent', 'climber', 'ornamentalGrass',
  'groundcover', 'bulb', 'herb', 'aquatic', 'other',
])

const isPlantProduct = (product: Product) =>
  PLANT_PRODUCT_TYPES.has(product.productType || '')

const formatPlantHeight = (value: number, language: string) => {
  if (value >= 100) return `${(value / 100).toLocaleString(language === 'en' ? 'en-GB' : language === 'ru' ? 'ru-RU' : 'bg-BG', { maximumFractionDigits: 1 })} m`
  return `${value} cm`
}

const renderCareGuideBlocks = (blocks: any[]) => blocks.map((block, index) => {
  if (block?._type !== 'block' || !Array.isArray(block.children)) return null
  const content = block.children.map((child: any, childIndex: number) => {
    let node: React.ReactNode = child.text || ''
    const marks: string[] = child.marks || []
    if (marks.includes('strong')) node = <strong>{node}</strong>
    if (marks.includes('em')) node = <em>{node}</em>
    const link = (block.markDefs || []).find((definition: any) => marks.includes(definition._key) && definition._type === 'link')
    if (link?.href) {
      const external = link.href.startsWith('http://') || link.href.startsWith('https://')
      node = <a href={link.href} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined} className="text-emerald-700 underline underline-offset-2">{node}</a>
    }
    return <React.Fragment key={child._key || childIndex}>{node}</React.Fragment>
  })
  if (block.style === 'h2') return <h3 key={block._key || index} className="text-lg font-bold text-slate-900 mt-5 mb-2">{content}</h3>
  if (block.style === 'h3') return <h4 key={block._key || index} className="font-bold text-slate-800 mt-4 mb-2">{content}</h4>
  if (block.listItem) return <p key={block._key || index} className="pl-5 relative before:content-['•'] before:absolute before:left-1">{content}</p>
  return <p key={block._key || index}>{content}</p>
})


interface ProductPageProps {
  product: Product
  initialSaleVariantKey?: string | null
  allCategories: CategoryItem[]
  onNavigateHome: () => void
  onNavigateCategory: (slug?: string, id?: string) => void
  onNavigateProduct: (slug: string) => void
  onAddToCart: (product: Product, quantity: number, saleVariant?: PlantSaleVariant) => void
  onNavigateContacts: () => void
  onNavigateInternalPath: (path: string) => void
}

export function ProductPage({
  product,
  initialSaleVariantKey,
  allCategories,
  onNavigateHome,
  onNavigateCategory,
  onNavigateProduct,
  onAddToCart,
  onNavigateContacts,
  onNavigateInternalPath,
}: ProductPageProps) {
  const { t, language, localize } = useI18n()
  const [selectedImage, setSelectedImage] = useState<string>(() => product.imageUrl || '')
  const [failedImageUrls, setFailedImageUrls] = useState<string[]>([])
  const [quantity, setQuantity] = useState<number>(1)
  const [addedNotification, setAddedNotification] = useState<boolean>(false)
  const [selectedSaleVariantKey, setSelectedSaleVariantKey] = useState<string>('0')
  const [requestedPlantSize, setRequestedPlantSize] = useState<string>('')
  const [purchaseActionsInView, setPurchaseActionsInView] = useState(true)
  const purchaseActionsRef = useRef<HTMLDivElement>(null)
  const equipmentPurchaseButtonRef = useRef<HTMLButtonElement>(null)

  const plantSaleVariants = isPlantProduct(product) && Array.isArray(product.saleVariants) ? product.saleVariants : []
  const localizedProductSeo = language === 'bg' ? product.seo : product.translations?.[language]?.seo
  const productH1 = String(localizedProductSeo?.h1?.trim() || localize(product, 'name') || product.name)
  const selectedSaleVariantIndex = plantSaleVariants.findIndex((variant, index) => (variant._key || String(index)) === selectedSaleVariantKey)
  const selectedSaleVariant = plantSaleVariants[selectedSaleVariantIndex >= 0 ? selectedSaleVariantIndex : 0]
  const currentPrice = isPlantProduct(product) ? selectedSaleVariant?.priceEUR : product.priceEUR
  const currentOldPrice = isPlantProduct(product) ? selectedSaleVariant?.oldPriceEUR : product.oldPriceEUR
  const plantStockStatus = selectedSaleVariant?.stockStatus || product.stockStatus || 'onRequest'
  const plantStockQuantity = selectedSaleVariant?.stockQuantity ?? product.stockQuantity
  const hasPrice = typeof currentPrice === 'number' && Number.isFinite(currentPrice) && currentPrice > 0
  const plantStockLabels: Record<string, string> = {
    inStock: language === 'ru' ? 'В наличии' : language === 'en' ? 'In stock' : 'В наличност',
    onRequest: language === 'ru' ? 'По запросу' : language === 'en' ? 'On request' : 'По заявка',
    outOfStock: language === 'ru' ? 'Нет в наличии' : language === 'en' ? 'Out of stock' : 'Изчерпан',
  }
  // Sanity stores stock status codes; translate their canonical Bulgarian labels via i18n.
  const stockStatusDictionaryKeys: Record<string, string> = {
    inStock: 'В наличност',
    onRequest: 'По заявка',
    outOfStock: 'Изчерпан',
  }
  const imageBadgeStatus = isPlantProduct(product) ? plantStockStatus : product.stockStatus
  const imageBadgeLabel = imageBadgeStatus && stockStatusDictionaryKeys[imageBadgeStatus]
    ? t(stockStatusDictionaryKeys[imageBadgeStatus])
    : localize(product, 'stockStatus')
  const getSaleVariantName = (variant: PlantSaleVariant) =>
    language === 'ru' ? (variant.nameRu || variant.name) : language === 'en' ? (variant.nameEn || variant.name) : variant.name
  const selectedVariantDescription = selectedSaleVariant
    ? [
        getSaleVariantName(selectedSaleVariant),
        typeof selectedSaleVariant.saleHeightCm === 'number' ? (language === 'ru' ? 'Высота' : language === 'en' ? 'Height' : 'Височина') + ': ' + formatPlantHeight(selectedSaleVariant.saleHeightCm, language) : '',
        typeof selectedSaleVariant.containerVolumeL === 'number' ? (language === 'ru' ? 'Контейнер' : language === 'en' ? 'Container' : 'Контейнер') + ': ' + selectedSaleVariant.containerVolumeL + ' L' : '',
        selectedSaleVariant.sku ? 'SKU: ' + selectedSaleVariant.sku : '',
      ].filter(Boolean).join(', ')
    : requestedPlantSize.trim() || (language === 'ru' ? 'Прошу предложить доступные размеры' : language === 'en' ? 'Please suggest available sizes' : 'Моля, предложете наличните размери')
  const plantWhatsAppMessage = language === 'ru'
    ? 'Здравствуйте! Интересует растение: ' + String(localize(product, 'name') || product.name) + '. Размер: ' + selectedVariantDescription + '. Количество: ' + quantity + ' шт. Пожалуйста, подтвердите актуальную цену и наличие.'
    : language === 'en'
      ? 'Hello! I am interested in: ' + String(localize(product, 'name') || product.name) + '. Size: ' + selectedVariantDescription + '. Quantity: ' + quantity + '. Please confirm the current price and availability.'
      : 'Здравейте! Интересувам се от растение: ' + String(localize(product, 'name') || product.name) + '. Размер: ' + selectedVariantDescription + '. Количество: ' + quantity + ' бр. Моля, потвърдете актуалната цена и наличността.'
  const plantWhatsAppUrl = 'https://wa.me/380674807486?text=' + encodeURIComponent(plantWhatsAppMessage)

  // Support legacy URL-only galleries and localized alt text on Sanity image objects.
  const imageCandidates: Array<{ url?: string | null; alt?: string | null }> = [
    {
      url: product.imageUrl,
      alt: language === 'ru' ? product.imageAltRu : language === 'en' ? product.imageAltEn : product.imageAlt,
    },
    ...(product.galleryImages || []).map((image) => {
      if (typeof image === 'string') return { url: image, alt: localize(product, 'name') }
      if (!image || typeof image !== 'object') return { url: undefined, alt: undefined }
      return {
        url: image.url,
        alt: language === 'ru' ? (image.altRu || image.alt) : language === 'en' ? (image.altEn || image.alt) : image.alt,
      }
    }),
  ]
  const allImages = imageCandidates
    .filter((image): image is { url: string; alt?: string | null } =>
      typeof image.url === 'string' && /^https?:\/\//i.test(image.url) && !failedImageUrls.includes(image.url)
    )
    .filter((image, index, list) => list.findIndex((candidate) => candidate.url === image.url) === index)

  const relatedContentItems = (product.relatedContent || [])
    .filter((item) => item.slug?.current && (
      item._type === 'service' ? item.isActive !== false : item.isPublished === true
    ))
    .slice(0, 4)

  const plantCare = isPlantProduct(product) ? product.plantCare : undefined
  const minimumWinterTemperature = typeof plantCare?.minWinterTempC === 'number' && Number.isFinite(plantCare.minWinterTempC)
    ? plantCare.minWinterTempC
    : undefined
  const winterTemperatureLabel = typeof minimumWinterTemperature === 'number'
    ? `${minimumWinterTemperature < 0 ? '−' : minimumWinterTemperature > 0 ? '+' : ''}${Math.abs(minimumWinterTemperature)} °C`
    : ''
  const saleHeightCm = typeof selectedSaleVariant?.saleHeightCm === 'number'
    ? selectedSaleVariant.saleHeightCm
    : plantCare?.saleFormat?.saleHeightCm
  const containerVolumeL = typeof selectedSaleVariant?.containerVolumeL === 'number'
    ? selectedSaleVariant.containerVolumeL
    : plantCare?.saleFormat?.containerVolumeL
  const noCareData = language === 'ru' ? 'Нет подтверждённых данных' : language === 'en' ? 'No verified data' : 'Няма потвърдени данни'
  const careLabels: Record<string, Record<string, string>> = {
    light: {
      sun: language === 'ru' ? 'Полное солнце' : language === 'en' ? 'Full sun' : 'Пълно слънце',
      partialShade: language === 'ru' ? 'Полутень' : language === 'en' ? 'Partial shade' : 'Полусянка',
      shade: language === 'ru' ? 'Тень' : language === 'en' ? 'Shade' : 'Сянка',
    },
    waterNeeds: {
      low: language === 'ru' ? 'Низкая' : language === 'en' ? 'Low' : 'Ниска',
      medium: language === 'ru' ? 'Средняя' : language === 'en' ? 'Medium' : 'Средна',
      high: language === 'ru' ? 'Высокая' : language === 'en' ? 'High' : 'Висока',
    },
    foliageType: {
      evergreen: language === 'ru' ? 'Вечнозелёное' : language === 'en' ? 'Evergreen' : 'Вечнозелено',
      deciduous: language === 'ru' ? 'Листопадное' : language === 'en' ? 'Deciduous' : 'Листопадно',
    },
    blackSeaCoast: {
      suitable: language === 'ru' ? 'Подходит для Черноморья' : language === 'en' ? 'Suitable for the Black Sea coast' : 'Подходящо за Черноморието',
      notSuitable: language === 'ru' ? 'Не подходит для Черноморья' : language === 'en' ? 'Not suitable for the Black Sea coast' : 'Неподходящо за Черноморието',
      needsVerification: language === 'ru' ? 'Требуется проверка' : language === 'en' ? 'Needs verification' : 'Нужна проверка',
    },
  }
  const seasonLabels: Record<string, string> = {
    spring: language === 'ru' ? 'Весна' : language === 'en' ? 'Spring' : 'Пролет',
    summer: language === 'ru' ? 'Лето' : language === 'en' ? 'Summer' : 'Лято',
    autumn: language === 'ru' ? 'Осень' : language === 'en' ? 'Autumn' : 'Есен',
    winter: language === 'ru' ? 'Зима' : language === 'en' ? 'Winter' : 'Зима',
    yearRound: language === 'ru' ? 'Круглый год' : language === 'en' ? 'Year-round' : 'През цялата година',
  }
  const formatSeasons = (values?: string[]) => values?.length ? values.map((value) => seasonLabels[value] || value).join(', ') : noCareData
  const renderLevelIndicator = (level?: number) => (
    <div className="mt-3 flex gap-1.5" aria-hidden="true">
      {[1, 2, 3].map((step) => (
        <span key={step} className={`h-1.5 flex-1 rounded-full ${level && step <= level ? 'bg-emerald-600' : 'bg-slate-200'}`} />
      ))}
    </div>
  )
  const careGuideBlocks = isPlantProduct(product) && Array.isArray(product.careGuide) ? product.careGuide : []
  const localizedDescription = preferFormattedDescription(product.translations?.[language]?.formattedDescription, localize(product, 'description'))
  const hasDescription = Boolean(toPlainText(localizedDescription).trim())
  const localizedSpecifications = (((localize(product, 'specifications') as any[] | undefined) || product.specifications) || []).filter((spec) => localize(spec, 'name') && localize(spec, 'value'))
  const equipmentSpecifications = isPlantProduct(product) ? [] : localizedSpecifications
  const featuredEquipmentSpecifications = equipmentSpecifications.slice(0, 3)
  const hasBotanicalCare = Boolean(plantCare && (
    ['sun', 'partialShade', 'shade'].includes(String(plantCare.light || '')) ||
    ['low', 'medium', 'high'].includes(String(plantCare.waterNeeds || '')) ||
    typeof plantCare.minWinterTempC === 'number' ||
    (typeof plantCare.adultHeightCm === 'number' && plantCare.adultHeightCm > 0) ||
    ['evergreen', 'deciduous'].includes(String(plantCare.foliageType || '')) ||
    (Array.isArray(plantCare.floweringSeason) && plantCare.floweringSeason.length > 0) ||
    (Array.isArray(plantCare.plantingSeason) && plantCare.plantingSeason.length > 0) ||
    ['suitable', 'notSuitable'].includes(String(plantCare.blackSeaCoast || ''))
  ))

  const hasDiscount = hasPrice && typeof currentOldPrice === 'number' && currentOldPrice > Number(currentPrice)
  const discountPercent = hasDiscount ? Math.round((Number(currentOldPrice) - Number(currentPrice)) / Number(currentOldPrice) * 100) : 0
  const discountSaving = hasDiscount ? Number(currentOldPrice) - Number(currentPrice) : 0

  const getImageText = (imageUrl: string, kind: 'title' | 'alt') => {
    const imageIndex = allImages.findIndex((image) => image.url === imageUrl)
    const image = allImages.find((candidate) => candidate.url === imageUrl)
    const productName = String(localize(product, 'name') || product.name)

    if (kind === 'alt' && image?.alt) return image.alt

    return getProductImageText(productName, language, Math.max(0, imageIndex), kind)
  }

  const handleImageError = (imageUrl: string) => {
    setFailedImageUrls((previous) => previous.includes(imageUrl) ? previous : [...previous, imageUrl])
  }

  const plantCategoryBreadcrumbs = useMemo(
    () => buildPlantCategoryBreadcrumbs(product, allCategories),
    [product, allCategories],
  )
  const getProductCategoryTrail = (): CategoryItem[] => {
    if (isPlantProduct(product)) return plantCategoryBreadcrumbs.primaryTrail

    const catalogRoot = allCategories.find((item) => item.slug?.current === 'vsichko-za-polivane')
    const assigned = (product.categories || [])
      .map((item: any) => allCategories.find((category) => category._id === item._id) || item)
      .filter((item: any) => item && item._id !== catalogRoot?._id && item.slug?.current !== 'vsichko-za-polivane')
    const depth = (candidate: any) => {
      let current = candidate
      let result = 0
      const seen = new Set<string>()
      while (current?.parentId && !seen.has(current._id)) {
        seen.add(current._id)
        current = allCategories.find((item) => item._id === current.parentId)
        result += 1
      }
      return result
    }
    const primary = assigned.slice().sort((a: any, b: any) => depth(b) - depth(a))[0]
      || (product.categoryId ? allCategories.find((item) => item._id === product.categoryId) : undefined)
    const trail: CategoryItem[] = []
    let current: any = primary
    const seen = new Set<string>()
    while (current && !seen.has(current._id)) {
      seen.add(current._id)
      if (current._id !== catalogRoot?._id && current.slug?.current !== 'vsichko-za-polivane') trail.unshift(current)
      current = current.parentId ? allCategories.find((item) => item._id === current.parentId) : undefined
    }
    return trail
  }
  const productCategoryTrail = useMemo(() => getProductCategoryTrail(), [product, allCategories, plantCategoryBreadcrumbs])
  const productAdditionalCategories = isPlantProduct(product) ? plantCategoryBreadcrumbs.additionalCategories : []
  const productCatalogPath = isPlantProduct(product) ? '/category/rastenia' : '/category/vsichko-za-polivane'
  const productCatalogLabel = isPlantProduct(product)
    ? (plantCategoryBreadcrumbs.catalogRoot ? localize(plantCategoryBreadcrumbs.catalogRoot, 'name') || plantCategoryBreadcrumbs.catalogRoot.name : language === 'ru' ? 'Растения' : language === 'en' ? 'Plants' : 'Растения')
    : t('Каталог')

  useEffect(() => {
    setFailedImageUrls([])
    setSelectedImage(product.imageUrl || '')
    setQuantity(1)
    setSelectedSaleVariantKey(resolveInitialPlantVariantKey(product.saleVariants, initialSaleVariantKey))
    setRequestedPlantSize('')
    setPurchaseActionsInView(true)
  }, [product, language, initialSaleVariantKey])

  useEffect(() => {
    const actions = isPlantProduct(product) ? purchaseActionsRef.current : equipmentPurchaseButtonRef.current
    if (!actions || typeof IntersectionObserver === 'undefined') return

    const observer = new IntersectionObserver(([entry]) => {
      setPurchaseActionsInView(entry.isIntersecting)
    }, { threshold: 0.15 })
    observer.observe(actions)
    return () => observer.disconnect()
  }, [product._id, language])

  useEffect(() => {
    if (!product) return
    const productName = String(localize(product, 'name') || product.name)
    const productDescription = toPlainText(localize(product, 'shortDescription') || localizedDescription) || `Купете ${productName} изгодно в онлайн магазин Florial.`
    const productPath = `/product/${encodeURIComponent(product.slug?.current || product._id)}`
    const productUrl = new URL(localizedHref(productPath, language), window.location.origin).toString()

    const hasLocaleContent = (locale: 'ru' | 'en') => {
      const translated = product.translations?.[locale]
      return Boolean(
        translated?.name &&
        translated?.shortDescription &&
        translated?.seo?.metaTitle &&
        translated?.seo?.metaDescription
      )
    }
    const localizedSeoSource = language === 'bg' ? product.seo : product.translations?.[language]?.seo
    const localizedSeo = localizedSeoSource ? {
      ...localizedSeoSource,
      metaTitle: localizedSeoSource.metaTitle || localizedSeoSource.title,
      metaDescription: localizedSeoSource.metaDescription || localizedSeoSource.description,
    } : undefined
    const alternates: Record<string, string> = {
      bg: new URL(productPath, 'https://florial-bg.com').toString(),
      'x-default': new URL(productPath, 'https://florial-bg.com').toString(),
    }
    if (hasLocaleContent('ru')) alternates.ru = new URL(localizedHref(productPath, 'ru'), 'https://florial-bg.com').toString()
    if (hasLocaleContent('en')) alternates.en = new URL(localizedHref(productPath, 'en'), 'https://florial-bg.com').toString()

    applyPageSeo({
      seo: localizedSeo,
      fallbackTitle: `${productName} | Florial`,
      fallbackDescription: productDescription,
      pageType: 'product',
      imageUrl: resizeSanityImageUrl(product.imageUrl || ''),
      language,
      noIndex: localizedSeoSource?.noIndex === true,
      alternates,
    })

    // Keep Product JSON-LD aligned with the server's initial/default offer; UI variant selection is not a crawlable variant URL.
    const offer = buildProductOffer({
      ...product,
      _dataset: isPlantProduct(product) ? 'plants' : 'production',
    }, productUrl)

    setStructuredData('product', {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: productName,
      description: productDescription,
      url: productUrl,
      ...(product.imageUrl ? { image: [resizeSanityImageUrl(product.imageUrl)] } : {}),
      ...(product.sku ? { sku: product.sku } : {}),
      ...(product.brand ? { brand: { '@type': 'Brand', name: product.brand } } : {}),
      ...(offer ? { offers: offer } : {}),
    })

    const breadcrumbItems: Array<{ name: string; item: string }> = [
      { name: t('Начало'), item: new URL(localizedHref('/', language), window.location.origin).toString() },
      { name: productCatalogLabel, item: new URL(localizedHref(productCatalogPath, language), window.location.origin).toString() },
      ...productCategoryTrail.map((item) => ({
        name: String(localize(item, 'name') || item.name),
        item: new URL(localizedHref(`/category/${encodeURIComponent(item.slug?.current || item._id)}`, language), window.location.origin).toString(),
      })),
      { name: productName, item: productUrl },
    ]
    setStructuredData('breadcrumbs', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbItems.map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.name,
        item: item.item,
      })),
    })
  }, [product, allCategories, productCategoryTrail, productCatalogPath, productCatalogLabel, language, localize, localizedDescription, t, currentPrice, hasPrice, plantStockStatus])

  const handleAdd = () => {
    onAddToCart(product, quantity, isPlantProduct(product) ? selectedSaleVariant : undefined)
    setAddedNotification(true)
    setTimeout(() => setAddedNotification(false), 2500)
  }

  return (
    <main className="flex-grow container mx-auto px-4 py-6 max-w-7xl">
      {/* Хлебни трохи: начало / каталог / категория / подкатегория / продукт */}
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center text-sm text-slate-500 gap-y-1">
        <a href={localizedHref('/', language)} onClick={(event) => handleInternalLinkClick(event, onNavigateHome)} className="hover:text-emerald-700 transition-colors no-underline">{t('Начало')}</a>
        <span className="mx-1">/</span>
        <a href={localizedHref(productCatalogPath, language)} onClick={(event) => handleInternalLinkClick(event, () => onNavigateCategory(isPlantProduct(product) ? 'rastenia' : 'vsichko-za-polivane'))} className="hover:text-emerald-700 transition-colors no-underline">{productCatalogLabel}</a>
        {productCategoryTrail.map((item) => (
          <React.Fragment key={item._id}>
            <span className="mx-1">/</span>
            <a href={localizedHref(`/category/${encodeURIComponent(item.slug?.current || item._id)}`, language)} onClick={(event) => handleInternalLinkClick(event, () => onNavigateCategory(item.slug?.current, item._id))} className="hover:text-emerald-700 transition-colors no-underline">
              {localize(item, 'name') || item.name}
            </a>
          </React.Fragment>
        ))}
        {productAdditionalCategories.length > 0 && (
          <>
            <span className="mx-2 text-slate-300" aria-hidden="true">·</span>
            <span className="text-slate-400">{language === 'ru' ? 'Также в:' : language === 'en' ? 'Also in:' : 'Също в:'}</span>
            {productAdditionalCategories.map((item, index) => (
              <React.Fragment key={item._id}>
                {index > 0 && <span className="mx-1 text-slate-300" aria-hidden="true">·</span>}
                <a href={localizedHref(`/category/${encodeURIComponent(item.slug?.current || item._id)}`, language)} onClick={(event) => handleInternalLinkClick(event, () => onNavigateCategory(item.slug?.current, item._id))} className="hover:text-emerald-700 transition-colors no-underline">
                  {localize(item, 'name') || item.name}
                </a>
              </React.Fragment>
            ))}
          </>
        )}
        <span className="mx-1">/</span>
        <span className="font-medium text-slate-800 truncate max-w-xs">{localize(product, 'name')}</span>
      </nav>

      {/* Основной блок товара и галерея */}
      <div className={`bg-white rounded-2xl border border-slate-100 shadow-sm p-5 sm:p-6 md:p-8 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 mb-12 ${!purchaseActionsInView ? 'pb-28 lg:pb-8' : ''}`}>
        <div className="flex flex-col gap-4">
          {isPlantProduct(product) && selectedImage && !failedImageUrls.includes(selectedImage) && typeof minimumWinterTemperature === 'number' && (
            <div className="flex min-h-3 items-center gap-0.5" aria-label={language === 'ru' ? `Минимальная зимняя температура: ${winterTemperatureLabel}` : language === 'en' ? `Minimum winter temperature: ${winterTemperatureLabel}` : `Минимална зимна температура: ${winterTemperatureLabel}`}>
              <span aria-hidden="true" className="text-xs font-semibold leading-none text-blue-600">❄</span>
              <span className="text-[10px] font-bold leading-none text-blue-700">{winterTemperatureLabel}</span>
            </div>
          )}
          <div className="w-full h-80 sm:h-96 bg-slate-50 rounded-xl overflow-hidden flex items-center justify-center border border-slate-100 relative">
            {selectedImage && !failedImageUrls.includes(selectedImage) ? (
              <img {...getSanityImageProps(selectedImage, '(min-width: 1024px) 50vw, 100vw', 1200)} alt={getImageText(selectedImage, "alt")} title={getImageText(selectedImage, "title")} loading="eager" fetchPriority="high" decoding="async" onError={() => handleImageError(selectedImage)} className="h-full w-full object-contain p-4" />
            ) : (
              <span className="text-slate-400">{t('Няма изображение')}</span>
            )}
            {imageBadgeStatus && (
              <span className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full ${imageBadgeStatus === 'outOfStock' ? 'bg-rose-50 text-rose-700' : imageBadgeStatus === 'onRequest' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>
                {imageBadgeLabel}
              </span>
            )}
          </div>

          {/* Миниатюры галереи */}
          {allImages.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {allImages.map((img) => (
                <button
                  key={img.url}
                  onClick={() => setSelectedImage(img.url)}
                  aria-label={img.alt || localize(product, 'name')}
                  className={`w-20 h-20 rounded-lg border-2 overflow-hidden flex-shrink-0 bg-slate-50 transition-all cursor-pointer ${
                    selectedImage === img.url ? 'border-emerald-600 ring-2 ring-emerald-100' : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <img {...getSanityImageProps(img.url, '80px', 200)} alt={getImageText(img.url, "alt")} title={getImageText(img.url, "title")} loading="lazy" decoding="async" onError={() => handleImageError(img.url)} className="w-full h-full object-contain p-1" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Правая колонка с информацией */}
        <div className="flex flex-col justify-between">
          <div>
            {product.sku && (
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                {t('Артикул (SKU):')} {product.sku}
              </p>
            )}
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-4">
              {productH1}
            </h1>
            {isPlantProduct(product) && product.scientificName && (
              <p className="text-sm italic text-slate-500 -mt-2 mb-3">{product.scientificName}</p>
            )}
            {isPlantProduct(product) && (
              <div className="mb-5 flex flex-wrap gap-2">
                {plantCare?.foliageType && careLabels.foliageType[plantCare.foliageType] && (
                  <span className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-800">🍃 {careLabels.foliageType[plantCare.foliageType]}</span>
                )}
                {['suitable', 'notSuitable'].includes(String(plantCare?.blackSeaCoast || '')) && (
                  <span className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-semibold ${plantCare?.blackSeaCoast === 'suitable' ? 'border-cyan-200 bg-cyan-50 text-cyan-800' : 'border-slate-200 bg-slate-50 text-slate-700'}`}>🌊 {careLabels.blackSeaCoast[plantCare!.blackSeaCoast!]}</span>
                )}
              </div>
            )}
            {isPlantProduct(product) && product.shortDescription && (
              <p className="mb-5 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">{localize(product, 'shortDescription')}</p>
            )}
            {!isPlantProduct(product) && product.shortDescription && (
              <p className="mb-5 max-w-2xl rounded-xl border border-slate-100 bg-slate-50 px-4 py-3 text-sm leading-6 text-slate-700 sm:text-base">{localize(product, 'shortDescription')}</p>
            )}

            {isPlantProduct(product) ? (
              <div className="mb-6 rounded-2xl border border-emerald-100 bg-gradient-to-b from-emerald-50/80 to-white p-4 shadow-sm sm:p-5">
                {plantSaleVariants.length > 0 && (
                  <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                    {language === 'ru' ? 'Выберите размер' : language === 'en' ? 'Choose a size' : 'Изберете размер'}
                    <select
                      value={selectedSaleVariantKey || (plantSaleVariants[0]._key || '0')}
                      onChange={(event) => setSelectedSaleVariantKey(event.target.value)}
                      className="w-full rounded-xl border border-emerald-200 bg-white px-3 py-3.5 font-semibold text-slate-800 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
                    >
                      {plantSaleVariants.map((variant, index) => {
                        const optionName = getSaleVariantName(variant)
                        const optionDetails = [
                          optionName,
                          typeof variant.saleHeightCm === 'number' ? formatPlantHeight(variant.saleHeightCm, language) : '',
                          typeof variant.containerVolumeL === 'number' ? variant.containerVolumeL + ' L' : '',
                        ].filter(Boolean).join(' · ')
                        return <option key={variant._key || index} value={variant._key || String(index)}>{optionDetails}</option>
                      })}
                    </select>
                  </label>
                )}
                {(typeof saleHeightCm === 'number' || typeof containerVolumeL === 'number' || selectedSaleVariant?.sku) && (
                  <div className="mt-3 flex flex-wrap gap-2 text-xs font-medium text-slate-700">
                    {typeof saleHeightCm === 'number' && <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">{language === 'ru' ? 'Высота' : language === 'en' ? 'Height' : 'Височина'}: {formatPlantHeight(saleHeightCm, language)}</span>}
                    {typeof containerVolumeL === 'number' && <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">{language === 'ru' ? 'Контейнер' : language === 'en' ? 'Container' : 'Контейнер'}: {containerVolumeL} L</span>}
                    {selectedSaleVariant?.sku && <span className="rounded-full border border-slate-200 bg-white px-3 py-1.5">SKU: {selectedSaleVariant.sku}</span>}
                  </div>
                )}
                <div className="mt-5 border-t border-emerald-100 pt-4">
                  <div className="flex flex-wrap items-baseline gap-3">
                  {hasPrice ? (
                    <span className="text-3xl font-extrabold text-emerald-800">{Number(currentPrice).toFixed(2)} €</span>
                  ) : (
                    <span className="text-2xl font-extrabold text-emerald-800">{language === 'ru' ? 'Цена по запросу' : language === 'en' ? 'Price on request' : 'Цена по запитване'}</span>
                  )}
                  {hasDiscount && <span className="text-lg text-slate-400 line-through">{Number(currentOldPrice).toFixed(2)} €</span>}
                  {hasDiscount && <span className="rounded-full bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-700">−{discountPercent}%</span>}
                  </div>
                  {hasPrice && product.vatIncluded !== false && <p className="mt-1 text-sm text-slate-500">{language === 'ru' ? 'Цена включает НДС.' : language === 'en' ? 'Price includes VAT.' : 'Цената е с включен ДДС.'}</p>}
                </div>
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className={`rounded-full px-3 py-1.5 text-xs font-bold ${plantStockStatus === 'inStock' ? 'bg-emerald-100 text-emerald-800' : plantStockStatus === 'outOfStock' ? 'bg-rose-100 text-rose-800' : 'bg-amber-100 text-amber-800'}`}>
                    {plantStockLabels[plantStockStatus] || plantStockLabels.onRequest}
                  </span>
                  {plantStockStatus === 'inStock' && typeof plantStockQuantity === 'number' && (
                    <span className="text-xs text-slate-600">{language === 'ru' ? 'Количество' : language === 'en' ? 'Quantity' : 'Количество'}: {plantStockQuantity}</span>
                  )}
                </div>
              </div>
            ) : (
              <div className="mb-6 rounded-2xl border border-emerald-100 bg-gradient-to-b from-emerald-50/80 to-white p-4 shadow-sm sm:p-5">
                <div className="flex flex-wrap items-baseline gap-3">
                  <span className="text-3xl font-extrabold tracking-tight text-emerald-900">{(product.priceEUR || 0).toFixed(2)} €</span>
                  {hasDiscount && <span className="text-lg text-slate-400 line-through">{Number(currentOldPrice).toFixed(2)} €</span>}
                  {hasDiscount && <span className="rounded-full bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-700">−{discountPercent}%</span>}
                </div>
                {hasDiscount && <p className="mt-1 text-sm font-semibold text-emerald-800">{language === 'ru' ? `Экономия: ${discountSaving.toFixed(2)} €` : language === 'en' ? `You save: ${discountSaving.toFixed(2)} €` : `Спестявате: ${discountSaving.toFixed(2)} €`}</p>}
                <p className="mt-1 text-sm text-slate-600">{language === 'ru' ? 'Цена включает НДС.' : language === 'en' ? 'Price includes VAT.' : 'Цената е с включен ДДС.'}</p>
                {imageBadgeStatus && imageBadgeLabel && (
                  <div className="mt-4 border-t border-emerald-100 pt-3">
                    <span className={`inline-flex rounded-full px-3 py-1.5 text-xs font-bold ${imageBadgeStatus === 'outOfStock' ? 'bg-rose-100 text-rose-800' : imageBadgeStatus === 'onRequest' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>{imageBadgeLabel}</span>
                  </div>
                )}
                {featuredEquipmentSpecifications.length > 0 && (
                  <div className="mt-4 grid grid-cols-1 gap-2 border-t border-emerald-100 pt-4 sm:grid-cols-2">
                    {featuredEquipmentSpecifications.map((spec, index) => (
                      <div key={`${localize(spec, 'name')}-${index}`} className="rounded-lg border border-white/80 bg-white/80 px-3 py-2.5">
                        <p className="text-xs font-medium text-slate-500">{localize(spec, 'name')}</p>
                        <p className="mt-1 text-sm font-bold text-slate-900">{localize(spec, 'value')} {spec.unit || ''}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

          </div>

          <div ref={isPlantProduct(product) ? purchaseActionsRef : undefined} className="pt-6 border-t border-slate-100 flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <span className="text-sm font-semibold text-slate-700">{t('Количество:')}</span>
              <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden bg-slate-50">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-slate-600 hover:bg-slate-200 transition cursor-pointer"
                >
                  -
                </button>
                <input
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  aria-label={language === 'ru' ? 'Количество товара' : language === 'en' ? 'Product quantity' : 'Количество на продукта'}
                  value={quantity}
                  onFocus={(event) => event.currentTarget.select()}
                  onChange={(event) => {
                    const nextQuantity = Number(event.target.value)
                    if (Number.isInteger(nextQuantity) && nextQuantity >= 1) setQuantity(nextQuantity)
                  }}
                  className="w-14 bg-transparent px-1 py-2 text-center font-semibold text-slate-800 text-sm outline-none"
                />
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 text-slate-600 hover:bg-slate-200 transition cursor-pointer"
                >
                  +
                </button>
              </div>
            </div>

            {isPlantProduct(product) && plantSaleVariants.length === 0 && (
              <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                {language === 'ru' ? 'Желаемый размер (необязательно)' : language === 'en' ? 'Preferred size (optional)' : 'Желан размер (по желание)'}
                <input type="text" value={requestedPlantSize} onChange={(event) => setRequestedPlantSize(event.target.value)} maxLength={120} placeholder={language === 'ru' ? 'Например: высота 100–120 см, контейнер 20 л' : language === 'en' ? 'E.g. 100–120 cm tall, 20 L container' : 'Напр. височина 100–120 см, контейнер 20 л'} className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 font-normal outline-none focus:border-emerald-500" />
              </label>
            )}

            {isPlantProduct(product) ? (
              <>
              <a
                href={plantWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-emerald-700 hover:bg-emerald-800 text-white font-bold py-3.5 px-6 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 no-underline"
              >
                <span aria-hidden="true">◉</span>
                {language === 'ru' ? 'Запросить через WhatsApp' : language === 'en' ? 'Enquire via WhatsApp' : 'Запитайте чрез WhatsApp'}
              </a>
              <button
                type="button"
                onClick={handleAdd}
                disabled={!hasPrice || plantStockStatus === 'outOfStock' || !selectedSaleVariant}
                className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-3.5 px-6 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                {language === 'ru' ? 'Добавить в корзину' : language === 'en' ? 'Add to cart' : 'Добави в количката'}
              </button>
              {addedNotification && (
                <div className="p-3 bg-emerald-50 text-emerald-800 text-sm rounded-lg text-center font-medium">
                  {language === 'ru' ? 'Растение добавлено в корзину.' : language === 'en' ? 'Plant added to cart.' : 'Растението е добавено в количката.'}
                </div>
              )}
              <button type="button" onClick={onNavigateContacts} className="text-sm font-semibold text-emerald-800 hover:text-emerald-600 transition cursor-pointer">
                {language === 'ru' ? 'Другие способы связи' : language === 'en' ? 'Other contact options' : 'Други начини за връзка'}
              </button>
              </>
            ) : (
            <button
              ref={equipmentPurchaseButtonRef}
              onClick={handleAdd}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3.5 px-6 rounded-xl transition-colors shadow-sm flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>{t('Добави в количката')}</span>
            </button>
            )}

            {!isPlantProduct(product) && addedNotification && (
              <div className="p-3 bg-emerald-50 text-emerald-800 text-sm rounded-lg text-center font-medium">
                {t('Продуктът е добавен успешно в кошницата!')}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Технические характеристики */}
      {localizedSpecifications.length > 0 && (
        <section className="mb-12 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm md:p-8">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 className="text-xl font-bold text-slate-900">{t('Технически характеристики')}</h2>
              <p className="mt-1 text-sm text-slate-500">{language === 'ru' ? 'Все параметры, указанные для этого товара.' : language === 'en' ? 'All specifications provided for this product.' : 'Всички посочени параметри за този продукт.'}</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">{localizedSpecifications.length}</span>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {localizedSpecifications.map((spec, i) => (
              <div key={`${localize(spec, 'name')}-${i}`} className="flex min-h-14 items-center justify-between gap-4 rounded-xl border border-slate-100 bg-slate-50/80 px-4 py-3">
                <span className="text-sm font-medium text-slate-600">{localize(spec, 'name')}</span>
                <span className="text-right text-sm font-bold text-slate-900">{localize(spec, 'value')} {spec.unit || ''}</span>
              </div>
            ))}
          </div>
        </section>
      )}


      {isPlantProduct(product) && hasBotanicalCare && (
        <section className="mb-12 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6 md:p-8">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">{language === 'ru' ? 'Характеристики и условия выращивания' : language === 'en' ? 'Plant characteristics and growing conditions' : 'Характеристики и условия на отглеждане'}</h2>
            <p className="mt-1 text-sm text-slate-500">{language === 'ru' ? 'Показаны только заполненные характеристики.' : language === 'en' ? 'Only available characteristics are shown.' : 'Показани са само попълнените характеристики.'}</p>
          </div>
          <div className="space-y-6">
            <div>
              <h3 className="mb-3 border-b border-slate-100 pb-2 text-sm font-bold uppercase tracking-wide text-slate-500">{language === 'ru' ? 'Основные характеристики' : language === 'en' ? 'Key characteristics' : 'Основни характеристики'}</h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {typeof plantCare?.adultHeightCm === 'number' && plantCare.adultHeightCm > 0 && <article className="rounded-xl border border-emerald-100 bg-emerald-50/40 p-4"><div className="text-sm font-semibold text-slate-700">📏 {language === 'ru' ? 'Высота взрослого растения' : language === 'en' ? 'Mature plant height' : 'Височина на възрастното растение'}</div><p className="mt-2 font-bold text-slate-900">{formatPlantHeight(plantCare.adultHeightCm, language)}</p></article>}
                {plantCare?.foliageType && careLabels.foliageType[plantCare.foliageType] && <article className="rounded-xl border border-green-100 bg-green-50/40 p-4"><div className="text-sm font-semibold text-slate-700">🍃 {language === 'ru' ? 'Тип листвы' : language === 'en' ? 'Foliage type' : 'Тип листна маса'}</div><p className="mt-2 font-bold text-slate-900">{careLabels.foliageType[plantCare.foliageType]}</p></article>}
                {Array.isArray(plantCare?.floweringSeason) && plantCare.floweringSeason.length > 0 && <article className="rounded-xl border border-pink-100 bg-pink-50/40 p-4"><div className="text-sm font-semibold text-slate-700">🌸 {language === 'ru' ? 'Период цветения' : language === 'en' ? 'Flowering season' : 'Период на цъфтеж'}</div><p className="mt-2 font-bold text-slate-900">{formatSeasons(plantCare.floweringSeason)}</p></article>}
                {Array.isArray(plantCare?.plantingSeason) && plantCare.plantingSeason.length > 0 && <article className="rounded-xl border border-lime-100 bg-lime-50/40 p-4"><div className="text-sm font-semibold text-slate-700">🌱 {language === 'ru' ? 'Период посадки' : language === 'en' ? 'Planting season' : 'Период на засаждане'}</div><p className="mt-2 font-bold text-slate-900">{formatSeasons(plantCare.plantingSeason)}</p></article>}
              </div>
            </div>
            <div>
              <h3 className="mb-3 border-b border-slate-100 pb-2 text-sm font-bold uppercase tracking-wide text-slate-500">{language === 'ru' ? 'Условия выращивания' : language === 'en' ? 'Growing conditions' : 'Условия на отглеждане'}</h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {plantCare?.light && careLabels.light[plantCare.light] && <article className="rounded-xl border border-amber-100 bg-amber-50/50 p-4"><div className="text-sm font-semibold text-slate-700">☀️ {language === 'ru' ? 'Освещение' : language === 'en' ? 'Light' : 'Осветление'}</div><p className="mt-2 font-bold text-slate-900">{careLabels.light[plantCare.light]}</p>{renderLevelIndicator(plantCare.light === 'sun' ? 3 : plantCare.light === 'partialShade' ? 2 : 1)}</article>}
                {plantCare?.waterNeeds && careLabels.waterNeeds[plantCare.waterNeeds] && <article className="rounded-xl border border-sky-100 bg-sky-50/50 p-4"><div className="text-sm font-semibold text-slate-700">💧 {language === 'ru' ? 'Потребность в воде' : language === 'en' ? 'Water needs' : 'Нужда от поливане'}</div><p className="mt-2 font-bold text-slate-900">{careLabels.waterNeeds[plantCare.waterNeeds]}</p>{renderLevelIndicator(plantCare.waterNeeds === 'low' ? 1 : plantCare.waterNeeds === 'medium' ? 2 : 3)}</article>}
                {typeof plantCare?.minWinterTempC === 'number' && <article className="rounded-xl border border-blue-100 bg-blue-50/50 p-4"><div className="text-sm font-semibold text-slate-700">❄️ {language === 'ru' ? 'Минимальная зимняя температура' : language === 'en' ? 'Minimum winter temperature' : 'Минимална зимна температура'}</div><p className="mt-2 text-xl font-extrabold text-slate-900">{winterTemperatureLabel}</p></article>}
                {['suitable', 'notSuitable'].includes(String(plantCare?.blackSeaCoast || '')) && <article className="rounded-xl border border-cyan-100 bg-cyan-50/40 p-4"><div className="text-sm font-semibold text-slate-700">🌊 {language === 'ru' ? 'Пригодность для Черноморья' : language === 'en' ? 'Black Sea coast suitability' : 'Пригодност за Черноморието'}</div><p className="mt-2 font-bold text-slate-900">{careLabels.blackSeaCoast[plantCare!.blackSeaCoast!]}</p></article>}
              </div>
            </div>
          </div>
        </section>
      )}
      {isPlantProduct(product) && careGuideBlocks.length > 0 && (
        <section className="mb-12 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6 md:p-8">
          <h2 className="mb-2 text-xl font-bold text-slate-900">{language === 'ru' ? 'Руководство по уходу' : language === 'en' ? 'Plant care guide' : 'Ръководство за отглеждане'}</h2>
          {language !== 'bg' && <p className="mb-4 text-xs text-slate-500">{language === 'ru' ? 'Это руководство предоставлено на болгарском языке.' : 'This guide is provided in Bulgarian.'}</p>}
          <details className="group rounded-xl border border-emerald-100 bg-emerald-50/30 p-4">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 font-semibold text-emerald-900 marker:hidden">
              <span>{language === 'ru' ? 'Открыть рекомендации по уходу' : language === 'en' ? 'Open care recommendations' : 'Отворете препоръките за грижа'}</span>
              <span aria-hidden="true" className="text-lg transition-transform group-open:rotate-180">⌄</span>
            </summary>
            <div className="mt-4 space-y-3 border-t border-emerald-100 pt-4 text-sm leading-7 text-slate-600">{renderCareGuideBlocks(careGuideBlocks)}</div>
          </details>
        </section>
      )}

      {isPlantProduct(product) && product.recommendedIrrigation && (
        <section className="mb-12 rounded-2xl border border-emerald-100 bg-emerald-50/40 p-6 shadow-sm md:p-8">
          <h2 className="mb-3 text-xl font-bold text-slate-900">{language === 'ru' ? 'Рекомендуемая система полива' : language === 'en' ? 'Recommended irrigation system' : 'Препоръчителна система за напояване'}</h2>
          <p className="mb-4 text-sm text-slate-600">{({
            drip: language === 'ru' ? 'Капельный полив' : language === 'en' ? 'Drip irrigation' : 'Капково напояване',
            rotator: language === 'ru' ? 'Ротаторные форсунки' : language === 'en' ? 'Rotator nozzles' : 'Ротаторни дюзи',
            root: language === 'ru' ? 'Корневой полив' : language === 'en' ? 'Root irrigation' : 'Кореново напояване',
            mist: language === 'ru' ? 'Туманообразование' : language === 'en' ? 'Misting' : 'Мъглуване',
          } as Record<string, string>)[product.recommendedIrrigation.irrigationType || ''] || noCareData}</p>
          {product.recommendedIrrigationProduct ? (
            <a href={localizedHref(`/product/${encodeURIComponent(product.recommendedIrrigationProduct.slug?.current || product.recommendedIrrigationProduct._id)}`, language)} onClick={(event) => handleInternalLinkClick(event, () => onNavigateProduct(product.recommendedIrrigationProduct!.slug?.current || product.recommendedIrrigationProduct!._id))} className="flex flex-col gap-3 rounded-xl border border-emerald-100 bg-white p-4 no-underline transition hover:shadow-md sm:flex-row sm:items-center">
              {product.recommendedIrrigationProduct.imageUrl && <img {...getSanityImageProps(product.recommendedIrrigationProduct.imageUrl, '96px', 240)} alt={localize(product.recommendedIrrigationProduct, 'name')} className="h-24 w-24 rounded-lg bg-slate-50 object-contain p-2" loading="lazy" decoding="async" />}
              <span className="flex-1 font-semibold text-slate-900">{localize(product.recommendedIrrigationProduct, 'name')}</span>
              <span className="font-bold text-emerald-800">{Number(product.recommendedIrrigationProduct.priceEUR || 0).toFixed(2)} €</span>
              <span className="text-sm font-semibold text-emerald-700">{language === 'ru' ? 'Посмотреть товар →' : language === 'en' ? 'View product →' : 'Виж продукта →'}</span>
            </a>
          ) : product.recommendedIrrigation.productSlug ? (
            <p className="text-xs text-amber-700">{language === 'ru' ? 'Связанный товар полива пока не найден в каталоге.' : language === 'en' ? 'The linked irrigation product was not found in the catalogue.' : 'Свързаният продукт за напояване не е намерен в каталога.'}</p>
          ) : null}
        </section>
      )}

      {/* Форматирано описание: старите текстови полета и Portable Text се поддържат */}
      {hasDescription && (
        <section className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6 md:p-8 mb-12">
          <h2 className="text-xl font-bold text-slate-900 mb-4">{t('Описание')}</h2>
          <RichText
            value={localizedDescription}
            language={language}
            onNavigateInternalPath={onNavigateInternalPath}
            className="text-slate-600 text-base leading-relaxed"
          />
        </section>
      )}

      <KitComponents
        items={product.kitComponents}
        language={language}
        title={t('Състав на комплекта')}
        onNavigateProduct={onNavigateProduct}
      />

      {/* Съвместимост на продукта */}
      {((localize(product, 'compatibility') as string[] | undefined) || product.compatibility || []).length > 0 && (
        <section className="mb-12 rounded-2xl border border-cyan-100 bg-cyan-50/30 p-5 shadow-sm md:p-8">
          <h2 className="mb-2 text-xl font-bold text-slate-900">{t('Съвместимост')}</h2>
          <p className="mb-4 text-sm text-slate-600">{language === 'ru' ? 'Проверьте совместимость перед покупкой.' : language === 'en' ? 'Check compatibility before purchasing.' : 'Проверете съвместимостта преди покупка.'}</p>
          <div className="flex flex-wrap gap-2">
            {(((localize(product, 'compatibility') as string[] | undefined) || product.compatibility) || []).map((item, index) => (
              <span key={index} className="rounded-lg border border-cyan-100 bg-white px-3 py-2 text-sm font-medium text-slate-700">{item}</span>
            ))}
          </div>
        </section>
      )}

      {(product.manualPDFUrl || product.catalogPDFUrl || (product.documents && product.documents.length > 0)) && (
        <section className="mb-12 rounded-2xl border border-sky-100 bg-sky-50/30 p-5 shadow-sm md:p-8">
          <h2 className="mb-2 text-xl font-bold text-slate-900">{t('Документи и инструкции')}</h2>
          <p className="mb-4 text-sm text-slate-600">{language === 'ru' ? 'Инструкции и каталоги производителя для ознакомления.' : language === 'en' ? 'Manufacturer manuals and catalogues for reference.' : 'Инструкции и каталози на производителя за справка.'}</p>
          <div className="flex flex-col gap-2">
            {product.manualPDFUrl && <a href={product.manualPDFUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 rounded-xl border border-sky-100 bg-white px-4 py-3 text-sm font-semibold text-sky-800 transition hover:bg-sky-50">{t('Изтегляне на инструкция (PDF)')} <span aria-hidden="true">↓</span></a>}
            {product.catalogPDFUrl && <a href={product.catalogPDFUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 rounded-xl border border-sky-100 bg-white px-4 py-3 text-sm font-semibold text-sky-800 transition hover:bg-sky-50">{t('Изтегляне на каталог (PDF)')} <span aria-hidden="true">↓</span></a>}
            {product.documents?.map((doc, i) => (
              <a key={i} href={doc.fileUrl} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 rounded-xl border border-sky-100 bg-white px-4 py-3 text-sm font-semibold text-sky-800 transition hover:bg-sky-50">
                <span>{localize(doc, 'title')}</span><span className="text-xs font-bold uppercase">{t('Изтегляне ↓')}</span>
              </a>
            ))}
          </div>
        </section>
      )}

      {relatedContentItems.length > 0 ? (
        <section className="mb-12">
          <h2 className="text-xl font-bold text-slate-900 mb-6">
            {language === 'ru' ? 'Полезные материалы и услуги' : language === 'en' ? 'Useful resources and services' : 'Полезни материали и услуги'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {relatedContentItems.map((item) => {
              const itemTitle = item.linkLabel || (item._type === 'blogPost'
                ? (item.translations?.[language]?.title || item.translations?.bg?.title || item.title || '')
                : (item.translations?.[language]?.name || item.name || ''))
              const itemDescription = item.translations?.[language]?.shortDescription
                || item.translations?.bg?.shortDescription
                || item.shortDescription
              const itemImageAlt = language === 'ru'
                ? (item.imageAltRu || item.imageAlt || itemTitle)
                : language === 'en'
                  ? (item.imageAltEn || item.imageAlt || itemTitle)
                  : (item.imageAlt || itemTitle)
              const itemHref = item._type === 'service'
                ? `/services/${encodeURIComponent(item.slug!.current)}`
                : `/blog/${encodeURIComponent(item.slug!.current)}`

              return (
                <a
                  key={item._id}
                  href={localizedHref(itemHref, language)}
                  className="group overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm hover:shadow-md transition no-underline"
                >
                  {item.imageUrl ? (
                    <img {...getSanityImageProps(item.imageUrl, '(min-width: 768px) 33vw, 50vw')} alt={itemImageAlt} title={itemImageAlt} className="h-40 w-full object-cover" loading="lazy" decoding="async" />
                  ) : (
                    <div className="h-40 bg-slate-100" />
                  )}
                  <div className="p-4">
                    <span className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                      {item._type === 'service'
                        ? (language === 'ru' ? 'Услуга Florial' : language === 'en' ? 'Florial service' : 'Услуга Florial')
                        : (language === 'ru' ? 'Статья' : language === 'en' ? 'Article' : 'Статия')}
                    </span>
                    <h3 className="mt-2 font-bold text-slate-900 leading-snug group-hover:text-emerald-800">{itemTitle}</h3>
                    {itemDescription && <p className="mt-2 text-sm text-slate-600 line-clamp-3">{itemDescription}</p>}
                    <span className="mt-3 inline-block text-sm font-semibold text-emerald-700">
                      {language === 'ru' ? 'Подробнее →' : language === 'en' ? 'Read more →' : 'Научете повече →'}
                    </span>
                  </div>
                </a>
              )
            })}
          </div>
        </section>
      ) : (
        <ValveServiceCrosslink product={product} language={language} />
      )}

      {/* Често купувани заедно — редактират се чрез relatedProducts в Sanity */}
      {product.relatedProducts && product.relatedProducts.length > 0 && (
        <section className="mb-12">
          <h2 className="text-xl font-bold text-slate-900 mb-6">
            {language === 'ru' ? 'С этим товаром покупают' : language === 'en' ? 'Frequently bought together' : 'Често купувани заедно'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {product.relatedProducts.filter(item => item._id !== product._id).slice(0, 5).map(item => (
              <article key={item._id} className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm hover:shadow-md transition flex flex-col">
                <a
                  href={localizedHref(`/product/${encodeURIComponent(item.slug?.current || item._id)}`, language)}
                  onClick={(event) => handleInternalLinkClick(event, () => onNavigateProduct(item.slug?.current || item._id))}
                  className="no-underline flex-1"
                >
                  <div className="h-36 bg-slate-50 rounded-lg mb-3 flex items-center justify-center">
                    {item.imageUrl ? (
                      <img {...getSanityImageProps(item.imageUrl, '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw')} alt={getProductImageText(String(localize(item, 'name') || item.name), language, 0, 'alt')} title={getProductImageText(String(localize(item, 'name') || item.name), language, 0, 'title')} className="h-full w-full object-contain p-2" loading="lazy" decoding="async" />
                    ) : (
                      <span className="text-xs text-slate-400">{t('Няма снимка')}</span>
                    )}
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm leading-snug line-clamp-3 mb-2">{localize(item, 'name')}</h3>
                  {item.sku && <p className="text-xs text-slate-400 mb-2">{t('Артикул (SKU):')} {item.sku}</p>}
                </a>
                <div className="mt-3 pt-3 border-t border-slate-100">
                  <p className="font-bold text-emerald-800 mb-1">{(item.priceEUR || 0).toFixed(2)} €</p>
                  <p className="text-xs text-slate-500 mb-3">{language === 'ru' ? 'Цена включает НДС.' : language === 'en' ? 'Price includes VAT.' : 'Цената е с включен ДДС.'}</p>
                  <button
                    type="button"
                    onClick={() => onAddToCart(item, 1)}
                    className="w-full bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold py-2.5 px-3 rounded-lg transition-colors"
                  >
                    {language === 'ru' ? 'Добавить в корзину' : language === 'en' ? 'Add to cart' : 'Добави в количката'}
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Совместимые продукты */}
      {product.compatibleProducts && product.compatibleProducts.length > 0 && (
        <section className="mb-12">
          <h2 className="text-xl font-bold text-slate-900 mb-6">{t('Съвместими продукти')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {product.compatibleProducts.map(item => (
              <a
                key={item._id}
                href={localizedHref(`/product/${encodeURIComponent(item.slug?.current || item._id)}`, language)}
                onClick={(event) => handleInternalLinkClick(event, () => onNavigateProduct(item.slug?.current || item._id))}
                className="bg-white rounded-xl border border-slate-100 p-4 shadow-sm hover:shadow-md transition cursor-pointer flex flex-col justify-between no-underline"
              >
                <div>
                  <div className="h-40 bg-slate-50 rounded-lg mb-3 flex items-center justify-center">
                    {item.imageUrl ? (
                      <img {...getSanityImageProps(item.imageUrl, '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw')} alt={getProductImageText(String(localize(item, "name") || item.name), language, 0, "alt")} title={getProductImageText(String(localize(item, "name") || item.name), language, 0, "title")} loading="lazy" decoding="async" className="h-full w-full object-contain p-2" />
                    ) : (
                      <span className="text-xs text-slate-400">{t('Няма снимка')}</span>
                    )}
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm line-clamp-2 mb-1">{localize(item, 'name')}</h3>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-100">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-emerald-800">{(item.priceEUR || 0).toFixed(2)} €</span>
                    <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1.5 rounded-lg">{t('Виж')}</span>
                  </div>
                  <p className="mt-1 text-xs text-slate-500">{language === 'ru' ? 'Цена включает НДС.' : language === 'en' ? 'Price includes VAT.' : 'Цената е с включен ДДС.'}</p>
                </div>
              </a>
            ))}
          </div>
        </section>
      )}
      {!purchaseActionsInView && (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-emerald-100 bg-white/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-8px_24px_rgba(15,23,42,0.08)] backdrop-blur lg:hidden">
          <div className="mx-auto flex max-w-7xl items-center gap-3">
            <div className="min-w-0 flex-1">
              <p className="truncate text-xs text-slate-500">{isPlantProduct(product) ? (language === 'ru' ? 'Цена выбранного варианта' : language === 'en' ? 'Selected option price' : 'Цена на избрания вариант') : (language === 'ru' ? 'Цена товара' : language === 'en' ? 'Product price' : 'Цена на продукта')}</p>
              <p className="text-lg font-extrabold leading-tight text-emerald-800">{hasPrice ? `${Number(currentPrice).toFixed(2)} €` : (language === 'ru' ? 'Цена по запросу' : language === 'en' ? 'Price on request' : 'Цена по запитване')}</p>
            </div>
            {isPlantProduct(product) ? (
              hasPrice && plantStockStatus !== 'outOfStock' && selectedSaleVariant ? (
                <button type="button" onClick={handleAdd} className="min-h-12 flex-1 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800">
                  {language === 'ru' ? 'Добавить в корзину' : language === 'en' ? 'Add to cart' : 'Добави в количката'}
                </button>
              ) : (
                <a href={plantWhatsAppUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-12 flex-1 items-center justify-center rounded-xl bg-emerald-700 px-4 py-3 text-center text-sm font-bold text-white no-underline shadow-sm transition hover:bg-emerald-800">
                  {language === 'ru' ? 'Уточнить в WhatsApp' : language === 'en' ? 'Enquire on WhatsApp' : 'Запитайте чрез WhatsApp'}
                </a>
              )
            ) : (
              <button type="button" onClick={handleAdd} className="min-h-12 flex-1 rounded-xl bg-emerald-700 px-4 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-emerald-800">{t('Добави в количката')}</button>
            )}
          </div>
        </div>
      )}
    </main>
  )
}
