export const SITE_URL = 'https://www.ihornone.site'
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/hero-krok-mockup.png`

export interface PageSeoConfig {
  title: string
  description: string
  canonicalPath: string
  ogType?: 'website' | 'article'
  ogImage?: string
  noindex?: boolean
  jsonLd?: Record<string, unknown> | Record<string, unknown>[]
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)
  if (!el) {
    el = document.createElement('meta')
    el.setAttribute(attr, key)
    document.head.appendChild(el)
  }
  el.setAttribute('content', content)
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]')
  if (!el) {
    el = document.createElement('link')
    el.setAttribute('rel', 'canonical')
    document.head.appendChild(el)
  }
  el.setAttribute('href', href)
}

function upsertJsonLd(data?: Record<string, unknown> | Record<string, unknown>[]) {
  const existing = document.getElementById('page-jsonld')
  if (!data) {
    existing?.remove()
    return
  }
  const script = existing ?? document.createElement('script')
  script.id = 'page-jsonld'
  script.setAttribute('type', 'application/ld+json')
  script.textContent = JSON.stringify(data)
  if (!existing) document.head.appendChild(script)
}

export function normalizeCanonicalUrl(path: string): string {
  if (path === '/' || path === '') return `${SITE_URL}/`
  const clean = path.replace(/^\/+|\/+$/g, '')
  return `${SITE_URL}/${clean}/`
}

export function buildBreadcrumbsSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: normalizeCanonicalUrl(item.path),
    })),
  }
}

export function applyPageSeo(config: PageSeoConfig) {
  const canonicalUrl = normalizeCanonicalUrl(config.canonicalPath)
  const imageUrl = config.ogImage
    ? config.ogImage.startsWith('http')
      ? config.ogImage
      : `${SITE_URL}${config.ogImage.startsWith('/') ? '' : '/'}${config.ogImage}`
    : DEFAULT_OG_IMAGE

  document.title = config.title
  upsertCanonical(canonicalUrl)
  upsertMeta('name', 'description', config.description)
  upsertMeta('name', 'robots', config.noindex ? 'noindex, nofollow' : 'index, follow')

  upsertMeta('property', 'og:type', config.ogType ?? 'website')
  upsertMeta('property', 'og:url', canonicalUrl)
  upsertMeta('property', 'og:title', config.title)
  upsertMeta('property', 'og:description', config.description)
  upsertMeta('property', 'og:image', imageUrl)

  upsertMeta('name', 'twitter:title', config.title)
  upsertMeta('name', 'twitter:description', config.description)
  upsertMeta('name', 'twitter:image', imageUrl)

  upsertJsonLd(config.jsonLd)
}
