import {useEffect, useState} from 'react'
import {useI18n} from '../lib/i18n'
import {applyPageSeo, setStructuredData} from '../lib/seo'
import {localizedHref} from '../lib/navigation'
import {getSanityImageProps} from '../lib/sanityImage'
import {resizeSanityImageUrl} from '../lib/sanityImageUrl.mjs'
import {BlogContent} from '../components/BlogContent'
import {BlogArticleLoadingState} from '../components/BlogArticleLoadingState'
import {blogImageAlt, blogSlug, blogTranslation, fetchBlogPost, fetchRelatedBlogPosts, formatBlogDate, type BlogPost, type BlogPostCard} from '../lib/blog'

type BlogArticleSsrPayload = {
  slug: string
  language: 'bg' | 'ru' | 'en'
  post: BlogPost
  relatedPosts: BlogPostCard[]
}

function readBlogArticleSsrPayload(): BlogArticleSsrPayload | null {
  if (typeof document === 'undefined') return null
  const element = document.getElementById('florial-blog-article-data')
  if (!element) return null
  try {
    const payload = JSON.parse(element.textContent || '') as BlogArticleSsrPayload
    if (
      typeof payload.slug === 'string' &&
      ['bg', 'ru', 'en'].includes(payload.language) &&
      payload.post?._id &&
      Array.isArray(payload.relatedPosts)
    ) return payload
  } catch {
    // An invalid optional SSR seed must not prevent the client-side article request.
  }
  return null
}

