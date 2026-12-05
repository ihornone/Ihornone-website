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
        <div className="flex flex-col items-start gap-6 lg:col-span-7">
          <span className="inline-block rounded-xl bg-[#141416] px-3.5 py-1.5 text-xs font-black uppercase tracking-wider text-white">
            {service.shortTitle}
          </span>
          <h1 className="m-0 text-3xl font-black leading-[1.13] tracking-[-0.035em] text-[#141416] sm:text-4xl lg:text-[48px] xl:text-[52px]">{h1}</h1>
          <p className="m-0 max-w-2xl text-sm font-medium leading-relaxed text-[#141416]/85 sm:text-base lg:text-lg">{service.description}</p>
          {startingPrice && (
            <div className="inline-flex items-center gap-2.5 rounded-xl border border-[#141416]/10 bg-[#FAF9F7] px-4 py-2 text-sm font-black text-[#141416] sm:text-base">
              <span className="text-xs font-bold uppercase tracking-wider text-[#141416]/60">Вартість:</span>
              <span>{startingPrice}</span>
            </div>
          )}
          <div className="flex w-full flex-col items-stretch gap-3 pt-2 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <Btn href="https://t.me/ihornone" external className="w-full sm:w-auto">Написати в Telegram</Btn>
            <Btn href="https://t.me/ihornone" external variant="outline" className="w-full sm:w-auto">Швидка консультація</Btn>
          </div>
        </div>

        <div className="w-full lg:col-span-5">
          <div className="space-y-4 rounded-xl border border-[#141416]/10 bg-[#FAF9F7] p-4 shadow-[8px_8px_0_#D09AFC] sm:p-5">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-1.5">
                <span className="h-3 w-3 rounded-full border border-[#141416] bg-[#FAF9F7]" />
                <span className="h-3 w-3 rounded-full border border-[#141416] bg-[#FAF9F7]" />
                <span className="h-3 w-3 rounded-full border border-[#141416] bg-[#D09AFC]" />
              </div>
              <div className="rounded-full border border-[#141416] bg-white px-3 py-1 text-[11px] font-black text-[#141416] shadow-[2px_2px_0_#141416]">Останній проєкт</div>
            </div>
            {latest?.image ? (
              <a
                href={`/portfolio/${latest.id}/`}
                aria-label={`Кейс: ${latest.title}`}
                className="group relative block aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#141416]/10 bg-white shadow-[4px_4px_0_#141416] transition-[box-shadow,translate] motion-reduce:transition-none sm:aspect-[16/9]"
              >
                <img src={latest.image} alt={latest.title} className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none" />
              </a>
            ) : (
              <div className="rounded-xl border border-[#141416]/10 bg-white p-6 text-center text-sm font-bold text-[#141416]/70">Останній реалізований кейс</div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
