import { motion } from 'motion/react'
import { historia } from '../../content/historia.es'
import { photosFor } from '../../lib/photos'
import { Chapter } from '../base/Chapter'
import { Photo } from '../base/Photo'
import { ChapterHeader, lineVariants, Reveal } from '../base/Reveal'
import c from './chapters.module.css'

const t = historia.orgullo

/** Reparte las frases entre las fotos (retratos), en orden. */
function groups<T>(items: T[], n: number): T[][] {
  const out: T[][] = Array.from({ length: Math.max(1, n) }, () => [])
  const size = Math.ceil(items.length / out.length)
  items.forEach((it, i) => out[Math.min(out.length - 1, Math.floor(i / size))].push(it))
  return out
}

export function Orgullo() {
  const fotos = photosFor('orgullo')
  const grupos = groups(t.frases, fotos.length)
  return (
    <Chapter id="orgullo">
      <ChapterHeader kicker={t.kicker} title={t.titulo} />
      {grupos.map((frases, i) => (
        <div key={i} className={c.portraitRow} data-flip={i % 2 === 1}>
          <motion.div
            className={c.portrait}
            initial={{ opacity: 0, scale: 1.06 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <Photo photo={fotos[i] ?? null} index={i + 2} sizes="(min-width: 1024px) 45vw, 100vw" />
          </motion.div>
          <Reveal className={c.portraitText} amount={0.5}>
            {frases.map((f, j) => (
              <motion.p key={j} variants={lineVariants}>
                {f}
              </motion.p>
            ))}
          </Reveal>
        </div>
      ))}
    </Chapter>
  )
}
