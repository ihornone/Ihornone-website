import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { Routes, SITE, type ServiceNavItem } from '../../../shared/constants/routes'
import { ArrowButton } from '../../ui'
import type { NavItem } from './DesktopNav'

interface MobileNavProps {
  primaryLinks: readonly NavItem[]
  services: readonly ServiceNavItem[]
  onClose: () => void
}

export function MobileNav({ primaryLinks, services, onClose }: MobileNavProps) {
  const [servicesOpen, setServicesOpen] = useState(false)

  return (
    <div
      id="mobile-navigation"
      className="origin-top space-y-2 border-t border-line px-4 pt-2 pb-4 sm:px-5 lg:hidden [animation:nav-panel-in_180ms_var(--ease-out)] motion-reduce:[animation:nav-fade-in_150ms_ease]"
    >
      <nav aria-label="Мобільна навігація" className="flex flex-col gap-1">
        <a
          href={Routes.HOME}
          onClick={onClose}
          className="rounded-xl px-3 py-2 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-ink/6"
        >
          Головна
        </a>

        <div>
          <button
            type="button"
            aria-expanded={servicesOpen}
            aria-controls="mobile-services-submenu"
            onClick={() => setServicesOpen((prev) => !prev)}
            className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2 text-left text-sm font-semibold text-ink transition-colors duration-150 hover:bg-ink/6"
          >
            <span>Послуги</span>
            <ChevronDown
              size={14}
              aria-hidden="true"
              className={[
                'text-ink-muted transition-transform duration-180 ease-[var(--ease-out)] motion-reduce:transition-none',
                servicesOpen ? 'rotate-180' : '',
              ].join(' ')}
            />
          </button>

          {servicesOpen && (
            <div
              id="mobile-services-submenu"
              className="my-1 space-y-0.5 rounded-xl bg-ink/4 py-1 pr-1 pl-3"
            >
              {services.map((service) => (
                <a
                  key={service.id}
                  href={service.href}
                  onClick={onClose}
                  className="block rounded-xl px-3 py-2 text-[13px] font-medium text-ink/85 transition-colors duration-150 hover:bg-ink/6 hover:text-ink"
                >
                  {service.title}
                </a>
              ))}
            </div>
          )}
        </div>

        {primaryLinks.map((item) => (
          <a
            key={item.href}
            href={item.href}
            onClick={onClose}
            className="rounded-xl px-3 py-2 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-ink/6"
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="border-t border-line pt-3">
        <ArrowButton
          href={SITE.TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          onClick={onClose}
          className="w-full"
          data-numo-event="cta_click"
          data-numo-event-location="mobile_nav"
          data-numo-event-label="telegram"
        >
          Написати в Telegram
        </ArrowButton>
      </div>
    </div>
  )
}
