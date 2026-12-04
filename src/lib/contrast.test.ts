import { describe, expect, it } from 'vitest'
import { contrastRatio, formatContrast } from './contrast'

describe('contraste WCAG', () => {
  it('calcule le ratio de l’accent sur le canvas', () => {
    expect(contrastRatio('#F07832', '#080808')).toBeCloseTo(7.09, 1)
  })

  it('accepte les notations courtes', () => {
    expect(contrastRatio('#fff', '#000')).toBeCloseTo(21, 0)
  })

  it('rejette une couleur invalide', () => {
    expect(() => contrastRatio('orange', '#080808')).toThrow('Couleur invalide')
  })

  it('formate le verdict AA', () => {
    expect(formatContrast(7.09)).toBe('7.09:1 · AA')
    expect(formatContrast(1.2)).toBe('1.20:1 · décor')
  })
})
