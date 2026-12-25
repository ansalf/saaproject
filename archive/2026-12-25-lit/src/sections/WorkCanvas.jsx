import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { projectGroups, projects } from '../data/projects'
import { fade, glide, snap } from '../motion/presets'
import ProjectMedia from '../ui/ProjectMedia'

const INITIAL_COUNT = 10

/**
 * Card shapes for `count` projects on a 4-column canvas (2 on phones).
 * Every five cards form a block with one 2×2 feature, alternating sides. Leftovers
 * become a banner, two wides, or a wide plus two, so no filter leaves a hole.
 */
function shapesFor(count) {
  const shapes = []
  for (let block = 0; count - shapes.length >= 5; block++) {
    shapes.push(...(block % 2 ? ['s', 's', 'l', 's', 's'] : ['l', 's', 's', 's', 's']))
  }
  const rest = { 0: [], 1: ['banner'], 2: ['wide', 'wide'], 3: ['wide', 's', 's'], 4: ['s', 's', 's', 's'] }
  return shapes.concat(rest[count - shapes.length])
}

const shapeClass = {
  s: '',
  l: 'col-span-2 row-span-2',
  wide: 'col-span-2',
  banner: 'col-span-2 lg:col-span-4',
}
const shapeSizes = {
  s: '(min-width: 1024px) 24vw, 48vw',
  l: '(min-width: 1024px) 48vw, 96vw',
  wide: '(min-width: 1024px) 30vw, 60vw',
  banner: '(min-width: 1024px) 60vw, 60vw',
}

export default function WorkCanvas({ onOpen }) {
  const [group, setGroup] = useState(null)
  const [expanded, setExpanded] = useState(false)

  const matching = group ? projects.filter((p) => p.group === group) : projects
  const visible = group || expanded ? matching : matching.slice(0, INITIAL_COUNT)
  const shapes = shapesFor(visible.length)

  return (
    <section id="work" aria-labelledby="work-title" className="py-20 lg:py-28">
      <div className="wrap">
        <h2 id="work-title" className="max-w-4xl text-section">
          {projects.length} projects, four kinds of work
        </h2>

        <LayoutGroup id="work">
          <div role="group" aria-label="Filter projects by kind" className="mt-8 mb-6 flex flex-wrap gap-2">
            {projectGroups.map((g) => {
              const pressed = group === g.id
              return (
                <motion.button
                  key={g.id}
                  type="button"
                  data-tone={g.id}
                  aria-pressed={pressed}
                  whileTap={{ scale: 0.97 }}
                  transition={snap}
                  onClick={() => setGroup(pressed ? null : g.id)}
                  className={`flex min-h-11 items-center gap-2.5 rounded-xl border-2 border-ink px-4 text-meta font-semibold transition-colors ${
                    pressed ? 'bg-(--tone)' : 'hover:bg-paper'
                  }`}
                >
                  <span className="size-3.5 rounded-sm border-2 border-ink bg-(--tone)" aria-hidden="true" />
                  {g.label}
                  <span className="font-normal">{projects.filter((p) => p.group === g.id).length}</span>
                </motion.button>
              )
            })}
          </div>
          <p className="sr-only" aria-live="polite">
            Showing {visible.length} of {projects.length} projects
          </p>

          <ul className="canvas relative">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((project, i) => (
                <Card key={project.id} project={project} shape={shapes[i]} onOpen={onOpen} />
              ))}
            </AnimatePresence>
          </ul>
        </LayoutGroup>

        {!group && !expanded && (
          <button type="button" className="btn mt-6 w-full" onClick={() => setExpanded(true)}>
            Show the other {projects.length - INITIAL_COUNT}
          </button>
        )}
      </div>
    </section>
  )
}

function Card({ ref, project, shape, onOpen }) {
  const sideBySide = shape === 'wide' || shape === 'banner'
  return (
    <motion.li
      ref={ref}
      layout
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.985 }}
      transition={{ ...glide, opacity: fade }}
      style={{ borderRadius: 20 }}
      data-tone={project.group}
      data-card
      className={`group relative flex bg-(--tone) p-2 ${sideBySide ? 'flex-row-reverse' : 'flex-col'} ${shapeClass[shape]}`}
    >
      <motion.div
        layout
        transition={glide}
        style={{ borderRadius: 14 }}
        className={`min-h-0 overflow-hidden bg-ink ${sideBySide ? 'w-3/5' : 'flex-1'}`}
      >
        <div className="zoom size-full">
          <ProjectMedia project={project} sizes={shapeSizes[shape]} />
        </div>
      </motion.div>
      <motion.div
        layout="position"
        transition={glide}
        className={`px-2 ${sideBySide ? 'flex w-2/5 flex-col justify-end pb-1' : 'pt-2.5 pb-1'}`}
      >
        <h3 className={shape === 's' ? 'line-clamp-2 text-tile font-semibold' : 'text-tile font-semibold lg:text-2xl lg:leading-tight'}>
          <button
            type="button"
            className="card-button"
            onClick={(e) => onOpen(project.id, e.currentTarget.closest('[data-card]'))}
          >
            {shape === 's' ? project.title.split(':')[0] : project.title}
          </button>
        </h3>
        <p className={`text-meta ${shape === 's' ? 'hidden lg:block' : ''}`}>
          {[project.hook, project.year].filter(Boolean).join(', ')}
        </p>
      </motion.div>
    </motion.li>
  )
}
