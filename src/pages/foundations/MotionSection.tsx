import { DurationBar } from '../../components/DurationBar'
import { MOTION } from '../../data/motion'

const MAX_MS = Math.max(...MOTION.map((item) => item.ms))

export function MotionSection() {
  return (
    <div className="mn-foundation">
      <p className="mn-body">
        Le mouvement est un signal, pas une ambiance. Trois durées suffisent ;
        toute animation non essentielle disparaît quand l’utilisateur préfère
        réduire les mouvements.
      </p>
      <div className="mn-motion-list">
        {MOTION.map((item) => (
          <div className="mn-motion-row" key={item.name}>
            <strong>{item.name}</strong>
            <code>{item.duration}</code>
            <code>{item.curve}</code>
            <span>{item.usage}</span>
            <DurationBar ms={item.ms} max={MAX_MS} />
          </div>
        ))}
      </div>
    </div>
  )
}
