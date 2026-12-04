import { DiamondSpecimen } from '../../components/DiamondSpecimen'
import { RuleItem } from '../../components/RuleItem'

const REGULAR_GRID = 'M120 12V228M12 120H228M12 12H228V228H12Z'
const PROGRESSIVE_GRID = 'M120 12V228M27 120H213M120 12 213 120 120 228 27 120Z'

export function GeometrySection() {
  return (
    <div className="mn-foundation">
      <p className="mn-body">
        Deux constructions seulement, sur une grille de 24. Le losange progressif
        est la forme signature ; le losange régulier reste un repère technique.
      </p>
      <div className="mn-geometry-grid">
        <DiamondSpecimen
          shape="M120 12 228 120 120 228 12 120Z"
          grid={REGULAR_GRID}
          label="RÉGULIER · 45°"
          caption="Repères, puces, marqueurs techniques."
        />
        <DiamondSpecimen
          shape="M120 12 199 120 120 228 41 120Z"
          grid={PROGRESSIVE_GRID}
          label="PROGRESSIF · 15:22"
          caption="Signature de marque, jalons d’interface."
          accent
        />
      </div>
      <div className="mn-rule-list">
        <RuleItem num="01">Angles autorisés : 45° et 34°/56°. Aucune inclination approchante.</RuleItem>
        <RuleItem num="02">Chamfer de 8 px : un ou deux coins adjacents, surfaces de marque uniquement.</RuleItem>
        <RuleItem num="03" tone="danger">Le losange est interdit comme forme de contrôle (bouton, champ, case).</RuleItem>
      </div>
    </div>
  )
}
