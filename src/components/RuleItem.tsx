import type { ReactNode } from 'react'
import { Badge } from '@monority/ui/badge'

interface RuleItemProps {
  num: string
  tone?: 'accent' | 'danger'
  children: ReactNode
}

export function RuleItem({ num, tone = 'accent', children }: RuleItemProps) {
  return (
    <div>
      <Badge tone={tone} dot>{num}</Badge>
      <span>{children}</span>
    </div>
  )
}
