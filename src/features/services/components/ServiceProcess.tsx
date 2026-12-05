import { SectionHeader } from '../../../components/ui/section-header'
import { HighlightTag } from '../../../components/ui/tag'
import type { ServiceDetail } from '../../../data/services'
import { CardBox } from '../parts'


export function ServiceProcess({ service }: { service: ServiceDetail }) {
  return (
    <section className="w-full space-y-10 sm:space-y-12">
      <div className="mb-8 sm:mb-12"><SectionHeader title={<>Як відбувається <HighlightTag>процес</HighlightTag> розробки</>} /></div>
      <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 xl:gap-8">
        {service.process.slice(0, 4).map((s) => (
          <CardBox key={s.step} className="relative flex h-full flex-col justify-start space-y-4 overflow-hidden lg:p-5 xl:p-6">
            <span className="block text-3xl font-black tracking-tight text-[#D09AFC] sm:text-4xl">{s.step}</span>
            <div className="flex-1 space-y-2">
              <h3 className="m-0 text-lg font-black leading-snug tracking-tight text-[#141416] sm:text-[19px]">{s.title}</h3>
              <p className="m-0 text-xs font-medium leading-relaxed text-[#141416]/85 sm:text-[13.5px]">{s.description}</p>
            </div>
          </CardBox>
        ))}
      </div>
    </section>
  )
}
