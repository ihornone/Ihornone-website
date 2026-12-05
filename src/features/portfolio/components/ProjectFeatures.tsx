import { SectionHeader } from '../../../components/ui/section-header'
import { HighlightTag } from '../../../components/ui/tag'
import type { ProjectFeature } from '../../../data/projects'
import { IconBox } from '../ui'

const CARD_HOVER =
  'transition-[box-shadow] duration-200 motion-reduce:transition-none motion-reduce:hover:shadow-none'

/* ─── Listing ───────────────────────────────────────────────────────────── */
export function ProjectFeatures({ features }: { features: readonly ProjectFeature[] }) {
  return (
    <section className="w-full space-y-8">
      <div className="mb-8 sm:mb-12"><SectionHeader title={<>Функціональні можливості <HighlightTag>можливості</HighlightTag></>} /></div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 md:grid-cols-3">
        {features.map((f) => (
          <div
            key={f.title}
            className={`group flex flex-col justify-start space-y-4 rounded-xl border border-[#141416]/10 bg-white p-6 ${CARD_HOVER}`}
          >
            <IconBox icon={f.icon} />
            <div className="flex-1 space-y-2">
              <h3 className="m-0 text-base font-black leading-snug text-[#141416] sm:text-lg">{f.title}</h3>
              <p className="m-0 text-xs font-medium leading-relaxed text-[#141416]/85 sm:text-sm">{f.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
