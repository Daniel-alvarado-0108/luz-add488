import { useEffect, useRef } from 'react'
import { useActiveChapter } from '../../hooks/useActiveChapter'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'
import { palettes } from '../../theme/chapters'
import s from './ambient.module.css'

interface Fly {
  x: number
  y: number
  r: number
  vx: number
  vy: number
  phase: number
  speed: number
}

/** Luciérnagas muy sutiles. Su color se calienta con cada capítulo. */
export function Fireflies() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const reduced = usePrefersReducedMotion()
  const { active } = useActiveChapter()
  const target = useRef(palettes[active].firefly)

  useEffect(() => {
    target.current = palettes[active].firefly
  }, [active])

  useEffect(() => {
    if (reduced) return
    const canvas = canvasRef.current!
    const ctx = canvas.getContext('2d')!
    const color = [...target.current] as [number, number, number]
    let flies: Fly[] = []
    let w = 0
    let h = 0
    let raf = 0
    let last = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.max(12, Math.min(30, Math.round((w * h) / 45000)))
      flies = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.8 + Math.random() * 1.6,
        vx: (Math.random() - 0.5) * 0.12,
        vy: -0.04 - Math.random() * 0.1,
        phase: Math.random() * Math.PI * 2,
        speed: 0.4 + Math.random() * 0.8,
      }))
    }

    const frame = (now: number) => {
      const dt = Math.min(64, now - last)
      last = now
      for (let i = 0; i < 3; i++) color[i] += (target.current[i] - color[i]) * 0.02
      const [r, g, b] = color.map(Math.round)
      ctx.clearRect(0, 0, w, h)
      for (const f of flies) {
        f.phase += 0.0012 * dt * f.speed
        f.x += (f.vx + Math.sin(f.phase) * 0.06) * dt * 0.06
        f.y += f.vy * dt * 0.06
        if (f.y < -10) f.y = h + 10
        if (f.x < -10) f.x = w + 10
        if (f.x > w + 10) f.x = -10
        const a = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(f.phase * 2.3))
        ctx.fillStyle = `rgba(${r},${g},${b},${a * 0.18})`
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r * 5, 0, Math.PI * 2)
        ctx.fill()
        ctx.fillStyle = `rgba(${r},${g},${b},${a})`
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fill()
      }
      raf = requestAnimationFrame(frame)
    }

    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    }

    resize()
    raf = requestAnimationFrame(frame)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [reduced])

  if (reduced) return null
  return <canvas ref={canvasRef} className={s.fireflies} aria-hidden />
}
