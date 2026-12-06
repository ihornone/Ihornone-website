import { useState } from 'react'
import { STAGGER, Stagger } from '../../../animations'
import { ProjectCard } from '../../../components/ui/ProjectCard'
import { Tabs, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import type { ProjectDetail } from '../../../data/projects'
import { trackEvent } from '../../../shared/lib/analytics'

/* ─── Listing ───────────────────────────────────────────────────────────── */
export function PortfolioFilterGrid({ projects }: { projects: readonly ProjectDetail[] }) {
  const [cat, setCat] = useState<string>('Усі')
  const categories = ['Усі', 'Сайти', 'Telegram-боти', 'Мобільні застосунки']
  const items = cat === 'Усі' ? projects : projects.filter((p) => p.category === cat)
  return (
    <section className="space-y-8">
      <h2 className="sr-only">Список проєктів</h2>
      <Tabs
        value={cat}
        onValueChange={(nextCat) => {
          setCat(nextCat)
          trackEvent('portfolio_filter', { category: nextCat })
        }}
      >
        <TabsList>
          {categories.map((c) => (
            <TabsTrigger key={c} value={c}>
              {c}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <Stagger
        key={cat}
        trigger="mount"
        stagger={STAGGER.fast}
        className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
      >
        {items.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </Stagger>
    </section>
  )
}
