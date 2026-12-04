import { useState } from 'react'
import { Badge } from '@monority/ui/badge'
import { Callout } from '@monority/ui/callout'
import { PageHeader } from '../components/PageHeader'
import { TokenFilters, type TokenGroup } from '../components/TokenFilters'
import { COLORS } from '../data/colors'
import { filterColors } from '../lib/filter-colors'
import { TokenGrid } from './tokens/TokenGrid'

export function Tokens() {
  const [query, setQuery] = useState('')
  const [group, setGroup] = useState<TokenGroup>('tous')
  const visible = filterColors(COLORS, group, query)

  return (
    <div className="mn-page">
      <PageHeader
        kicker="02 · Couleurs"
        title="La couleur est une donnée vérifiable."
        lead="Seize couleurs canoniques, chacune avec un rôle et un ratio de contraste calculé sur le fond #080808. La référence est filtrable et chaque valeur est copiable."
      />
      <TokenFilters query={query} group={group} onQuery={setQuery} onGroup={setGroup} />
      <p className="mn-result-count" aria-live="polite">
        <Badge tone="accent">{visible.length}</Badge> couleur{visible.length > 1 ? 's' : ''} affichée{visible.length > 1 ? 's' : ''}
      </p>
      {visible.length > 0
        ? <TokenGrid tokens={visible} />
        : <Callout tone="warning" title="Aucun résultat" size="sm">Aucun token ne correspond à « {query} ».</Callout>}
    </div>
  )
}
