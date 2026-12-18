import { motion, type Variants } from 'motion/react'
import { historia } from '../../content/historia.es'
import { photosFor } from '../../lib/photos'
import { Chapter } from '../base/Chapter'
import { Photo } from '../base/Photo'
import c from './chapters.module.css'

const t = historia.prueba

const words: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.24, delayChildren: 0.6 } },
}
const word: Variants = {
  hidden: { opacity: 0, y: 8 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.9, ease: 'easeOut' } },
}

export function PruebaDeDios() {
  const [foto] = photosFor('prueba')
  return (
    <Chapter id="prueba" className={c.pruebaChapter}>
      <div className={c.prueba}>
        <motion.div
          className={c.arch}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <Photo photo={foto} index={3} sizes="(min-width: 1024px) 380px, 70vw" />
        </motion.div>
        <motion.p className={c.pruebaText} variants={words} initial="hidden" whileInView="shown" viewport={{ once: true, amount: 0.8 }} aria-label={t.frase}>
          {t.frase.split(' ').map((w, i) => (
            <motion.span key={i} variants={word} aria-hidden>
              {w}{' '}
            </motion.span>
          ))}
        </motion.p>
      </div>
    </Chapter>
  )
}
