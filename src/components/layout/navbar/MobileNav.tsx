import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { AnimatePresence, m, type Variants } from 'motion/react'
import { DURATIONS, EASING, STAGGER } from '../../../animations'
import { Routes, SITE, type ServiceNavItem } from '../../../shared/constants/routes'
import { ArrowButton } from '../../ui'
import type { NavItem } from './DesktopNav'

const mobileNavListVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: STAGGER.words,
    },
  },
}

const mobileNavItemVariants: Variants = {
  hidden: { opacity: 0, y: -6 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATIONS.micro, ease: EASING.apple },
  },
}

interface MobileNavProps {
  primaryLinks: readonly NavItem[]
  services: readonly ServiceNavItem[]
  onClose: () => void
}

export function MobileNav({ primaryLinks, services, onClose }: MobileNavProps) {
  const [servicesOpen, setServicesOpen] = useState(false)

  return (
    <m.div
      id="mobile-navigation"
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: DURATIONS.micro, ease: EASING.apple }}
      className="origin-top space-y-2 border-t border-line px-4 pt-2 pb-4 sm:px-5 lg:hidden"
    >
      <m.nav
        aria-label="Мобільна навігація"
        variants={mobileNavListVariants}
        initial="hidden"
        animate="show"
        className="flex flex-col gap-1"
      >
        <m.a
          variants={mobileNavItemVariants}
          href={Routes.HOME}
          onClick={onClose}
          className="rounded-xl px-3 py-2 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-ink/6"
        >
          Головна
        </m.a>

        <m.div variants={mobileNavItemVariants}>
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

          <AnimatePresence>
            {servicesOpen && (
              <m.div
                key="mobile-services-submenu"
                id="mobile-services-submenu"
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: DURATIONS.micro, ease: EASING.apple }}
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
              </m.div>
            )}
          </AnimatePresence>
        </m.div>

        {primaryLinks.map((item) => (
          <m.a
            key={item.href}
            variants={mobileNavItemVariants}
            href={item.href}
            onClick={onClose}
            className="rounded-xl px-3 py-2 text-sm font-semibold text-ink transition-colors duration-150 hover:bg-ink/6"
          >
            {item.label}
          </m.a>
        ))}
      </m.nav>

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
    </m.div>
  )
}
