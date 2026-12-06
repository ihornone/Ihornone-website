import { m } from 'motion/react'
import { fadeUp, INTERACTIONS, Reveal, STAGGER, Stagger } from '../../../animations'
import { SectionHeader } from '../../../components/ui/section-header'
import type { ProjectResult } from '../../../data/projects'

/* ─── Listing ───────────────────────────────────────────────────────────── */
export function ProjectResults({ results }: { results: readonly ProjectResult[] }) {
  if (results.length === 0) return null
  return (
    <section className="w-full space-y-8">
      <Reveal className="mb-8 sm:mb-12">
        <SectionHeader title="Результати проєкту" />
      </Reveal>
      <Stagger stagger={STAGGER.fast} className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {results.map((r) => (
          <m.div
            key={r.value + r.description}
            variants={fadeUp}
            whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }}
            className="flex flex-col justify-center space-y-2 rounded-xl border border-[#141416]/10 bg-white p-4 text-center transition-[border-color,box-shadow] duration-300 hover:border-[#D09AFC]/80 hover:shadow-[0_14px_32px_-14px_rgba(20,20,22,0.12)] motion-reduce:transition-none sm:p-6"
          >
            <div className="text-2xl font-black tracking-[-0.04em] text-[#141416] sm:text-3xl md:text-4xl">{r.value}</div>
            <p className="m-0 text-xs font-medium leading-snug text-[#141416]/75 sm:text-sm">{r.description}</p>
          </m.div>
        ))}
      </Stagger>
    </section>
  )
}
