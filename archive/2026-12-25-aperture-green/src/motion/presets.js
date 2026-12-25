/**
 * One motion language for the whole page. Both springs are critically damped
 * (damping ≈ 2·√(stiffness·mass)), so things arrive without overshooting.
 */
export const glide = { type: 'spring', stiffness: 170, damping: 26, mass: 1 } // surfaces, layout, entrances
export const snap = { type: 'spring', stiffness: 420, damping: 37, mass: 0.8 } // indicators, presses
export const fade = { duration: 0.2, ease: 'easeOut' }

export const inViewOnce = { once: true, amount: 'some', margin: '0px 0px -12% 0px' }

export const stagger = (each = 0.07, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: each, delayChildren: delay } },
})

/** Text line rising out of a mask. The parent needs overflow-hidden. */
export const lineRise = {
  hidden: { y: '105%' },
  show: { y: '0%', transition: glide },
}

export const settle = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { ...glide, opacity: fade } },
}

/** Content swap that wipes along the direction of travel. `custom` = 1 | -1. */
export const wipe = {
  enter: (dir) => ({ opacity: 0, x: dir * 24, clipPath: dir > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' }),
  center: { opacity: 1, x: 0, clipPath: 'inset(0% 0% 0% 0%)', transition: glide },
  exit: (dir) => ({
    opacity: 0,
    x: dir * -24,
    clipPath: dir > 0 ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)',
    transition: { duration: 0.16, ease: 'easeIn' },
  }),
}
