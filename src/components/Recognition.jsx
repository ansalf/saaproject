import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const clients = ['WEB DEVELOPMENT', 'PROJECT MANAGEMENT', 'SYSTEM ANALYSIS', 'DATABASE DESIGN', 'UI/UX DESIGN', 'WEBFLOW']

// Scalloped starburst badge
const StarburstBadge = () => (
  <div className="relative w-44 h-44 md:w-56 md:h-56 flex items-center justify-center group cursor-pointer">
    <svg
      className="w-full h-full text-electric-blue transition-transform duration-1000 group-hover:rotate-180"
      fill="currentColor"
      viewBox="0 0 100 100"
    >
      <path d="M50 0 C53 10 58 10 65 5 C69 14 74 15 82 12 C84 22 89 25 97 25 C96 35 100 40 100 50 C100 60 96 65 97 75 C89 75 84 78 82 88 C74 85 69 86 65 95 C58 90 53 90 50 100 C47 90 42 90 35 95 C31 86 26 85 18 88 C16 78 11 75 3 75 C4 65 0 60 0 50 C0 40 4 35 3 25 C11 25 16 22 18 12 C26 15 31 14 35 5 C42 10 47 10 50 0 Z" />
    </svg>
    <div className="absolute inset-0 flex flex-col items-center justify-center text-stark-white text-center select-none">
      <span className="text-[10px] font-mono tracking-widest uppercase opacity-80">THESIS DATASET</span>
      <span className="font-display text-[52px] md:text-[68px] leading-none my-0.5">138K+</span>
      <span className="text-[9px] font-mono tracking-tighter uppercase text-safety-orange font-bold">RECORDS PROCESSED</span>
    </div>
  </div>
)

// Coiled spring SVG
const CoiledSpring = () => (
  <div className="flex-1 max-w-xl h-14 md:h-20 flex items-center overflow-hidden">
    <svg className="w-full h-full text-safety-orange" fill="none" preserveAspectRatio="none" viewBox="0 0 600 80">
      <path
        d="M 0 40 C 20 5, 35 5, 50 40 C 65 75, 80 75, 95 40 C 110 5, 125 5, 140 40 C 155 75, 170 75, 185 40 C 200 5, 215 5, 230 40 C 245 75, 260 75, 275 40 C 290 5, 305 5, 320 40 C 335 75, 350 75, 365 40 C 380 5, 395 5, 410 40 C 425 75, 440 75, 455 40 C 470 5, 485 5, 500 40 C 515 75, 530 75, 545 40 C 560 5, 575 5, 600 40"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="8"
      />
    </svg>
  </div>
)

export default function Recognition() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      id="recognition"
      className="relative w-full bg-canvas-cream text-pitch-black py-24 lg:py-36 px-6 md:px-12 lg:px-20 overflow-hidden border-b border-hairline-gray"
    >
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        className="flex items-center gap-3 mb-16"
      >
        <span className="w-3 h-3 rounded-full bg-pitch-black inline-block" />
        <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-subtle-muted">
          [04 // TECH STACK & TOOLKIT]
        </span>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left: Spring headline */}
        <div className="lg:col-span-8">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="font-display text-[clamp(48px,8vw,96px)] uppercase tracking-tighter leading-none text-pitch-black"
          >
            BUILT WITH
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex items-center gap-3 my-2"
          >
            <span className="font-display text-[clamp(48px,8vw,96px)] uppercase tracking-tighter leading-none text-pitch-black">
              TECHNICAL PRECISION
            </span>
            <CoiledSpring />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="font-display text-[clamp(48px,8vw,96px)] uppercase tracking-tighter leading-none text-pitch-black"
          >
            & SYSTEM DESIGN
          </motion.h2>
        </div>

        {/* Right: Awwwards badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
          animate={isInView ? { opacity: 1, scale: 1, rotate: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.3, type: 'spring', stiffness: 100 }}
          className="lg:col-span-4 flex justify-center lg:justify-end"
        >
          <StarburstBadge />
        </motion.div>
      </div>

      {/* Client grid */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-20 pt-10 border-t border-hairline-gray grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6 items-center justify-items-center"
      >
        {clients.map((client, i) => (
          <motion.div
            key={client}
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 0.5 } : {}}
            whileHover={{ opacity: 1, scale: 1.05 }}
            transition={{ delay: 0.6 + i * 0.07 }}
            className="font-display text-lg md:text-xl uppercase text-subtle-muted tracking-tight cursor-default transition-colors hover:text-pitch-black"
          >
            {client}
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
