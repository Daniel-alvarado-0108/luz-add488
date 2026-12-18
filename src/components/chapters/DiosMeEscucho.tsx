import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { historia } from '../../content/historia.es'
import { Chapter } from '../base/Chapter'
import { ChapterHeader, Screens } from '../base/Reveal'
import c from './chapters.module.css'

const t = historia.dios

export function DiosMeEscucho() {
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const glowScale = useTransform(scrollYProgress, [0, 1], [0.35, 1.25])
  const glowOpacity = useTransform(scrollYProgress, [0, 0.35, 1], [0, 0.55, 1])
  const horizon = useTransform(scrollYProgress, [0.2, 1], [0, 1])

  return (
    <Chapter id="dios">
      <div ref={ref}>
        <div className={c.stickyBackdrop} aria-hidden>
          <motion.div className={c.dawnGlow} style={{ scale: glowScale, opacity: glowOpacity }} />
          <motion.div className={c.horizon} style={{ opacity: horizon }} />
        </div>
        <div className={c.above}>
          <ChapterHeader kicker={t.kicker} title={t.titulo} />
          <Screens items={t.pantallas} />
        </div>
      </div>
    </Chapter>
  )
}
