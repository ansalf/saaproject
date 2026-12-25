import { useRef } from 'react'
import { motion, useTransform } from 'framer-motion'
import { inViewOnce, reveal, rise, stagger } from '../motion/presets.ts'
import { useParallax } from '../motion/useDepth'

/** Grey pill that names a section. */
export function Label({ icon: Icon, children }) {
  return (
    <motion.p variants={reveal} initial="hidden" whileInView="show" viewport={inViewOnce} className="n-label">
      <Icon size={18} strokeWidth={1.75} aria-hidden="true" /> {children}
    </motion.p>
  )
}

/** Lines rising out of their masks. Pass each line as an element or a string. */
export function Lines({ as = 'h2', id, lines, className = '', onLoad = false }) {
  const Tag = motion[as]
  const play = onLoad ? { animate: 'show' } : { whileInView: 'show', viewport: inViewOnce }
  return (
    <Tag id={id} variants={stagger(0.1)} initial="hidden" {...play} className={className}>
      {lines.map((line, i) => (
        <span key={i} className="-mx-[0.12em] -mt-[0.12em] -mb-[0.24em] block overflow-hidden px-[0.12em] pt-[0.12em] pb-[0.24em]">
          <motion.span variants={rise} className="block">
            {line}
            {i < lines.length - 1 && ' '}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}

const word = { hidden: { opacity: 0.2 }, show: { opacity: 1, transition: { duration: 0.6 } } }

/** Text that lights up word by word on load. */
export function LoadWords({ text, className }) {
  return (
    <motion.p variants={stagger(0.05, 0.4)} initial="hidden" animate="show" className={className}>
      {text.split(' ').map((w, i) => (
        <motion.span key={i} variants={word}>{w} </motion.span>
      ))}
    </motion.p>
  )
}

/** Text that lights up word by word as it scrolls through the screen. */
export function ScrollWords({ text, className }) {
  const ref = useRef(null)
  const progress = useParallax(ref, [0, 1], ['start 90%', 'end 55%'], 1)
  const words = text.split(' ')
  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <Word key={i} progress={progress} from={i / words.length} to={(i + 1) / words.length}>
          {word}
          {i < words.length - 1 && ' '}
        </Word>
      ))}
    </p>
  )
}

function Word({ progress, from, to, children }) {
  const opacity = useTransform(progress, [from, to], [0.3, 1])
  return <motion.span style={{ opacity }}>{children}</motion.span>
}
