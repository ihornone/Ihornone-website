import type { ReactNode } from 'react'
import { m } from 'motion/react'
import { Bot as BotIcon, Globe as GlobeIcon, Smartphone as SmartphoneIcon } from 'lucide-react'
import { fadeUp, INTERACTIONS, Reveal, STAGGER, Stagger } from '../../../animations'
import { Badge } from '../../../components/ui/badge'
import { SectionHeader } from '../../../components/ui/section-header'
import { HighlightTag } from '../../../components/ui/tag'

interface ServiceItem {
  id: string
  title: string
  description: string
  isPopular?: boolean
  icon: ReactNode
}

const SERVICES: readonly ServiceItem[] = [
  {
    id: 'websites',
    title: 'Розробка сайтів та платформ',
    description:
      'Швидкі лендинги, корпоративні сайти та SaaS-платформи з високою конверсією, SEO-оптимізацією та зручною адмінкою.',
    icon: <GlobeIcon />,
  },
  {
    id: 'telegram-bots',
    title: 'Telegram-боти & WebApps',
    description:
      'Автоматизація продажів, прийом оплат (Monobank, Stripe), CRM-інтеграції та повноцінні Mini Apps всередині Telegram.',
    isPopular: true,
    icon: <BotIcon />,
  },
  {
    id: 'mobile-apps',
    title: 'Мобільні додатки (iOS & Android)',
    description:
      'Кросплатформні мобільні застосунки на React Native з плавними анімаціями, push-сповіщеннями та публікацією в стори.',
    icon: <SmartphoneIcon />,
  },
]

export function BentoServices() {
  return (
    <section
      id="services"
      className="mx-auto w-full max-w-[1600px] px-4 py-16 sm:px-8 sm:py-24 lg:px-12 xl:px-16"
    >
      <div className="space-y-8 sm:space-y-10">
        <Reveal>
          <SectionHeader
            title={
              <>
                <HighlightTag className="mr-1.5">Послуги</HighlightTag> індивідуальної розробки
              </>
            }
            action={{ label: 'Усі послуги', href: '/services/' }}
          />
        </Reveal>

        <Stagger
          stagger={STAGGER.fast}
          className="grid w-full grid-cols-1 items-stretch gap-6 sm:gap-7 md:grid-cols-3"
        >
          {SERVICES.map((service) => (
            <m.a
              key={service.id}
              href={`/services/${service.id}/`}
              variants={fadeUp}
              whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }}
              data-numo-event="service_open"
              data-numo-event-service={service.id}
              data-numo-event-location="home_services"
              className={[
                'group relative flex h-full w-full select-none flex-col justify-between overflow-visible rounded-xl border p-6 no-underline transition-[border-color,box-shadow,background-color] duration-300 hover:border-[#D09AFC]/80 hover:shadow-[0_16px_36px_-14px_rgba(20,20,22,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink motion-reduce:transition-none sm:p-8',
                service.isPopular
                  ? 'border-[#D09AFC]/50 bg-[#D09AFC]/[0.04]'
                  : 'border-[#141416]/10 bg-white',
              ].join(' ')}
            >
              {service.isPopular && (
                <Badge
                  variant="outline"
                  className="absolute -top-3 right-6 z-20 text-[11px] font-bold"
                >
                  Популярне
                </Badge>
              )}

              <div className="mb-6 flex items-center justify-between gap-3">
                <div className="grid size-12 place-items-center rounded-xl bg-[#D09AFC]/25 text-[#141416] transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none">
                  {service.icon}
                </div>
              </div>

              <div className="flex-1 space-y-3">
                <h3 className="text-xl font-bold leading-snug tracking-tight text-[#141416] sm:text-2xl">
                  {service.title}
                </h3>
                <p className="text-sm font-normal leading-relaxed text-[#141416] sm:text-base">
                  {service.description}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-end">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#141416] transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none">
                  <span>Детальніше</span>
                  <span aria-hidden="true" className="text-[#9333EA]">↗</span>
                </span>
              </div>
            </m.a>
          ))}
        </Stagger>

        <Reveal variant="fadeIn">
          <p className="text-sm font-normal text-[#141416] sm:text-base">
            Вартість і точні терміни фіксуються після короткого брифу залежно від бізнес-логіки та інтеграцій.
          </p>
        </Reveal>
      </div>
    </section>
  )
}
