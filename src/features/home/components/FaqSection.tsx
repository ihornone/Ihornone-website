import { Reveal, VIEWPORT } from '../../../animations'
import { FaqList } from '../../../components/ui/FaqList'
import { SectionHeader } from '../../../components/ui/section-header'
import { HighlightTag } from '../../../components/ui/tag'

interface FaqItem {
  question: string
  answer: string
}

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: 'Скільки часу займає розробка?',
    answer:
      'Залежить від складності: простий лендінг або Telegram-бот — від 7 до 14 днів, повноцінна веб-платформа або мобільний застосунок — 14–28 днів. Перший робочий прототип ви тестуєте вже на 5–7 день.',
  },
  {
    question: 'Як формується вартість і чи є приховані доплати?',
    answer:
      'Вартість фіксується після короткого брифу до старту робіт і залежить лише від бізнес-логіки та інтеграцій. Жодних прихованих доплат або агентських націнок.',
  },
  {
    question: 'Кому належить код після завершення проєкту?',
    answer:
      'Увесь код на 100% належить вам і передається у ваш Git-репозиторій. Також ви отримуєте 30 днів гарантійної підтримки після релізу.',
  },
  {
    question: 'Чи можна підключити оплати (Monobank, Stripe, LiqPay) та CRM?',
    answer:
      'Так, підключаю будь-які платіжні системи, CRM, Telegram-сповіщення, аналітику та AI-моделі (OpenAI, Claude) під ваші бізнес-процеси.',
  },
  {
    question: 'Чи підписуємо NDA та як відбувається комунікація?',
    answer:
      'Так, за потреби підписуємо NDA. Комунікація відбувається напряму зі мною в Telegram без посередників і менеджерів — відповідь зазвичай до 15 хвилин.',
  },
]

export function FaqSection() {
  return (
    <section
      id="faq"
      className="mx-auto w-full max-w-[1600px] px-4 py-16 sm:px-8 sm:py-24 lg:px-12 xl:px-16"
    >
      <div className="flex flex-col gap-8">
        <Reveal>
          <SectionHeader
            title={
              <>
                Часті <HighlightTag className="mx-1">запитання</HighlightTag>
              </>
            }
          />
        </Reveal>

        <Reveal viewport={VIEWPORT.eager}>
          <FaqList items={FAQ_ITEMS} name="home-faq" />
        </Reveal>
      </div>
    </section>
  )
}
