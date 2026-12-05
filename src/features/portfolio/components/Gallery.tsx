import { useEffect, useState } from 'react'
import { PIcon } from '../ui'

  'transition-[box-shadow] duration-200 motion-reduce:transition-none motion-reduce:hover:shadow-none'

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

  return (
    <section className="relative left-1/2 w-screen -translate-x-1/2 rounded-xl bg-[#141416] py-16 sm:rounded-xl sm:py-24" aria-label="Галерея проєкту">
      <div className="mx-auto w-full max-w-[1600px] space-y-8 px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex items-center gap-3">
          <h2 className="m-0 text-3xl font-black leading-[1.13] tracking-[-0.035em] text-white sm:text-4xl lg:text-[56px]">
            Галерея проєкту
          </h2>
          <span className="rounded-full border border-white/15 bg-white/10 px-4 py-1 text-xs font-black text-[#D09AFC]" role="status">
            {photos.length} фото
          </span>
        </div>
        <div
          className={`grid gap-6 sm:gap-8 ${vertical ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}
          role="list"
        >
          {shown.map((url, i) => (
            <div
              key={url}
              role="listitem"
              onClick={() => setLightbox(i)}
              className={`group relative flex cursor-pointer items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-[#141416] transition-[translate,box-shadow,border-color] duration-200 motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:shadow-none ${vertical ? 'aspect-[9/16]' : 'aspect-[16/10]'}`}
            >
              <img
                src={url}
                alt={`Фото ${i + 1} з ${photos.length}`}
                loading="lazy"
                decoding="async"
                className="block h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
              <div className="pointer-events-none absolute inset-0 flex items-end bg-black/0 p-3 transition-colors duration-300 group-hover:bg-black/15">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-[10px] font-black text-[#141416] opacity-0 shadow-xs backdrop-blur-xs transition-opacity group-hover:opacity-100">
                  Збільшити <PIcon name="maximize" size={12} />
                </span>
              </div>
            </div>
          ))}
        </div>
        {remaining > 0 && (
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-4 text-sm font-bold text-white transition-[translate,box-shadow,border-color,background-color,color] duration-200 hover:bg-[#D09AFC] hover:text-[#141416] motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:hover:shadow-none"
            >
              <span>{expanded ? 'Сховати' : `Показати решту фото (${remaining})`}</span>
              <PIcon
                name="chevron-down"
                size={14}
                className={`transition-transform duration-300 ${expanded ? 'rotate-180' : ''}`}
              />
            </button>
          </div>
        )}
      </div>

      {lightbox !== null && (
        <div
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
          <img
            src={photos[lightbox]}
            alt="Збільшене фото"
            onClick={(e) => e.stopPropagation()}
            className="h-auto max-h-[92vh] w-auto max-w-[94vw] rounded-xl object-contain shadow-2xl"
          />
        </div>
      )}
    </section>
  )
}
