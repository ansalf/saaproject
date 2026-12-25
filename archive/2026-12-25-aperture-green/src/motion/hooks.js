import { useSyncExternalStore } from 'react'
import { useMotionValue, useReducedMotion, useScroll } from 'framer-motion'

const wideQuery = '(min-width: 64rem)'

export function useIsWide() {
  return useSyncExternalStore(
    (notify) => {
      const mq = window.matchMedia(wideQuery)
      mq.addEventListener('change', notify)
      return () => mq.removeEventListener('change', notify)
    },
    () => window.matchMedia(wideQuery).matches,
    () => true
  )
}

/**
 * Scroll progress of `target`, pinned to its end state under reduced motion.
 * MotionConfig covers animations but not scroll-linked values, so this does.
 */
export function useSectionProgress(target, offset) {
  const reduced = useReducedMotion()
  const done = useMotionValue(1)
  const { scrollYProgress } = useScroll({ target, offset })
  return reduced ? done : scrollYProgress
}
