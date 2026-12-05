import { useEffect, useRef, type MouseEvent } from 'react'
import { ContactLink } from './components/ContactLink'
import { EcosystemLinks } from './components/EcosystemLinks'
import { Mark } from './components/Mark'
import { RouteLink } from './components/RouteLink'
import { PAGES } from './config/routes'
import { NAV } from './data/navigation'
import { useAppRoute } from './router'

export function App() {
  const route = useAppRoute()
  const mainRef = useRef<HTMLElement>(null)
  const firstRender = useRef(true)
  const Page = PAGES[route] ?? PAGES['/']

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    window.scrollTo({ top: 0 })
    mainRef.current?.focus({ preventScroll: true })
  }, [route])

  function skipToContent(event: MouseEvent<HTMLAnchorElement>) {
    event.preventDefault()
    mainRef.current?.focus()
  }

  return (
    <div className="mn-app">
      <a className="mn-skip" href="#main" onClick={skipToContent}>Aller au contenu</a>
      <SiteHeader route={route} />
      <main ref={mainRef} id="main" tabIndex={-1} className="mn-main"><Page /></main>
      <SiteFooter />
    </div>
  )
}

function SiteHeader({ route }: { route: string }) {
  return (
    <header className="mn-header">
      <RouteLink to="/" className="mn-brand" aria-label="MONORITY Design — accueil">
        <span className="mn-brand-mark"><Mark size={26} /></span>
        <span className="mn-brand-name">MONORITY <span>Design</span></span>
      </RouteLink>
      <nav className="mn-nav" aria-label="Navigation principale">
        {NAV.map((item) => (
          <RouteLink
            key={item.route}
            to={item.route}
            className={route === item.route ? 'mn-nav-link is-active' : 'mn-nav-link'}
            aria-current={route === item.route ? 'page' : undefined}
          >
            <span className="mn-nav-num">{item.num}</span>
            {item.label}
          </RouteLink>
        ))}
      </nav>
    </header>
  )
}

function SiteFooter() {
  return (
    <footer className="mn-footer">
      <span><Mark size={16} /> MONORITY Design — « Clarté progressive »</span>
      <EcosystemLinks />
      <span>Manuel visuel · Contenus CC BY 4.0 · <ContactLink /></span>
    </footer>
  )
}
