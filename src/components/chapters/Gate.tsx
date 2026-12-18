import { motion } from 'motion/react'
import { historia } from '../../content/historia.es'
import s from './Gate.module.css'

const t = historia.portada

export function Gate({ onStart }: { onStart: () => void }) {
  return (
    <motion.div
      className={s.gate}
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 1.4, ease: [0.22, 1, 0.36, 1] } }}
    >
      <div className={s.glow} aria-hidden />
      <motion.p className={s.frase} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 1.4 }}>
        {t.frase}
      </motion.p>
      <motion.h1 className={s.nombre} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 1.8 }}>
        {t.nombre}
      </motion.h1>
      <motion.button
        type="button"
        className={s.boton}
        onClick={onStart}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.4, duration: 1.2 }}
        autoFocus
      >
        <span className={s.pulse} aria-hidden />
        {t.boton}
      </motion.button>
      <motion.p className={s.pista} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.2, duration: 1.2 }}>
        {t.pista}
      </motion.p>
    </motion.div>
  )
}
