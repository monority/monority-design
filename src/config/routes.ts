import type { JSX } from 'react'
import { Overview } from '../pages/Overview'
import { Foundations } from '../pages/Foundations'
import { Tokens } from '../pages/Tokens'
import { Identity } from '../pages/Identity'
import type { Route } from '../router'

export const PAGES: Record<Route, () => JSX.Element> = {
  '/': Overview,
  '/foundations': Foundations,
  '/tokens': Tokens,
  '/identity': Identity,
}
