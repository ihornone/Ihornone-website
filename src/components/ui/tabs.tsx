import { createContext, useContext, type ReactNode } from 'react'

const TabsContext = createContext<{ value: string; onValueChange: (v: string) => void } | null>(null)

export function Tabs({
  value,
  onValueChange,
  children,
  className = '',
}: {
  value: string
  onValueChange: (v: string) => void
  children: ReactNode
  className?: string
}) {
  return (
    <TabsContext.Provider value={{ value, onValueChange }}>
      <div className={className}>{children}</div>
    </TabsContext.Provider>
  )
}

export function TabsList({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div role="tablist" className={`inline-flex flex-wrap items-center gap-2 ${className}`}>
      {children}
    </div>
  )
}

export function TabsTrigger({
  value,
  children,
  className = '',
}: {
  value: string
  children: ReactNode
  className?: string
}) {
  const ctx = useContext(TabsContext)
  const active = ctx?.value === value
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={() => ctx?.onValueChange(value)}
      className={`cursor-pointer rounded-xl border px-4 py-2 text-xs font-bold transition-colors sm:text-sm ${
        active
          ? 'border-[#141416] bg-[#141416] text-[#FAF9F7]'
          : 'border-[#141416]/20 bg-[#FAF9F7] text-[#141416] hover:border-[#141416]'
      } ${className}`}
    >
      {children}
    </button>
  )
}
