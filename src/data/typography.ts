interface TypeRole {
  role: string
  family: string
  size: string
  weight: string
  sample: string
}

export const TYPE_SCALE: TypeRole[] = [
  { role: 'Display', family: 'Space Grotesk', size: '64 / 1.05', weight: '700', sample: 'Monolithe' },
  { role: 'Titre 1', family: 'Space Grotesk', size: '48 / 1.10', weight: '700', sample: 'Fondations' },
  { role: 'Titre 2', family: 'Space Grotesk', size: '36 / 1.15', weight: '600', sample: 'Géométrie' },
  { role: 'Corps', family: 'Space Grotesk', size: '16 / 1.50', weight: '400', sample: 'Une interface claire se lit avant de se voir.' },
  { role: 'Données', family: 'JetBrains Mono', size: '13 / 1.50', weight: '400', sample: '0123456789 · 7,09:1' },
]
