/** Barre de lecture de durée — purement graphique, sans sémantique de progression. */
export function DurationBar({ ms, max }: { ms: number; max: number }) {
  const width = Math.max(6, Math.round((Math.log10(ms / 100) / Math.log10(max / 100)) * 100))
  return (
    <span className="mn-duration" aria-hidden="true">
      <span className="mn-duration-fill" style={{ width: `${width}%` }} />
    </span>
  )
}
