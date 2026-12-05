import { HighlightTag } from '../../../components/ui/tag'
import { SectionHeader } from '../../../components/ui/section-header'
import { STEPS } from '../data'





export function AboutWorkflow() {
  return (
    <section className="w-full space-y-10">
      <div className="mb-8 sm:mb-12"><SectionHeader title={<>
        Як побудований <HighlightTag>процес</HighlightTag> співпраці
      </>} /></div>
      <div className="grid grid-cols-1 items-stretch gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
        {STEPS.map((s) => (
          <div key={s.step} className="group relative flex flex-col gap-4 rounded-xl border border-[#141416]/10 bg-white p-6 transition-all duration-300 motion-reduce:transition-none lg:p-7">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#D09AFC]/25 text-sm font-extrabold tracking-tight text-[#141416]">{s.step}</span>
            <h3 className="m-0 text-lg font-bold leading-snug tracking-tight text-[#141416]">{s.title}</h3>
            <p className="m-0 flex-1 text-base font-normal leading-relaxed text-[#141416]">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

