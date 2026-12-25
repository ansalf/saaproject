import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ease, fade } from '../motion/presets.ts'

/** Stacks content; each change unrolls upwards over the one before it. */
export default function Layers({ id, delay = 0, children }) {
  const reduced = useReducedMotion()
  // A new layer per change. Keyed by id, going A, B, A quickly would revive the old A under B.
  const [layer, setLayer] = useState({ id, turn: 0 })
  if (layer.id !== id) setLayer({ id, turn: layer.turn + 1 })

  return (
    <AnimatePresence initial={false}>
      <motion.div
        key={layer.turn}
        // Reduced motion does not cover clip-path, so it gets a plain fade instead.
        initial={reduced ? { opacity: 0 } : { clipPath: 'inset(100% 0% 0% 0%)' }}
        animate={reduced ? { opacity: 1 } : { clipPath: 'inset(0% 0% 0% 0%)' }}
        exit={{ opacity: 0.99, transition: { duration: 1 + delay } }} // stays put while it is covered
        transition={reduced ? fade : { duration: 0.9, ease, delay }}
        className="absolute inset-0"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}
