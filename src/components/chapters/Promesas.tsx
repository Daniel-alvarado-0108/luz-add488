import { motion } from 'motion/react'
import { useState } from 'react'
import { historia, type Promesa } from '../../content/historia.es'
import { Chapter } from '../base/Chapter'
import { ChapterHeader } from '../base/Reveal'
import c from './chapters.module.css'

const t = historia.promesas

function FlipCard({ promesa, index }: { promesa: Promesa; index: number }) {
  const [flipped, setFlipped] = useState(false)
  return (
    <motion.li
      className={c.cardSlot}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.9, delay: (index % 3) * 0.12, ease: [0.22, 1, 0.36, 1] }}
    >
      <button type="button" className={c.card} onClick={() => setFlipped((f) => !f)} aria-pressed={flipped} data-no-hearts>
        <motion.span className={c.cardInner} animate={{ rotateY: flipped ? 180 : 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <span className={c.cardFront}>
            <span className={c.cardNum}>{String(index + 1).padStart(2, '0')}</span>
            <span className={c.cardTitle}>{promesa.frente}</span>
            <span className={c.cardHeart} aria-hidden>
              ♥
            </span>
          </span>
          <span className={c.cardBack}>
            <span className={c.cardText}>{promesa.reverso}</span>
          </span>
        </motion.span>
      </button>
    </motion.li>
  )
}

export function Promesas() {
  return (
    <Chapter id="promesas">
      <ChapterHeader kicker={t.kicker} title={t.titulo} />
      <p className={c.hint}>{t.pista}</p>
      <ul className={c.cards}>
        {t.tarjetas.map((p, i) => (
          <FlipCard key={i} promesa={p} index={i} />
        ))}
      </ul>
    </Chapter>
  )
}
