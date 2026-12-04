import { Button } from '@monority/ui/button'
import { Mark } from '../../components/Mark'
import { navigate } from '../../router'

export function Hero() {
  return (
    <section className="mn-hero">
      <div className="mn-hero-copy">
        <div className="mn-eyebrow"><Mark size={16} /> MANUEL VISUEL</div>
        <h1>Une identité qui <span>éclaire</span> au lieu d’enjoliver.</h1>
        <p className="mn-lead">
          MONORITY Design est un langage visuel sombre, technique et éditorial.
          Une seule géométrie, un seul accent, une hiérarchie sans bruit.
          Chaque règle sert la lecture avant l’effet.
        </p>
        <div className="mn-hero-actions">
          <Button variant="primary" onClick={() => navigate('/foundations')}>Explorer les fondations</Button>
          <Button variant="outline" onClick={() => navigate('/tokens')}>Voir les couleurs</Button>
        </div>
      </div>
      <HeroArt />
    </section>
  )
}

function HeroArt() {
  return (
    <div className="mn-hero-art" aria-hidden="true">
      <svg viewBox="0 0 320 320" className="mn-hero-diamond">
        <g stroke="var(--mn-line)" fill="none" strokeWidth="0.6">
          <path d="M160 8V312M8 160H312" />
          <path d="M160 8 312 160 160 312 8 160Z" />
          <path d="M160 8 253 160 160 312 67 160Z" stroke="var(--mn-line-strong)" />
          <path d="M67 160H253M160 8V312" strokeDasharray="3 6" />
          <circle cx="160" cy="160" r="4" fill="var(--mn-accent)" stroke="none" />
        </g>
        <path d="M160 8 253 160 160 312 67 160Z" fill="var(--mn-accent)" opacity="0.08" stroke="none" />
        <path d="M160 8 253 160 160 312 67 160Z" fill="none" stroke="var(--mn-accent)" strokeWidth="1.5" />
      </svg>
      <span className="mn-hero-art-label">LOSANGE PROGRESSIF · 15:22</span>
    </div>
  )
}
