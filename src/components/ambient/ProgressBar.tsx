import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react'
import { useState } from 'react'
import { historia } from '../../content/historia.es'
import { useActiveChapter } from '../../hooks/useActiveChapter'
import { palettes } from '../../theme/chapters'
import s from './ambient.module.css'

export function ProgressBar() {
  const { scrollY, scrollYProgress } = useScroll()
  const [showTop, setShowTop] = useState(false)
  const { active } = useActiveChapter()
  const fg = palettes[active].fg

  useMotionValueEvent(scrollY, 'change', (y) => setShowTop(y > window.innerHeight * 2))

  return (
    <>
      <motion.div className={s.progress} style={{ scaleX: scrollYProgress, backgroundColor: fg }} aria-hidden />
      <AnimatePresence>
        {showTop && (
          <motion.button
            type="button"
            className={s.toTop}
            style={{ color: fg }}
            aria-label={historia.ui.volverInicio}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.4 }}
            data-no-hearts
          >
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden>
              <path d="M12 19V5M5.5 11.5 12 5l6.5 6.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  )
}
