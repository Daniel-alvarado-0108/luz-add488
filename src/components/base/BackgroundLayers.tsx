import { AnimatePresence, motion } from 'motion/react'
import { useEffect } from 'react'
import { useActiveChapter } from '../../hooks/useActiveChapter'
import { palettes } from '../../theme/chapters'
import s from './base.module.css'

/**
 * Fondo fijo que cambia de color por capítulo con un fundido de opacidad
 * (la capa nueva aparece encima de la anterior). Nunca anima background-color.
 */
export function BackgroundLayers() {
  const { active } = useActiveChapter()
  const p = palettes[active]

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', p.bg)
  }, [p.bg])

  return (
    <div className={s.bg} aria-hidden>
      <AnimatePresence initial={false}>
        <motion.div
          key={active}
          className={s.bgLayer}
          style={{ background: `radial-gradient(120% 75% at 50% 35%, ${p.glow}, transparent 72%), ${p.bg}` }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 1.6 } }}
          transition={{ duration: 1.5, ease: 'easeInOut' }}
        />
      </AnimatePresence>
    </div>
  )
}
