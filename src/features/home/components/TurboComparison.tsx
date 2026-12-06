import type { ReactNode } from 'react'
import { m } from 'motion/react'
import { FileText as FileTextIcon, Layers as LayersIcon, ShieldCheck as ShieldCheckIcon, Zap as ZapIcon } from 'lucide-react'
import { fadeUp, INTERACTIONS, Reveal, STAGGER, Stagger } from '../../../animations'
import { SectionHeader } from '../../../components/ui/section-header'
import { HighlightTag } from '../../../components/ui/tag'

interface BenefitItem {
  title: string
  desc: string
  icon: ReactNode
}

const BENEFITS: readonly BenefitItem[] = [
  {
    title: 'Інженерна архітектура',
    desc: '3+ роки розробки веб-платформ, Telegram-ботів та мобільних додатків. Перевірені рішення з акцентом на швидкість, безпеку та масштабування.',
    icon: <LayersIcon />,
  },
  {
    title: 'Прозорі терміни',
    desc: 'Фіксуємо етапи до старту: перший робочий прототип ви тестуєте вже на 5–7 день, а готовий реліз виходить точно в обумовлений дедлайн.',
    icon: <ZapIcon />,
  },
  {
    title: 'Оцінка після брифу',
    desc: 'Вартість формується під реальну бізнес-логіку та інтеграції — без прихованих доплат і роздутих агентських витрат.',
    icon: <FileTextIcon />,
  },
  {
    title: 'Відповідальність за код',
    desc: 'Веду не більше 1–2 проєктів одночасно. Весь код належить вам у вашому Git-репозиторії, а реліз захищено 30 днями гарантійної підтримки.',
    icon: <ShieldCheckIcon />,
  },
]

export function TurboComparison() {
  return (
    <section
      id="advantages"
      className="mx-auto w-full max-w-[1600px] px-4 pb-16 sm:px-8 sm:pb-24 lg:px-12 xl:px-16"
    >
      <div className="space-y-8 sm:space-y-10">
        <Reveal>
          <SectionHeader
            title={
              <>
                Якість, терміни та <HighlightTag className="mx-1">відповідальність</HighlightTag> на кожному етапі
              </>
            }
          />
        </Reveal>

        <Stagger
          stagger={STAGGER.fast}
          className="grid w-full grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6"
        >
          {BENEFITS.map((b) => (
            <m.div
              key={b.title}
              variants={fadeUp}
              whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }}
              className="group relative flex flex-col gap-3 rounded-xl border border-[#141416]/10 bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-[#D09AFC]/80 hover:shadow-[0_14px_32px_-14px_rgba(20,20,22,0.12)] motion-reduce:transition-none sm:gap-4 sm:p-6 lg:p-7"
            >
              <div className="flex flex-row items-center gap-3.5">
                <div className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#D09AFC]/25 text-[#141416] transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none sm:size-11">
                  {b.icon}
                </div>

                <h3 className="text-base font-bold leading-snug tracking-tight text-[#141416] sm:text-lg">
                  {b.title}
                </h3>
              </div>

              <p className="text-sm font-normal leading-relaxed text-[#141416] sm:text-base">
                {b.desc}
              </p>
            </m.div>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
