import { Button } from '@monority/ui/button'
import type { ColorToken } from '../data/colors'
import { contrastRatio, formatContrast } from '../lib/contrast'

export function TokenCard({ token }: { token: ColorToken }) {
  const ratio = contrastRatio(token.hex, '#080808')
  return (
    <article className="mn-token">
      <div className="mn-token-swatch" style={{ background: token.hex }} aria-hidden="true" />
      <div className="mn-token-body">
        <header>
          <strong>{token.label}</strong>
          <code>{token.hex}</code>
        </header>
        <p>{token.role}</p>
        <footer>
          <span className={ratio >= 4.5 ? 'mn-ratio is-ok' : 'mn-ratio'}>{formatContrast(ratio)}</span>
          <Button
            size="sm"
            variant="ghost"
            copyValue={token.hex}
            copiedLabel="Copié"
            aria-label={`Copier ${token.hex}`}
          >
            Copier
          </Button>
        </footer>
      </div>
    </article>
  )
}
