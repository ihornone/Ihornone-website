import type { ProjectDetail } from '../../../data/projects'
import { Breadcrumbs, PIcon } from '../ui'

  'transition-[box-shadow] duration-200 motion-reduce:transition-none motion-reduce:hover:shadow-none'

/* ─── Listing ───────────────────────────────────────────────────────────── */
export function ProjectNavigation({ prev, next }: { prev: ProjectDetail | null; next: ProjectDetail | null }) {
  const cls =
    'flex w-[calc(50%_-_0.375rem)] min-w-0 items-center gap-2 text-[#141416] no-underline transition-colors hover:text-[#9333EA] sm:gap-3'
  return (
    <section className="flex w-full flex-wrap items-center justify-between gap-3 rounded-xl border border-[#141416]/10 bg-white p-4 sm:p-6">
      {prev ? (
        <a href={`/portfolio/${prev.id}/`} className={cls}>
          <PIcon name="arrow-left" size={16} />
          <div className="min-w-0 text-left">
            <span className="block text-[10px] font-bold uppercase text-[#141416]/60 sm:text-[11px]">Попередній</span>
            <strong className="block break-words text-xs font-black sm:text-sm">{prev.title}</strong>
          </div>
        </a>
      ) : (
        <div />
      )}
      {next ? (
        <a href={`/portfolio/${next.id}/`} className={`${cls} ml-auto justify-end`}>
          <div className="min-w-0 text-right">
            <span className="block text-[10px] font-bold uppercase text-[#141416]/60 sm:text-[11px]">Наступний</span>
            <strong className="block break-words text-xs font-black sm:text-sm">{next.title}</strong>
          </div>
          <PIcon name="arrow-right" size={16} />
        </a>
      ) : (
        <div />
      )}
    </section>
  )
}

export { Breadcrumbs }
