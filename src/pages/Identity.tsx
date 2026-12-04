import { Callout } from '@monority/ui/callout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@monority/ui/card'
import { ColorSwatch } from '@monority/ui/color-swatch'
import { PageHeader } from '../components/PageHeader'
import { SectionHeading } from '../components/SectionHeading'
import { colorsInGroup } from '../data/colors'
import { contrastRatio, formatContrast } from '../lib/contrast'

const CANVAS = colorsInGroup('canvas').slice(0, 2)
const ACCENT = colorsInGroup('accent')
const RATIO = formatContrast(contrastRatio('#F07832', '#080808'))

export function Identity() {
  return (
    <div className="mn-page">
      <PageHeader
        kicker="03 · Identité"
        title="Une signature sombre, un seul accent."
        lead="Le fond presque noir porte l’information ; l’orange la désigne. Le losange progressif et cette couleur unique suffisent à reconnaître MONORITY."
      />
      <section className="mn-section">
        <SectionHeading num="01 / 02" title="Les couleurs de la signature." />
        <div className="mn-identity-swatches">
          {[...CANVAS, ...ACCENT].map((token) => (
            <ColorSwatch
              key={token.name}
              value={token.hex}
              label={`${token.label} · ${token.hex}`}
              size="lg"
              shape="square"
            />
          ))}
        </div>
      </section>
      <section className="mn-section">
        <SectionHeading num="02 / 02" title="Une règle de proportion." />
        <Card padding="md">
          <CardHeader>
            <CardTitle>L’accent minoritaire</CardTitle>
            <CardDescription>
              Réservé à l’action principale, au focus et aux jalons de marque.
              Jamais à un état fonctionnel, jamais sur de grandes surfaces.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Callout tone="accent" size="sm" title="Contraste vérifié">
              Accent sur fond : {RATIO}. Une seule action principale par zone.
            </Callout>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
