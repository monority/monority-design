import { describe, expect, it } from 'vitest'
import { COLORS, colorsInGroup } from './colors'
import { contrastRatio } from '../lib/contrast'

describe('palette', () => {
  it('garde un accent unique et des états distincts', () => {
    expect(colorsInGroup('accent').map((token) => token.name)).toEqual([
      'brand', 'brand-hover', 'brand-active', 'focus',
    ])
    expect(new Set(colorsInGroup('feedback').map((token) => token.hex)).size).toBe(4)
  })

  it('garde le texte atténué lisible sur le canvas', () => {
    expect(contrastRatio('#A0A0A0', '#080808')).toBeGreaterThanOrEqual(4.5)
    expect(COLORS).toHaveLength(16)
  })
})
