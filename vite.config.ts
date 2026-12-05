import fs from 'node:fs'
import path from 'node:path'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, type Plugin } from 'vite'

function sitemapPlugin(): Plugin {
  return {
    name: 'generate-sitemap',
    buildStart() {
      const baseUrl = 'https://www.ihornone.site'
      const staticRoutes = [
        '/',
        '/services/',
        '/portfolio/',
        '/about/',
        '/reviews/',
        '/blog/',
        '/promocodes/',
        '/privacy/',
      ]

      const extractIds = (filePath: string) => {
        if (!fs.existsSync(filePath)) return []
        const content = fs.readFileSync(filePath, 'utf8')
        return Array.from(content.matchAll(/\bid:\s*['"]([^'"]+)['"]/g), (m) => m[1])
      }

      const serviceRoutes = extractIds(path.resolve('src/data/services.ts')).map(
        (id) => `/services/${id}/`,
      )
      const projectRoutes = extractIds(path.resolve('src/data/projects.ts')).map(
        (id) => `/portfolio/${id}/`,
      )
      const blogDir = path.resolve('src/content/blog')
      const blogRoutes = fs.existsSync(blogDir)
        ? fs
            .readdirSync(blogDir)
            .filter((f) => f.endsWith('.md'))
            .map((f) => `/blog/${f.replace(/\.md$/, '')}/`)
        : []

      const urls = [...new Set([...staticRoutes, ...serviceRoutes, ...projectRoutes, ...blogRoutes])]
      const xml =
        `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
        urls.map((u) => `  <url><loc>${baseUrl}${u}</loc></url>`).join('\n') +
        `\n</urlset>\n`

      fs.writeFileSync(path.resolve('public/sitemap.xml'), xml, 'utf8')
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
    sitemapPlugin(),
  ],
})
