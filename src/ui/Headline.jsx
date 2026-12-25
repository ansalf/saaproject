import { motion } from 'framer-motion'
import { inViewOnce, rise, stagger } from '../motion/presets.ts'

/** Section title: lines rise out of their masks, one after the other. */
export default function Headline({ id, lines, className = '' }) {
  return (
    <motion.h2 id={id} variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={inViewOnce} className={`text-section ${className}`}>
      {lines.map((line, i) => (
        <span key={line} className="-mb-[0.16em] block overflow-hidden pb-[0.16em]">
          <motion.span variants={rise} className="block">
            {line}
            {i < lines.length - 1 && ' '}
          </motion.span>
        </span>
      ))}
    </motion.h2>
  )
}
