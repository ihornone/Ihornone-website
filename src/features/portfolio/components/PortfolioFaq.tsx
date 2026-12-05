import { SectionHeader } from '../../../components/ui/section-header'
import { HighlightTag } from '../../../components/ui/tag'
import { useState } from 'react'
import { BriefDialog } from '../../home/components/BriefDialog'
import { FaqList } from '../../../components/ui/FaqList'
import { PORTFOLIO_FAQ } from '../faq-data'

export function PortfolioFaq() {
  const [open, setOpen] = useState(false)
  return (
    <section className="mx-auto w-full max-w-[1600px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-16">
      <div className="mb-8">
        <div className="mb-8 sm:mb-12"><SectionHeader title={<>Відповіді на <HighlightTag>популярні запитання</HighlightTag></>} /></div>
      </div>
      <FaqList items={PORTFOLIO_FAQ} name="portfolio-faq" />
      <BriefDialog open={open} onOpenChange={setOpen} />
    </section>
  )
}
