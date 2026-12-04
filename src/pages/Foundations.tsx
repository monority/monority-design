import { useState } from 'react'
import { Tabs } from '@monority/ui/tabs'
import { PageHeader } from '../components/PageHeader'
import { ColorsSection } from './foundations/ColorsSection'
import { GeometrySection } from './foundations/GeometrySection'
import { TypographySection } from './foundations/TypographySection'
import { MotionSection } from './foundations/MotionSection'

const TABS = [
  { value: 'couleur', label: 'Couleur', Panel: ColorsSection },
  { value: 'geometrie', label: 'Géométrie', Panel: GeometrySection },
  { value: 'typographie', label: 'Typographie', Panel: TypographySection },
  { value: 'mouvement', label: 'Mouvement', Panel: MotionSection },
]

export function Foundations() {
  const [tab, setTab] = useState(TABS[0].value)
  return (
    <div className="mn-page">
      <PageHeader
        kicker="01 · Fondations"
        title="Les contraintes avant les formes."
        lead="Couleur, géométrie, typographie et mouvement : quatre ensembles de règles que toute application respecte sans les réécrire."
      />
      <Tabs value={tab} onChange={setTab} aria-label="Fondations du système">
        <Tabs.List>
          {TABS.map(({ value, label }) => <Tabs.Trigger key={value} value={value}>{label}</Tabs.Trigger>)}
        </Tabs.List>
        {TABS.map(({ value, Panel }) => (
          <Tabs.Content key={value} value={value}><Panel /></Tabs.Content>
        ))}
      </Tabs>
    </div>
  )
}
