import { Breadcrumbs, WRAP } from '../features/services/parts'
import type { ServiceDetail } from '../data/services'
import {
  ServiceCases,
  ServiceFaq,
  ServiceHero,
  ServiceIncludes,
  ServicePricing,
  ServiceProcess,
} from '../features/services'

export function ServiceDetailPage({ service }: { service: ServiceDetail }) {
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
        <ServiceFaq service={service} />
      </div>
    </div>
  )
}
