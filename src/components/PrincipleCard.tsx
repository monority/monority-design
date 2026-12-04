import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@monority/ui/card'
import type { Principle } from '../data/principles'

export function PrincipleCard({ principle }: { principle: Principle }) {
  return (
    <Card className="mn-principle" padding="md">
      <CardHeader>
        <span className="mn-principle-num">{principle.num}</span>
        <CardTitle>{principle.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <CardDescription>{principle.body}</CardDescription>
      </CardContent>
    </Card>
  )
}
