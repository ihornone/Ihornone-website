import type { ReactNode } from 'react'
import { ArrowButton } from '../../components/ui'
import { ServiceIcon } from './ServiceIcon'



export const WRAP = 'mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16'

export function Btn({
  href, children, external, className = '',
}: { href: string; children: string; variant?: 'primary' | 'lilac' | 'outline' | 'dark-outline' | 'light'; external?: boolean; className?: string }) {
  return (
    <ArrowButton
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={className}
      data-numo-event="cta_click"
      data-numo-event-location="service_page"
      data-numo-event-label={children}
    >
      {children}
    </ArrowButton>
  )
}

export function CardBox({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-xl border border-[#141416]/10 bg-white p-6 text-[#141416] transition-all duration-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0 md:p-8 ${className}`}>
      {children}
    </div>
  )
}

export function Breadcrumbs({ title }: { title: string }) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2">
      <a
        href="/services/"
        className="inline-flex items-center gap-2 rounded-xl border border-[#141416]/10 bg-white px-4 py-2 text-xs font-black text-[#141416] no-underline transition-[translate,box-shadow] duration-200 motion-reduce:transition-none md:text-sm"
      >
        <ServiceIcon name="arrow-left" size={13} />
        Усі послуги
      </a>
      <span className="text-xs text-[#141416]/30">/</span>
      <span className="rounded-xl border border-[#141416]/10/40 bg-[#FAF9F7] px-4 py-2 text-xs font-bold text-[#141416]/75 md:text-sm">{title}</span>
    </nav>
  )
}

