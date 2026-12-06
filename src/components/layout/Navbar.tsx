import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { DISTANCES, DURATIONS, EASING } from '../../animations'
import {
  NAV_SERVICES,
  Routes,
  SITE,
  type ServiceNavItem,
} from '../../shared/constants/routes'
import { ArrowButton } from '../ui'
import { DesktopNav, type NavItem } from './navbar/DesktopNav'
import { MobileNav } from './navbar/MobileNav'

export type { NavItem }

export interface NavbarProps {
  currentPath?: string
  services?: readonly ServiceNavItem[]
  className?: string
}

const PRIMARY_LINKS: readonly NavItem[] = [
  { label: 'Портфоліо', href: Routes.PORTFOLIO },
  { label: 'Про мене', href: Routes.ABOUT },
  { label: 'Відгуки', href: Routes.REVIEWS },
  { label: 'Блог', href: Routes.BLOG },
]

function isLinkActive(currentPath: string, href: string): boolean {
  if (href === Routes.HOME) return currentPath === Routes.HOME
  return currentPath === href || currentPath.startsWith(`${href}/`)
}

export function Navbar({
  currentPath = Routes.HOME,
  services = NAV_SERVICES,
  className = '',
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 16
      setScrolled((prev) => (prev === next ? prev : next))
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuOpen) return
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <div
        aria-hidden="true"
        className={[
          'pointer-events-none fixed top-0 left-0 z-40 h-16 w-full backdrop-blur-md [mask-image:linear-gradient(to_bottom,black_50%,transparent)] transition-opacity duration-200 sm:h-20',
          scrolled ? 'opacity-100' : 'opacity-0',
        ].join(' ')}
      />

      <AnimatePresence>
        {menuOpen && (
          <m.div
            key="mobile-nav-backdrop"
            aria-hidden="true"
            onClick={closeMenu}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATIONS.micro, ease: EASING.apple }}
            className="fixed inset-0 z-40 bg-ink/15 backdrop-blur-[2px] lg:hidden"
          />
        )}
      </AnimatePresence>

      <m.header
        initial={{ opacity: 0, y: -DISTANCES.sm }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: DURATIONS.base, ease: EASING.apple }}
        className={[
          'pointer-events-auto fixed top-0 left-0 z-50 w-full lg:w-auto',
          className,
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <div
          className={[
            'navbar-pocket relative w-full overflow-hidden rounded-b-xl bg-canvas shadow-xs lg:w-auto lg:overflow-visible lg:rounded-b-none lg:rounded-br-xl',
            scrolled ? 'navbar-pocket--scrolled' : '',
          ]
            .filter(Boolean)
            .join(' ')}
        >
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute top-0 -right-6 hidden h-6 w-6 lg:block"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path d="M0 0 H24 A 24 24 0 0 0 0 24 V0 Z" fill="var(--color-canvas)" />
          </svg>

          <svg
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 left-0 hidden h-6 w-6 lg:block"
            viewBox="0 0 24 24"
            fill="none"
          >
            <path d="M0 0 V24 A 24 24 0 0 1 24 0 H0 Z" fill="var(--color-canvas)" />
          </svg>

          <div className="flex items-center justify-between gap-3 px-4 py-2.5 sm:gap-4 sm:px-5 sm:py-3 lg:justify-start">
            <a
              href={Routes.HOME}
              aria-label={`${SITE.NAME} — на головну`}
              className="flex shrink-0 items-center gap-2.5 text-base font-bold tracking-tight text-ink transition-opacity duration-150 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ink sm:text-lg"
            >
              <img
                src={SITE.LOGO_SRC}
                alt={`${SITE.NAME} logo`}
                width={32}
                height={32}
                loading="eager"
                className="h-8 w-8 rounded-xl object-contain shadow-xs"
              />
              <span>{SITE.NAME}</span>
            </a>

            <span aria-hidden="true" className="hidden h-4 w-px bg-line lg:inline-block" />

            <DesktopNav
              currentPath={currentPath}
              primaryLinks={PRIMARY_LINKS}
              services={services}
              isLinkActive={isLinkActive}
            />

            <div className="flex items-center gap-2">
              <div className="hidden sm:block">
                <ArrowButton
                  href={SITE.TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  size="sm"
                  data-numo-event="cta_click"
                  data-numo-event-location="navbar"
                  data-numo-event-label="telegram"
                >
                  Telegram
                </ArrowButton>
              </div>

              <button
                type="button"
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
                aria-label={menuOpen ? 'Закрити меню' : 'Відкрити меню'}
                onClick={() => setMenuOpen((prev) => !prev)}
                className="inline-flex h-9 cursor-pointer items-center gap-2 rounded-xl border border-line bg-surface px-3 text-xs font-semibold tracking-tight text-ink transition-[transform,background-color] duration-150 ease-[var(--ease-out)] hover:bg-ink/5 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink lg:hidden motion-reduce:active:scale-100"
              >
                {menuOpen ? (
                  <>
                    <X size={16} aria-hidden="true" />
                    <span>Закрити</span>
                  </>
                ) : (
                  <>
                    <Menu size={16} aria-hidden="true" />
                    <span>Меню</span>
                  </>
                )}
              </button>
            </div>
          </div>

          <AnimatePresence>
            {menuOpen && (
              <MobileNav
                key="mobile-nav-panel"
                primaryLinks={PRIMARY_LINKS}
                services={services}
                onClose={closeMenu}
              />
            )}
          </AnimatePresence>
        </div>
      </m.header>
    </>
  )
}
