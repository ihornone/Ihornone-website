import { Icon } from '../icons'
import { STATS } from '../data'



export function AboutStats() {
  const signs = ['text-[#D09AFC]', 'text-[#9333EA]', 'text-[#D09AFC]', 'text-[#D09AFC]']
  void signs
  return (
    <section className="w-full rounded-xl border border-[#141416]/10 bg-white p-6 sm:p-8 md:p-12">
      <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="group/stat flex flex-col items-center justify-center space-y-1">
            <div className="text-4xl font-black leading-none tracking-[-0.05em] text-[#141416] transition-colors group-hover/stat:text-[#9333EA] sm:text-5xl md:text-[56px]">{s.value}</div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#141416]/75">{s.label}</div>
            <p className="m-0 text-[11px] font-medium text-[#141416]/60">{s.subtext}</p>
            {s.link && (
              <a href={s.link.href} className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-[#9333EA] no-underline transition-colors hover:text-[#141416]">
                <span>{s.link.text}</span><Icon name="arrow-right" size={11} />
              </a>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
