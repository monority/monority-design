export interface ColorToken {
  /** Identifiant interne, jamais affiché. */
  name: string
  /** Nom éditorial affiché dans le manuel. */
  label: string
  hex: string
  role: string
  group: 'canvas' | 'accent' | 'texte' | 'bordure' | 'feedback'
}

export const COLORS: ColorToken[] = [
  { name: 'canvas', label: 'Fond', hex: '#080808', role: 'Fond global', group: 'canvas' },
  { name: 'surface', label: 'Surface', hex: '#101010', role: 'Cartes et panneaux', group: 'canvas' },
  { name: 'surface-raised', label: 'Surface élevée', hex: '#1E1E1E', role: 'Panneaux superposés', group: 'canvas' },
  { name: 'brand', label: 'Accent', hex: '#F07832', role: 'Accent de marque', group: 'accent' },
  { name: 'brand-hover', label: 'Accent · survol', hex: '#FF9147', role: 'Éclaircissement au survol', group: 'accent' },
  { name: 'brand-active', label: 'Accent · enfoncé', hex: '#C65A20', role: 'État enfoncé', group: 'accent' },
  { name: 'focus', label: 'Focus', hex: '#F8C4A3', role: 'Anneau de focus', group: 'accent' },
  { name: 'text-primary', label: 'Texte principal', hex: '#FFFFFF', role: 'Lecture principale', group: 'texte' },
  { name: 'text-secondary', label: 'Texte secondaire', hex: '#B8B8B8', role: 'Lecture secondaire', group: 'texte' },
  { name: 'text-muted', label: 'Texte atténué', hex: '#A0A0A0', role: 'Métadonnées', group: 'texte' },
  { name: 'border-subtle', label: 'Bordure discrète', hex: '#292929', role: 'Séparation discrète', group: 'bordure' },
  { name: 'border-strong', label: 'Bordure forte', hex: '#3D3D3D', role: 'Limite importante', group: 'bordure' },
  { name: 'success', label: 'Succès', hex: '#4CC38A', role: 'Validation', group: 'feedback' },
  { name: 'warning', label: 'Avertissement', hex: '#E5B93C', role: 'Avertissement', group: 'feedback' },
  { name: 'error', label: 'Erreur', hex: '#ED6A6A', role: 'Erreur', group: 'feedback' },
  { name: 'info', label: 'Information', hex: '#6CA8FF', role: 'Information', group: 'feedback' },
]

export const COLOR_GROUPS = ['canvas', 'accent', 'texte', 'bordure', 'feedback'] as const

export function colorsInGroup(group: (typeof COLOR_GROUPS)[number]): ColorToken[] {
  return COLORS.filter((token) => token.group === group)
}
