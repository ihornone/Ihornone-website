import { MokiMorpher } from '../../../shared/components/moki'
import { ArrowButton } from '../../../components/ui'
import { motion } from 'motion/react'
import { Clock as ClockIcon, Layers as LayersIcon, ShieldCheck as ShieldCheckIcon } from 'lucide-react'
import { HighlightTag } from '../../../components/ui/tag'

export function Hero() {
  return (
    <section className="relative flex w-full items-center overflow-hidden border-b border-[#141416]/10 bg-[#FAF9F7] pt-24 pb-12 sm:pt-28 sm:pb-20 lg:min-h-[84dvh] lg:py-28">
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-start text-left lg:col-span-6"
          >
            <h1 className="m-0 text-balance text-[32px] font-extrabold leading-[1.16] tracking-[-0.035em] text-[#141416] sm:text-5xl lg:text-[54px] xl:text-[60px]">
              <span>Розробляю сайти</span>{' '}
              <span
                className="-mt-[0.15em] mx-1 inline-flex h-[1.7em] w-[1.7em] shrink-0 cursor-pointer select-none items-center justify-center align-middle transition-transform duration-200 hover:scale-110 active:scale-95 motion-reduce:transition-none"
                title="Привіт! Я Мокі"
                aria-label="Інтерактивний маскот Мокі"
              >
                <MokiMorpher
                  size={140}
                  color="#D09AFC"
                  expression="heureux"
                  follow="page"
                  interval={3200}
                  className="h-full w-full [&>svg]:h-full [&>svg]:w-full [&>svg]:overflow-visible"
                />
              </span>{' '}
              <span>
                й боти, які{' '}
                <HighlightTag className="mt-1">приводять клієнтів</HighlightTag>
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm font-normal leading-relaxed text-[#141416] sm:mt-6 sm:text-lg">
              Від ідеї до запуску за 14–28 днів. Повний цикл розробки веб-платформ, Telegram-ботів та мобільних додатків напряму з автором коду.
            </p>

            <div className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:items-center">
              <ArrowButton
                href="https://t.me/ihornone"
                target="_blank"
                rel="noopener noreferrer"
                variant="lilac"
                className="w-full sm:w-auto"
                data-numo-event="cta_click"
                data-numo-event-location="hero"
                data-numo-event-label="telegram"
              >
                Обговорити проєкт
              </ArrowButton>
              <ArrowButton
                href="/portfolio/"
                className="w-full sm:w-auto"
                data-numo-event="cta_click"
                data-numo-event-location="hero"
                data-numo-event-label="portfolio"
              >
                Дивитися кейси
              </ArrowButton>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-semibold text-[#141416]/75 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <ClockIcon size={15} className="text-[#9333EA]" />
                <span>Запуск MVP за 14–28 днів</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <LayersIcon size={15} className="text-[#9333EA]" />
                <span>Код у вашому GitHub</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheckIcon size={15} className="text-[#9333EA]" />
                <span>30 днів гарантії</span>
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:col-span-6"
          >
            <img
              src="/images/hero-krok-mockup.png"
              alt="KROK by Sandra — освітня платформа"
              className="w-full max-w-[680px] rounded-xl object-contain"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
