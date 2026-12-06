import type { ReactNode } from 'react'
import { ArrowButton } from './ArrowButton'

export interface SectionHeaderProps {
  eyebrow?: string
  title: ReactNode
  action?: {
    label: string
    href: string
  }
  theme?: 'light' | 'dark'
  rightSlot?: ReactNode
}

export function SectionHeader({
  title,
  action,
  theme = 'light',
  rightSlot,
}: SectionHeaderProps) {
  return (
    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
      <div className="max-w-3xl space-y-2">
        <h2
          className={[
            'text-left text-2xl font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-[48px]',
            theme === 'dark' ? 'text-white' : 'text-[#141416]',
          ].join(' ')}
        >
          {title}
        </h2>
      </div>

      {action && (
        <ArrowButton
          href={action.href}
          size="sm"
          className="self-start shrink-0 sm:self-auto"
          data-numo-event="cta_click"
          data-numo-event-location="section_header"
          data-numo-event-label={action.label}
        >
          {action.label}
        </ArrowButton>
      )}

      {rightSlot}
    </div>
  )
}
