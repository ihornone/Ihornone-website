import { parseMarkdown, slugFromPath } from '../../shared/lib/markdown'

export interface BlogPost {
  id: string
  title: string
  description: string
  pubDate: string
  readTime: string
  category: string
  tags: readonly string[]
  html: string
}

interface BlogFrontmatter {
  title?: string
  description?: string
  pubDate?: string | Date
  readTime?: string
  category?: string
  tags?: string[]
}

const rawModules = import.meta.glob('../../content/blog/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>

export const BLOG_POSTS: readonly BlogPost[] = Object.entries(rawModules)
  .map(([path, raw]) => {
    const { data, html } = parseMarkdown<BlogFrontmatter>(raw)
    const pubDate =
      data.pubDate instanceof Date
        ? data.pubDate.toISOString().slice(0, 10)
        : String(data.pubDate ?? '')
    return {
      id: slugFromPath(path),
      title: data.title ?? '',
      description: data.description ?? '',
      pubDate,
      readTime: data.readTime ?? '5 хв читання',
      category: data.category ?? 'Стаття',
      tags: data.tags ?? [],
      html,
    }
  })
  .sort((a, b) => (a.pubDate < b.pubDate ? 1 : -1))

export function getPostById(id: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.id === id)
}
