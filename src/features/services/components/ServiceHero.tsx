import { m } from 'motion/react'
import { fadeUp, Reveal, STAGGER, Stagger } from '../../../animations'
import { HighlightTag } from '../../../components/ui/tag'
import { projectsFor } from './projectsFor'
import type { ServiceDetail } from '../../../data/services'
import { Btn } from '../parts'


export function ServiceHero({ service }: { service: ServiceDetail }) {
  const latest = projectsFor(service)[0]
  const startingPrice = service.pricing[0]?.price
  const h1 =
    service.shortTitle === 'Сайти' ? (
      <>Розробка <HighlightTag>веб-сайтів</HighlightTag> та платформ</>
    ) : service.shortTitle === 'Боти' ? (
      <>Створення <HighlightTag>Telegram-ботів</HighlightTag> та WebApps</>
    ) : service.shortTitle === 'Додатки' ? (
      <>Розробка <HighlightTag>мобільних додатків</HighlightTag> iOS &amp; Android</>
    ) : (
      service.title
    )
  return (
    <section className="relative w-full overflow-hidden rounded-xl border border-[#141416]/10 bg-white p-6 transition-[box-shadow] duration-200 sm:rounded-xl sm:p-10 lg:p-14">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <Stagger trigger="mount" stagger={STAGGER.base} className="flex flex-col items-start gap-6 lg:col-span-7">
          <m.span variants={fadeUp} className="inline-block rounded-xl bg-[#141416] px-3.5 py-1.5 text-xs font-black uppercase tracking-wider text-white">
            {service.shortTitle}
          </m.span>
          <m.h1 variants={fadeUp} className="m-0 text-3xl font-black leading-[1.13] tracking-[-0.035em] text-[#141416] sm:text-4xl lg:text-[48px] xl:text-[52px]">{h1}</m.h1>
          <m.p variants={fadeUp} className="m-0 max-w-2xl text-sm font-medium leading-relaxed text-[#141416]/85 sm:text-base lg:text-lg">{service.description}</m.p>
          <m.div variants={fadeUp} className="flex w-full flex-wrap items-center gap-3 pt-2 sm:gap-4">
            {startingPrice && (
              <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#141416]/10 bg-[#FAF9F7] px-4 py-2.5 text-sm font-black text-[#141416] sm:text-base">
                <span className="text-xs font-bold uppercase tracking-wider text-[#141416]/60">Вартість:</span>
                <span>{startingPrice}</span>
              </div>
            )}
            <Btn href="https://t.me/ihornone" external className="w-full sm:w-auto">Написати в Telegram</Btn>
          </m.div>
        </Stagger>

        <Reveal trigger="mount" variant="slideLeft" className="w-full lg:col-span-5">
          {latest?.image ? (
            <a
              href={`/portfolio/${latest.id}/`}
              aria-label={`Кейс: ${latest.title}`}
              className="group block aspect-[3/2] w-full overflow-hidden rounded-xl bg-[#141416] shadow-md transition-shadow hover:shadow-lg"
            >
              <img src={latest.image} alt={latest.title} width={1200} height={800} fetchPriority="high" decoding="async" className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none" />
            </a>
          ) : (
            <div className="rounded-xl border border-[#141416]/10 bg-white p-6 text-center text-sm font-bold text-[#141416]/70">Останній реалізований кейс</div>
          )}
        </Reveal>
      </div>
    </section>
  )
}
