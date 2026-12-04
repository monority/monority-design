import { Button } from '@monority/ui/button'
import { Input } from '@monority/ui/input'

const TOKEN_GROUPS = ['tous', 'canvas', 'accent', 'texte', 'bordure', 'feedback'] as const
export type TokenGroup = (typeof TOKEN_GROUPS)[number]

interface TokenFiltersProps {
  query: string
  group: TokenGroup
  onQuery: (value: string) => void
  onGroup: (value: TokenGroup) => void
}

export function TokenFilters({ query, group, onQuery, onGroup }: TokenFiltersProps) {
  return (
    <div className="mn-token-controls">
      <Input
        label="Rechercher une couleur"
        placeholder="Nom, hex ou rôle…"
        value={query}
        onChange={(event) => onQuery(event.target.value)}
      />
      <div className="mn-row" role="group" aria-label="Filtrer par groupe">
        {TOKEN_GROUPS.map((item) => (
          <Button
            key={item}
            size="sm"
            variant={group === item ? 'primary' : 'ghost'}
            onClick={() => onGroup(item)}
            aria-pressed={group === item}
          >
            {item}
          </Button>
        ))}
      </div>
    </div>
  )
}
