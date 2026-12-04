import { describe, expect, it } from 'vitest'
import { COLORS } from '../data/colors'
import { filterColors } from './filter-colors'

describe('filtre des tokens', () => {
  it('filtre par groupe', () => {
    expect(filterColors(COLORS, 'accent', '')).toHaveLength(4)
  })

  it('filtre par texte libre', () => {
    expect(filterColors(COLORS, 'tous', 'f07832')[0]?.name).toBe('brand')
  })

  it('ne renvoie rien quand rien ne correspond', () => {
    expect(filterColors(COLORS, 'tous', 'inexistant')).toEqual([])
  })
})
