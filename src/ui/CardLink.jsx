import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { projectPath } from '../data/cases'
import { docById } from '../data/docs'

const MotionLink = motion.create(Link)

// Critically damped: settles without a bounce, and reverses smoothly when the pointer leaves early.
const soft = { type: 'spring', stiffness: 110, damping: 21 }
const zoom = { rest: { scale: 1, transition: soft }, hover: { scale: 1.04, transition: soft } }
const fade = { rest: { opacity: 0, transition: { duration: 0.25 } }, hover: { opacity: 1, transition: { duration: 0.35 } } }
const slide = {
  rest: { opacity: 0, y: 12, transition: { ...soft, opacity: { duration: 0.2 } } },
  hover: { opacity: 1, y: 0, transition: { ...soft, opacity: { duration: 0.3 } } },
}

/** A whole card as one link. Hover and keyboard focus drive the parts below. */
export function CardLink({ project, className, children }) {
  return (
    <MotionLink to={projectPath(project)} aria-label={`${docById.has(project.id) ? 'Read' : 'View project'}: ${project.title}${project.status ? `, ${project.status}` : ''}`} initial="rest" animate="rest" whileHover="hover" whileFocus="hover" className={`block ${className}`}>
      {children}
    </MotionLink>
  )
}

/** Picture that eases closer. Its parent is the frame and needs overflow-hidden. */
export function Zoom({ className = '', children }) {
  // MotionConfig would still jump to the zoomed size, so reduced motion gets no zoom at all.
  const reduced = useReducedMotion()
  return <motion.div variants={reduced ? undefined : zoom} className={`size-full will-change-transform ${className}`}>{children}</motion.div>
}

/** Anything that only shows while the card is active. */
export function OnHover({ className = '', children }) {
  return <motion.div aria-hidden="true" variants={fade} className={className}>{children}</motion.div>
}

export function ViewPill({ className = '' }) {
  return (
    <motion.span aria-hidden="true" variants={slide} className={`btn btn-accent pointer-events-none min-h-11! px-5! text-sm ${className}`}>
      View project <ArrowRight size={16} />
    </motion.span>
  )
}
