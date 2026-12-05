import { SectionHeader } from '../../../components/ui/section-header'
import type { ProjectResult } from '../../../data/projects'

  'transition-[box-shadow] duration-200 motion-reduce:transition-none motion-reduce:hover:shadow-none'

/* ─── Listing ───────────────────────────────────────────────────────────── */
export function ProjectResults({ results }: { results: readonly ProjectResult[] }) {
  if (results.length === 0) return null
  return (
    <section className="w-full space-y-8">
      <div className="mb-8 sm:mb-12"><SectionHeader title='Результати проєкту' /></div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {results.map((r) => (
          <div
            key={r.value + r.description}
            className="flex flex-col justify-center space-y-2 rounded-xl border border-[#141416]/10 bg-white p-4 text-center transition-all duration-300 motion-reduce:transition-none sm:p-6"
          >
            <div className="text-2xl font-black tracking-[-0.04em] text-[#141416] sm:text-3xl md:text-4xl">{r.value}</div>
            <p className="m-0 text-xs font-medium leading-snug text-[#141416]/75 sm:text-sm">{r.description}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
