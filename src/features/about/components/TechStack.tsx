import { m } from 'motion/react'
import { fadeUp, INTERACTIONS, Reveal, STAGGER, Stagger, VIEWPORT } from '../../../animations'
import { HighlightTag } from '../../../components/ui/tag'
import { SectionHeader } from '../../../components/ui/section-header'
import { Icon } from '../icons'
import { TECH_STACK } from '../data'

const cardCls = 'rounded-xl border border-[#141416]/10 bg-white'



export function TechStack() {
  return (
    <section id="tech-stack" className="w-full space-y-8">
      <Reveal>
        <SectionHeader title={<>Технології, з якими я {' '}<HighlightTag>працюю</HighlightTag></>} />
      </Reveal>
      <Stagger stagger={STAGGER.fast} viewport={VIEWPORT.eager} className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
        {TECH_STACK.map((c) => (
          <m.div key={c.category} variants={fadeUp} whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }} className={`${cardCls} flex h-full flex-col justify-start space-y-4 p-6`}>
            <div className="flex items-center gap-3 border-b-2 border-dashed border-[#141416]/20 pb-3">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#141416]/10 bg-[#FAF9F7] text-[#141416]"><Icon name={c.icon} size={16} /></div>
              <h3 className="m-0 text-sm font-black text-[#141416] sm:text-base">{c.category}</h3>
            </div>
            <ul className="m-0 list-none space-y-3 p-0">
              {c.items.map((t) => (
                <li key={t} className="flex items-start gap-3 text-xs font-bold leading-tight text-[#141416]/90 sm:text-sm">
                  <Icon name="circle-check" size={14} className="mt-0.5 shrink-0 text-[#9333EA]" /><span>{t}</span>
                </li>
              ))}
            </ul>
          </m.div>
        ))}
      </Stagger>
    </section>
  )
}
