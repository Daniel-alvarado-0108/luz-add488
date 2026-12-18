import { Fragment } from 'react'

/** Convierte *texto* en <em>texto</em>. */
export function rich(text: string) {
  const parts = text.split(/(\*[^*]+\*)/g)
  return parts.map((part, i) =>
    part.startsWith('*') && part.endsWith('*') ? <em key={i}>{part.slice(1, -1)}</em> : <Fragment key={i}>{part}</Fragment>,
  )
}
