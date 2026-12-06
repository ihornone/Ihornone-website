import { m } from 'motion/react'
import { fadeUp, INTERACTIONS, Reveal, STAGGER, Stagger } from '../../../animations'
import { SectionHeader } from '../../../components/ui/section-header'
import { HighlightTag } from '../../../components/ui/tag'
import type { ServiceDetail } from '../../../data/services'
import { CardBox } from '../parts'
import { ServiceIcon } from '../ServiceIcon'

export function ServiceIncludes({ service }: { service: ServiceDetail }) {
  return (
    <section className="w-full space-y-10 sm:space-y-12">
      <Reveal className="mb-8 sm:mb-12">
        <SectionHeader title={<>Що <HighlightTag>входить</HighlightTag> у послугу</>} />
      </Reveal>
      <Stagger
        stagger={STAGGER.fast}
        className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 xl:gap-8"
      >
        {service.includes.slice(0, 4).map((item) => (
          <m.div
            key={item.title}
            variants={fadeUp}
            whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }}
            className="h-full"
          >
            <CardBox className="group flex h-full flex-col items-start space-y-4 transition-[border-color,box-shadow] duration-300 hover:border-[#D09AFC]/80 hover:shadow-[0_14px_32px_-14px_rgba(20,20,22,0.12)] lg:p-5 xl:p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#141416]/10 bg-white text-[#141416] transition-transform duration-300 group-hover:-rotate-3 group-hover:scale-110 motion-reduce:transition-none">
                <ServiceIcon name={item.icon} />
              </div>
              <div className="flex flex-1 flex-col justify-start space-y-2">
                <h3 className="m-0 text-lg font-black leading-snug tracking-tight text-[#141416] sm:text-[19px]">{item.title}</h3>
                <p className="m-0 text-xs font-medium leading-relaxed text-[#141416]/85 sm:text-[13.5px]">{item.description}</p>
              </div>
            </CardBox>
          </m.div>
        ))}
      </Stagger>
    </section>
  )
}
