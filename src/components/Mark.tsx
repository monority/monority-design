interface MarkProps {
  size?: number
  progressive?: boolean
  className?: string
}

/** Losange MONORITY construit sur la grille 24 (géométrie §4). */
export function Mark({ size = 28, progressive = true, className }: MarkProps) {
  const path = progressive ? 'M12 1 19.5 12 12 23 4.5 12Z' : 'M12 1 23 12 12 23 1 12Z'
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path d={path} stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 1V23" stroke="currentColor" strokeWidth="0.75" opacity="0.35" />
    </svg>
  )
}
