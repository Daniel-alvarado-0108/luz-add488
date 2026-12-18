import { motion, useMotionValue, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import { useMemo, useRef, useState } from 'react'
import { historia } from '../../content/historia.es'
import { Chapter } from '../base/Chapter'
import { ChapterHeader, Screens } from '../base/Reveal'
import { rich } from '../../lib/rich'
import c from './chapters.module.css'

const t = historia.altibajos
const W = 1000
const H = 500
const MID = H / 2
const AMP = 190

/** Línea suave que pasa por cada hito (nivel -1..1). */
function buildPath(levels: number[]) {
  const pts = [{ x: 0, y: MID }, ...levels.map((n, i) => ({ x: ((i + 1) / (levels.length + 1)) * W, y: MID - n * AMP })), { x: W, y: MID - 0.15 * AMP }]
  let d = `M ${pts[0].x} ${pts[0].y}`
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1]
    const b = pts[i]
    const mx = (a.x + b.x) / 2
    d += ` C ${mx} ${a.y}, ${mx} ${b.y}, ${b.x} ${b.y}`
  }
  return { d, pts: pts.slice(1, -1) }
}

export function Altibajos() {
  const track = useRef<HTMLDivElement>(null)
  const pathRef = useRef<SVGPathElement>(null)
  const { d, pts } = useMemo(() => buildPath(t.hitos.map((h) => h.nivel)), [])
  const { scrollYProgress } = useScroll({ target: track, offset: ['start 0.6', 'end end'] })
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1])
  const headX = useMotionValue(0)
  const headY = useMotionValue(MID)
  const [reached, setReached] = useState(0)

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const path = pathRef.current
    if (!path) return
    const len = path.getTotalLength()
    const pt = path.getPointAtLength(len * Math.min(1, Math.max(0, p)))
    headX.set(pt.x)
    headY.set(pt.y)
    setReached(pts.filter((q) => q.x <= pt.x + 1).length)
  })

  return (
    <Chapter id="altibajos">
      <ChapterHeader kicker={t.kicker} title={t.titulo} />
      <Screens items={t.intro} short />

      <div ref={track} className={c.track}>
        <div className={c.graph} aria-hidden>
          <svg viewBox={`-20 -20 ${W + 40} ${H + 40}`} className={c.graphSvg}>
            <line x1="0" x2={W} y1={MID} y2={MID} className={c.graphBase} />
            <path d={d} className={c.graphGhost} />
            <motion.path ref={pathRef} d={d} className={c.graphLine} style={{ pathLength }} />
            {pts.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r={9} className={c.graphDot} data-on={i < reached} />
            ))}
            <motion.circle cx={headX} cy={headY} r={11} className={c.graphHead} />
          </svg>
        </div>

        <ol className={c.hitos}>
          {t.hitos.map((h, i) => (
            <li key={i} className={c.hito}>
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, amount: 0.9 }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                data-up={h.nivel >= 0}
              >
                {rich(h.texto)}
              </motion.p>
            </li>
          ))}
        </ol>
      </div>

      <Screens items={t.cierre} short />
    </Chapter>
  )
}
