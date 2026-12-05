import { useEffect } from 'react'
import { SITE } from './site'

function upsertMeta(attr, key, content) {
  if (!content) return
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertLink(rel, href) {
  let el = document.head.querySelector(`link[rel="${rel}"]`)
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', rel)
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

/**
 * Sets per-page document metadata. Each page passes its own title,
 * description and canonical path so every route stays unique.
 */
export function usePageMeta({
  title,
  description,
  path = '/',
  keywords,
  image = '/images/hero-farmer.jpg',
  type = 'website',
  robots = 'index, follow',
  structuredData = [],
} = {}) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE.name}` : `${SITE.name} | AI Crop Disease Detection`
    const url = `${SITE.url}${path}`
    const absoluteImage = image.startsWith('http') ? image : `${SITE.url}${image}`

    document.title = fullTitle
    upsertMeta('name', 'description', description)
    if (keywords) upsertMeta('name', 'keywords', keywords)
    upsertMeta('name', 'robots', robots)
    upsertLink('canonical', url)

    upsertMeta('property', 'og:title', fullTitle)
    upsertMeta('property', 'og:description', description)
    upsertMeta('property', 'og:url', url)
    upsertMeta('property', 'og:type', type)
    upsertMeta('property', 'og:image', absoluteImage)
    upsertMeta('property', 'og:site_name', SITE.name)
    upsertMeta('property', 'og:locale', 'en_IN')

    upsertMeta('name', 'twitter:card', 'summary_large_image')
    upsertMeta('name', 'twitter:title', fullTitle)
    upsertMeta('name', 'twitter:description', description)
    upsertMeta('name', 'twitter:image', absoluteImage)

    // Page-level JSON-LD (WebPage, FAQPage, HowTo, BreadcrumbList...)
    const scripts = []
    structuredData.forEach((data, index) => {
      const script = document.createElement('script')
      script.type = 'application/ld+json'
      script.dataset.pageSchema = `${index}`
      script.textContent = JSON.stringify(data)
      document.head.appendChild(script)
      scripts.push(script)
    })

    return () => {
      scripts.forEach((script) => script.remove())
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, path, keywords, image, type, robots, JSON.stringify(structuredData)])
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  }
}
