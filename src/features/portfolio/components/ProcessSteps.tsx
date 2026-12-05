import { SectionHeader } from '../../../components/ui/section-header'
import type { ProjectStep } from '../../../data/projects'

  'transition-[box-shadow] duration-200 motion-reduce:transition-none motion-reduce:hover:shadow-none'

/* ─── Listing ───────────────────────────────────────────────────────────── */
export function ProcessSteps({ steps }: { steps: readonly ProjectStep[] }) {
  return (
    <section className="w-full space-y-8">
      <div className="mb-8 sm:mb-12"><SectionHeader title='Етапи реалізації проєкту' /></div>
      <div className="grid grid-cols-1 items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 xl:gap-8">
        {steps.slice(0, 4).map((s) => (
          <div
            key={s.step}
            className="relative flex h-full flex-col justify-start space-y-4 overflow-hidden rounded-xl border border-[#141416]/10 bg-white p-6 transition-all duration-300 motion-reduce:transition-none lg:p-5 xl:p-6"
          >
            <span className="block text-3xl font-black tracking-tight text-[#D09AFC] sm:text-4xl">
              {String(s.step).padStart(2, '0')}
            </span>
            <div className="flex-1 space-y-2">
              <h3 className="m-0 text-lg font-black leading-snug tracking-tight text-[#141416] sm:text-[19px]">{s.title}</h3>
              <p className="m-0 text-xs font-medium leading-relaxed text-[#141416]/85 sm:text-[13.5px]">{s.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
