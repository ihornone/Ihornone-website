import { m } from 'motion/react'
import { fadeUp, INTERACTIONS, Reveal, STAGGER, Stagger } from '../../../animations'
import { SectionHeader } from '../../../components/ui/section-header'
import { HighlightTag } from '../../../components/ui/tag'
import type { ServiceDetail } from '../../../data/services'
import { CardBox } from '../parts'

export function ServiceProcess({ service }: { service: ServiceDetail }) {
  return (
    <section className="w-full space-y-10 sm:space-y-12">
      <Reveal className="mb-8 sm:mb-12">
        <SectionHeader title={<>Як відбувається <HighlightTag>процес</HighlightTag> розробки</>} />
      </Reveal>
      <Stagger
        stagger={STAGGER.fast}
        className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 xl:gap-8"
      >
        {service.process.slice(0, 4).map((s) => (
          <m.div
            key={s.step}
            variants={fadeUp}
            whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }}
            className="h-full"
          >
            <CardBox className="relative flex h-full flex-col justify-start space-y-4 overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-[#D09AFC]/80 hover:shadow-[0_14px_32px_-14px_rgba(20,20,22,0.12)] lg:p-5 xl:p-6">
              <span className="block text-3xl font-black tracking-tight text-[#9333EA] sm:text-4xl">{s.step}</span>
              <div className="flex-1 space-y-2">
                <h3 className="m-0 text-lg font-black leading-snug tracking-tight text-[#141416] sm:text-[19px]">{s.title}</h3>
                <p className="m-0 text-xs font-medium leading-relaxed text-[#141416]/85 sm:text-[13.5px]">{s.description}</p>
              </div>
            </CardBox>
          </m.div>
        ))}
      </Stagger>
    </section>
  )
}
