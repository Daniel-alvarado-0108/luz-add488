import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react'
import { useActiveChapter } from '../../hooks/useActiveChapter'
import { palettes, type ChapterId } from '../../theme/chapters'
import s from './story.module.css'

interface Props {
  id: ChapterId
  children: ReactNode
  className?: string
  style?: CSSProperties
}

export function Chapter({ id, children, className, style }: Props) {
  const ref = useRef<HTMLElement>(null)
  const { register } = useActiveChapter()

  useEffect(() => register(ref.current!), [register])

  const p = palettes[id]
  const vars = { '--fg': p.fg, '--muted': p.muted, '--accent': p.accent, ...style } as CSSProperties

  return (
    <section ref={ref} id={id} data-chapter={id} className={`${s.chapter} ${className ?? ''}`} style={vars}>
      {children}
    </section>
  )
}
