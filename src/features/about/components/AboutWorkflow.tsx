import { m } from 'motion/react'
import { fadeUp, INTERACTIONS, Reveal, STAGGER, Stagger } from '../../../animations'
import { HighlightTag } from '../../../components/ui/tag'
import { SectionHeader } from '../../../components/ui/section-header'
import { STEPS } from '../data'





export function AboutWorkflow() {
  return (
    <section className="w-full space-y-10">
      <Reveal className="mb-8 sm:mb-12"><SectionHeader title={<>
        Як побудований <HighlightTag>процес</HighlightTag> співпраці
      </>} /></Reveal>
      <Stagger stagger={STAGGER.fast} className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {STEPS.map((s) => (
          <m.div key={s.step} variants={fadeUp} whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }} className="group relative flex flex-col gap-4 rounded-xl border border-[#141416]/10 bg-white p-6 transition-[border-color,box-shadow] duration-300 hover:border-[#D09AFC]/80 hover:shadow-[0_14px_32px_-14px_rgba(20,20,22,0.12)] motion-reduce:transition-none lg:p-7">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#D09AFC]/25 text-sm font-extrabold tracking-tight text-[#141416]">{s.step}</span>
            <h3 className="m-0 text-lg font-bold leading-snug tracking-tight text-[#141416]">{s.title}</h3>
            <p className="m-0 flex-1 text-base font-normal leading-relaxed text-[#141416]">{s.desc}</p>
          </m.div>
        ))}
      </Stagger>
    </section>
  )
}

