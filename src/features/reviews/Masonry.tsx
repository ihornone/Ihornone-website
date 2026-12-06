import { useEffect, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { DURATIONS, EASING, fadeUp, INTERACTIONS, STAGGER, Stagger, VIEWPORT } from '../../animations'
import { Icon } from './icons'

export function ReviewsMasonry({ photos }: { photos: string[] }) {
  const [open, setOpen] = useState<string | null>(null)
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(null)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [open])

  if (!photos.length) return <p className="text-center text-sm text-[#141416]/60">Відгуки клієнтів скоро зʼявляться на цій сторінці</p>
  return (
    <section className="w-full">
      <Stagger
        stagger={STAGGER.fast}
        viewport={VIEWPORT.eager}
        className="columns-1 gap-6 sm:columns-2 sm:gap-8 lg:columns-3 [column-fill:balance]"
      >
        {photos.map((src, idx) => (
          <m.div
            key={src}
            role="button"
            tabIndex={0}
            variants={fadeUp}
            whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }}
            aria-label={`Відкрити скріншот відгуку ${idx + 1}`}
            onClick={() => setOpen(src)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOpen(src) } }}
            className="group relative mb-6 cursor-pointer break-inside-avoid overflow-hidden rounded-xl border border-[#141416]/10 bg-white shadow-[6px_6px_0_#D09AFC] transition-[box-shadow] duration-200 motion-reduce:transition-none sm:mb-8 sm:rounded-xl"
          >
            <img src={src} alt={`Скріншот відгуку клієнта ${idx + 1}`} width={600} height={800} loading={idx < 3 ? 'eager' : 'lazy'} decoding="async" className="block h-auto w-full object-contain transition-transform duration-300 group-hover:scale-[1.02] motion-reduce:transition-none" />
            <div className="absolute inset-0 flex items-center justify-center gap-2 bg-[#141416]/30 text-xs font-black text-white opacity-0 backdrop-blur-xs transition-opacity duration-200 group-hover:opacity-100">
              <span className="flex items-center gap-1.5 rounded-full border border-[#141416]/15 bg-white/95 px-3.5 py-1.5 text-[#141416] shadow-md">
                <Icon name="maximize-2" size={13} /><span>Збільшити</span>
              </span>
            </div>
          </m.div>
        ))}
      </Stagger>

      <AnimatePresence>
        {open && (
          <m.div
            key="review-lightbox"
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: DURATIONS.micro, ease: EASING.apple }}
            className="fixed inset-0 z-[200] bg-black/85 backdrop-blur-sm"
          >
            <button aria-label="Закрити" onClick={() => setOpen(null)} className="fixed right-5 top-5 z-[201] flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-white/15 text-white transition-colors duration-200 hover:bg-white/30">
              <Icon name="x" size={22} />
            </button>
            <div className="flex h-full w-full items-center justify-center p-4 sm:p-8" onClick={(e) => e.target === e.currentTarget && setOpen(null)}>
              <m.img
                src={open}
                alt="Відгук клієнта"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: DURATIONS.fast, ease: EASING.apple }}
                className="max-h-[90vh] max-w-[92vw] rounded-xl border border-white/20 object-contain shadow-2xl"
              />
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </section>
  )
}
