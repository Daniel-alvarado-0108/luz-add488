import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import s from './ambient.module.css'

interface Heart {
  id: number
  x: number
  y: number
  dx: number
  rot: number
  scale: number
  kind: 'heart' | 'light'
}

const HOLD_MS = 420
const MOVE_TOLERANCE = 12

/** Mantener presionado (dedo o clic sostenido) hace brotar corazones y luces suaves. */
export function HoldHearts() {
  const [hearts, setHearts] = useState<Heart[]>([])
  const nextId = useRef(0)

  useEffect(() => {
    let holdTimer = 0
    let spawnTimer = 0
    let holding = false
    let start = { x: 0, y: 0 }
    let pos = { x: 0, y: 0 }

    const spawn = () => {
      const id = nextId.current++
      const heart: Heart = {
        id,
        x: pos.x,
        y: pos.y,
        dx: (Math.random() - 0.5) * 120,
        rot: (Math.random() - 0.5) * 50,
        scale: 0.6 + Math.random() * 0.7,
        kind: Math.random() < 0.7 ? 'heart' : 'light',
      }
      setHearts((h) => [...h.slice(-36), heart])
      window.setTimeout(() => setHearts((h) => h.filter((x) => x.id !== id)), 2400)
    }

    const stop = () => {
      window.clearTimeout(holdTimer)
      window.clearInterval(spawnTimer)
      holding = false
    }

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return
      const t = e.target as HTMLElement
      if (t.closest('button, a, input, [data-no-hearts]')) return
      start = pos = { x: e.clientX, y: e.clientY }
      holdTimer = window.setTimeout(() => {
        holding = true
        spawn()
        spawnTimer = window.setInterval(spawn, 130)
      }, HOLD_MS)
    }

    const onMove = (e: PointerEvent) => {
      pos = { x: e.clientX, y: e.clientY }
      if (!holding && Math.hypot(pos.x - start.x, pos.y - start.y) > MOVE_TOLERANCE) window.clearTimeout(holdTimer)
    }

    const onContext = (e: Event) => {
      if (holding) e.preventDefault()
    }

    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerup', stop)
    window.addEventListener('pointercancel', stop)
    window.addEventListener('contextmenu', onContext)
    window.addEventListener('blur', stop)
    return () => {
      stop()
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', stop)
      window.removeEventListener('pointercancel', stop)
      window.removeEventListener('contextmenu', onContext)
      window.removeEventListener('blur', stop)
    }
  }, [])

  return (
    <div className={s.hearts} aria-hidden>
      <AnimatePresence>
        {hearts.map((h) => (
          <motion.span
            key={h.id}
            className={h.kind === 'heart' ? s.heart : s.light}
            style={{ left: h.x, top: h.y }}
            initial={{ opacity: 0, x: '-50%', y: '-50%', scale: 0.3, rotate: 0 }}
            animate={{ opacity: [0, 1, 0], x: `calc(-50% + ${h.dx}px)`, y: 'calc(-50% - 170px)', scale: h.scale, rotate: h.rot }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2.2, ease: 'easeOut', opacity: { duration: 2.2, times: [0, 0.2, 1] } }}
          >
            {h.kind === 'heart' ? '♥' : ''}
          </motion.span>
        ))}
      </AnimatePresence>
    </div>
  )
}
