import { useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { fade, glide } from '../motion/presets'
import ProjectMedia from './ProjectMedia'

const FLICK_DISTANCE = 70
const FLICK_VELOCITY = 450
const TILT = [0, 2.5, -2, 3]

/**
 * A stack of project covers. Flick the front card to tuck it behind the rest.
 * Cards are keyed by project, so one shared by two tools stays put and is re-dealt.
 * Pointer-only extra: the project buttons next to it do the same job.
 */
export default function ProjectDeck({ projects, frontId, direction, onFront, onOpen }) {
  const reduced = useReducedMotion()
  const dragged = useRef(false)
  const count = projects.length
  const front = projects.findIndex((p) => p.id === frontId)

  const handleDragEnd = (_, { offset, velocity }) => {
    if (Math.abs(offset.x) < FLICK_DISTANCE && Math.abs(velocity.x) < FLICK_VELOCITY) return
    const step = offset.x < 0 ? 1 : -1
    onFront(projects[(front + step + count) % count].id)
  }

  return (
    <div aria-hidden="true" className="relative aspect-3/2">
      <AnimatePresence initial={false} custom={direction}>
        {projects.map((project, i) => {
          const depth = (i - front + count) % count
          const isFront = depth === 0
          return (
            <motion.div
              key={project.id}
              custom={direction}
              variants={{
                enter: (dir) => ({ x: dir * 120, rotate: dir * 6, scale: 0.88, opacity: 0 }),
                exit: (dir) => ({ x: dir * -140, rotate: dir * -6, scale: 0.9, opacity: 0, zIndex: 0 }),
              }}
              initial="enter"
              exit="exit"
              animate={{
                x: 0,
                y: depth * -14,
                scale: 1 - depth * 0.045,
                rotate: reduced ? 0 : TILT[depth % TILT.length],
                opacity: 1,
              }}
              transition={{ ...glide, opacity: fade }}
              style={{ zIndex: count - depth }}
              drag={isFront && count > 1 ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.5}
              whileDrag={{ scale: 1.02, cursor: 'grabbing' }}
              onPointerDown={() => (dragged.current = false)}
              onDragStart={() => (dragged.current = true)}
              onDragEnd={handleDragEnd}
              onClick={(e) => isFront && !dragged.current && onOpen(project.id, e.currentTarget)}
              data-tone={project.group}
              className={`absolute inset-0 overflow-hidden rounded-2xl border-4 border-(--tone) bg-ink ${
                isFront ? (count > 1 ? 'cursor-grab' : 'cursor-pointer') : 'pointer-events-none'
              } [&_img]:pointer-events-none`}
            >
              <ProjectMedia project={project} sizes="(min-width: 1024px) 42vw, 90vw" />
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
