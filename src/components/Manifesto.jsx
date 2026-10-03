import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'

const pillars = [
  {
    id: '001',
    label: 'WEB DEVELOPMENT',
    desc: 'Building responsive, high-performance web applications using React, Laravel, WordPress, and Webflow to deliver seamless user experiences.',
  },
  {
    id: '002',
    label: 'SYSTEM ANALYSIS',
    desc: 'Designing structured databases, mapping system processes with flowcharts and UML, and translating business requirements into technical architectures.',
  },
  {
    id: '003',
    label: 'PROJECT MANAGEMENT',
    desc: 'Coordinating IT projects, documenting requirements, tracking user behavior, and communicating with stakeholders to ensure timely delivery.',
  },
]

export default function Manifesto() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  const words = 'BRIDGING WEB DEVELOPMENT, SYSTEM ANALYSIS, AND PROJECT MANAGEMENT TO DELIVER ROBUST IT SOLUTIONS.'.split(' ')

  return (
    <section
      ref={ref}
      id="manifesto"
      className="relative w-full bg-electric-blue text-stark-white py-24 lg:py-36 px-6 md:px-12 lg:px-20 overflow-hidden"
    >
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="flex items-center gap-3 mb-12"
      >
        <span className="w-3 h-3 rounded-full bg-safety-orange inline-block" />
        <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-stark-white/80">
          [01 // MANIFESTO]
        </span>
      </motion.div>

      {/* Animated word-by-word headline */}
      <div className="max-w-7xl mb-16">
        <h2 className="font-display text-[clamp(32px,5.5vw,76px)] leading-[1.0] uppercase tracking-tight text-stark-white">
          {words.map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.05 + i * 0.03, ease: [0.22, 1, 0.36, 1] }}
              className="inline-block mr-[0.25em]"
            >
              {word}
            </motion.span>
          ))}
        </h2>
      </div>

      {/* Three-pillar grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-stark-white/20">
        {pillars.map((p, i) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
            className="space-y-3"
          >
            <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-safety-orange/80">
              // {p.id}: {p.label}
            </span>
            <p className="text-[13px] leading-relaxed text-stark-white/80 font-sans">
              {p.desc}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Big decorative "01" */}
      <div className="absolute right-10 top-1/2 -translate-y-1/2 pointer-events-none select-none opacity-[0.05]">
        <span className="font-display text-[400px] leading-none text-stark-white">01</span>
      </div>
    </section>
  )
}
