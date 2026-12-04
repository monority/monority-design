import type { ColorToken } from '../../data/colors'
import { TokenCard } from '../../components/TokenCard'

export function TokenGrid({ tokens }: { tokens: ColorToken[] }) {
  return (
    <div className="mn-token-grid">
      {tokens.map((token) => <TokenCard key={token.name} token={token} />)}
    </div>
  )
}
