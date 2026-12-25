import type { Transition, Variants } from 'framer-motion'

/**
 * One motion language: weighty, smooth, clearly visible. Things travel a real distance and
 * settle without bouncing. Everything here is transform, opacity or clip-path.
 */
export const ease = [0.16, 1, 0.3, 1] as const // long, soft landing
export const easeIn = [0.5, 0, 0.75, 0] as const

export const glide: Transition = { type: 'spring', stiffness: 260, damping: 32 } // indicators, hovers
export const float: Transition = { type: 'spring', stiffness: 90, damping: 20 } // big surfaces
export const fade: Transition = { duration: 0.3, ease: 'easeOut' }

/** For `viewport`: reveal once, as soon as any part is on screen. */
export const inViewOnce = { once: true, amount: 'some', margin: '0px 0px -10% 0px' } as const

export const stagger = (each = 0.09, delay = 0): Variants => ({
  hidden: {},
  show: { transition: { staggerChildren: each, delayChildren: delay } },
})

/** Headline line rising out of its mask. The parent needs overflow-hidden. */
export const rise: Variants = {
  hidden: { y: '110%' },
  show: { y: '0%', transition: { duration: 1.1, ease } },
}

/** Blocks and cards. */
export const reveal: Variants = {
  hidden: { opacity: 0, y: 56 },
  show: { opacity: 1, y: 0, transition: { duration: 0.95, ease } },
}

/** Text swap, for AnimatePresence mode="wait". */
export const swap: Variants = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.16, ease: easeIn } },
}
