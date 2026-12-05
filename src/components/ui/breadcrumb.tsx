import type { ReactNode } from 'react'
import { ChevronRight } from 'lucide-react'

export function Breadcrumb({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={`flex flex-wrap items-center gap-2 ${className}`}>
      {children}
    </nav>
  )
}

export function BreadcrumbList({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <ol className={`flex flex-wrap items-center gap-2 ${className}`}>{children}</ol>
}

export function BreadcrumbItem({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <li className={`inline-flex items-center gap-2 ${className}`}>{children}</li>
}

export function BreadcrumbLink({
  href,
  children,
  className = '',
}: {
  href: string
  children: ReactNode
  className?: string
}) {
  return (
    <a
      href={href}
      className={`text-sm font-medium text-[#141416]/70 no-underline transition-colors hover:text-[#9333EA] ${className}`}
    >
      {children}
    </a>
  )
}

export function BreadcrumbPage({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <span className={`text-sm font-bold text-[#141416] ${className}`}>{children}</span>
}

export function BreadcrumbSeparator() {
  return <ChevronRight size={14} className="text-[#141416]/35" aria-hidden="true" />
}
