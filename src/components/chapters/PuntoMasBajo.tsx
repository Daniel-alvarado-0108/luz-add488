import { historia } from '../../content/historia.es'
import { Chapter } from '../base/Chapter'
import { ChapterHeader, Screens } from '../base/Reveal'
import c from './chapters.module.css'

const t = historia.bajo

export function PuntoMasBajo() {
  return (
    <Chapter id="bajo">
      <div className={c.stickyBackdrop} aria-hidden>
        <div className={c.candle}>
          <span className={c.candleHalo} />
          <span className={c.candleFlame} />
          <span className={c.candleWick} />
          <span className={c.candleBody} />
        </div>
      </div>
      <div className={c.above}>
        <ChapterHeader kicker={t.kicker} title={t.titulo} />
        <Screens items={t.pantallas} />
      </div>
    </Chapter>
  )
}
