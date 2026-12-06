import { load as loadYaml } from 'js-yaml'
import { marked } from 'marked'

export interface ParsedMarkdown<T = Record<string, unknown>> {
  data: T
  body: string
  html: string
}

const FM_RE = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/

export function parseMarkdown<T = Record<string, unknown>>(raw: string): ParsedMarkdown<T> {
  const m = raw.match(FM_RE)
  if (!m) {
    return {
      data: {} as T,
      body: raw,
      html: marked.parse(raw, { async: false }) as string,
    }
  }
  const data = (loadYaml(m[1]) ?? {}) as T
  const body = m[2]
  const html = marked.parse(body, { async: false }) as string
  return { data, body, html }
}

export function slugFromPath(path: string): string {
  const file = path.split('/').pop() ?? path
  return file.replace(/\.md$/, '')
}
