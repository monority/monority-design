/** Ratio WCAG 2.x entre deux couleurs hexadécimales (#rgb ou #rrggbb). */
export function contrastRatio(foreground: string, background: string): number {
  const a = relativeLuminance(foreground)
  const b = relativeLuminance(background)
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05)
}

function relativeLuminance(color: string): number {
  const [r, g, b] = channels(color)
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

function channels(hex: string): [number, number, number] {
  const value = hex.replace('#', '')
  const full = value.length === 3 ? [...value].map((c) => c + c).join('') : value
  if (!/^[0-9a-f]{6}$/i.test(full)) throw new Error(`Couleur invalide : ${hex}`)
  return [0, 2, 4].map((index) => toLinear(full.slice(index, index + 2))) as [number, number, number]
}

function toLinear(hexPair: string): number {
  const value = Number.parseInt(hexPair, 16) / 255
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4
}

export function formatContrast(ratio: number): string {
  return `${ratio.toFixed(2)}:1 · ${ratio >= 4.5 ? 'AA' : 'décor'}`
}
