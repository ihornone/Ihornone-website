import { HighlightTag } from '../../../components/ui/tag'
import { SectionHeader } from '../../../components/ui/section-header'
import { COMPARISON } from '../data'



function Mark({ good, strong }: { good: boolean; strong?: boolean }) {
  return good ? (
    <span className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-black ${strong ? 'bg-[#D09AFC] text-[#141416]' : 'bg-[#141416]/10 text-[#141416]'}`}>✓</span>
  ) : (
    <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#141416]/10 text-xs font-bold text-[#141416]/50">✕</span>
  )
}

export function ComparisonTable() {
  return (
    <section className="w-full space-y-8">
      <SectionHeader title={<>Якість <HighlightTag>агентства</HighlightTag> — вигода прямого розробника</>} />
      <div className="overflow-hidden rounded-xl border border-[#141416]/10 bg-white transition-[translate,box-shadow] duration-200">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b-2 border-[#141416] bg-[#FAF9F7]">
                <th className="w-[28%] p-4 text-sm font-black text-[#141416] sm:p-5 sm:text-base">Критерій</th>
                <th className="w-[26%] border-x-2 border-[#141416] bg-[#D09AFC]/20 p-4 text-left font-black text-[#141416] sm:p-5">
                  <span className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider sm:text-sm">
                    <span>ihornone (розробник)</span>
                  </span>
                </th>
                <th className="w-[23%] p-4 text-left text-xs font-bold text-[#141416]/80 sm:p-5 sm:text-sm">Digital-агентства</th>
                <th className="w-[23%] p-4 text-left text-xs font-bold text-[#141416]/80 sm:p-5 sm:text-sm">Інші фрилансери</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-[#141416]/10">
              {COMPARISON.map((r) => (
                <tr key={r.feature} className="transition-colors hover:bg-[#FAF9F7]/40">
                  <td className="p-4 align-middle font-black text-[#141416] sm:p-5">{r.feature}</td>
                  <td className="border-x-2 border-[#141416] bg-[#D09AFC]/15 p-4 align-middle sm:p-5">
                    <div className="inline-flex items-center gap-2.5 text-xs font-black text-[#141416] sm:text-sm"><Mark good strong /><span>{r.me.text}</span></div>
                  </td>
                  <td className="p-4 align-middle sm:p-5">
                    <div className="inline-flex items-center gap-2.5 text-xs font-bold text-[#141416] sm:text-sm"><Mark good={r.agency.status === 'good'} /><span>{r.agency.text}</span></div>
                  </td>
                  <td className="p-4 align-middle sm:p-5">
                    <div className="inline-flex items-center gap-2.5 text-xs font-bold text-[#141416]/80 sm:text-sm"><Mark good={r.freelancer.status === 'good'} /><span>{r.freelancer.text}</span></div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
