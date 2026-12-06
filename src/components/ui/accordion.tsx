import { createContext, useContext, useId, useState, type ReactNode } from 'react'

interface AccordionContextValue {
  openValue: string | null
  toggle: (value: string) => void
}

const AccordionContext = createContext<AccordionContextValue | null>(null)
const ItemContext = createContext<{ value: string; contentId: string; triggerId: string } | null>(null)

export function Accordion({
  defaultValue = null,
  children,
  className = '',
}: {
  defaultValue?: string | null
  children: ReactNode
  className?: string
}) {
  const [openValue, setOpenValue] = useState<string | null>(defaultValue)

  const toggle = (value: string) => {
    setOpenValue((prev) => (prev === value ? null : value))
  }

  return (
    <AccordionContext.Provider value={{ openValue, toggle }}>
      <div className={['space-y-3', className].filter(Boolean).join(' ')}>{children}</div>
    </AccordionContext.Provider>
  )
}

export function AccordionItem({
  value,
  children,
  className = '',
}: {
  value: string
  children: ReactNode
  className?: string
}) {
  const ctx = useContext(AccordionContext)
  const uid = useId()
  const isOpen = ctx?.openValue === value

  return (
    <ItemContext.Provider value={{ value, contentId: `${uid}-content`, triggerId: `${uid}-trigger` }}>
      <div
        data-state={isOpen ? 'open' : 'closed'}
        className={[
          'rounded-xl border bg-white transition-[border-color,box-shadow] duration-200',
          isOpen
            ? 'border-[#D09AFC]/60 shadow-[0_10px_28px_-14px_rgba(20,20,22,0.1)]'
            : 'border-[#141416]/10 hover:border-[#D09AFC]/45',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {children}
      </div>
    </ItemContext.Provider>
  )
}

export function AccordionTrigger({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const ctx = useContext(AccordionContext)
  const item = useContext(ItemContext)
  if (!ctx || !item) return null

  const isOpen = ctx.openValue === item.value

  return (
    <button
      id={item.triggerId}
      type="button"
      aria-expanded={isOpen}
      aria-controls={item.contentId}
      onClick={() => ctx.toggle(item.value)}
      className={[
        'flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:px-6 sm:py-5',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <span className="text-base font-bold leading-snug tracking-tight text-[#141416] sm:text-lg">
        {children}
      </span>
      <span
        aria-hidden="true"
        className={[
          'grid size-8 shrink-0 place-items-center rounded-xl bg-[#D09AFC]/25 text-lg font-bold text-[#141416] transition-transform duration-200 motion-reduce:transition-none',
          isOpen ? 'rotate-45' : 'rotate-0',
        ].join(' ')}
      >
        +
      </span>
    </button>
  )
}

export function AccordionContent({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  const ctx = useContext(AccordionContext)
  const item = useContext(ItemContext)
  if (!ctx || !item) return null

  const isOpen = ctx.openValue === item.value

  return (
    <div
      id={item.contentId}
      role="region"
      aria-labelledby={item.triggerId}
      className={[
        'grid transition-[grid-template-rows] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none',
        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
      ].join(' ')}
    >
      <div className="overflow-hidden">
        <div
          className={[
            'px-5 pb-4 text-sm font-normal leading-relaxed text-[#141416] sm:px-6 sm:pb-5 sm:text-base',
            className,
          ]
            .filter(Boolean)
            .join(' ')}
        >
          {children}
        </div>
      </div>
    </div>
  )
}
