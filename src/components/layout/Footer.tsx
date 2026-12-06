import { useState, type ReactNode } from 'react'
import { STAGGER, Stagger, StaggerItem } from '../../animations'
import { BriefDialog } from '../../features/home'
import { NAV_SERVICES, Routes, SITE } from '../../shared/constants/routes'
import { ArrowButton } from '../ui'
import {
  EnvelopeIcon,
  GithubIcon,
  InstagramIcon,
  TelegramIcon,
  ThreadsIcon,
} from '../ui/icons'

export interface FooterLink {
  label: string
  href: string
}

interface SocialLink {
  label: string
  href: string
  icon: ReactNode
}

const NAV_LINKS: readonly FooterLink[] = [
  { label: 'Головна', href: Routes.HOME },
  { label: 'Портфоліо робіт', href: Routes.PORTFOLIO },
  { label: 'Про мене', href: Routes.ABOUT },
  { label: 'Відгуки клієнтів', href: Routes.REVIEWS },
  { label: 'Промокоди', href: '/promocodes/' },
  { label: 'Блог', href: Routes.BLOG },
]

const SOCIAL_LINKS: readonly SocialLink[] = [
  { label: 'Telegram', href: SITE.TELEGRAM_URL, icon: <TelegramIcon size={16} /> },
  { label: 'GitHub', href: 'https://github.com/ihornone', icon: <GithubIcon size={16} /> },
  { label: 'Instagram', href: 'https://instagram.com/ihornone', icon: <InstagramIcon size={16} /> },
  { label: 'Threads', href: 'https://threads.net/@ihornone', icon: <ThreadsIcon size={16} /> },
]

const TRUST_BADGES = [
  'Відповідь до 15 хвилин',
  'NDA та конфіденційність',
  '30 днів гарантії на код',
] as const

function FooterLinkColumn({
  title,
  links,
}: {
  title: string
  links: readonly FooterLink[]
}) {
  return (
    <div className="space-y-3">
      <div className="text-xs font-bold uppercase tracking-wider text-[#D09AFC]">{title}</div>
      <ul className="m-0 list-none space-y-2 p-0 text-sm">
        {links.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              className="text-[#FAF9F7]/75 no-underline transition-colors hover:text-[#FAF9F7]"
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function Footer() {
  const [briefOpen, setBriefOpen] = useState(false)
  const serviceLinks: readonly FooterLink[] = NAV_SERVICES.map((s) => ({
    label: s.title,
    href: s.href,
  }))

  return (
    <footer className="mt-auto w-full rounded-t-xl bg-[#141416] text-[#FAF9F7]">
      <div className="mx-auto max-w-[1600px] border-b border-white/10 px-4 py-16 text-center sm:px-8 sm:py-24 lg:px-12 xl:px-16">
        <Stagger stagger={STAGGER.base} className="mx-auto max-w-2xl space-y-6">
          <StaggerItem>
            <h2 className="m-0 text-3xl font-extrabold tracking-tight text-[#FAF9F7] sm:text-5xl">
              Готові обговорити ваш проєкт?
            </h2>
          </StaggerItem>
          <StaggerItem>
            <p className="m-0 text-sm leading-relaxed text-[#FAF9F7]/70 sm:text-base">
              Напишіть мені напряму в Telegram або залиште короткий бриф — оцінимо задачу, терміни та підберемо оптимальну архітектуру.
            </p>
          </StaggerItem>
          <StaggerItem>
            <div className="flex flex-col items-center justify-center gap-3 pt-2 sm:flex-row">
              <ArrowButton
                href={SITE.TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="lilac"
                className="w-full sm:w-auto"
                data-numo-event="cta_click"
                data-numo-event-location="footer"
                data-numo-event-label="telegram"
              >
                Написати в Telegram
              </ArrowButton>
              <ArrowButton
                onClick={() => setBriefOpen(true)}
                className="w-full sm:w-auto"
                data-numo-event="cta_click"
                data-numo-event-location="footer"
                data-numo-event-label="brief"
              >
                Заповнити короткий бриф
              </ArrowButton>
            </div>
          </StaggerItem>
          <StaggerItem variant="fadeIn">
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-[#FAF9F7]/60">
              {TRUST_BADGES.map((badge) => (
                <span key={badge}>{badge}</span>
              ))}
            </div>
          </StaggerItem>
        </Stagger>
      </div>

      <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <a
              href={Routes.HOME}
              className="inline-flex items-center gap-2.5 text-lg font-extrabold text-[#FAF9F7] no-underline"
            >
              <img src={SITE.LOGO_SRC} alt={SITE.NAME} width={28} height={28} loading="lazy" className="h-7 w-7 rounded-xl object-contain" />
              <span>{SITE.NAME}</span>
            </a>
            <p className="m-0 text-xs leading-relaxed text-[#FAF9F7]/65">
              Full-Stack розробник. Створюю Telegram-боти, швидкі веб-сайти та мобільні застосунки під ключ. Прямий контакт з автором коду, запуск MVP за 14–28 днів та 30 днів гарантії на код.
            </p>
            <div className="flex items-center gap-2 pt-1">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  data-numo-event="social_click"
                  data-numo-event-location="footer"
                  data-numo-event-network={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 text-[#FAF9F7]/75 transition-colors hover:border-[#D09AFC] hover:text-[#D09AFC]"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <FooterLinkColumn title="Послуги" links={serviceLinks} />
          <FooterLinkColumn title="Навігація" links={NAV_LINKS} />

          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[#D09AFC]">Зв&apos;язок</div>
            <ul className="m-0 list-none space-y-2.5 p-0 text-sm">
              <li>
                <a
                  href={SITE.TELEGRAM_URL}
                  data-numo-event="cta_click"
                  data-numo-event-location="footer_contacts"
                  data-numo-event-label="telegram"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-[#FAF9F7]/75 no-underline transition-colors hover:text-[#FAF9F7]"
                >
                  <TelegramIcon size={15} />
                  <span>@ihornone</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@ihornone.site"
                  data-numo-event="cta_click"
                  data-numo-event-location="footer_contacts"
                  data-numo-event-label="email"
                  className="inline-flex items-center gap-2 text-[#FAF9F7]/75 no-underline transition-colors hover:text-[#FAF9F7]"
                >
                  <EnvelopeIcon size={15} />
                  <span>hello@ihornone.site</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#FAF9F7]/50 sm:flex-row">
          <span>© {new Date().getFullYear()} {SITE.NAME}. Усі права захищено.</span>
          <a href="/privacy/" className="text-[#FAF9F7]/50 no-underline transition-colors hover:text-[#FAF9F7]">
            Політика конфіденційності
          </a>
        </div>
      </div>

      <BriefDialog open={briefOpen} onOpenChange={setBriefOpen} />
    </footer>
  )
}
