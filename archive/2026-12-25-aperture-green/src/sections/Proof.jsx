import { useRef } from 'react'
import { motion, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { credentials } from '../data/site'
import { useSectionProgress } from '../motion/hooks'

/** Records pile up as you scroll: each card sticks, and the ones beneath sink back. */
export default function Proof() {
  const ref = useRef(null)
  const progress = useSectionProgress(ref, ['start 0.2', 'end end'])

  return (
    <section id="proof" aria-labelledby="proof-title" className="py-20 lg:py-28">
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[1fr_1.35fr]">
        <h2 id="proof-title" className="text-section lg:sticky lg:top-24 lg:self-start">
          Certified, published, registered
        </h2>
        <ul ref={ref} className="space-y-6">
          {credentials.map((item, i) => (
            <Record key={item.title} item={item} index={i} progress={progress} />
          ))}
        </ul>
      </div>
    </section>
  )
}

function Record({ item, index, progress }) {
  const last = credentials.length - 1
  const scale = useTransform(progress, [index / credentials.length, 1], [1, 1 - (last - index) * 0.035])

  return (
    <li style={{ top: `${1.5 + index * 3.75}rem` }} className="sticky">
      <motion.a
        href={item.url}
        target="_blank"
        rel="noopener noreferrer"
        style={{ scale }}
        whileTap={{ opacity: 0.9 }}
        data-tone={item.tone}
        className="group flex h-60 origin-top flex-col justify-between rounded-[20px] border-2 border-ink bg-(--tone) px-5 pt-3 pb-5 lg:h-72 lg:px-7 lg:pb-7"
      >
        <span className="flex items-center justify-between gap-4 font-semibold">
          <span>{item.badge}</span>
          <span className="font-display text-xl">{item.year}</span>
        </span>
        <span className="flex items-end justify-between gap-6">
          <span>
            <span className="block text-xl leading-tight font-semibold text-balance lg:text-3xl">{item.title}</span>
            <span className="mt-2 block text-meta">{item.issuer}</span>
          </span>
          <ArrowUpRight
            size={32}
            aria-hidden="true"
            className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </span>
      </motion.a>
    </li>
  )
}
