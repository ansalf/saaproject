import { useEffect, useLayoutEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { Link, useLocation } from 'react-router'
import { ease, easeIn } from '../motion/presets.ts'

const STORE = 'scroll-positions'
let positions // history entry -> scrollY, so Back returns to the same card
let visited = false

function loadPositions() {
  if (positions) return
  window.history.scrollRestoration = 'manual'
  positions = new Map(JSON.parse(sessionStorage.getItem(STORE) ?? '[]'))
  // The first entry of every visit has the same key: only trust it on a reload.
  if (performance.getEntriesByType('navigation')[0]?.type === 'navigate') positions.delete('default')
  window.addEventListener('pagehide', () => sessionStorage.setItem(STORE, JSON.stringify([...positions])))
}

// Before the first paint in the browser; a plain effect on the server, where it never runs.
const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/** One route: fades between pages, sets the title, and owns scroll position and #hash links. */
export default function Page({ title, skip, children }) {
  const { key, hash } = useLocation()
  const ref = useRef(null)
  const mounted = useRef(false)

  useEffect(() => {
    document.title = title
  }, [title])

  useBrowserLayoutEffect(() => {
    loadPositions()
    const arriving = !mounted.current
    mounted.current = true
    const target = hash && document.getElementById(hash.slice(1))
    if (positions.has(key)) {
      window.scrollTo({ top: positions.get(key), behavior: 'instant' })
    } else if (target) {
      target.scrollIntoView({ behavior: arriving ? 'instant' : 'auto' }) // auto follows the CSS, which respects reduced motion
      target.focus({ preventScroll: true })
    } else {
      window.scrollTo({ top: 0, behavior: arriving ? 'instant' : 'auto' })
      if (visited && arriving) ref.current.focus({ preventScroll: true })
    }
    visited = true
    const save = () => positions.set(key, window.scrollY)
    window.addEventListener('scroll', save, { passive: true })
    return () => window.removeEventListener('scroll', save)
  }, [key, hash])

  return (
    <motion.div
      ref={ref}
      tabIndex={-1}
      // Opacity only: a page that is still moving would throw off #hash targets.
      initial={visited ? { opacity: 0 } : false}
      animate={{ opacity: 1, transition: { duration: 0.6, ease } }}
      exit={{ opacity: 0, y: -24, transition: { duration: 0.25, ease: easeIn } }}
      className="outline-none"
    >
      <div className="noir">
        <Link to={{ hash: skip.hash }} className="skip-link btn btn-accent">{skip.label}</Link>
      </div>
      {children}
    </motion.div>
  )
}
