import { Reveal, VIEWPORT } from '../animations'
import {
  AboutHero, AboutStats, WhyMe, FeaturedWorks, ComparisonTable, CodeGuarantee, TechStack, AboutWorkflow,
} from '../features/about'

const WRAP = 'mx-auto w-full max-w-[1600px] px-4 sm:px-8 lg:px-12 xl:px-16'

export function AboutPage() {
  return (
    <div className="overflow-x-clip">
      <div className={`${WRAP} space-y-16 pb-16 pt-28 sm:space-y-24 sm:pb-24 sm:pt-32`}>
        <AboutHero />
        <AboutStats />
        <WhyMe />
        <FeaturedWorks />
        <Reveal viewport={VIEWPORT.eager}><ComparisonTable /></Reveal>
      </div>
      <section className="w-full rounded-xl bg-[#141416] py-16 text-white sm:rounded-xl sm:py-24">
        <div className={WRAP}><CodeGuarantee /></div>
      </section>
      <div className={`${WRAP} space-y-16 py-16 sm:space-y-24 sm:py-24`}>
        <TechStack />
        <AboutWorkflow />
      </div>
    </div>
  )
}
