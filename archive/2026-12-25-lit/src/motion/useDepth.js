import { useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

/*
 * MotionConfig's reduced motion stops animations, but not values linked to scroll or pointer.
 * These hooks do: under reduced motion they stay at rest.
 */

/** Scroll-linked value for one element, from `range[0]` to `range[1]` as it passes. */
export function useParallax(ref, range, offset = ['start end', 'end start'], rest = 0) {
  const reduced = useReducedMotion()
  const still = useMotionValue(rest)
  const { scrollYProgress } = useScroll({ target: ref, offset })
  const value = useTransform(scrollYProgress, [0, 1], range)
  return reduced ? still : value
}

/** Pointer position over an element as two smoothed values from -1 to 1. Mouse only. */
export function usePointer() {
  const reduced = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const soft = { stiffness: 60, damping: 18 }
  return {
    x: useSpring(x, soft),
    y: useSpring(y, soft),
    onPointerMove: (event) => {
      if (reduced || event.pointerType !== 'mouse') return
      const box = event.currentTarget.getBoundingClientRect()
      x.set(((event.clientX - box.left) / box.width) * 2 - 1)
      y.set(((event.clientY - box.top) / box.height) * 2 - 1)
    },
    onPointerLeave: () => {
      x.set(0)
      y.set(0)
    },
  }
}
