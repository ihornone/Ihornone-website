import { PROJECTS_DATA, type ProjectDetail } from '../data/projects'
import {
  Breadcrumbs,
  Gallery,
  ProcessSteps,
  ProjectFeatures,
  ProjectHero,
  ProjectNavigation,
  ProjectResults,
  ProjectTestimonialCard,
  TaskCard,
} from '../features/portfolio'

export function ProjectDetailPage({ project }: { project: ProjectDetail }) {
  const idx = PROJECTS_DATA.findIndex((p) => p.id === project.id)
  const prev = idx > 0 ? PROJECTS_DATA[idx - 1] : null
  const next = idx < PROJECTS_DATA.length - 1 ? PROJECTS_DATA[idx + 1] : null

  return (
    <div className="mx-auto w-full max-w-[1600px] space-y-16 px-4 pt-28 pb-16 sm:space-y-24 sm:px-8 sm:pt-32 sm:pb-24 lg:px-12 xl:px-16">
      <div className="space-y-8">
        <Breadcrumbs items={[{ label: 'Портфоліо', href: '/portfolio/' }, { label: project.title }]} />
        <ProjectHero project={project} />
      </div>

      <div className="w-full space-y-16 sm:space-y-24">
        <TaskCard task={project.task} />
        <ProjectFeatures features={project.features} />

        {project.gallery.length > 0 && (
          <section className="relative left-1/2 w-screen -translate-x-1/2 rounded-xl bg-[#141416] py-16 text-white sm:rounded-xl sm:py-24">
            <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16">
              <Gallery photos={project.gallery} format={project.galleryFormat} />
            </div>
          </section>
        )}

        <ProjectResults results={project.results} />
        <ProcessSteps steps={project.process} />
        <ProjectTestimonialCard testimonial={project.testimonial} />
      </div>

      <ProjectNavigation prev={prev} next={next} />
    </div>
  )
}
