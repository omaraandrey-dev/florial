import React, { useState } from 'react'
import './Header.css'
import { useI18n, type Language } from '../lib/i18n'
import { handleInternalLinkClick, localizedHref } from '../lib/navigation'
import { getSanityImageProps } from '../lib/sanityImage'
import type { CartItem } from '../types'

type StaticMenuItem = { slug: string; title: Record<Language, string> }

// Stable brand identity: no Sanity Content Lake/API query is needed for Header branding.
const FLORIAL_BRAND = {
  name: 'Florial',
  logoUrl: 'https://cdn.sanity.io/images/bxvcy0qs/production/70904998847fbf96afd2f2994203b4ddc45a75f2-841x289.png',
  logoWidth: 841,
  logoHeight: 289,
  logoAlt: {
    bg: 'Официално лого на градински център Florial в България — синя водна капка, зелено листо и надпис FLORIAL ГРАДИНСКИ ЦЕНТЪР',
    ru: 'Логотип Florial: синяя капля воды, зелёный лист и надпись «Садовый центр»',
    en: 'Florial logo with a blue water droplet, green leaf and Garden Centre lettering',
  },
  logoTitle: {
    bg: 'Официално лого на Florial — градински център',
    ru: 'Официальный логотип Florial — садовый центр',
    en: 'Official Florial logo — garden centre',
  },
} as const

const PLANT_MENU_ITEMS: StaticMenuItem[] = [
  { slug: 'palmi-yuki', title: { bg: 'Палми и юки', ru: 'Пальмы и юкки', en: 'Palms and Yuccas' } },
  { slug: 'maslini', title: { bg: 'Маслини', ru: 'Оливы', en: 'Olive Trees' } },
  { slug: 'tsitrusi', title: { bg: 'Цитруси', ru: 'Цитрусовые', en: 'Citrus Plants' } },
  { slug: 'darveta-i-hrasti', title: { bg: 'Дървета и декоративни храсти', ru: 'Деревья и декоративные кустарники', en: 'Trees and Ornamental Shrubs' } },
  { slug: 'tsvetya-i-rozi', title: { bg: 'Цветя и рози', ru: 'Цветы и розы', en: 'Flowers and Roses' } },
  { slug: 'ekzotichni-rasteniya', title: { bg: 'Екзотични растения', ru: 'Экзотические растения', en: 'Exotic Plants' } },
  { slug: 'soliteri-edrorazmerni', title: { bg: 'Солитери и едроразмерни растения', ru: 'Солитеры и крупномерные растения', en: 'Specimen and Large Plants' } },
  { slug: 'igol_listni', title: { bg: 'Иглолистни дървета и храсти', ru: 'Хвойные деревья и кустарники', en: 'Coniferous Trees and Shrubs' } },
  { slug: 'shirokolistni-darveta', title: { bg: 'Широколистни дървета', ru: 'Лиственные деревья', en: 'Broadleaf Trees' } },
  { slug: 'rasteniya-zhiv-plet', title: { bg: 'Растения за жив плет', ru: 'Растения для живой изгороди', en: 'Hedge Plants' } },
  { slug: 'tsaftyashti-hrasti', title: { bg: 'Цъфтящи декоративни храсти', ru: 'Цветущие декоративные кустарники', en: 'Flowering Ornamental Shrubs' } },
  { slug: 'mnogogodishni-tsvetya', title: { bg: 'Многогодишни цветя', ru: 'Многолетние цветы', en: 'Perennial Flowers' } },
  { slug: 'sezonni-tsvetya', title: { bg: 'Сезонни цветя', ru: 'Сезонные цветы', en: 'Seasonal Flowers' } },
  { slug: 'pochvopokrivni', title: { bg: 'Почвопокривни растения', ru: 'Почвопокровные растения', en: 'Ground Cover Plants' } },
  { slug: 'dekorativni-trevi', title: { bg: 'Декоративни треви и злаци', ru: 'Декоративные травы и злаки', en: 'Ornamental Grasses' } },
  { slug: 'interiorni-rasteniya', title: { bg: 'Интериорни растения', ru: 'Комнатные растения', en: 'Indoor Plants' } },
]

