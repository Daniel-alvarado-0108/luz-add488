import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { historia } from '../../content/historia.es'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { rich } from '../../lib/rich'
import { Chapter } from '../base/Chapter'
import { Screens } from '../base/Reveal'
import c from './chapters.module.css'

const t = historia.gracias

function LightRain() {
  const [drops] = useState(() => makeDrops())
  return (
    <div className={c.rain} aria-hidden>
      {drops.map((d, i) => (
        <span
          key={i}
          className={d.heart ? c.rainHeart : c.rainDrop}
          style={{ left: `${d.left}%`, width: d.size, height: d.size, fontSize: d.size * 2, animationDelay: `${d.delay}s`, animationDuration: `${d.duration}s` }}
        >
          {d.heart ? '♥' : ''}
        </span>
      ))}
    </div>
  )
}

function makeDrops() {
  return Array.from({ length: 34 }, (_, i) => ({
    left: Math.random() * 100,
    size: 4 + Math.random() * 8,
    delay: Math.random() * 5,
    duration: 7 + Math.random() * 6,
    heart: i % 5 === 0,
  }))
}

export function Gracias() {
  const [revealed, setRevealed] = useState(false)
  const reduced = usePrefersReducedMotion()

  return (
    <Chapter id="gracias" className={c.graciasChapter}>
      <Screens items={t.pantallas} />

      <div className={c.final}>
        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.button
              key="btn"
              type="button"
              className={c.finalBtn}
              onClick={() => setRevealed(true)}
              exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.6 } }}
              data-no-hearts
            >
              <span className={c.finalBtnGlow} aria-hidden />
              {t.boton}
            </motion.button>
          ) : (
            <motion.div key="msg" className={c.finalMsg} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 2, ease: [0.22, 1, 0.36, 1] }}>
              <p className={c.finalText}>{rich(t.mensajeFinal)}</p>
              <motion.p className={c.firma} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 1.6 }}>
                {t.firma}
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {revealed && !reduced && <LightRain />}

      <footer className={c.footer}>
        <button type="button" className={c.backBtn} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} data-no-hearts>
          {historia.ui.volverInicio}
        </button>
        <span className={c.date}>25 · 07 · 2026</span>
      </footer>
    </Chapter>
  )
}
