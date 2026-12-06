import { m } from 'motion/react'
import { fadeUp, INTERACTIONS, Reveal, STAGGER, Stagger } from '../../../animations'
import { HighlightTag } from '../../../components/ui/tag'
import { SectionHeader } from '../../../components/ui/section-header'
import { Icon } from '../icons'
import { WHY_ME } from '../data'

const cardCls = 'rounded-xl border border-[#141416]/10 bg-white'



export function WhyMe() {
  return (
    <section className="w-full space-y-8">
      <Reveal>
        <SectionHeader title={<>Чому обирають <HighlightTag>співпрацю</HighlightTag> зі мною</>} />
      </Reveal>
      <Stagger stagger={STAGGER.fast} className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 xl:gap-8">
        {WHY_ME.map((i) => (
          <m.div key={i.title} variants={fadeUp} whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }} className={`${cardCls} flex h-full flex-col justify-start space-y-4 p-6 lg:p-5 xl:p-6`}>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#141416]/10 bg-[#FAF9F7] text-[#141416]"><Icon name={i.icon} size={22} /></div>
            <div className="flex flex-1 flex-col justify-start space-y-2">
              <h3 className="m-0 text-lg font-black leading-snug tracking-tight text-[#141416] sm:text-[19px]">{i.title}</h3>
              <p className="m-0 flex-1 text-xs font-medium leading-relaxed text-[#141416]/85 sm:text-[13.5px]">{i.desc}</p>
            </div>
          </m.div>
        ))}
      </Stagger>
    </section>
  )
}
