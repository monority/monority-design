import type { ColorToken } from '../data/colors'
import type { TokenGroup } from '../components/TokenFilters'

/** Filtre par groupe puis par texte libre (nom, hex ou rôle). */
export function filterColors(colors: ColorToken[], group: TokenGroup, query: string): ColorToken[] {
  const needle = query.trim().toLowerCase()
  return colors.filter((token) => {
    if (group !== 'tous' && token.group !== group) return false
    if (!needle) return true
    return `${token.label} ${token.hex} ${token.role}`.toLowerCase().includes(needle)
  })
}
