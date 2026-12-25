import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Star } from 'lucide-react'
import { about } from '../data/showcase'
import { CV_URL } from '../data/site'
import { inViewOnce, reveal, rise, stagger } from '../motion/presets.ts'
import { useParallax } from '../motion/useDepth'
import { Label, ScrollWords } from '../ui/Bits'

export default function About({ onMore }) {
  const ref = useRef(null)
  const nameY = useParallax(ref, [70, -70])

  return (
    <section ref={ref} id="about" aria-label="About me" className="n-bleed">
      <div className="n-panel rounded-t-none bg-linear-to-b from-transparent to-white/7 pb-10 text-center lg:pb-20">
        <div aria-hidden="true" className="n-dots absolute inset-x-0 bottom-0 -z-1 h-1/2 mask-[radial-gradient(50%_90%_at_50%_100%,#000,transparent)]" />
        <Label icon={Star}>About me</Label>

        <div className="relative px-5 pt-16 lg:pt-28">
          <motion.p
            aria-hidden="true"
            style={{ y: nameY }}
            className="n-serif absolute inset-x-0 top-0 -z-1 text-[clamp(7rem,17vw,17rem)] leading-none text-white/18 blur-[6px]"
          >
            Anissa
          </motion.p>
          <ScrollWords text={about.statement} className="mx-auto max-w-2xl text-xl leading-snug font-medium text-balance lg:text-[1.75rem]" />
          <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={inViewOnce}>
            <p className="mt-6 text-muted">{about.background}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="btn btn-accent">
                Résumé (PDF) <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <button type="button" onClick={onMore} className="btn">Certificates</button>
            </div>
          </motion.div>
        </div>

        <motion.dl
          variants={stagger(0.12)}
          initial="hidden"
          whileInView="show"
          viewport={inViewOnce}
          className="mt-16 grid gap-x-[8vw] gap-y-10 px-5 text-left sm:grid-cols-3 lg:mt-28 lg:px-12"
        >
          {about.stats.map((stat) => (
            <div key={stat.label}>
              <dt className="border-b border-line pb-4 text-muted">{stat.label}</dt>
              <dd className="mt-4 overflow-hidden text-[clamp(4.5rem,8.9vw,9rem)] leading-none font-medium tracking-[-0.04em] lg:mt-14">
                <motion.span variants={rise} className="n-fade n-fade-down m-0! block p-0!">{stat.value}</motion.span>
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  )
}
