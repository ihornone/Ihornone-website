import { useRef } from 'react'
import { m, useReducedMotion, useScroll, useTransform, type Variants } from 'motion/react'
import { Clock as ClockIcon, Layers as LayersIcon, ShieldCheck as ShieldCheckIcon } from 'lucide-react'
import {
  createStaggerContainer,
  DISTANCES,
  DURATIONS,
  EASING,
  fadeUp,
  scaleIn,
  STAGGER,
  wordMask,
} from '../../../animations'
import { ArrowButton } from '../../../components/ui'
import { HighlightTag } from '../../../components/ui/tag'
import { MokiMorpher } from '../../../shared/components/moki'

const heroGridVariants: Variants = createStaggerContainer(STAGGER.slow, 0)
const heroContentVariants: Variants = createStaggerContainer(STAGGER.base, 0)
const heroHeadlineVariants: Variants = createStaggerContainer(STAGGER.words, 0)

const heroVisualVariants: Variants = {
  hidden: {
    opacity: 0,
    y: DISTANCES.md,
    scale: 0.96,
  },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: DURATIONS.slow,
      ease: EASING.apple,
    },
  },
}

function MaskedWord({ children }: { children: string }) {
  return (
    <span className="inline-block overflow-hidden align-bottom pb-[0.06em] -mb-[0.06em]">
      <m.span variants={wordMask} className="inline-block">
        {children}
      </m.span>
    </span>
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null)
  const prefersReducedMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const mockupY = useTransform(scrollYProgress, [0, 1], [0, -36])

  return (
    <section
      ref={sectionRef}
      className="relative flex w-full items-center overflow-hidden border-b border-[#141416]/10 bg-[#FAF9F7] pt-24 pb-12 sm:pt-28 sm:pb-20 lg:min-h-[84dvh] lg:py-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <m.div
          variants={heroGridVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 items-center gap-10 sm:gap-12 lg:grid-cols-12"
        >
          <m.div
            variants={heroContentVariants}
            className="flex flex-col items-start text-left lg:col-span-6"
          >
            <m.h1
              variants={heroHeadlineVariants}
              className="m-0 text-balance text-[32px] font-extrabold leading-[1.16] tracking-[-0.035em] text-[#141416] sm:text-5xl lg:text-[54px] xl:text-[60px]"
            >
              <MaskedWord>Розробляю</MaskedWord>{' '}
              <MaskedWord>сайти</MaskedWord>{' '}
              <m.span
                variants={scaleIn}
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
              </m.span>{' '}
              <MaskedWord>й</MaskedWord>{' '}
              <MaskedWord>боти,</MaskedWord>{' '}
              <MaskedWord>які</MaskedWord>{' '}
              <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
                <m.span variants={wordMask} className="inline-block">
                  <HighlightTag className="mt-1">приводять клієнтів</HighlightTag>
                </m.span>
              </span>
            </m.h1>

            <m.p
              variants={fadeUp}
              className="mt-5 max-w-xl text-sm font-normal leading-relaxed text-[#141416] sm:mt-6 sm:text-lg"
            >
              Від ідеї до запуску за 14–28 днів. Повний цикл розробки веб-платформ, Telegram-ботів та мобільних додатків напряму з автором коду.
            </m.p>

            <m.div
              variants={fadeUp}
              className="mt-7 flex w-full flex-col gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:items-center"
            >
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
            </m.div>

            <m.div
              variants={fadeUp}
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-semibold text-[#141416]/75 sm:text-sm"
            >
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
            </m.div>
          </m.div>

          <m.div
            variants={heroVisualVariants}
            className="flex justify-center lg:col-span-6"
          >
            <m.div
              style={prefersReducedMotion ? undefined : { y: mockupY }}
              className="w-full max-w-[680px] will-change-transform"
            >
              <img
                src="/images/hero-krok-mockup.webp"
                alt="KROK by Sandra — освітня платформа"
                width={1024}
                height={768}
                fetchPriority="high"
                decoding="async"
                className="h-auto w-full rounded-xl object-contain"
              />
            </m.div>
          </m.div>
        </m.div>
      </div>
    </section>
  )
}
