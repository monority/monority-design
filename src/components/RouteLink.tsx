import type { ComponentPropsWithoutRef, MouseEvent } from 'react'
import { navigate, type Route } from '../router'

interface RouteLinkProps extends Omit<ComponentPropsWithoutRef<'a'>, 'href' | 'onClick'> {
  to: Route
  onNavigate?: () => void
}

/** Lien interne : URL propre, navigation sans rechargement, modificateurs respectés. */
export function RouteLink({ to, onNavigate, children, ...props }: RouteLinkProps) {
  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return
    event.preventDefault()
    onNavigate?.()
    navigate(to)
  }

  return <a {...props} href={to} onClick={onClick}>{children}</a>
}
