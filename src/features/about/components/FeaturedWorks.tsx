import { m } from 'motion/react'
import { fadeUp, INTERACTIONS, Reveal, STAGGER, Stagger } from '../../../animations'
import { HighlightTag } from '../../../components/ui/tag'
import { SectionHeader } from '../../../components/ui/section-header'
import { PROJECTS_DATA } from '../../../data/projects'
import { Icon } from '../icons'

const cardCls = 'rounded-xl border border-[#141416]/10 bg-white'
const btnOutline = 'inline-flex items-center justify-center gap-2 rounded-xl border border-[#141416]/10 bg-white px-5 py-3 text-sm font-bold text-[#141416] no-underline'



export function FeaturedWorks() {
  const items = PROJECTS_DATA.slice(0, 3)
  return (
    <section className="w-full space-y-8">
      <Reveal>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeader title={<>Приклади <HighlightTag>реалізованих</HighlightTag> рішень</>} />
          <a href="/portfolio/" className={`${btnOutline} shrink-0`}>Переглянути все портфоліо <Icon name="arrow-right" size={16} /></a>
        </div>
      </Reveal>
      <Stagger stagger={STAGGER.fast} className="grid grid-cols-1 gap-6 sm:gap-8 md:grid-cols-3">
        {items.map((p) => (
          <m.a key={p.id} href={`/portfolio/${p.id}/`} variants={fadeUp} whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }} className={`${cardCls} flex flex-col overflow-hidden text-[#141416] no-underline`}>
            <div className="aspect-[3/2] w-full overflow-hidden border-b-2 border-[#141416] bg-[#FAF9F7]">
              <img src={p.image} alt={p.title} width={1200} height={800} loading="lazy" decoding="async" className="h-full w-full object-contain" />
            </div>
            <div className="flex flex-1 flex-col gap-3 p-5">
              <span className="w-fit rounded-full border border-[#141416]/20 bg-[#FAF9F7] px-2.5 py-0.5 text-[11px] font-bold">{p.category}</span>
              <h3 className="m-0 text-base font-black leading-snug">{p.title}</h3>
              <p className="m-0 text-xs font-medium leading-relaxed text-[#141416]/80 sm:text-sm">{p.description}</p>
              <p className="m-0 mt-auto text-[11px] font-bold text-[#9333EA]">{p.technologies}</p>
            </div>
          </m.a>
        ))}
      </Stagger>
    </section>
  )
}

