import { m } from 'motion/react'
import { fadeUp, INTERACTIONS, Reveal, STAGGER, Stagger } from '../../../animations'
import { Moki } from '../../../shared/components/moki'
import { SectionHeader } from '../../../components/ui/section-header'
import { HighlightTag } from '../../../components/ui/tag'

interface WorkflowStep {
  step: string
  title: string
  desc: string
}

const STEPS: readonly WorkflowStep[] = [
  {
    step: '01',
    title: 'Аналіз завдання та бриф',
    desc: 'Обговорюємо бізнес-ціль у Telegram, обираємо оптимальну архітектуру та фіксуємо етапи й дедлайн до старту робіт.',
  },
  {
    step: '02',
    title: 'Прототип і структура',
    desc: 'Проєктую базу даних, логіку сценаріїв та інтерфейс. Перший робочий прототип ви тестуєте вже на 5–7 день.',
  },
  {
    step: '03',
    title: 'Розробка та інтеграції',
    desc: 'Пишу чистий код, підключаю онлайн-оплати (Monobank, LiqPay, Stripe), CRM, аналітику та AI-моделі.',
  },
  {
    step: '04',
    title: 'Тестування, реліз і гарантія',
    desc: 'Перевіряю всі сценарії під навантаженням, налаштовую сервер і домен. Запускаємо продукт і надаю 30 днів гарантії.',
  },
]

export function Workflow() {
  return (
    <section className="mx-auto w-full max-w-[1600px] px-4 py-16 sm:px-8 sm:py-24 lg:px-12 xl:px-16">
      <div className="space-y-8 sm:space-y-10">
        <Reveal>
          <SectionHeader
            title={
              <>
                Як побудований <HighlightTag className="mx-1">процес</HighlightTag> співпраці
              </>
            }
            rightSlot={
              <div className="hidden shrink-0 sm:block">
                <Moki
                  size={76}
                  expression="curieux"
                  color="#D09AFC"
                  shape="galet"
                  follow="page"
                />
              </div>
            }
          />
        </Reveal>

        <Stagger
          stagger={STAGGER.fast}
          className="grid grid-cols-1 items-stretch gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4 lg:gap-6"
        >
          {STEPS.map((item) => (
            <m.div
              key={item.step}
              variants={fadeUp}
              whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }}
              className="group relative flex flex-col gap-3 rounded-xl border border-[#141416]/10 bg-white p-5 transition-[border-color,box-shadow] duration-300 hover:border-[#D09AFC]/80 hover:shadow-[0_14px_32px_-14px_rgba(20,20,22,0.12)] motion-reduce:transition-none sm:gap-4 sm:p-6 lg:p-7"
            >
              <div className="flex items-center gap-3.5">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#D09AFC]/25 text-sm font-extrabold tracking-tight text-[#141416]">
                  {item.step}
                </span>
                <h3 className="text-base font-bold leading-snug tracking-tight text-[#141416] sm:text-lg">
                  {item.title}
                </h3>
              </div>

              <p className="flex-1 text-sm font-normal leading-relaxed text-[#141416] sm:text-base">
                {item.desc}
              </p>
            </m.div>
          ))}
        </Stagger>
      </div>
    </section>
  )
}
