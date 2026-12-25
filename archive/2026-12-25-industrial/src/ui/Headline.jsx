import { motion } from 'framer-motion'
import { useRazor } from '../motion/hooks'
import { inViewOnce, stagger } from '../motion/presets'

/** Section title, cut in line by line. The h2 stays unclipped so it can be observed. */
export default function Headline({ id, lines, className = '' }) {
  const razor = useRazor()
  return (
    <motion.h2
      id={id}
      variants={stagger(0.08)}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
      className={`text-section ${className}`}
    >
      {lines.map((line, i) => (
        <motion.span key={line} variants={razor} custom={1} className="block pt-[0.04em]">
          {line}
          {i < lines.length - 1 && ' '}
        </motion.span>
      ))}
    </motion.h2>
  )
}