const IRRIGATION_MENU_ITEMS: StaticMenuItem[] = [
  { slug: 'controllers', title: { bg: 'Контролери', ru: 'Контроллеры полива', en: 'Irrigation Controllers' } },
  { slug: 'sprinklers', title: { bg: 'Разпръсквачи', ru: 'Дождеватели', en: 'Sprinklers' } },
  { slug: 'nozzles', title: { bg: 'Дюзи', ru: 'Форсунки', en: 'Nozzles' } },
  { slug: 'shahti', title: { bg: 'Шахти', ru: 'Клапанные боксы', en: 'Valve Boxes' } },
  { slug: 'klapani', title: { bg: 'Клапани', ru: 'Клапаны для полива', en: 'Irrigation Valves' } },
  { slug: 'trabi-fitingi-aksesoari', title: { bg: 'Тръби, фитинги и аксесоари', ru: 'Трубы, фитинги и аксессуары', en: 'Pipes, Fittings & Accessories' } },
  { slug: 'drugi-komponenti-za-polivane', title: { bg: 'Други компоненти за поливане', ru: 'Другие компоненты для полива', en: 'Other Irrigation Components' } },
  { slug: 'gotovi-komplekti-za-polivane', title: { bg: 'Готови комплекти за автоматично поливане', ru: 'Готовые комплекты автоматического полива', en: 'Ready-made Automatic Irrigation Kits' } },
  { slug: 'filtri-regulatori-nalyagane', title: { bg: 'Филтри и регулатори на налягане', ru: 'Фильтры и регуляторы давления', en: 'Filters & Pressure Regulators' } },
  { slug: 'kapkovo-napoyavane', title: { bg: 'Капково напояване', ru: 'Капельный полив', en: 'Drip Irrigation' } },
]

const SERVICE_MENU_ITEMS: StaticMenuItem[] = [
  { slug: 'all', title: { bg: 'Всички услуги', ru: 'Все услуги', en: 'All services' } },
  { slug: 'landscape', title: { bg: 'Ландшафтен дизайн', ru: 'Ландшафтный дизайн', en: 'Landscape Design' } },
  { slug: 'gardening', title: { bg: 'Озеленяване', ru: 'Озеленение', en: 'Gardening' } },
  { slug: 'irrigation', title: { bg: 'Поливни системи', ru: 'Системы полива', en: 'Irrigation Systems' } },
  { slug: 'lawn', title: { bg: 'Тревен чим', ru: 'Рулонный газон', en: 'Roll Turf' } },
  { slug: 'delivery', title: { bg: 'Доставка на поливно оборудване за инженери', ru: 'Доставка оборудования для специалистов по поливу', en: 'Irrigation Equipment Delivery for Professionals' } },
]

const PORTFOLIO_ARTICLES: { slug: string; title: Record<Language, string> }[] = [
  { slug: 'podroben-landshaften-proekt-gradina', title: { bg: 'Подробен ландшафтен проект за градина', ru: 'Подробный ландшафтный проект сада', en: 'Detailed garden landscape project' } },
  { slug: 'cena-sistema-avtomatichno-napoyavane-burgas', title: { bg: 'Цена на автоматична поливна система в Несебър', ru: 'Стоимость системы автоматического полива в Несебре', en: 'Automatic irrigation system cost in Nessebar' } },
  { slug: 'nov-vnos-palmi-2025', title: { bg: 'Палми за градината', ru: 'Пальмы для сада', en: 'Palm trees for the garden' } },
  { slug: 'maslina-sredizemnomorie', title: { bg: 'Маслината в градината', ru: 'Олива в саду', en: 'Olive tree in the garden' } },
]

