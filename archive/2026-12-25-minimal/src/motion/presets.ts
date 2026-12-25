import type { Transition, Variants } from 'framer-motion'

/** One calm motion language. Springs are critically damped: they arrive, they never bounce. */
export const ease = [0.22, 0.7, 0.2, 1] as const

export const glide: Transition = { type: 'spring', stiffness: 220, damping: 30, mass: 1 } // layout, indicators
export const fade: Transition = { duration: 0.25, ease: 'easeOut' }

/** For `viewport`: reveal once, as soon as any part is on screen. */
export const inViewOnce = { once: true, amount: 'some', margin: '0px 0px -8% 0px' } as const

export const reveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}

export const stagger = (each = 0.07, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: each, delayChildren: delay } },
})

/** Content swap, for AnimatePresence mode="wait": out quickly, in gently. */
export const swap: Variants = {
  hidden: { opacity: 0, scale: 0.99 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.4, ease } },
  exit: { opacity: 0, transition: { duration: 0.14, ease: 'easeIn' } },
}
