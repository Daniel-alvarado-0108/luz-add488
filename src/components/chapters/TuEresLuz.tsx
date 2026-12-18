import { motion } from 'motion/react'
import { historia } from '../../content/historia.es'
import { photosFor } from '../../lib/photos'
import { Chapter } from '../base/Chapter'
import { Photo } from '../base/Photo'
import { ChapterHeader, Screens } from '../base/Reveal'
import c from './chapters.module.css'

const t = historia.luz

export function TuEresLuz() {
  const [foto] = photosFor('luz')
  const half = Math.ceil(t.pantallas.length / 2)
  return (
    <Chapter id="luz">
      <div className={c.stickyBackdrop} aria-hidden>
        <div className={c.sun} />
      </div>
      <div className={c.above}>
        <ChapterHeader kicker={t.kicker} title={t.titulo} />
        <Screens items={t.pantallas.slice(0, half)} short />
        <motion.div
          className={c.fullBleed}
          initial={{ clipPath: 'inset(18% 14% 18% 14% round 24px)', opacity: 0.4 }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 0px)', opacity: 1 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <Photo photo={foto} sizes="100vw" index={1} />
        </motion.div>
        <Screens items={t.pantallas.slice(half)} short />
      </div>
    </Chapter>
  )
}