interface HeaderProps {
  cart: CartItem[]
  onNavigateHome: () => void
  onNavigateCategory: (slug?: string, id?: string) => void
  onNavigateContacts: () => void
  onNavigateCart: () => void
  onSearch: (query: string) => void
}

export function Header({
  cart,
  onNavigateCategory,
  onNavigateContacts,
  onNavigateCart,
  onSearch,
}: HeaderProps) {
  const { t, language, setLanguage } = useI18n()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false)
  const [isPlantsOpen, setIsPlantsOpen] = useState(false)
  const [isServicesOpen, setIsServicesOpen] = useState(false)
  const [isPortfolioOpen, setIsPortfolioOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [logoFailed, setLogoFailed] = useState(false)

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalCartPrice = cart.reduce(
    (sum, item) => sum + (item.product.priceEUR || 0) * item.quantity,
    0
  )

  const logoImageProps = getSanityImageProps(FLORIAL_BRAND.logoUrl, '(min-width: 768px) 200px, (min-width: 640px) 156px, 80px', 480)
  const logoAccessibleAlt = FLORIAL_BRAND.logoAlt[language]
  const logoImageTitle = FLORIAL_BRAND.logoTitle[language]
  const logoHomeLabel = language === 'ru'
    ? 'Florial — главная страница'
    : language === 'en'
      ? 'Florial — home page'
      : 'Florial — начална страница'

  const closeMenu = () => {
    setIsMenuOpen(false)
    setIsCategoriesOpen(false)
    setIsPlantsOpen(false)
    setIsServicesOpen(false)
    setIsPortfolioOpen(false)
  }

  const submitSearch = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const query = searchQuery.trim()
    if (!query) return
    closeMenu()
    onSearch(query)
  }

  const toggleCategories = () => {
    setIsCategoriesOpen((previous) => !previous)
    setIsPlantsOpen(false)
    setIsServicesOpen(false)
    setIsPortfolioOpen(false)
  }

  const togglePlants = () => {
    setIsPlantsOpen((previous) => !previous)
    setIsCategoriesOpen(false)
    setIsServicesOpen(false)
    setIsPortfolioOpen(false)
  }

  const toggleServices = () => {
    setIsServicesOpen((previous) => !previous)
    setIsCategoriesOpen(false)
    setIsPlantsOpen(false)
    setIsPortfolioOpen(false)
  }

  const togglePortfolio = () => {
    setIsPortfolioOpen((previous) => !previous)
    setIsCategoriesOpen(false)
    setIsPlantsOpen(false)
    setIsServicesOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white shadow-sm">
      <div className="w-full px-3 sm:px-5 lg:px-8">
        <div className="florial-header-row grid min-h-[84px] grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-2 py-2 sm:gap-3 sm:py-3 md:min-h-[120px] md:gap-6 md:py-4">
          {/* Logo: увеличен и прижат к левому краю контейнера */}
          <a
            href={localizedHref('/', language)}
            onClick={closeMenu}
            aria-label={logoHomeLabel}
            className="florial-header-logo flex h-full min-w-0 shrink-0 items-center justify-start text-left no-underline"
          >
            {!logoFailed ? (
              <img
                {...logoImageProps}
                alt={logoAccessibleAlt}
                title={logoImageTitle}
                width={logoImageProps.width || FLORIAL_BRAND.logoWidth}
                height={logoImageProps.height || FLORIAL_BRAND.logoHeight}
                loading="eager"
                decoding="async"
                className="florial-header-logo-image block h-[60px] max-w-[100px] object-contain object-left sm:h-[78px] sm:max-w-[160px] md:h-[100px] md:max-w-[230px]"
                onError={() => setLogoFailed(true)}
              />
            ) : (
              <span className="florial-header-logo-fallback text-lg font-black tracking-tight text-emerald-800 sm:text-2xl md:text-3xl">
                {FLORIAL_BRAND.name.toUpperCase()}<span className="text-emerald-500">.BG</span>
              </span>
            )}
          </a>

          {/* Поиск товаров по центру */}
          <form onSubmit={submitSearch} role="search" className="florial-header-search mx-auto flex w-full max-w-2xl items-center">
            <div className="florial-header-search-shell flex w-full items-center overflow-hidden rounded-xl border border-slate-300 bg-slate-50 transition focus-within:border-emerald-600 focus-within:bg-white focus-within:ring-2 focus-within:ring-emerald-100">
              <svg className="florial-header-search-icon ml-3 h-5 w-5 shrink-0 text-slate-500 sm:ml-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <circle cx="11" cy="11" r="7" strokeWidth="2" />
                <path d="m16 16 4 4" strokeWidth="2" strokeLinecap="round" />
              </svg>
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder={t('Търсене на продукти...')}
                aria-label={t('Търсене на продукти')}
                className="florial-header-search-input min-w-0 flex-1 bg-transparent px-2 py-3 text-sm text-slate-800 outline-none placeholder:text-slate-400 sm:px-3 sm:text-base"
              />
              <button
                type="submit"
                aria-label={t('Търси')}
                disabled={!searchQuery.trim()}
                className="florial-header-search-submit m-1 shrink-0 rounded-lg bg-emerald-700 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50 sm:px-5"
              >
                <span className="florial-header-search-label hidden sm:inline">{t('Търси')}</span>
                <svg className="florial-header-search-arrow h-5 w-5 sm:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path d="M5 12h14m-6-6 6 6-6 6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </form>

          {/* Количка и меню */}
          <div className="florial-header-actions flex shrink-0 items-center justify-end gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => {
                closeMenu()
                onNavigateCart()
              }}
              aria-label={`Количка: ${totalCartCount} продукта`}
              className="florial-header-cart relative flex h-11 items-center justify-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 text-emerald-900 transition hover:bg-emerald-100 md:h-12 md:px-4"
            >
              <svg className="florial-header-cart-icon h-6 w-6 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                <path d="M3 3h2l2.5 11h10l3-8H6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="9" cy="19" r="1.5" />
                <circle cx="17" cy="19" r="1.5" />
              </svg>
              <span className="hidden text-sm font-semibold lg:inline">{t('Количка')}</span>
              <span className="text-sm font-bold">{totalCartCount}</span>
              {totalCartPrice > 0 && (
                <span className="hidden rounded-md bg-emerald-200/60 px-2 py-0.5 text-xs font-extrabold text-emerald-800 xl:inline">
                  {totalCartPrice.toFixed(2)} €
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setIsMenuOpen((previous) => !previous)
                setIsCategoriesOpen(false)
                setIsPlantsOpen(false)
                setIsServicesOpen(false)
                setIsPortfolioOpen(false)
              }}
              aria-label={isMenuOpen ? (language === 'en' ? 'Close menu' : language === 'ru' ? 'Закрыть меню' : 'Затвори менюто') : (language === 'en' ? 'Open menu' : language === 'ru' ? 'Открыть меню' : 'Отвори менюто')}
              aria-expanded={isMenuOpen}
              aria-controls="florial-main-navigation"
              className="florial-header-menu-button flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800 transition hover:border-emerald-500 hover:text-emerald-700 md:h-12 md:w-12"
            >
              {isMenuOpen ? (
                <svg className="florial-header-menu-icon h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path d="m6 6 12 12M18 6 6 18" strokeWidth="2" strokeLinecap="round" />
                </svg>
              ) : (
                <svg className="florial-header-menu-icon h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path d="M4 6h16M4 12h16M4 18h16" strokeWidth="2" strokeLinecap="round" />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Меню по умолчанию скрыто; подкатегории раскрываются отдельно */}
      <div hidden={!isMenuOpen} className="absolute left-0 right-0 top-full border-t border-slate-200 bg-white shadow-xl">
          <nav id="florial-main-navigation" aria-label={language === 'en' ? 'Main navigation' : language === 'ru' ? 'Главная навигация' : 'Главна навигация'} className="mx-auto max-h-[calc(100vh-140px)] w-full max-w-7xl overflow-y-auto px-4 py-4 sm:px-6 lg:px-8">
            <a href={localizedHref('/', language)} onClick={closeMenu} className="flex w-full items-center rounded-lg px-4 py-3 text-left font-semibold text-slate-800 transition hover:bg-emerald-50 hover:text-emerald-800 no-underline">
              {t('Начало')}
            </a>

            <div className="border-t border-slate-100">
              <button
                type="button"
                onClick={togglePlants}
                aria-expanded={isPlantsOpen}
                aria-controls="florial-menu-plants"
                className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left font-semibold text-slate-800 transition hover:bg-emerald-50 hover:text-emerald-800"
              >
                <span>{t('Растения')}</span>
                <svg className={`h-5 w-5 transition-transform ${isPlantsOpen ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div id="florial-menu-plants" hidden={!isPlantsOpen} className="mb-3 ml-4 space-y-1 border-l-2 border-emerald-200 pl-3">
                  <a href={localizedHref('/category/rastenia', language)} onClick={(event) => handleInternalLinkClick(event, () => { closeMenu(); onNavigateCategory('rastenia') })} className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 no-underline">
                    {t('Всички растения')}
                  </a>
                  {PLANT_MENU_ITEMS.map((item) => (
                    <a key={item.slug} href={localizedHref(`/category/${encodeURIComponent(item.slug)}`, language)} onClick={(event) => handleInternalLinkClick(event, () => { closeMenu(); onNavigateCategory(item.slug) })} className="block w-full rounded-lg px-3 py-2.5 text-left text-sm text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800 no-underline">
                      {item.title[language]}
                    </a>
                  ))}
                </div>
            </div>

            <div className="border-t border-slate-100">
              <button
                type="button"
                onClick={toggleCategories}
                aria-expanded={isCategoriesOpen}
                aria-controls="florial-menu-irrigation"
                className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left font-semibold text-slate-800 transition hover:bg-emerald-50 hover:text-emerald-800"
              >
                <span>{t('Поливни системи')}</span>
                <svg className={`h-5 w-5 transition-transform ${isCategoriesOpen ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div id="florial-menu-irrigation" hidden={!isCategoriesOpen} className="mb-3 ml-4 space-y-1 border-l-2 border-emerald-200 pl-3">
                  <a href={localizedHref('/category/vsichko-za-polivane', language)} onClick={(event) => handleInternalLinkClick(event, () => { closeMenu(); onNavigateCategory('vsichko-za-polivane') })} className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 no-underline">
                    {t('Цялото оборудване за поливане')}
                  </a>
                  {IRRIGATION_MENU_ITEMS.map((item) => (
                    <a key={item.slug} href={localizedHref(`/category/${encodeURIComponent(item.slug)}`, language)} onClick={(event) => handleInternalLinkClick(event, () => { closeMenu(); onNavigateCategory(item.slug) })} className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800 no-underline">
                      {item.title[language]}
                    </a>
                  ))}
                </div>
            </div>

            <div className="border-t border-slate-100">
              <button
                type="button"
                onClick={toggleServices}
                aria-expanded={isServicesOpen}
                aria-controls="florial-menu-services"
                className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left font-semibold text-slate-800 transition hover:bg-emerald-50 hover:text-emerald-800"
              >
                <span>{t('Услуги')}</span>
                <svg className={`h-5 w-5 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path d="m6 9 6 6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <div id="florial-menu-services" hidden={!isServicesOpen} className="mb-3 ml-4 space-y-1 border-l-2 border-emerald-200 pl-3">
                  {SERVICE_MENU_ITEMS.map((item) => {
                    const href = item.slug === 'all'
                      ? '/services'
                      : item.slug === 'landscape'
                        ? '/services/category/landshaften-arhitekt'
                        : item.slug === 'gardening'
                          ? '/services/category/gardinar'
                          : item.slug === 'irrigation'
                            ? '/services/category/polivni-sistemi'
                            : item.slug === 'lawn'
                              ? '/services/category/trevni-ploshti'
                              : '/services/dostavka-poliv'
                    return (
                      <a key={item.slug} href={localizedHref(href, language)} onClick={closeMenu} className={`block w-full rounded-lg px-3 py-2.5 text-left text-sm ${item.slug === 'all' ? 'font-semibold text-emerald-800' : 'text-slate-700'} transition hover:bg-emerald-50 hover:text-emerald-800 no-underline`}>
                        {item.title[language]}
                      </a>
                    )
                  })}
                </div>
            </div>

            <div className="border-t border-slate-100">
              <button type="button" onClick={togglePortfolio} aria-expanded={isPortfolioOpen}
                aria-controls="florial-menu-portfolio" className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left font-semibold text-slate-800 transition hover:bg-emerald-50 hover:text-emerald-800">
                <span>{language === 'ru' ? 'Портфолио' : language === 'en' ? 'Portfolio' : 'Портфолио'}</span>
                <svg className={`h-5 w-5 transition-transform ${isPortfolioOpen ? 'rotate-180' : ''}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="m6 9 6 6 6-6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <div id="florial-menu-portfolio" hidden={!isPortfolioOpen} className="mb-3 ml-4 space-y-1 border-l-2 border-emerald-200 pl-3">
                  <a href={localizedHref('/blog', language)} onClick={closeMenu} className="block w-full rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-emerald-800 transition hover:bg-emerald-50 no-underline">
                    {language === 'ru' ? 'Все статьи блога' : language === 'en' ? 'All blog articles' : 'Всички статии в блога'} →
                  </a>
                  {PORTFOLIO_ARTICLES.map((article) => (
                    <a key={article.slug} href={localizedHref('/blog/' + encodeURIComponent(article.slug), language)} onClick={closeMenu} className="block w-full rounded-lg px-3 py-2.5 text-left text-sm text-slate-700 transition hover:bg-emerald-50 hover:text-emerald-800 no-underline">
                      {article.title[language]}
                    </a>
                  ))}
                </div>
            </div>

            <div className="border-t border-slate-100">
              <a href={localizedHref('/about', language)} onClick={closeMenu} className="flex w-full items-center rounded-lg px-4 py-3 text-left font-semibold text-slate-800 transition hover:bg-emerald-50 hover:text-emerald-800 no-underline">
                {language === 'ru' ? 'О нас' : language === 'en' ? 'About us' : 'За нас'}
              </a>
            </div>

            <div className="border-t border-slate-100">
              <a href={localizedHref('/contacts', language)} onClick={(event) => handleInternalLinkClick(event, () => { closeMenu(); onNavigateContacts() })} className="flex w-full items-center justify-between rounded-lg px-4 py-3 text-left font-semibold text-slate-800 transition hover:bg-emerald-50 hover:text-emerald-800 no-underline">
                {t("Контакти")}
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
                  <path d="M7 17 17 7M7 7h10v10" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>

            <div className="mt-3 border-t border-slate-100 px-4 pt-4">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">{t('Език')}</p>
              <div className="grid grid-cols-3 gap-2">
                {([
                  { value: 'bg', label: 'Български', short: 'BG' },
                  { value: 'en', label: 'Английски', short: 'EN' },
                  { value: 'ru', label: 'Руски', short: 'RU' },
                ] as { value: Language; label: string; short: string }[]).map((item) => (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setLanguage(item.value)}
                    aria-pressed={language === item.value}
                    className={`rounded-lg border px-3 py-2 text-sm font-semibold transition ${language === item.value ? 'border-emerald-600 bg-emerald-50 text-emerald-800' : 'border-slate-200 bg-white text-slate-700 hover:border-emerald-300'}`}
                  >
                    <span className="block">{item.short}</span>
                    <span className="text-xs font-normal">{t(item.label)}</span>
                  </button>
                ))}
              </div>
            </div>
          </nav>
      </div>
    </header>
  )
}
