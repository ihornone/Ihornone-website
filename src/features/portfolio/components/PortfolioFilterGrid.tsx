import { useState } from 'react'
import { ProjectCard } from '../../../components/ui/ProjectCard'
import { Tabs, TabsList, TabsTrigger } from '../../../components/ui/tabs'
import type { ProjectDetail } from '../../../data/projects'

  'transition-[box-shadow] duration-200 motion-reduce:transition-none motion-reduce:hover:shadow-none'

/* ─── Listing ───────────────────────────────────────────────────────────── */
export function PortfolioFilterGrid({ projects }: { projects: readonly ProjectDetail[] }) {
  const [cat, setCat] = useState<string>('Усі')
  const categories = ['Усі', 'Сайти', 'Telegram-боти', 'Мобільні застосунки']
  const items = cat === 'Усі' ? projects : projects.filter((p) => p.category === cat)
  return (
    <section className="space-y-8">
      <Tabs value={cat} onValueChange={setCat}>
        <TabsList>
          {categories.map((c) => (
            <TabsTrigger key={c} value={c}>
              {c}
            </TabsTrigger>
          ))}
        </TabsList>
      </Tabs>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {items.map((p) => (
          <ProjectCard key={p.id} project={p} />
        ))}
      </div>
    </section>
  )
}
