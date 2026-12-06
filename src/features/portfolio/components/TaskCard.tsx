import { SectionHeader } from '../../../components/ui/section-header'
import { HighlightTag } from '../../../components/ui/tag'

export function TaskCard({ task }: { task: string }) {
  return (
    <div className="w-full space-y-6 rounded-xl border border-[#141416]/10 bg-white p-6 sm:p-8">
      <div className="mb-8 sm:mb-12"><SectionHeader title={<>Завдання <HighlightTag>проєкту</HighlightTag></>} /></div>
      <p className="m-0 max-w-none text-base font-medium leading-relaxed text-[#141416]/90 sm:text-lg">
        {task}
      </p>
    </div>
  )
}
