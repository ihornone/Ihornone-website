import { useEffect } from 'react'
import { Reveal } from '../animations'
import { getProjectById, PROJECTS_DATA } from '../data/projects'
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
import { applyPageSeo, buildBreadcrumbsSchema, SITE_URL } from '../shared/lib/seo'
import { NotFoundPage } from './NotFoundPage'

export function ProjectDetailPage({ projectId }: { projectId: string }) {
  const project = getProjectById(projectId)

  useEffect(() => {
    if (!project) {
      applyPageSeo({
        title: 'Сторінку не знайдено (404) — ihornone',
        description: 'Запитану сторінку не знайдено.',
        canonicalPath: `/portfolio/${projectId}/`,
        noindex: true,
      })
      return
    }
    applyPageSeo({
      title: `${project.title} — Кейс ihornone`,
      description: project.description,
      canonicalPath: `/portfolio/${project.id}/`,
      ogImage: project.image || undefined,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'CreativeWork',
          name: project.title,
          description: project.description,
          image: project.image || undefined,
          dateCreated: project.year || undefined,
          creator: {
            '@type': 'Person',
            name: 'Ігор Пелих (ihornone)',
            url: SITE_URL,
          },
        },
        buildBreadcrumbsSchema([
          { name: 'Головна', path: '/' },
          { name: 'Портфоліо', path: '/portfolio/' },
          { name: project.title, path: `/portfolio/${project.id}/` },
        ]),
      ],
    })
  }, [project, projectId])

  if (!project) return <NotFoundPage />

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
        <Reveal><TaskCard task={project.task} /></Reveal>
        <ProjectFeatures features={project.features} />

        {project.gallery.length > 0 && (
          <Gallery photos={project.gallery} format={project.galleryFormat} />
        )}

        <ProjectResults results={project.results} />
        <ProcessSteps steps={project.process} />
        <Reveal><ProjectTestimonialCard testimonial={project.testimonial} /></Reveal>
      </div>

      <Reveal><ProjectNavigation prev={prev} next={next} /></Reveal>
    </div>
  )
}
