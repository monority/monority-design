import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { RouteLink } from './RouteLink'

describe('RouteLink', () => {
  it('navigue sans rechargement', () => {
    window.history.replaceState({}, '', '/')
    render(<RouteLink to="/identity">Identité</RouteLink>)
    fireEvent.click(screen.getByRole('link', { name: 'Identité' }))
    expect(window.location.pathname).toBe('/identity')
  })

  it('laisse le navigateur gérer un clic modifié', () => {
    window.history.replaceState({}, '', '/tokens')
    render(<RouteLink to="/identity">Identité</RouteLink>)
    fireEvent.click(screen.getByRole('link', { name: 'Identité' }), { ctrlKey: true })
    expect(window.location.pathname).toBe('/tokens')
  })
})
