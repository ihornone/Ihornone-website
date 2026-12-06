import { m } from 'motion/react'
import { fadeUp, Reveal, STAGGER, Stagger } from '../../../animations'
import { Icon } from '../icons'

const btnDark = 'inline-flex items-center justify-center gap-2 rounded-xl border border-[#141416]/10 bg-[#141416] px-5 py-3 text-sm font-bold text-white no-underline'
const btnOutline = 'inline-flex items-center justify-center gap-2 rounded-xl border border-[#141416]/10 bg-white px-5 py-3 text-sm font-bold text-[#141416] no-underline'



export function AboutHero() {
  const facts = [['Досвід', '3+ роки'], ['Гарантія', '30 днів'], ['Запуск MVP', '14–28 днів'], ['Фокус', '1–2 проєкти']]
  return (
    <section className="relative w-full overflow-hidden rounded-xl border border-[#141416]/10 bg-white p-6 sm:p-10 lg:p-14">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12">
        <Stagger trigger="mount" stagger={STAGGER.base} className="flex flex-col items-start gap-5 lg:col-span-7">
          <m.span variants={fadeUp} className="inline-flex items-center rounded-full border border-[#141416]/15 bg-[#FAF9F7] px-3 py-1 text-xs font-bold text-[#141416]">Full-Stack інженер</m.span>
          <m.h1 variants={fadeUp} className="m-0 text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] text-[#141416] sm:text-4xl lg:text-[48px]">
            Індивідуальна <span className="inline-block rounded-[0.28em] bg-[#D09AFC] px-[0.2em] py-0.5 box-decoration-clone">розробка</span> без посередників та бюрократії
          </m.h1>
          <m.p variants={fadeUp} className="m-0 max-w-2xl text-sm font-normal leading-relaxed text-[#141416] sm:text-base lg:text-lg">
            Привіт! Я Ігор (ihornone) — Full-Stack розробник із 3+ роками досвіду. Створюю Telegram-боти з оплатами, швидкі веб-сайти на Astro/Next.js та мобільні застосунки на React Native. Ви спілкуєтеся напряму з автором коду без прошарку менеджерів.
          </m.p>
          <m.div variants={fadeUp} className="flex w-full flex-col items-stretch gap-3 pt-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <a href="https://t.me/ihornone" target="_blank" rel="noopener noreferrer" data-numo-event="cta_click" data-numo-event-location="about_hero" data-numo-event-label="telegram" className={`${btnDark} w-full sm:w-auto`}>
              <Icon name="telegram" size={18} /><span>Обговорити в Telegram</span>
            </a>
            <a href="/portfolio/" className={`${btnOutline} w-full sm:w-auto`}><span>Дивитися кейси</span></a>
          </m.div>
        </Stagger>
        <Reveal trigger="mount" variant="slideLeft" className="lg:col-span-5">
          <div className="space-y-5 rounded-xl border border-white/10 bg-[#141416] p-6 text-white sm:p-8">
            <div className="flex items-center gap-4">
              <img src="/images/logo.webp" alt="ihornone" width={56} height={56} className="h-14 w-14 rounded-xl border border-white/15 object-cover" />
              <div>
                <div className="text-base font-bold text-white">Ігор Пелих (ihornone)</div>
                <div className="text-xs text-white/60">Full-Stack Engineer · Lviv, Ukraine</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 border-t border-white/10 pt-2 text-xs">
              {facts.map(([k, v]) => (
                <div key={k} className="rounded-xl bg-white/5 p-3.5">
                  <div className="mb-1 text-white/50">{k}</div>
                  <div className="text-base font-bold text-white">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
