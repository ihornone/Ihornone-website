import { Reveal } from '../../../animations'
import { SectionHeader } from '../../../components/ui/section-header'
import { HighlightTag } from '../../../components/ui/tag'

const REVIEW_PHOTOS = [
  '/images/reviews/photo_2026-07-25_17-55-58.jpg',
  '/images/reviews/photo_2026-07-25_17-59-35.jpg',
  '/images/reviews/photo_2026-10-02_15-09-24.jpg',
] as const

const REVIEW_TRACK = [...REVIEW_PHOTOS, ...REVIEW_PHOTOS]

export function ReviewsSection() {
  return (
    <section className="w-full space-y-8 overflow-hidden rounded-xl bg-[#141416] py-16 text-white sm:space-y-10 sm:rounded-xl sm:py-24">
      <div className="mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16">
        <Reveal>
          <SectionHeader
            theme="dark"
            title={
              <>
                Живі <HighlightTag className="mx-1">відгуки</HighlightTag> клієнтів
              </>
            }
            action={{ label: 'Усі відгуки', href: '/reviews/' }}
          />
        </Reveal>
      </div>

      <Reveal variant="fadeIn">
        <div
          className="marquee relative w-full overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
          aria-label="Скриншоти відгуків клієнтів"
        >
        <div className="marquee-track flex w-max will-change-transform [animation-duration:45s]">
          {[false, true].map((hidden, groupIdx) => (
            <div
              key={groupIdx}
              className="flex shrink-0 items-center gap-4 pr-4 sm:gap-6 sm:pr-6"
              aria-hidden={hidden ? true : undefined}
            >
              {REVIEW_TRACK.map((src, idx) => (
                <a
                  key={`${groupIdx}-${idx}`}
                  href="/reviews/"
                  tabIndex={hidden ? -1 : undefined}
                  className="group block shrink-0 rounded-xl border border-white/15 bg-white p-2 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-[#D09AFC] hover:shadow-[0_14px_32px_-14px_rgba(208,154,252,0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-2.5"
                >
                  <img
                    src={src}
                    alt="Скриншот відгуку клієнта"
                    width={220}
                    height={224}
                    className="h-44 w-auto rounded-xl object-contain sm:h-56"
                    loading="lazy"
                    decoding="async"
                  />
                </a>
              ))}
            </div>
          ))}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
