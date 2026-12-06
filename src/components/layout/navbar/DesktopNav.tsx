import { ChevronDown } from 'lucide-react'
import { m } from 'motion/react'
import { SPRING } from '../../../animations'
import { Routes, type ServiceNavItem } from '../../../shared/constants/routes'

export interface NavItem {
  label: string
  href: string
}

interface DesktopNavProps {
  currentPath: string
  primaryLinks: readonly NavItem[]
  services: readonly ServiceNavItem[]
  isLinkActive: (currentPath: string, href: string) => boolean
}

const navLinkClass = (active: boolean) =>
  [
    'relative rounded-xl px-2.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink',
    active ? 'text-ink' : 'text-ink/80 hover:bg-ink/6 hover:text-ink',
  ].join(' ')

function ActiveNavIndicator() {
  return (
    <m.span
      layoutId="navbar-active-indicator"
      transition={SPRING.indicator}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-xl bg-ink/8"
    >
      <span className="absolute right-2.5 bottom-0.5 left-2.5 h-[2px] rounded-full bg-[#9333EA]" />
    </m.span>
  )
}

export function DesktopNav({
  currentPath,
  primaryLinks,
  services,
  isLinkActive,
}: DesktopNavProps) {
  const homeActive = isLinkActive(currentPath, Routes.HOME)
  const servicesActive = isLinkActive(currentPath, Routes.SERVICES)

  return (
    <nav aria-label="Основна навігація" className="hidden items-center gap-1 lg:flex">
      <a
        href={Routes.HOME}
        aria-current={homeActive ? 'page' : undefined}
        className={navLinkClass(homeActive)}
      >
        {homeActive && <ActiveNavIndicator />}
        <span className="relative z-10">Головна</span>
      </a>

      <div className="group relative">
        <a
          href={Routes.SERVICES}
          aria-current={servicesActive ? 'page' : undefined}
          className={`${navLinkClass(servicesActive)} inline-flex items-center gap-1.5`}
        >
          {servicesActive && <ActiveNavIndicator />}
          <span className="relative z-10">Послуги</span>
          <ChevronDown
            size={12}
            aria-hidden="true"
            className="relative z-10 transition-transform duration-180 ease-[var(--ease-out)] group-focus-within:rotate-180 group-hover:rotate-180 motion-reduce:transition-none"
          />
        </a>

        <div className="navbar-dropdown absolute top-full left-0 z-50 pt-2">
          <div className="min-w-[220px] space-y-1 rounded-xl border border-line bg-surface p-1.5 shadow-lg">
            {services.map((service) => (
              <a
                key={service.id}
                href={service.href}
                className="flex items-center rounded-xl px-3 py-2 text-[13px] font-semibold text-ink/85 transition-colors duration-150 hover:bg-canvas hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
              >
                {service.title}
              </a>
            ))}
          </div>
        </div>
      </div>

      {primaryLinks.map((item) => {
        const active = isLinkActive(currentPath, item.href)
        return (
          <a
            key={item.href}
            href={item.href}
            aria-current={active ? 'page' : undefined}
            className={navLinkClass(active)}
          >
            {active && <ActiveNavIndicator />}
            <span className="relative z-10">{item.label}</span>
          </a>
        )
      })}
    </nav>
  )
}
