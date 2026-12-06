import { Reveal, STAGGER, Stagger } from '../../../animations'
import { SectionHeader } from '../../../components/ui/section-header'
import { HighlightTag } from '../../../components/ui/tag'
import { projectsFor } from './projectsFor'
import type { ServiceDetail } from '../../../data/services'
import { Btn } from '../parts'
import { ProjectCard } from '../../../components/ui/ProjectCard'


export function ServiceCases({ service }: { service: ServiceDetail }) {
  const list = projectsFor(service).slice(0, 3)
  if (!list.length) return null
  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 rounded-xl bg-[#141416] py-16 text-white sm:rounded-xl sm:py-20">
      <div className="mx-auto w-full max-w-[1600px] space-y-10 sm:space-y-12 px-4 sm:px-8 lg:px-12 xl:px-16">
        <Reveal>
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="mb-8 sm:mb-12"><SectionHeader theme="dark" title={<>Приклади <HighlightTag>реалізованих</HighlightTag> рішень</>} /></div>
            <Btn href="/portfolio/" variant="light">Усі кейси</Btn>
          </div>
        </Reveal>
        <Stagger
          stagger={STAGGER.fast}
          className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {list.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </Stagger>
      </div>
    </section>
  )
}
