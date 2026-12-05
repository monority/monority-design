import { fireEvent, render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from './App'

describe('App', () => {
  it('navigue vers une autre section', () => {
    window.history.replaceState({}, '', '/')
    render(<App />)
    const nav = screen.getByRole('navigation', { name: 'Navigation principale' })
    fireEvent.click(within(nav).getByRole('link', { name: /Identité/ }))
    expect(window.location.pathname).toBe('/identity')
    expect(screen.getByRole('heading', { level: 1, name: /signature sombre/ })).toBeInTheDocument()
  })

  it('le lien d’évitement donne le focus sans changer de page', () => {
    window.history.replaceState({}, '', '/tokens')
    render(<App />)
    fireEvent.click(screen.getByRole('link', { name: 'Aller au contenu' }))
    expect(window.location.pathname).toBe('/tokens')
    expect(document.activeElement).toBe(document.getElementById('main'))
  })

  it('affiche le lien de contact dans le pied de page', () => {
    window.history.replaceState({}, '', '/')
    render(<App />)
    const footer = screen.getByRole('contentinfo')
    const link = within(footer).getByRole('link', { name: 'contact@monority.dev' })
    expect(link).toHaveAttribute('href', 'mailto:contact@monority.dev')
  })
})
