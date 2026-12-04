import { PrincipleCard } from '../../components/PrincipleCard'
import { SectionHeading } from '../../components/SectionHeading'
import { PRINCIPLES } from '../../data/principles'

export function PrinciplesSection() {
  return (
    <section className="mn-section">
      <SectionHeading num="01 / 05" title="Cinq principes, aucune exception décorative." />
      <div className="mn-principles">
        {PRINCIPLES.map((principle) => <PrincipleCard key={principle.num} principle={principle} />)}
      </div>
    </section>
  )
}
