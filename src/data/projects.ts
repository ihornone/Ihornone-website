import { parseMarkdown, slugFromPath } from '../shared/lib/markdown'

export interface ProjectFeature {
  title: string
  description: string
  icon: string
}

export interface ProjectResult {
  value: string
  description: string
}

export interface ProjectStep {
  step: string
  title: string
  description: string
}

export interface ProjectTestimonial {
  quote: string
  author: string
  role: string
  rating?: number
}

export interface ProjectDetail {
  id: string
  title: string
  category: string
  statusBadge?: string
  description: string
  image: string
  gallery: readonly string[]
  galleryFormat?: '16:9' | '9:16'
  link?: string
  github?: string
  tags: readonly string[]
  platform: string
  type: string
  technologies: string
  role: string
  client: string
  duration: string
  year: string
  task: string
  features: readonly ProjectFeature[]
  results: readonly ProjectResult[]
  process: readonly ProjectStep[]
  testimonial?: ProjectTestimonial
  order?: number
}

const rawModules = import.meta.glob('../content/projects/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

export const PROJECTS_DATA: readonly ProjectDetail[] = Object.entries(rawModules)
  .map(([path, raw]) => {
    const { data, body } = parseMarkdown<Partial<ProjectDetail>>(raw)
    return {
      id: slugFromPath(path),
      title: data.title ?? '',
      category: data.category ?? '',
      statusBadge: data.statusBadge,
      description: data.description ?? '',
      image: data.image ?? '',
      gallery: data.gallery ?? [],
      galleryFormat: data.galleryFormat,
      link: data.link,
      github: data.github,
      tags: data.tags ?? [],
      platform: data.platform ?? '',
      type: data.type ?? '',
      technologies: data.technologies ?? '',
      role: data.role ?? '',
      client: data.client ?? '',
      duration: data.duration ?? '',
      year: String(data.year ?? ''),
      task: data.task ?? body.replace(/^#+\s+.*$/gm, '').trim(),
      features: data.features ?? [],
      results: data.results ?? [],
      process: data.process ?? [],
      testimonial: data.testimonial,
      order: data.order ?? 99,
    }
  })
  .sort((a, b) => (a.order ?? 99) - (b.order ?? 99))

export function getProjectById(id: string): ProjectDetail | undefined {
  return PROJECTS_DATA.find((p) => p.id === id)
}
