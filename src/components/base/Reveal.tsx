import { motion, type Variants } from 'motion/react'
import type { ReactNode } from 'react'
import type { Pantalla } from '../../content/historia.es'
import { rich } from '../../lib/rich'
import s from './story.module.css'

const container: Variants = {
  hidden: {},
  shown: { transition: { staggerChildren: 0.4, delayChildren: 0.05 } },
}

export const lineVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] } },
}

/** Revela sus hijos (motion.*) uno a uno al entrar en pantalla. */
export function Reveal({ children, className, amount = 0.5 }: { children: ReactNode; className?: string; amount?: number }) {
  return (
    <motion.div className={className} variants={container} initial="hidden" whileInView="shown" viewport={{ once: true, amount }}>
      {children}
    </motion.div>
  )
}

export function ChapterHeader({ kicker, title, compact }: { kicker?: string; title: string; compact?: boolean }) {
  return (
    <Reveal className={`${s.header} ${compact ? s.headerCompact : ''}`} amount={0.6}>
      {kicker && (
        <motion.p className={s.kicker} variants={lineVariants}>
          {kicker}
        </motion.p>
      )}
      <motion.h2 className={s.title} variants={lineVariants}>
        {rich(title)}
      </motion.h2>
      <motion.span className={s.rule} variants={lineVariants} aria-hidden />
    </Reveal>
  )
}

export function Screen({ lines, short }: { lines: Pantalla; short?: boolean }) {
  return (
    <div className={`${s.screen} ${short ? s.screenShort : ''}`}>
      <Reveal className={s.lines} amount={0.45}>
        {lines.map((l, i) => (
          <motion.p key={i} variants={lineVariants}>
            {rich(l)}
          </motion.p>
        ))}
      </Reveal>
    </div>
  )
}

export function Screens({ items, short }: { items: Pantalla[]; short?: boolean }) {
  return (
    <>
      {items.map((lines, i) => (
        <Screen key={i} lines={lines} short={short} />
      ))}
    </>
  )
}
