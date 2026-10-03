import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function CustomCursor() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [trailing, setTrailing] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    // Only show custom cursor on non-touch devices
    if ('ontouchstart' in window) return

    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      setVisible(true)
    }

    const onEnter = (e) => {
      if (e.target.matches('a, button, [role="button"], input, textarea, select')) {
        setIsHovering(true)
      }
    }
    const onLeave = () => setIsHovering(false)

    window.addEventListener('mousemove', move)
    document.addEventListener('mouseover', onEnter)
    document.addEventListener('mouseout', onLeave)

    return () => {
      window.removeEventListener('mousemove', move)
      document.removeEventListener('mouseover', onEnter)
      document.removeEventListener('mouseout', onLeave)
    }
  }, [])

  // Trailing dot lags behind
  useEffect(() => {
    const interval = setInterval(() => {
      setTrailing((prev) => ({
        x: prev.x + (pos.x - prev.x) * 0.12,
        y: prev.y + (pos.y - prev.y) * 0.12,
      }))
    }, 16)
    return () => clearInterval(interval)
  }, [pos])

  if (!visible) return null

  return (
    <>
      {/* Main cursor dot */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference"
        animate={{ x: pos.x - 6, y: pos.y - 6, scale: isHovering ? 2 : 1 }}
        transition={{ type: 'spring', stiffness: 800, damping: 40 }}
      >
        <div className="w-3 h-3 rounded-full bg-stark-white" />
      </motion.div>

      {/* Trailing ring */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
        style={{ x: trailing.x - 20, y: trailing.y - 20 }}
      >
        <div
          className={`w-10 h-10 rounded-full border-2 transition-all duration-200 ${
            isHovering ? 'border-safety-orange scale-150' : 'border-safety-orange/40'
          }`}
        />
      </motion.div>
    </>
  )
}
