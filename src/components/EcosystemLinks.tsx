export interface EcosystemLink {
  label: string
  href: string
}

export const ECOSYSTEM_LINKS: readonly EcosystemLink[] = [
  { label: 'monority.dev', href: 'https://monority.dev' },
  { label: 'ui.monority.dev', href: 'https://ui.monority.dev' },
  { label: 'font.monority.dev', href: 'https://font.monority.dev' },
] as const

export function EcosystemLinks() {
  return (
    <nav className="mn-ecosystem-links" aria-label="Écosystème Monority">
      {ECOSYSTEM_LINKS.map((link) => (
        <a
          key={link.href}
          className="mn-ecosystem-link"
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          {link.label}
        </a>
      ))}
    </nav>
  )
}
