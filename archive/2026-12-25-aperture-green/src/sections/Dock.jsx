import { useEffect, useState } from 'react'
import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { navLinks } from '../data/site'
import { glide, snap } from '../motion/presets'

function useActiveSection() {
  const [active, setActive] = useState(navLinks[0].id)
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])
  return active
}

/** Bottom dock: in thumb reach on phones, so no hamburger. Shrinks while reading down. */
export default function Dock() {
  const active = useActiveSection()
  const [compact, setCompact] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (y) => {
    const delta = y - (scrollY.getPrevious() ?? 0)
    if (Math.abs(delta) > 4) setCompact(delta > 0 && y > 200)
  })

  return (
    <header className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center px-2 sm:bottom-5">
      <motion.nav
        aria-label="Main"
        initial={{ y: 90 }}
        animate={{ y: 0, scale: compact ? 0.86 : 1 }}
        whileHover={{ scale: 1 }}
        onFocus={() => setCompact(false)}
        transition={glide}
        className="pointer-events-auto flex origin-bottom rounded-2xl bg-ink p-1.5 text-paper shadow-lg ring-1 shadow-ink/25 ring-paper/30"
      >
        {navLinks.map((link) => {
          const isActive = active === link.id
          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={isActive ? 'true' : undefined}
              className="relative grid min-h-11 place-items-center rounded-xl px-2.5 text-meta font-medium sm:px-4"
            >
              {isActive && (
                <motion.span layoutId="dock-active" transition={snap} className="absolute inset-0 rounded-xl bg-paper" />
              )}
              <span className={`relative transition-colors duration-200 ${isActive ? 'text-ink' : ''}`}>
                {link.label}
              </span>
            </a>
          )
        })}
      </motion.nav>
    </header>
  )
}
