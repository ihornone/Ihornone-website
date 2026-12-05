export interface FaqListItem {
  question: string
  answer: string
}

export function FaqList({
  items,
  name = 'faq',
}: {
  items: readonly FaqListItem[]
  name?: string
}) {
  return (
    <div className="divide-y divide-[#141416]/10 border-y border-[#141416]/10">
      {items.map((item) => (
        <details key={item.question} name={name} className="group py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left text-base font-bold text-[#141416] sm:text-lg">
            <span>{item.question}</span>
            <span
              className="shrink-0 text-xl font-normal text-[#141416]/50 transition-transform duration-200 group-open:rotate-45"
              aria-hidden="true"
            >
              +
            </span>
          </summary>
          <p className="m-0 pt-3 pr-8 text-sm leading-relaxed text-[#141416]/75 sm:text-base">
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  )
}
