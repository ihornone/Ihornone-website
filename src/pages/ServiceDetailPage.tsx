import { useEffect } from 'react'
import { Reveal, VIEWPORT } from '../animations'
import { getServiceById } from '../data/services'
import { Breadcrumbs, WRAP } from '../features/services/parts'
import {
  ServiceCases,
  ServiceFaq,
  ServiceHero,
  ServiceIncludes,
  ServicePricing,
  ServiceProcess,
} from '../features/services'
import { applyPageSeo, buildBreadcrumbsSchema, SITE_URL } from '../shared/lib/seo'
import { NotFoundPage } from './NotFoundPage'

export function ServiceDetailPage({ serviceId }: { serviceId: string }) {
  const service = getServiceById(serviceId)

  useEffect(() => {
    if (!service) {
      applyPageSeo({
        title: 'Сторінку не знайдено (404) — ihornone',
        description: 'Запитану сторінку не знайдено.',
        canonicalPath: `/services/${serviceId}/`,
        noindex: true,
      })
      return
    }
    applyPageSeo({
      title: `${service.title} — ihornone`,
      description: service.description,
      canonicalPath: `/services/${service.id}/`,
      jsonLd: [
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.title,
          description: service.description,
          provider: {
            '@type': 'ProfessionalService',
            name: 'ihornone',
            url: SITE_URL,
          },
          offers: service.pricing.map((plan) => ({
            '@type': 'Offer',
            name: plan.name,
            description: plan.description,
            priceCurrency: 'UAH',
            price: plan.price.replace(/[^\d]/g, '') || undefined,
          })),
        },
        buildBreadcrumbsSchema([
          { name: 'Головна', path: '/' },
          { name: 'Послуги', path: '/services/' },
          { name: service.title, path: `/services/${service.id}/` },
        ]),
      ],
    })
  }, [service, serviceId])

  if (!service) return <NotFoundPage />

  return (
    <div className="overflow-x-clip pt-24 sm:pt-28">
      <div className={`${WRAP} space-y-16 pb-16 pt-2 sm:space-y-24 sm:pb-24 sm:pt-4`}>
        <div className="space-y-8">
          <Breadcrumbs title={service.title} />
          <ServiceHero service={service} />
        </div>
        <ServiceIncludes service={service} />
        <ServiceCases service={service} />
        <ServicePricing service={service} />
        <ServiceProcess service={service} />
        <Reveal viewport={VIEWPORT.eager}><ServiceFaq service={service} /></Reveal>
      </div>
    </div>
  )
}
