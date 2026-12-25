import { motion, useScroll } from 'framer-motion'
import { navLinks } from '../data/site'
import { useActiveSection } from '../motion/hooks'
import { snap } from '../motion/presets'

const ids = navLinks.map((link) => link.id)

/** Fixed rail: left edge on desktop, bottom edge on phones. Its edge fills with page progress. */
export default function NavRail() {
  const active = useActiveSection(ids)
  const { scrollYProgress } = useScroll()

  return (
    <header className="fixed inset-x-0 bottom-0 z-50 h-13 border-t border-steel bg-obsidian lg:inset-y-0 lg:right-auto lg:h-auto lg:w-16 lg:border-t-0 lg:border-r">
      <nav aria-label="Main" className="flex h-full divide-x divide-steel lg:flex-col lg:divide-x-0 lg:divide-y">
        {navLinks.map((link) => {
          const isActive = active === link.id
          return (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={isActive ? 'true' : undefined}
              className="relative grid min-w-0 flex-auto place-items-center text-[0.625rem] font-bold uppercase -outline-offset-4 hover:bg-plate focus-visible:outline-bone lg:flex-1 lg:text-meta"
            >
              {isActive && <motion.span layoutId="rail-active" transition={snap} className="absolute inset-0 bg-signal" />}
              <span
                className={`relative transition-colors duration-100 lg:rotate-180 lg:[writing-mode:vertical-rl] ${isActive ? 'text-obsidian' : ''}`}
              >
                {link.label}
              </span>
            </a>
          )
        })}
      </nav>
      <motion.span
        aria-hidden="true"
        style={{ scaleY: scrollYProgress }}
        className="absolute inset-y-0 -right-[3px] hidden w-[3px] origin-top bg-signal lg:block"
      />
    </header>
  )
}
