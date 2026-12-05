import { ArrowButton } from '../../../components/ui'
import { SectionHeader } from '../../../components/ui/section-header'
import { HighlightTag } from '../../../components/ui/tag'
import type { ServiceDetail } from '../../../data/services'

export function ServicePricing({ service }: { service: ServiceDetail }) {
  if (!service.pricing.length) return null
  return (
    <section className="w-full space-y-10 sm:space-y-12">
      <div className="mb-8 sm:mb-12">
        <SectionHeader
          title={
            <>
              Тарифи та <HighlightTag>вартість</HighlightTag>
            </>
          }
        />
      </div>
      <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
        {service.pricing.map((plan) => (
          <div key={plan.name} className="flex flex-col justify-between rounded-xl border border-[#141416]/10 bg-[#FAF9F7] p-6 sm:p-8">
            <div className="space-y-4">
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="m-0 text-xl font-extrabold text-[#141416]">{plan.name}</h3>
                {plan.timeline && <span className="text-xs font-semibold text-[#141416]/60">{plan.timeline}</span>}
              </div>
              <div className="text-3xl font-extrabold tracking-tight text-[#141416] sm:text-4xl">{plan.price}</div>
              {plan.description && <p className="m-0 text-sm leading-relaxed text-[#141416]/75">{plan.description}</p>}
              <ul className="m-0 list-none space-y-2 border-t border-[#141416]/10 p-0 pt-4">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-[#141416]">
                    <span className="text-[#9333EA]" aria-hidden="true">•</span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-6">
              <ArrowButton
                href={`https://t.me/ihornone?text=${encodeURIComponent(`Привіт! Мене цікавить тариф "${plan.name}".`)}`}
                target="_blank"
                rel="noopener noreferrer"
                variant="lilac"
                className="w-full"
                data-numo-event="cta_click"
                data-numo-event-location="service_pricing"
                data-numo-event-label={plan.name}
              >
                {`Обрати ${plan.name}`}
              </ArrowButton>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
