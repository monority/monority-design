interface DiamondSpecimenProps {
  shape: string
  grid: string
  label: string
  caption: string
  accent?: boolean
}

export function DiamondSpecimen({ shape, grid, label, caption, accent = false }: DiamondSpecimenProps) {
  return (
    <figure className="mn-specimen">
      <svg viewBox="0 0 240 240" aria-hidden="true">
        <path className="mn-specimen-grid" d={grid} />
        <path className={accent ? 'mn-specimen-shape is-accent' : 'mn-specimen-shape'} d={shape} />
        <text x="120" y="244" textAnchor="middle" className="mn-specimen-label">{label}</text>
      </svg>
      <figcaption>{caption}</figcaption>
    </figure>
  )
}
