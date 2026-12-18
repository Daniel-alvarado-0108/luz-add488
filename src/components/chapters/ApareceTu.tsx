import { motion } from 'motion/react'
import { historia } from '../../content/historia.es'
import { photosFor } from '../../lib/photos'
import { rich } from '../../lib/rich'
import { Chapter } from '../base/Chapter'
import { Polaroid } from '../base/Polaroid'
import { ChapterHeader, Screens } from '../base/Reveal'
import c from './chapters.module.css'

const t = historia.apareces

export function ApareceTu() {
  const [foto] = photosFor('apareces')
  return (
    <Chapter id="apareces">
      <ChapterHeader kicker={t.kicker} title={t.titulo} />
      <Screens items={t.antes} short />

      <div className={c.bloomWrap}>
        <motion.div
          className={c.bloom}
          aria-hidden
          initial={{ scale: 0.2, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.p
          className={c.destacado}
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.8 }}
          transition={{ duration: 1.4, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {rich(t.destacado)}
        </motion.p>
      </div>

      <motion.div
        className={c.singlePolaroid}
        initial={{ opacity: 0, y: 40, rotate: -6 }}
        whileInView={{ opacity: 1, y: 0, rotate: -3 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <Polaroid photo={foto} sizes="(min-width: 1024px) 420px, 78vw" />
      </motion.div>

      <Screens items={t.despues} short />
      <p className={c.hint}>{historia.ui.mantenPresionado}</p>
    </Chapter>
  )
}
