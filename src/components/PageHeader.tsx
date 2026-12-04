import type { ReactNode } from 'react'

interface PageHeaderProps {
  kicker: string
  title: string
  lead: ReactNode
}

export function PageHeader({ kicker, title, lead }: PageHeaderProps) {
  return (
    <header className="mn-page-head">
      <span className="mn-kicker">{kicker}</span>
      <h1>{title}</h1>
      <p className="mn-lead">{lead}</p>
    </header>
  )
}
