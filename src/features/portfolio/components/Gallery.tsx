import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import {
  DURATIONS,
  EASING,
  fadeUp,
  INTERACTIONS,
  Reveal,
  STAGGER,
  Stagger,
  VIEWPORT,
} from '../../../animations'
import { PIcon } from '../ui'

/* ─── Listing ───────────────────────────────────────────────────────────── */
export function Gallery({ photos, format = '16:9' }: { photos: readonly string[]; format?: '16:9' | '9:16' }) {
  const vertical = format === '9:16'
  const initial = vertical ? 4 : 3
  const [expanded, setExpanded] = useState(false)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const shown = expanded ? photos : photos.slice(0, initial)
  const remaining = photos.length - initial

  useEffect(() => {
    if (lightbox === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null)
      if (e.key === 'ArrowLeft') setLightbox((i) => (i === null ? i : (i - 1 + photos.length) % photos.length))
      if (e.key === 'ArrowRight') setLightbox((i) => (i === null ? i : (i + 1) % photos.length))
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [lightbox, photos.length])

  const navBtn =
    'absolute z-20 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-[#D09AFC] hover:text-[#141416]'

  // Фактичні пропорції скріншотів: мобільні 1080×2460 (18:41), веб 2560×1600 (16:10)
  const aspectClass = vertical ? 'aspect-[1080/2460]' : 'aspect-[16/10]'

  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 rounded-xl bg-[#141416] py-16 text-white sm:rounded-xl sm:py-24" aria-label="Галерея проєкту">
      <div className="mx-auto w-full max-w-[1600px] space-y-8 px-4 sm:px-8 lg:px-12 xl:px-16">
        <Reveal>
          <div className="flex items-center gap-3">
            <h2 className="m-0 text-3xl font-black leading-[1.13] tracking-[-0.035em] text-white sm:text-4xl lg:text-[56px]">
              Галерея проєкту
            </h2>
            <span className="rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-black text-[#D09AFC]" role="status">
              {photos.length} фото
            </span>
          </div>
        </Reveal>

        <Stagger
          key={shown.length}
          stagger={STAGGER.fast}
          viewport={VIEWPORT.eager}
          className={`grid gap-6 sm:gap-8 ${vertical ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}
        >
          {shown.map((url, i) => (
            <m.div
              key={url}
              role="button"
              tabIndex={0}
              aria-label={`Збільшити фото ${i + 1} з ${photos.length}`}
              variants={fadeUp}
              whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }}
              onClick={() => setLightbox(i)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  setLightbox(i)
                }
              }}
              className={`group relative flex cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[#141416] transition-[box-shadow,border-color] duration-200 hover:border-[#D09AFC]/60 motion-reduce:transition-none ${aspectClass}`}
            >
              <img
                src={url}
                alt={`Фото ${i + 1} з ${photos.length}`}
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <div className="pointer-events-none absolute inset-0 flex items-end bg-black/0 p-3 transition-colors duration-300 group-hover:bg-black/15">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[10px] font-black text-[#141416] opacity-0 shadow-xs backdrop-blur-xs transition-opacity group-hover:opacity-100">
                  Збільшити <PIcon name="maximize" size={12} />
                </span>
              </div>
            </m.div>
          ))}
        </Stagger>

        {remaining > 0 && (
          <Reveal variant="fadeIn" className="pt-2">
            <m.button
              type="button"
              whileHover={INTERACTIONS.buttonHover}
              whileTap={INTERACTIONS.buttonTap}
              transition={INTERACTIONS.transition}
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-4 text-sm font-bold text-white transition-[border-color,background-color,color] duration-200 hover:bg-[#D09AFC] hover:text-[#141416] motion-reduce:transition-none"
            >
              <span>{expanded ? 'Сховати' : `Показати решту фото (${remaining})`}</span>
              <PIcon
                name="chevron-down"
                size={14}
                className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
              />
            </m.button>
          </Reveal>
        )}
      </div>

      <AnimatePresence>
        {lightbox !== null && (
          <m.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATIONS.micro, ease: EASING.apple }}
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 p-3 backdrop-blur-md sm:p-6"
            onClick={() => setLightbox(null)}
          >
            <button type="button" aria-label="Закрити" className={`${navBtn} right-4 top-4 sm:right-6 sm:top-6`} onClick={() => setLightbox(null)}>
              <PIcon name="x" size={20} />
            </button>
            <button
              type="button"
              aria-label="Попереднє"
              className={`${navBtn} left-3 sm:left-6`}
              onClick={(e) => {
                e.stopPropagation()
                setLightbox((lightbox - 1 + photos.length) % photos.length)
              }}
            >
              <PIcon name="chevron-left" size={20} />
            </button>
            <button
              type="button"
              aria-label="Наступне"
              className={`${navBtn} right-3 sm:right-6`}
              onClick={(e) => {
                e.stopPropagation()
                setLightbox((lightbox + 1) % photos.length)
              }}
            >
              <PIcon name="chevron-right" size={20} />
            </button>
            <m.img
              key={photos[lightbox]}
              src={photos[lightbox]}
              alt="Збільшене фото"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: DURATIONS.fast, ease: EASING.apple }}
              onClick={(e) => e.stopPropagation()}
              className="h-auto max-h-[92vh] w-auto max-w-[94vw] rounded-xl object-contain shadow-2xl"
            />
          </m.div>
        )}
      </AnimatePresence>
    </section>
  )
}
