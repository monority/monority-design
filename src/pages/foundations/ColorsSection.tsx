import { Callout } from '@monority/ui/callout'
import { SwatchCard } from '../../components/SwatchCard'
import { COLOR_GROUPS, colorsInGroup } from '../../data/colors'

export function ColorsSection() {
  return (
    <div className="mn-foundation">
      <p className="mn-body">
        Le système repose sur des neutres structurants et un accent unique.
        L’orange ne remplace jamais une hiérarchie : il la ponctue.
      </p>
      {COLOR_GROUPS.map((group) => (
        <div key={group} className="mn-group">
          <h2 className="mn-group-title">{group}</h2>
          <div className="mn-swatches">
            {colorsInGroup(group).map((token) => <SwatchCard key={token.name} token={token} />)}
          </div>
        </div>
      ))}
      <Callout tone="warning" title="Règle d’usage" size="sm">
        L’accent est minoritaire : 5 à 10 % des zones visuellement actives.
        Une seule action principale par zone, jamais l’orange comme code d’état.
      </Callout>
    </div>
  )
}
