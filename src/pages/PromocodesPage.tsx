import { useEffect, useState } from 'react'
import { m } from 'motion/react'
import { fadeUp, INTERACTIONS, STAGGER, Stagger } from '../animations'
import { fetchPromocodesFromSheets, type SheetPromoCode } from '../shared/lib/google-sheets'

export function PromocodesPage() {
  const [copied, setCopied] = useState<string | null>(null)
  const [sheetPromos, setSheetPromos] = useState<SheetPromoCode[]>([])

  useEffect(() => {
    fetchPromocodesFromSheets().then((list) => {
      setSheetPromos(list.filter((x) => x.isPublic !== false))
    })
  }, [])

  const promos = sheetPromos.map((x) => ({
    code: x.code,
    discountPercent: x.discountPercent,
    description: x.description || '',
  }))

  const copy = async (code: string) => {
    try { await navigator.clipboard.writeText(code) } catch { /* clipboard may be blocked */ }
    setCopied(code)
    window.setTimeout(() => setCopied((c) => (c === code ? null : c)), 2000)
  }

  return (
    <section className="min-h-screen w-full px-4 pt-28 pb-16 sm:px-8 sm:pt-36 sm:pb-24 lg:px-12 xl:px-16">
      <Stagger
        key={promos.length}
        trigger="mount"
        stagger={STAGGER.fast}
        className="grid w-full max-w-4xl grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6"
      >
        {promos.map((promo) => (
          <m.article
            key={promo.code}
            variants={fadeUp}
            whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }}
            className="flex flex-col justify-between gap-4 rounded-xl border border-[#141416]/12 bg-white p-5 shadow-sm transition-shadow hover:shadow-md sm:p-6"
          >
            <div className="flex items-center justify-between gap-3">
              <code className="font-mono text-lg font-black tracking-wider text-[#141416]">
                {promo.code}
              </code>
              <m.button
                type="button"
                onClick={() => copy(promo.code)}
                whileHover={INTERACTIONS.buttonHover}
                whileTap={INTERACTIONS.buttonTap}
                transition={INTERACTIONS.transition}
                data-numo-event="promo_copy"
                data-numo-event-code={promo.code}
                className="inline-flex cursor-pointer items-center rounded-xl border border-[#141416]/15 bg-[#FAF9F7] px-3.5 py-2 text-xs font-bold text-[#141416] transition-colors hover:bg-[#141416] hover:text-white"
              >
                {copied === promo.code ? 'Скопійовано!' : 'Скопіювати'}
              </m.button>
            </div>
            <p className="m-0 text-sm text-[#141416]/75">
              Знижка {promo.discountPercent}%{promo.description ? ` — ${promo.description}` : ''}
            </p>
          </m.article>
        ))}
      </Stagger>
    </section>
  )
}
