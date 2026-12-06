import type { ReactNode } from 'react'

export interface HighlightTagProps {
  children: ReactNode
  className?: string
}

export function HighlightTag({
  children,
  className = '',
}: HighlightTagProps) {
  return (
    <span
      className={`inline-block rounded-xl bg-[#D09AFC] px-3 py-0.5 text-[#141416] ${className}`.trim()}
    >
      {children}
    </span>
  )
}
