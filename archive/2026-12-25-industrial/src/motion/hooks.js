import { useEffect, useState, useSyncExternalStore } from 'react'
import { useMotionValue, useReducedMotion, useScroll } from 'framer-motion'
import { cut, fade } from './presets'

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
 * Scroll progress of `target`, pinned to `rest` under reduced motion.
 * MotionConfig covers animations but not scroll-linked values, so this does.
 */
export function useSectionProgress(target, offset, rest = 1) {
  const reduced = useReducedMotion()
  const still = useMotionValue(rest)
  const { scrollYProgress } = useScroll({ target, offset })
  return reduced ? still : scrollYProgress
}

/**
 * Razor wipes. MotionConfig's reduced motion does not cover clip-path either,
 * so every clip-path animation takes its variants from here and falls back to a fade.
 * `custom` = 1 | -1 sets the direction.
 */
export function useRazor() {
  if (useReducedMotion()) {
    return { hidden: { opacity: 0 }, show: { opacity: 1, transition: fade }, exit: { opacity: 0, transition: fade } }
  }
  const from = (dir = 1) => (dir > 0 ? 'inset(0% 100% 0% 0%)' : 'inset(0% 0% 0% 100%)')
  return {
    hidden: (dir) => ({ clipPath: from(dir) }),
    show: { clipPath: 'inset(0% 0% 0% 0%)', transition: cut },
    exit: (dir) => ({ clipPath: from(-(dir ?? 1)), transition: { ...cut, duration: 0.2 } }),
  }
}

export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [ids])
  return active
}