export function BlogPostPage({slug}: {slug: string}) {
  const {t, language} = useI18n()
  const [ssrPayload] = useState<BlogArticleSsrPayload | null>(() => readBlogArticleSsrPayload())
  const hasInitialArticle = ssrPayload?.slug === slug && ssrPayload.language === language
  const [post, setPost] = useState<BlogPost | null>(() => hasInitialArticle && ssrPayload ? ssrPayload.post : null)
  const [relatedPosts, setRelatedPosts] = useState<BlogPostCard[]>(() => hasInitialArticle && ssrPayload ? ssrPayload.relatedPosts : [])
  const [loaded, setLoaded] = useState(hasInitialArticle)

  useEffect(() => {
    document.getElementById('florial-blog-article-data')?.remove()
  }, [])

  useEffect(() => {
    let active = true
    if (ssrPayload?.slug === slug && ssrPayload.language === language) {
      setPost(ssrPayload.post)
      setRelatedPosts(ssrPayload.relatedPosts)
      setLoaded(true)
      return () => { active = false }
    }

    setPost(null)
    setRelatedPosts([])
    setLoaded(false)
    fetchBlogPost(slug, language)
      .then((result) => {
        if (!active) return
        setPost(result)
        setLoaded(true)

        if (result) {
          fetchRelatedBlogPosts(result._id, result.tags || [], language)
            .then((items) => { if (active) setRelatedPosts(items) })
            .catch((error) => console.error('Florial related articles could not load:', error))
        }
      })
      .catch((error) => {
        if (!active) return
        console.error('Florial blog post could not load:', error)
        setLoaded(true)
      })
    return () => { active = false }
  }, [slug, language, ssrPayload])
  const content = post ? blogTranslation(post, language) : null
  useEffect(() => {
    if (!post || !content) return
    const base = 'https://florial-bg.com/blog/' + encodeURIComponent(typeof post.slug === 'string' ? post.slug : post.slug?.current || post._id)
    applyPageSeo({
      fallbackTitle: content.seoTitle || (content.title + ' | Florial'),
      fallbackDescription: content.seoDescription || content.shortDescription || content.title,
      pageType: 'article',
      imageUrl: resizeSanityImageUrl(post.cover?.asset?.url || ''),
      noIndex: false,
      language,
      alternates: {bg:base,ru:base+'?lang=ru',en:base+'?lang=en','x-default':base},
    })
    const articleUrl = new URL(localizedHref('/blog/' + encodeURIComponent(typeof post.slug === 'string' ? post.slug : post.slug?.current || post._id), language), window.location.origin).toString()
    setStructuredData('blog-posting', {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: content.title,
      description: content.seoDescription || content.shortDescription || content.title,
      url: articleUrl,
      mainEntityOfPage: { '@type': 'WebPage', '@id': articleUrl },
      ...(post.publishedAt ? { datePublished: post.publishedAt } : {}),
      ...(post.cover?.asset?.url ? { image: [resizeSanityImageUrl(post.cover.asset.url)] } : {}),
      author: { '@id': 'https://florial-bg.com/#organization' },
      publisher: { '@id': 'https://florial-bg.com/#organization' },
      inLanguage: language,
    })
    setStructuredData('breadcrumbs', {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: language === 'ru' ? 'Главная' : language === 'en' ? 'Home' : 'Начало', item: new URL(localizedHref('/', language), window.location.origin).toString() },
        { '@type': 'ListItem', position: 2, name: language === 'ru' ? 'Блог' : language === 'en' ? 'Blog' : 'Блог', item: new URL(localizedHref('/blog', language), window.location.origin).toString() },
        { '@type': 'ListItem', position: 3, name: content.title, item: articleUrl },
      ],
    })
  }, [post, language, content?.seoTitle, content?.seoDescription, content?.title, content?.shortDescription])
  if (!loaded) return <BlogArticleLoadingState label={t('Зареждане на статия…')} />
  if (!post || !content) return <main className="mx-auto w-full max-w-4xl flex-grow px-4 py-16"><h1 className="text-2xl font-bold text-slate-900">{t('Статията не е намерена.')}</h1><a href={localizedHref('/blog', language)} className="mt-5 inline-flex font-semibold text-emerald-800">{t('Обратно към блога')} →</a></main>
  return <main className="mx-auto w-full max-w-4xl flex-grow px-4 py-8 md:py-12">
    <nav className="mb-6 text-sm text-slate-500"><a href={localizedHref('/', language)} className="text-[#647746] no-underline">{t('Начало')}</a><span className="mx-2">/</span><a href={localizedHref('/blog', language)} className="text-[#647746] no-underline">{t('Блог')}</a><span className="mx-2">/</span><span className="line-clamp-1">{content.title}</span></nav>
    <article>
      <header className="mb-8"><time dateTime={post.publishedAt || undefined} className="text-sm text-slate-500">{formatBlogDate(post.publishedAt, language)}</time><h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-slate-900 md:text-5xl">{content.title}</h1>{content.shortDescription ? <p className="mt-5 text-lg leading-8 text-slate-600">{content.shortDescription}</p> : null}</header>
      {post.cover?.asset?.url ? <figure className="mb-9"><img {...getSanityImageProps(post.cover.asset.url, '(min-width: 896px) 864px, calc(100vw - 2rem)', 960, 68)} alt={content.coverAlt} loading="eager" fetchPriority="high" decoding="async" className="max-h-[620px] w-full rounded-2xl object-cover"/>{post.cover.caption ? <figcaption className="mt-2 text-center text-sm text-slate-500">{post.cover.caption}</figcaption> : null}</figure> : null}
      <BlogContent blocks={content.body || []} language={language}/>
      {post.gallery?.length ? <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">{post.gallery.map((image,index) => image.asset?.url ? <figure key={index}><img {...getSanityImageProps(image.asset.url, '(min-width: 640px) 50vw, 100vw')} alt={blogImageAlt(image, language, content.coverAlt)} loading="lazy" decoding="async" className="w-full rounded-xl object-cover"/>{image.caption ? <figcaption className="mt-2 text-sm text-slate-500">{image.caption}</figcaption> : null}</figure> : null)}</div> : null}
    </article>
    {relatedPosts.length ? <section className="mt-14 border-t border-[#E1E6D7] pt-8" aria-labelledby="related-blog-title">
      <h2 id="related-blog-title" className="mb-5 text-2xl font-bold tracking-tight text-slate-900">{language === 'ru' ? 'Читайте также' : language === 'en' ? 'Related articles' : 'Още полезни статии'}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {relatedPosts.map((item) => {
          const related = blogTranslation(item, language)
          return <article key={item._id} className="overflow-hidden rounded-xl border border-[#E1E6D7] bg-white transition hover:shadow-sm">
            <a href={localizedHref('/blog/' + encodeURIComponent(blogSlug(item)), language)} className="block h-full no-underline">
              {item.cover?.asset?.url ? <img {...getSanityImageProps(item.cover.asset.url, '(min-width: 896px) 288px, (min-width: 640px) 33vw, calc(100vw - 2rem)', 480, 68)} alt={related.coverAlt} loading="lazy" decoding="async" className="h-36 w-full object-cover"/> : <div className="flex h-36 items-center justify-center bg-[#E9EDDB] text-3xl" aria-hidden="true">🌿</div>}
              <div className="p-4"><h3 className="text-base font-bold leading-snug text-slate-900">{related.title}</h3><span className="mt-3 inline-flex text-sm font-semibold text-[#647746]">{language === 'ru' ? 'Читать статью' : language === 'en' ? 'Read article' : 'Прочетете статията'} →</span></div>
            </a>
          </article>
        })}
      </div>
    </section> : null}
    <a href={localizedHref('/blog', language)} className="mt-8 inline-flex rounded-lg border border-[#B9C79C] bg-white px-4 py-3 text-sm font-semibold text-[#53643A] no-underline hover:bg-[#F0F3E8]">← {t('Обратно към блога')}</a>
  </main>
}
