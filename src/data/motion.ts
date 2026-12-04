interface MotionRole {
  name: string
  duration: string
  ms: number
  curve: string
  usage: string
}

export const MOTION: MotionRole[] = [
  { name: 'État', duration: '120 ms', ms: 120, curve: 'ease-out', usage: 'survol, pressed, focus' },
  { name: 'Panneau', duration: '180 ms', ms: 180, curve: 'cubic-bezier(0.16, 1, 0.3, 1)', usage: 'entrée de contenu' },
  { name: 'Boucle', duration: '2,4 s', ms: 2400, curve: 'linear (opacité faible)', usage: 'signature en arrière-plan' },
]
