import { useRef } from 'react'
import { AnimatePresence, useReducedMotion } from 'framer-motion'
import * as m from 'framer-motion/m'
import ProjectMedia from './ProjectMedia'

const CARD_SPRING = { type: 'spring', stiffness: 260, damping: 24, mass: 0.9 }
const FLICK_DISTANCE = 70
const FLICK_VELOCITY = 450
const TILT = [0, 2.5, -2, 3]

/**
 * A physical stack of project covers. Flick the front card to tuck it behind the rest.
 * Cards are keyed by project, so a project shared by two tools stays on the table and
 * is re-dealt when the tool changes. Pointer-only sugar: the chips do the same job.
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
    <div aria-hidden="true" className="relative mx-3 mt-9 aspect-3/2 lg:aspect-video">
      <AnimatePresence initial={false} custom={direction}>
        {projects.map((project, i) => {
          const depth = (i - front + count) % count
          const isFront = depth === 0
          return (
            <m.div
              key={project.id}
              custom={direction}
              variants={{
                enter: (dir) => ({ y: dir * 90, rotate: dir * -8, scale: 0.8, opacity: 0 }),
                exit: (dir) => ({ y: dir * -110, rotate: dir * 9, scale: 0.86, opacity: 0, zIndex: 0 }),
              }}
              initial="enter"
              exit="exit"
              animate={{
                y: depth * -13,
                scale: 1 - depth * 0.045,
                rotate: reduced ? 0 : TILT[depth % TILT.length],
                opacity: 1,
              }}
              transition={{ ...CARD_SPRING, opacity: { duration: 0.18 } }}
              style={{ zIndex: count - depth }}
              drag={isFront && count > 1 ? 'x' : false}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.55}
              whileDrag={{ scale: 1.03, cursor: 'grabbing' }}
              onPointerDown={() => (dragged.current = false)}
              onDragStart={() => (dragged.current = true)}
              onDragEnd={handleDragEnd}
              onClick={() => isFront && !dragged.current && onOpen(project.id)}
              className={`absolute inset-0 overflow-hidden rounded-xl bg-raised border border-white/15 ${
                isFront ? (count > 1 ? 'cursor-grab' : 'cursor-pointer') : 'pointer-events-none'
              } [&_img]:pointer-events-none`}
            >
              <ProjectMedia project={project} sizes="(min-width: 1024px) 38vw, 90vw" />
              <m.div
                initial={false}
                animate={{ opacity: Math.min(depth * 0.3, 0.7) }}
                className="pointer-events-none absolute inset-0 bg-ink"
              />
            </m.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
