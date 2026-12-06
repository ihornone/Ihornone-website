import { m } from 'motion/react'
import { fadeUp, INTERACTIONS, STAGGER, Stagger, StaggerItem, VIEWPORT } from '../animations'
import { HighlightTag } from '../components/ui/tag'
import { Btn, WRAP } from '../features/services/parts'
import { SERVICES_DATA } from '../data/services'
import { ServiceIcon } from '../features/services/ServiceIcon'

export function ServicesPage() {
  return (
    <div className="overflow-x-clip">
      <section className="mx-auto w-full max-w-4xl px-4 pb-12 pt-28 text-center sm:px-8 sm:pb-16 sm:pt-36">
        <Stagger trigger="mount" stagger={STAGGER.base} className="flex flex-col items-center gap-5">
          <StaggerItem>
            <h1 className="m-0 text-3xl font-black leading-[1.15] tracking-[-0.035em] text-[#141416] sm:text-4xl md:text-5xl lg:text-6xl">
              Послуги індивідуальної <HighlightTag>розробки</HighlightTag> для бізнесу
            </h1>
          </StaggerItem>
          <StaggerItem>
            <div className="flex w-full flex-col items-stretch justify-center gap-3.5 pt-2 sm:w-auto sm:flex-row sm:items-center">
              <Btn href="https://t.me/ihornone" external className="w-full sm:w-auto">Обговорити проєкт</Btn>
              <Btn href="/portfolio/" variant="outline" className="w-full sm:w-auto">Переглянути роботи</Btn>
            </div>
          </StaggerItem>
        </Stagger>
      </section>

      <section className="w-full py-8 sm:py-12">
        <div className={WRAP}>
          <Stagger
            stagger={STAGGER.fast}
            viewport={VIEWPORT.eager}
            className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3"
          >
            {SERVICES_DATA.map((s) => (
              <m.a
                key={s.id}
                href={`/services/${s.id}/`}
                variants={fadeUp}
                whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }}
                data-numo-event="service_open"
                data-numo-event-service={s.id}
                data-numo-event-location="services_page"
                className="group relative flex h-full w-full select-none flex-col justify-between overflow-visible rounded-xl border border-[#141416]/10 bg-white p-6 text-[#141416] no-underline transition-[border-color,box-shadow,background-color] duration-300 hover:border-[#D09AFC]/80 hover:shadow-[0_16px_36px_-14px_rgba(20,20,22,0.12)] motion-reduce:transition-none sm:p-8"
              >
                {s.isPopular && (
                  <div className="absolute -top-3 right-6 z-20 rounded-full border border-[#141416] bg-[#D09AFC] px-3 py-0.5 text-[11px] font-bold text-[#141416]">Популярне</div>
                )}
                <div className="mb-6 flex items-center justify-between gap-3">
                  <div className="grid size-12 place-items-center rounded-xl bg-[#D09AFC]/25 text-[#141416] transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none">
                    <ServiceIcon name={s.icon || s.id} />
                  </div>
                  {s.pricing[0] && <span className="text-xs font-bold text-[#141416]">{s.pricing[0].price}</span>}
                </div>
                <div className="flex-1 space-y-3">
                  <h2 className="m-0 text-xl font-bold leading-snug tracking-tight sm:text-2xl">{s.title}</h2>
                  <p className="m-0 text-sm font-normal leading-relaxed text-[#141416] sm:text-base">{s.description}</p>
                </div>
                <div className="mt-6 flex items-center justify-end">
                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none">
                    <span>Детальніше</span>
                    <span aria-hidden="true" className="text-[#9333EA]">↗</span>
                  </span>
                </div>
              </m.a>
            ))}
          </Stagger>
        </div>
      </section>

      <div className={`${WRAP} py-16 sm:py-24`}>
      </div>
    </div>
  )
}
