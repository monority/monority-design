import { Callout } from '@monority/ui/callout'
import { Table } from '@monority/ui/table'
import { TYPE_SCALE } from '../../data/typography'

export function TypographySection() {
  return (
    <div className="mn-foundation">
      <p className="mn-body">
        Une famille éditoriale et une famille technique. Les polices actuelles
        sont des variables d’attente : MONORITY Type prendra le relais sans
        changer la hiérarchie ni les proportions.
      </p>
      <Table aria-label="Échelle typographique" className="mn-table">
        <Table.Header>
          <Table.Row>
            <Table.Head>Rôle</Table.Head>
            <Table.Head>Famille</Table.Head>
            <Table.Head>Taille / interligne</Table.Head>
            <Table.Head>Graisse</Table.Head>
            <Table.Head>Spécimen</Table.Head>
          </Table.Row>
        </Table.Header>
        <Table.Body>
          {TYPE_SCALE.map((row) => (
            <Table.Row key={row.role}>
              <Table.Cell><strong>{row.role}</strong></Table.Cell>
              <Table.Cell><code>{row.family}</code></Table.Cell>
              <Table.Cell><code>{row.size}</code></Table.Cell>
              <Table.Cell>{row.weight}</Table.Cell>
              <Table.Cell className={row.role === 'Données' ? 'mn-mono' : undefined}>{row.sample}</Table.Cell>
            </Table.Row>
          ))}
        </Table.Body>
      </Table>
      <Callout tone="info" title="Longueur de ligne" size="sm">
        45 à 80 caractères par ligne, interligne 1,5. Le tracking négatif est
        réservé aux tailles ≥ 28 px.
      </Callout>
    </div>
  )
}
