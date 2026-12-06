import { m } from 'motion/react'
import { fadeUp, INTERACTIONS, Reveal, STAGGER, Stagger, VIEWPORT } from '../../../animations'
import { SectionHeader } from '../../../components/ui/section-header'
import { HighlightTag } from '../../../components/ui/tag'
import type { ProjectFeature } from '../../../data/projects'
import { IconBox } from '../ui'

const CARD_HOVER =
  'transition-[border-color,box-shadow] duration-300 hover:border-[#D09AFC]/80 hover:shadow-[0_14px_32px_-14px_rgba(20,20,22,0.12)] motion-reduce:transition-none'

/* ─── Listing ───────────────────────────────────────────────────────────── */
export function ProjectFeatures({ features }: { features: readonly ProjectFeature[] }) {
  return (
    <section className="w-full space-y-8">
      <Reveal className="mb-8 sm:mb-12">
        <SectionHeader title={<>Функціональні <HighlightTag>можливості</HighlightTag></>} />
      </Reveal>
      <Stagger
        stagger={STAGGER.fast}
        viewport={VIEWPORT.eager}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 md:grid-cols-3"
      >
        {features.map((f) => (
          <m.div
            key={f.title}
            variants={fadeUp}
            whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }}
            className={`group flex flex-col justify-start space-y-4 rounded-xl border border-[#141416]/10 bg-white p-6 ${CARD_HOVER}`}
          >
            <IconBox icon={f.icon} />
            <div className="flex-1 space-y-2">
              <h3 className="m-0 text-base font-black leading-snug text-[#141416] sm:text-lg">{f.title}</h3>
              <p className="m-0 text-xs font-medium leading-relaxed text-[#141416]/85 sm:text-sm">{f.description}</p>
            </div>
          </m.div>
        ))}
      </Stagger>
    </section>
  )
}
