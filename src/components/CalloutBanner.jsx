import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ArrowRight } from 'lucide-react'

export default function CalloutBanner() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <section ref={ref} className="w-full bg-canvas-cream px-6 md:px-12 lg:px-20 py-8">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.98 }}
        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="w-full bg-safety-orange rounded-full p-3 pr-4 md:pr-5 flex flex-col md:flex-row items-center justify-between gap-4 transition-transform hover:scale-[1.005]"
      >
        <div className="pl-6 md:pl-10 text-center md:text-left">
          <span className="font-display text-[clamp(14px,2.5vw,20px)] uppercase tracking-tight text-stark-white leading-snug">
            READY WHEN YOU ARE. REACH OUT AND SEE WHAT HAPPENS WHEN THE RIGHT MINDS CONNECT.
          </span>
        </div>

        <a
          href="#contact"
          className="group shrink-0 flex items-center gap-3 bg-electric-blue hover:bg-pitch-black transition-colors rounded-full px-8 py-4 text-stark-white"
        >
          <span className="text-[11px] font-mono font-bold tracking-widest uppercase">INITIATE CALL</span>
          <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
        </a>
      </motion.div>
    </section>
  )
}
