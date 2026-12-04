import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { TokenFilters } from './TokenFilters'

describe('TokenFilters', () => {
  it('transmet la recherche et le groupe', () => {
    const onQuery = vi.fn()
    const onGroup = vi.fn()
    render(<TokenFilters query="" group="tous" onQuery={onQuery} onGroup={onGroup} />)

    fireEvent.change(screen.getByLabelText('Rechercher une couleur'), { target: { value: 'accent' } })
    expect(onQuery).toHaveBeenCalledWith('accent')

    fireEvent.click(screen.getByRole('button', { name: 'accent' }))
    expect(onGroup).toHaveBeenCalledWith('accent')
  })
})
