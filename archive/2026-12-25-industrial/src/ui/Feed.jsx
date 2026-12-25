import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { cut, fade } from '../motion/presets'

/** Live frame: each new picture slits open from the middle, over the one before it. */
export default function Feed({ id, children }) {
  const reduced = useReducedMotion()
  // A new layer per change. Keyed by id, going A, B, A quickly would revive the old A under B.
  const [layer, setLayer] = useState({ id, turn: 0 })
  if (layer.id !== id) setLayer({ id, turn: layer.turn + 1 })

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={layer.turn}
        initial={reduced ? { opacity: 0 } : { clipPath: 'inset(50% 0% 50% 0%)' }}
        animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
        exit={{ opacity: 0.99, transition: { duration: 0.5 } }} // stays put while it is covered
        transition={reduced ? fade : cut}
        className="absolute inset-0 overflow-hidden bg-plate"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
