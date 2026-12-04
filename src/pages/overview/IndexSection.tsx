import { RouteLink } from '../../components/RouteLink'
import { NAV } from '../../data/navigation'

export function IndexSection() {
  return (
    <section className="mn-section mn-section--split">
      <div>
        <span className="mn-section-num">02 / 05</span>
        <h2>Un système, quatre lectures.</h2>
        <p className="mn-body">
          Le manuel suit un ordre volontaire : les fondations posent les
          contraintes, l’identité les incarne, la référence chromatique les rend
          vérifiables. Aucune section n’existe pour elle-même.
        </p>
      </div>
      <nav className="mn-index" aria-label="Sections du manuel">
        {NAV.filter((item) => item.route !== '/').map((item) => (
          <RouteLink key={item.route} to={item.route} className="mn-index-link">
            <span className="mn-index-num">{item.num}</span>
            <span>{item.label}</span>
            <span aria-hidden="true">↗</span>
          </RouteLink>
        ))}
      </nav>
    </section>
  )
}
