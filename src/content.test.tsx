import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Foundations } from './pages/Foundations'
import { Identity } from './pages/Identity'
import { Overview } from './pages/Overview'
import { Tokens } from './pages/Tokens'

/** Garde-fou : le site ne parle que de design, jamais d'implémentation. */
const FORBIDDEN = /@monority\/ui|react|typescript|npm|themescope|colorswatch|librairie|bibliothèque|composant|implément|bundle|v0\.1/i

const PAGES = { Overview, Foundations, Tokens, Identity }

describe('contenu éditorial', () => {
  for (const [name, Page] of Object.entries(PAGES)) {
    it(`${name} ne contient aucun terme d’implémentation`, () => {
      const { container } = render(<Page />)
      expect(container.textContent ?? '').not.toMatch(FORBIDDEN)
    })
  }
})
