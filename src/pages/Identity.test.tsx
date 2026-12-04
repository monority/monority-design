import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Identity } from './Identity'

describe('page Identité', () => {
  it('affiche la signature et l’accent', () => {
    render(<Identity />)
    expect(screen.getByRole('heading', { level: 1, name: /signature sombre/ })).toBeInTheDocument()
    expect(screen.getByText(/Accent · #F07832/)).toBeInTheDocument()
  })
})
