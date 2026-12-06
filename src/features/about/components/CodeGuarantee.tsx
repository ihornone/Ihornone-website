import { m } from 'motion/react'
import { fadeUp, INTERACTIONS, Reveal, STAGGER, Stagger } from '../../../animations'
import { HighlightTag } from '../../../components/ui/tag'
import { SectionHeader } from '../../../components/ui/section-header'
import { Icon } from '../icons'
import { GUARANTEE } from '../data'

const btnDark = 'inline-flex items-center justify-center gap-2 rounded-xl border border-[#141416]/10 bg-[#141416] px-5 py-3 text-sm font-bold text-white no-underline transition-colors hover:bg-[#141416]'
const cardCls = 'rounded-xl border border-[#141416]/10 bg-white transition-[box-shadow] duration-200'

export function CodeGuarantee() {
  return (
    <section className="w-full space-y-8">
      <Reveal className="mb-8 sm:mb-12">
        <SectionHeader
          theme="dark"
          title={
            <>
              Що саме покриває моя 30-денна <HighlightTag>гарантія</HighlightTag> на код
            </>
          }
        />
      </Reveal>
      <Stagger stagger={STAGGER.fast} className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8">
        {GUARANTEE.map((g) => (
          <m.div key={g.title} variants={fadeUp} whileHover={{ ...INTERACTIONS.cardHover, transition: INTERACTIONS.transition }} className={`${cardCls} flex h-full flex-col justify-start space-y-3 p-6`}>
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#141416]/10 bg-[#FAF9F7] text-[#141416]"><Icon name={g.icon} size={18} /></div>
            <div className="flex-1 space-y-2">
              <h3 className="m-0 text-base font-black text-[#141416] sm:text-lg">{g.title}</h3>
              <p className="m-0 text-xs font-medium leading-relaxed text-[#141416]/75 sm:text-sm">{g.desc}</p>
            </div>
          </m.div>
        ))}
      </Stagger>
      <Reveal variant="scaleIn">
        <div className="relative flex flex-col items-center justify-between gap-6 rounded-xl border border-[#141416]/10 bg-[#FAF9F7] p-6 transition-[box-shadow] duration-200 sm:flex-row sm:p-8">
          <div className="space-y-2 text-center sm:text-left">
            <h4 className="m-0 text-base font-black text-[#141416] sm:text-lg">Маєте особливі побажання щодо поетапної оплати?</h4>
            <p className="m-0 max-w-xl text-xs font-medium text-[#141416]/75 sm:text-sm">Працюю з фіксованими прозорими етапами оплати (50/50 або потижнево за спринти) та повною демонстрацією результатів.</p>
          </div>
          <a href="https://t.me/ihornone" target="_blank" rel="noopener noreferrer" data-numo-event="cta_click" data-numo-event-location="code_guarantee" data-numo-event-label="telegram" className={`${btnDark} shrink-0`}>Поставити запитання</a>
        </div>
      </Reveal>
    </section>
  )
}
