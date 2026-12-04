import { Button } from '@monority/ui/button'
import type { ColorToken } from '../data/colors'

export function SwatchCard({ token }: { token: ColorToken }) {
  return (
    <div className="mn-swatch">
      <div className="mn-swatch-chip" style={{ background: token.hex }} aria-hidden="true">
        {token.group === 'canvas' && <span className="mn-swatch-mark" />}
      </div>
      <div className="mn-swatch-info">
        <strong>{token.label}</strong>
        <code>{token.hex}</code>
        <span>{token.role}</span>
      </div>
      <Button
        size="sm"
        variant="ghost"
        copyValue={token.hex}
        copiedLabel="Copié"
        aria-label={`Copier ${token.hex}`}
      >
        Copier
      </Button>
    </div>
  )
}
