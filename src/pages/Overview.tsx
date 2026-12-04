import { Hero } from './overview/Hero'
import { IndexSection } from './overview/IndexSection'
import { PrinciplesSection } from './overview/PrinciplesSection'

export function Overview() {
  return (
    <div className="mn-page">
      <Hero />
      <PrinciplesSection />
      <IndexSection />
    </div>
  )
}
