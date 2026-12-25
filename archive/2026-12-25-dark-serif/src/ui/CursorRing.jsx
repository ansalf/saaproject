import { useEffect, useRef } from 'react'

/**
 * Trailing ring that follows the native cursor. It writes transforms straight to
 * the node (no React renders) and stops its frame loop when the pointer rests.
 */
export default function CursorRing() {
  const ref = useRef(null)

  useEffect(() => {
    const allowed = matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)')
    if (!allowed.matches) return

    const ring = ref.current
    let frame = 0
    let x, y, tx, ty

    const tick = () => {
      x += (tx - x) * 0.2
      y += (ty - y) * 0.2
      ring.style.transform = `translate3d(${x - 18}px, ${y - 18}px, 0)`
      frame = Math.abs(tx - x) + Math.abs(ty - y) > 0.2 ? requestAnimationFrame(tick) : 0
    }
    const move = (e) => {
      if (x === undefined) [x, y] = [e.clientX, e.clientY]
      ;[tx, ty] = [e.clientX, e.clientY]
      ring.style.opacity = 1
      ring.toggleAttribute('data-active', Boolean(e.target.closest?.('a, button')))
      if (!frame) frame = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', move, { passive: true })
    return () => {
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
    }
  }, [])

  return <div ref={ref} aria-hidden="true" className="cursor-ring" />
}
