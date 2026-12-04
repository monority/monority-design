import { readdirSync, readFileSync, statSync } from 'node:fs'
import { gzipSync } from 'node:zlib'
import { join } from 'node:path'

const LIMITS = { js: 90, css: 65 } // kB gzip
const dist = new URL('../dist/assets/', import.meta.url)

function files(ext) {
  return readdirSync(dist)
    .filter((name) => name.endsWith(ext))
    .map((name) => join(dist.pathname, name))
    .filter((path) => statSync(path).isFile())
}

function totalGzip(paths) {
  return paths.reduce((sum, path) => sum + gzipSync(readFileSync(path)).length, 0)
}

let failed = false
for (const [kind, limit] of Object.entries(LIMITS)) {
  const paths = files(`.${kind}`)
  const gzip = totalGzip(paths) / 1024
  const ok = gzip <= limit
  if (!ok) failed = true
  console.log(`${kind.padEnd(3)} ${paths.length} fichier(s) · ${gzip.toFixed(2)} kB gzip / ${limit} kB · ${ok ? 'OK' : 'DÉPASSÉ'}`)
}

if (failed) {
  console.error('\nBudget dépassé : réduire le bundle ou réévaluer le seuil explicitement.')
  process.exit(1)
}
