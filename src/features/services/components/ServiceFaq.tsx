import { SectionHeader } from '../../../components/ui/section-header'
import { HighlightTag } from '../../../components/ui/tag'
import { FaqList } from '../../../components/ui/FaqList'
import type { ServiceDetail } from '../../../data/services'


export function ServiceFaq({ service }: { service: ServiceDetail }) {
  return (
    <section className="w-full space-y-10 sm:space-y-12">
      <div className="mb-8 sm:mb-12"><SectionHeader title={<>Часті <HighlightTag>запитання</HighlightTag> про послугу</>} /></div>
      <FaqList items={service.faq} name="service-faq" />
    </section>
  )
}
