import { parseMarkdown, slugFromPath } from '../shared/lib/markdown'

export interface ServiceIncludeItem {
  title: string
  description: string
  icon: string
}

export interface ServicePricingPlan {
  name: string
  price: string
  timeline?: string
  description?: string
  features: readonly string[]
}

export interface ServiceProcessStep {
  step: string
  title: string
  description: string
}

export interface ServiceFaqItem {
  question: string
  answer: string
}

export interface ServiceDetail {
  id: string
  title: string
  shortTitle: string
  highlight?: string
  badge?: string
  icon?: string
  description: string
  priceTag?: string
  isPopular?: boolean
  order?: number
  includes: readonly ServiceIncludeItem[]
  pricing: readonly ServicePricingPlan[]
  process: readonly ServiceProcessStep[]
  faq: readonly ServiceFaqItem[]
}

const rawModules = import.meta.glob('../content/services/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

export const SERVICES_DATA: readonly ServiceDetail[] = Object.entries(rawModules)
  .map(([path, raw]) => {
    const { data } = parseMarkdown<Partial<ServiceDetail>>(raw)
    return {
      id: slugFromPath(path),
      title: data.title ?? '',
      shortTitle: data.shortTitle ?? data.badge ?? '',
      highlight: data.highlight,
      badge: data.badge,
      icon: data.icon,
      description: data.description ?? '',
      priceTag: data.priceTag,
      isPopular: data.isPopular,
      order: data.order ?? 99,
      includes: data.includes ?? [],
      pricing: data.pricing ?? [],
      process: data.process ?? [],
      faq: data.faq ?? [],
    }
  })
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))

export function getServiceById(id: string): ServiceDetail | undefined {
  return SERVICES_DATA.find((s) => s.id === id)
}
