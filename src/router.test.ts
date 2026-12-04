import { describe, expect, it } from 'vitest'
import { isRoute, ROUTES } from './router'

describe('routeur History API', () => {
  it('reconnaît exactement les quatre pages', () => {
    expect(ROUTES).toEqual(['/', '/foundations', '/tokens', '/identity'])
    expect(isRoute('/identity')).toBe(true)
  })

  it('rejette les pages supprimées et les chemins inconnus', () => {
    expect(isRoute('/components')).toBe(false)
    expect(isRoute('/themes')).toBe(false)
    expect(isRoute('#/tokens')).toBe(false)
  })
})
