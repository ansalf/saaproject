import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { projects } from '../data/projects'
import { stackItems } from '../data/stackData'
import { fade, glide, inViewOnce, reveal } from '../motion/presets.ts'
import ProjectCard from '../ui/ProjectCard'

// Only skills with a listed project can filter; the rest are named in the About drawer.
const filters = [
  { id: 'all', name: 'Everything', projects },
  ...stackItems.filter((item) => item.projects.length > 0),
]

/** Index of all work: pick a skill, keep only the projects that use it. */
export default function Skills({ onOpen }) {
  const [active, setActive] = useState(filters.find((f) => f.id === 'webflow'))

  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line">
      <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={inViewOnce} className="wrap py-20 lg:py-32">
        <h2 id="skills-title" className="text-section">Pick a skill, see the work</h2>

        <div role="group" aria-label="Filter projects by skill" className="mt-8 flex flex-wrap gap-2">
          {filters.map((filter) => {
            const pressed = filter.id === active.id
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => setActive(filter)}
                className="relative flex min-h-11 items-center rounded-lg border border-line px-4 text-sm font-medium transition-colors hover:border-muted"
              >
                {pressed && <motion.span layoutId="skill" transition={glide} className="absolute -inset-px rounded-lg bg-accent" />}
                <span className={`relative transition-colors duration-200 ${pressed ? 'text-ground' : ''}`}>
                  {filter.name} <span className={pressed ? '' : 'text-muted'}>{filter.projects.length}</span>
                </span>
              </button>
            )
          })}
        </div>
        <p className="sr-only" aria-live="polite">Showing {active.projects.length} projects</p>

        <ul className="relative mt-10 grid min-h-60 grid-cols-2 content-start gap-x-4 gap-y-8 sm:grid-cols-3 lg:min-h-72 lg:grid-cols-4 lg:gap-x-6">
          <AnimatePresence mode="popLayout" initial={false}>
            {active.projects.map((project) => (
              <motion.li
                key={project.id}
                layout="position"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ ...glide, opacity: fade }}
                className="min-w-0"
              >
                <ProjectCard project={project} onOpen={onOpen} compact sizes="(min-width: 1024px) 22vw, 46vw" frameClass="aspect-16/10" />
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </motion.div>
    </section>
  )
}
