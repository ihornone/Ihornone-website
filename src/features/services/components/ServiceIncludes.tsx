import { SectionHeader } from '../../../components/ui/section-header'
import { HighlightTag } from '../../../components/ui/tag'
import type { ServiceDetail } from '../../../data/services'
import { CardBox } from '../parts'
import { ServiceIcon } from '../ServiceIcon'


export function ServiceIncludes({ service }: { service: ServiceDetail }) {
  return (
    <section className="w-full space-y-10 sm:space-y-12">
      <div className="mb-8 sm:mb-12"><SectionHeader title={<>Що <HighlightTag>входить</HighlightTag> у послугу</>} /></div>
      <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 xl:gap-8">
        {service.includes.slice(0, 4).map((item) => (
          <CardBox key={item.title} className="group flex h-full flex-col items-start space-y-4 lg:p-5 xl:p-6">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#141416]/10 bg-white text-[#141416] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-110 motion-reduce:transition-none">
              <ServiceIcon name={item.icon} />
            </div>
            <div className="flex flex-1 flex-col justify-start space-y-2">
              <h3 className="m-0 text-lg font-black leading-snug tracking-tight text-[#141416] sm:text-[19px]">{item.title}</h3>
              <p className="m-0 text-xs font-medium leading-relaxed text-[#141416]/85 sm:text-[13.5px]">{item.description}</p>
            </div>
          </CardBox>
        ))}
      </div>
    </section>
  )
}
