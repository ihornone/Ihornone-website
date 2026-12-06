import { m } from 'motion/react'
import { fadeUp, INTERACTIONS } from '../../animations'
import type { ProjectDetail } from '../../data/projects'
import { ArrowButton } from './ArrowButton'

export function ProjectCard({ project }: { project: ProjectDetail }) {
  return (
    <m.div
      variants={fadeUp}
      whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }}
      className="flex flex-col justify-between overflow-hidden rounded-xl border border-[#141416]/10 bg-[#FAF9F7] text-[#141416] shadow-sm transition-shadow hover:shadow-md"
    >
      <div>
        {project.image && (
          <div className="aspect-[3/2] w-full overflow-hidden rounded-b-xl bg-[#141416]">
            <img
              src={project.image}
              alt={project.title}
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-contain object-center"
            />
          </div>
        )}
        <div className="space-y-2 p-6 pb-0">
          <span className="text-xs font-bold uppercase tracking-wider text-[#9333EA]">
            {project.category}
          </span>
          <h3 className="m-0 text-xl font-extrabold text-[#141416]">{project.title}</h3>
          <p className="m-0 text-sm text-[#141416]/75">{project.description}</p>
        </div>
      </div>
      <div className="p-6">
        <ArrowButton
          variant="dark"
          href={`/portfolio/${project.id}/`}
          className="w-full"
          data-numo-event="case_open"
          data-numo-event-project={project.id}
        >
          Детальніше про кейс
        </ArrowButton>
      </div>
    </m.div>
  )
}
