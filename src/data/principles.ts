export interface Principle {
  num: string
  title: string
  body: string
}

export const PRINCIPLES: Principle[] = [
  {
    num: '01',
    title: 'Sombre par défaut',
    body: 'Un canvas presque noir. La lumière sert à signaler l’information, jamais à décorer la surface.',
  },
  {
    num: '02',
    title: 'Accent minoritaire',
    body: 'Une seule couleur chaude, réservée à l’action principale, au focus et aux jalons de marque.',
  },
  {
    num: '03',
    title: 'Géométrie constructive',
    body: 'Le losange progressif et deux familles d’angles : 45°, puis 34°/56°. Aucune inclination approximative.',
  },
  {
    num: '04',
    title: 'Hiérarchie typographique',
    body: 'Une famille éditoriale et une famille technique. La taille et la graisse portent le niveau de lecture.',
  },
  {
    num: '05',
    title: 'Comportement sobre',
    body: 'Des transitions courtes, un focus toujours visible et aucun mouvement superflu.',
  },
]
