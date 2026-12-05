import { useState } from 'react'
import { BriefDialog } from '../../features/home'
import { ArrowButton } from '../ui'
import {
  EnvelopeIcon,
  GithubIcon,
  InstagramIcon,
  TelegramIcon,
  ThreadsIcon,
} from '../ui/icons'
import { NAV_SERVICES, Routes, SITE } from '../../shared/constants/routes'

export interface FooterLink {
  label: string
  href: string
}

const NAV_LINKS: readonly FooterLink[] = [
  { label: 'Головна', href: Routes.HOME },
  { label: 'Портфоліо робіт', href: Routes.PORTFOLIO },
  { label: 'Про мене', href: Routes.ABOUT },
  { label: 'Відгуки клієнтів', href: Routes.REVIEWS },
  { label: 'Промокоди', href: '/promocodes/' },
  { label: 'Блог', href: Routes.BLOG },
]

export function Footer() {
  const [briefOpen, setBriefOpen] = useState(false)

  return (
    <footer className="mt-auto w-full rounded-t-xl bg-[#141416] text-[#FAF9F7]">
      {/* Top CTA */}
      <div className="mx-auto max-w-[1600px] border-b border-white/10 px-4 py-16 text-center sm:px-8 sm:py-24 lg:px-12 xl:px-16">
        <div className="mx-auto max-w-2xl space-y-6">
          <h2 className="m-0 text-3xl font-extrabold tracking-tight text-[#FAF9F7] sm:text-5xl">
            Готові обговорити ваш проєкт?
          </h2>
          <p className="m-0 text-sm leading-relaxed text-[#FAF9F7]/70 sm:text-base">
            Напишіть мені напряму в Telegram або залиште короткий бриф — оцінимо задачу, терміни та підберемо оптимальну архітектуру.
          </p>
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
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 border-t border-white/10 pt-6 text-xs text-[#FAF9F7]/60">
            <span>Відповідь до 15 хвилин</span>
            <span>NDA та конфіденційність</span>
            <span>Оцінка після короткого брифу</span>
          </div>
        </div>
      </div>

      {/* Footer Columns */}
      <div className="mx-auto max-w-[1600px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <a href={Routes.HOME} className="inline-flex items-center gap-2.5 text-lg font-extrabold text-[#FAF9F7] no-underline">
              <img src={SITE.LOGO_SRC} alt={SITE.NAME} className="h-7 w-7 rounded-xl object-contain" />
              <span>{SITE.NAME}</span>
            </a>
            <p className="m-0 text-xs leading-relaxed text-[#FAF9F7]/65">
              Full-Stack розробник. Створюю Telegram-боти, швидкі веб-сайти та мобільні застосунки під ключ. Прямий контакт з автором коду, запуск MVP за 14–28 днів та 30 днів гарантії на код.
            </p>
            <div className="flex items-center gap-2 pt-1">
              {[
                { href: SITE.TELEGRAM_URL, label: 'Telegram', icon: <TelegramIcon size={16} /> },
                { href: 'https://github.com/ihornone', label: 'GitHub', icon: <GithubIcon size={16} /> },
                { href: 'https://instagram.com/ihornone', label: 'Instagram', icon: <InstagramIcon size={16} /> },
                { href: 'https://threads.net/@ihornone', label: 'Threads', icon: <ThreadsIcon size={16} /> },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 text-[#FAF9F7]/75 transition-colors hover:border-[#D09AFC] hover:text-[#D09AFC]"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[#D09AFC]">Послуги</div>
            <ul className="m-0 list-none space-y-2 p-0 text-sm">
              {NAV_SERVICES.map((s) => (
                <li key={s.id}>
                  <a href={s.href} className="text-[#FAF9F7]/75 no-underline transition-colors hover:text-[#FAF9F7]">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-[#D09AFC]">Навігація</div>
            <ul className="m-0 list-none space-y-2 p-0 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-[#FAF9F7]/75 no-underline transition-colors hover:text-[#FAF9F7]">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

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
