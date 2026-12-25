import { useRef } from 'react'
import { motion, useTransform } from 'framer-motion'
import { stats } from '../data/site'
import { useIsWide, useSectionProgress } from '../motion/hooks'
import { inViewOnce, settle } from '../motion/presets'

/** Four facts start as one pile and are dealt across the table as you scroll. */
export default function AboutDeal() {
  const ref = useRef(null)
  const columns = useIsWide() ? 4 : 2
  const progress = useSectionProgress(ref, ['start 0.95', 'start 0.45'])

  return (
    <section id="about" aria-labelledby="about-title" className="overflow-x-clip bg-paper py-20 lg:py-28">
      <div className="wrap">
        <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <h2 id="about-title" className="text-section">From diagram to working website</h2>
          <motion.p
            variants={settle}
            initial="hidden"
            whileInView="show"
            viewport={inViewOnce}
            className="max-w-lg text-lg leading-relaxed"
          >
            Informatics Engineering graduate working across frontend craft, Webflow CMS automation and
            relational system architecture.
          </motion.p>
        </div>

        <dl ref={ref} className="mt-14 grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
          {stats.map((stat, i) => (
            <FactCard key={stat.label} stat={stat} index={i} columns={columns} progress={progress} />
          ))}
        </dl>
      </div>
    </section>
  )
}

function FactCard({ stat, index, columns, progress }) {
  const column = index % columns
  const row = Math.floor(index / columns)
  const x = useTransform(progress, (p) => `${(1 - p) * column * -100}%`)
  const y = useTransform(progress, (p) => `${(1 - p) * row * -100}%`)
  const rotate = useTransform(progress, (p) => (1 - p) * (index * 5 - 6))

  return (
    <motion.div
      style={{ x, y, rotate, zIndex: stats.length - index }}
      data-tone={stat.tone}
      className={`relative flex h-44 flex-col-reverse justify-between rounded-[20px] p-4 lg:h-64 lg:p-6 ${
        stat.tone ? 'bg-(--tone)' : index === 0 ? 'bg-ink text-paper' : 'bg-ground'
      }`}
    >
      <dt className="font-medium lg:text-lg">{stat.label}</dt>
      <dd className="font-display text-[clamp(1.9rem,4.4vw,4rem)] leading-none">{stat.value}</dd>
    </motion.div>
  )
}
