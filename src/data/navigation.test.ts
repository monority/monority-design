import { describe, expect, it } from 'vitest'
import { NAV } from './navigation'

describe('navigation', () => {
  it('expose les quatre sections du manuel', () => {
    expect(NAV.map((item) => item.route)).toEqual(['/', '/foundations', '/tokens', '/identity'])
  })
})
