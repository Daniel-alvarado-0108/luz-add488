import { useEffect, useState } from 'react'
import { config } from '../../content/config'
import { historia } from '../../content/historia.es'
import { Chapter } from '../base/Chapter'
import { ChapterHeader } from '../base/Reveal'
import c from './chapters.module.css'

const t = historia.contador

/** Meses completos + resto en días/horas/minutos/segundos desde `start`. */
function since(start: Date, now: Date) {
  if (now < start) return { meses: 0, dias: 0, horas: 0, minutos: 0, segundos: 0 }
  let months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth())
  const anchor = new Date(start)
  anchor.setMonth(start.getMonth() + months)
  if (anchor > now) {
    months -= 1
    anchor.setTime(start.getTime())
    anchor.setMonth(start.getMonth() + months)
  }
  let rest = Math.floor((now.getTime() - anchor.getTime()) / 1000)
  const dias = Math.floor(rest / 86400)
  rest -= dias * 86400
  const horas = Math.floor(rest / 3600)
  rest -= horas * 3600
  const minutos = Math.floor(rest / 60)
  return { meses: months, dias, horas, minutos, segundos: rest - minutos * 60 }
}

const start = new Date(config.startDate)

export function Contador() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(id)
  }, [])
  const d = since(start, now)
  const big = (['meses', 'dias'] as const).map((k) => ({ k, v: d[k] }))
  const small = (['horas', 'minutos', 'segundos'] as const).map((k) => ({ k, v: d[k] }))
  const label = (k: keyof typeof t.unidades, v: number) => t.unidades[k][v === 1 ? 0 : 1]

  return (
    <Chapter id="contador" className={c.counterChapter}>
      <ChapterHeader kicker={t.kicker} title={t.titulo} compact />
      <div className={c.counter} role="timer" aria-live="off">
        <div className={c.counterBig}>
          {big.map(({ k, v }) => (
            <div key={k} className={c.unit}>
              <span className={c.num}>{v}</span>
              <span className={c.unitLabel}>{label(k, v)}</span>
            </div>
          ))}
        </div>
        <div className={c.counterSmall}>
          {small.map(({ k, v }) => (
            <div key={k} className={c.unit}>
              <span className={c.numSmall}>{String(v).padStart(2, '0')}</span>
              <span className={c.unitLabel}>{label(k, v)}</span>
            </div>
          ))}
        </div>
      </div>
    </Chapter>
  )
}
