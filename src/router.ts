import { useEffect, useState } from 'react'

export const ROUTES = ['/', '/foundations', '/tokens', '/identity'] as const
export type Route = (typeof ROUTES)[number]

export function isRoute(path: string): path is Route {
  return (ROUTES as readonly string[]).includes(path)
}

/** Chemin inconnu → accueil ; aucune exception, aucun hash. */
function currentRoute(): Route {
  const path = window.location.pathname
  return isRoute(path) ? path : '/'
}

/** Navigation sans rechargement via l'History API. */
export function navigate(to: Route): void {
  if (window.location.pathname === to) return
  window.history.pushState({}, '', to)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

export function useAppRoute(): Route {
  const [route, setRoute] = useState(currentRoute)

  useEffect(() => {
    const onChange = () => setRoute(currentRoute())
    window.addEventListener('popstate', onChange)
    return () => window.removeEventListener('popstate', onChange)
  }, [])

  return route
}
