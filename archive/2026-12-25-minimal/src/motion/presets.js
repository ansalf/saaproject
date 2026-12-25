/**
 * Heavy machinery: things hit their stop and stay there. Every spring is critically
 * damped (damping ≈ 2·√(stiffness·mass)), so nothing overshoots or floats.
 */
export const slam = { type: 'spring', stiffness: 300, damping: 35, mass: 1 } // big plates and blades
export const glide = { type: 'spring', stiffness: 420, damping: 41, mass: 1 } // surfaces, entrances
export const snap = { type: 'spring', stiffness: 900, damping: 54, mass: 0.8 } // indicators
export const cut = { duration: 0.42, ease: [0.8, 0, 0.1, 1] } // razor clip-path wipes
export const fade = { duration: 0.15, ease: 'linear' }

export const inViewOnce = { once: true, amount: 'some', margin: '0px 0px -12% 0px' }

export const stagger = (each = 0.05, delay = 0) => ({
  hidden: {},
  show: { transition: { staggerChildren: each, delayChildren: delay } },
})

export const settle = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { ...glide, opacity: fade } },
}

/* Used only by the earlier, unmounted heroes. */
export const lineRise = {
  hidden: { y: '105%' },
  show: { y: '0%', transition: glide },
}
export const wipe = {
  enter: { opacity: 0 },
  center: { opacity: 1, transition: fade },
  exit: { opacity: 0, transition: fade },
}
