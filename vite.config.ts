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

      const mdSlugs = (dirPath: string) => {
        if (!fs.existsSync(dirPath)) return []
        return fs
          .readdirSync(dirPath)
          .filter((f) => f.endsWith('.md'))
          .sort()
          .map((f) => f.replace(/\.md$/, ''))
      }

      const serviceRoutes = mdSlugs(path.resolve('src/content/services')).map(
        (id) => `/services/${id}/`,
      )
      const projectRoutes = mdSlugs(path.resolve('src/content/projects')).map(
        (id) => `/portfolio/${id}/`,
      )
      const blogRoutes = mdSlugs(path.resolve('src/content/blog')).map(
        (id) => `/blog/${id}/`,
      )

      const today = new Date().toISOString().slice(0, 10)
      const urls = [...new Set([...staticRoutes, ...serviceRoutes, ...projectRoutes, ...blogRoutes])]
      const xml =
        `<?xml version="1.0" encoding="UTF-8"?>\n` +
        `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
        urls.map((u) => `  <url><loc>${baseUrl}${u}</loc><lastmod>${today}</lastmod></url>`).join('\n') +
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
