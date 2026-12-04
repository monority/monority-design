import type { Route } from '../router'

interface NavItem {
  route: Route
  label: string
  num: string
}

export const NAV: NavItem[] = [
  { route: '/', label: 'Vue d’ensemble', num: '00' },
  { route: '/foundations', label: 'Fondations', num: '01' },
  { route: '/tokens', label: 'Couleurs', num: '02' },
  { route: '/identity', label: 'Identité', num: '03' },
]
