import { motion, type PanInfo } from 'motion/react'
import { useState } from 'react'
import { historia } from '../../content/historia.es'
import type { PhotoEntry } from '../../lib/photos'
import { Polaroid } from '../base/Polaroid'
import c from './chapters.module.css'

const tilts = [-3, 4, -5, 2, -2, 5, -4, 3, -6, 1]
const VISIBLE = 4

/** Pila de polaroids: desliza la de arriba (o usa las flechas) y se va al fondo. */
export function PolaroidDeck({ photos, hint }: { photos: (PhotoEntry | null)[]; hint: string }) {
  const [order, setOrder] = useState(() => photos.map((_, i) => i))
  const [leaving, setLeaving] = useState<0 | 1 | -1>(0)
  const [seen, setSeen] = useState(1)

  const go = (dir: 1 | -1) => {
    if (leaving) return
    if (dir === 1) setLeaving(1)
    else {
      setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)])
      setSeen((n) => (n === 1 ? photos.length : n - 1))
    }
  }

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 90 || Math.abs(info.velocity.x) > 500) setLeaving(info.offset.x > 0 ? 1 : -1)
  }

  const finishLeave = () => {
    if (!leaving) return
    setOrder((o) => [...o.slice(1), o[0]])
    setSeen((n) => (n % photos.length) + 1)
    setLeaving(0)
  }

  return (
    <div className={c.deckWrap}>
      <div className={c.deck} data-no-hearts>
        {order
          .map((photoIndex, depth) => ({ photoIndex, depth }))
          .reverse()
          .map(({ photoIndex, depth }) => {
            const top = depth === 0
            const hidden = depth >= VISIBLE
            return (
              <motion.div
                key={photoIndex}
                className={c.deckCard}
                style={{ zIndex: photos.length - depth }}
                drag={top && !leaving ? 'x' : false}
                dragSnapToOrigin
                dragElastic={0.6}
                onDragEnd={top ? onDragEnd : undefined}
                animate={
                  top && leaving
                    ? { x: leaving * 520, rotate: leaving * 18, opacity: 0 }
                    : { x: 0, y: depth * 10, scale: 1 - depth * 0.04, rotate: tilts[photoIndex % tilts.length], opacity: hidden ? 0 : 1 }
                }
                transition={{ type: 'spring', stiffness: 260, damping: 30 }}
                onAnimationComplete={top && leaving ? finishLeave : undefined}
                whileTap={top ? { scale: 1.02 } : undefined}
              >
                <Polaroid photo={photos[photoIndex]} index={photoIndex} sizes="(min-width: 640px) 420px, 78vw" />
              </motion.div>
            )
          })}
      </div>

      <div className={c.deckControls}>
        <button type="button" className={c.roundBtn} onClick={() => go(-1)} aria-label={historia.ui.anterior}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
            <path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className={c.deckCount}>
          {seen} / {photos.length}
          <small>{hint}</small>
        </span>
        <button type="button" className={c.roundBtn} onClick={() => go(1)} aria-label={historia.ui.siguiente}>
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
            <path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </div>
  )
}
