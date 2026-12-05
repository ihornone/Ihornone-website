import { PROJECTS_DATA } from '../data/projects'
import { PortfolioFaq, PortfolioFilterGrid, PortfolioHero } from '../features/portfolio'

export function PortfolioPage() {
  return (
    <div>
      <PortfolioHero title="Кейси та реалізовані цифрові рішення для бізнесу" />
      <div className="mx-auto w-full max-w-[1600px] space-y-16 overflow-x-clip px-4 pt-2 pb-16 sm:space-y-24 sm:px-8 sm:pt-4 sm:pb-24 lg:px-12 xl:px-16">
        <PortfolioFilterGrid projects={PROJECTS_DATA} />
        <PortfolioFaq />
      </div>
    </div>
  )
}
