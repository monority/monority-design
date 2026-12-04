interface SectionHeadingProps {
  num: string
  title: string
}

export function SectionHeading({ num, title }: SectionHeadingProps) {
  return (
    <header className="mn-section-head">
      <span className="mn-section-num">{num}</span>
      <h2>{title}</h2>
    </header>
  )
}
