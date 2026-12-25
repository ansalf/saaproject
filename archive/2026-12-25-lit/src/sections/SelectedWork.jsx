import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { projectGroups, projects } from '../data/projects'
import { leadByGroup } from '../data/showcase'
import { glide, inViewOnce, stagger } from '../motion/presets.ts'
import Headline from '../ui/Headline'
import ProjectCard from '../ui/ProjectCard'

/** First project fills the page; the rest pair up, wide and narrow trading sides. A leftover fills its row. */
function shapeFor(i, count) {
  if (i === 0) return { feature: true, className: 'lg:col-span-12' }
  if (i === count - 1 && i % 2 === 1) return { feature: true, className: 'lg:col-span-12' }
  return { className: i % 4 === 1 || i % 4 === 0 ? 'lg:col-span-7' : 'lg:col-span-5' }
}

export default function SelectedWork({ onOpen }) {
  const [group, setGroup] = useState(projectGroups[0].id)
  const inGroup = projects.filter((p) => p.group === group)
  const isLead = (p) => p.id === leadByGroup[group]
  const items = [...inGroup.filter(isLead), ...inGroup.filter((p) => !isLead(p))]

  return (
    <section id="work" aria-labelledby="work-title" className="pt-24 pb-24 lg:pt-40 lg:pb-40">
      <div className="wrap">
        <Headline id="work-title" lines={[`${projects.length} projects,`, 'four kinds']} />

        <LayoutGroup id="work">
          <div role="group" aria-label="Kind of work" className="mt-10 flex flex-wrap gap-x-8 gap-y-1 border-b border-line lg:mt-14 lg:gap-x-12">
            {projectGroups.map((g) => {
              const pressed = g.id === group
              return (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setGroup(g.id)}
                  className={`relative min-h-13 text-lg font-semibold transition-colors duration-300 lg:text-2xl ${pressed ? '' : 'text-muted hover:text-text'}`}
                >
                  {g.label}
                  {pressed && <motion.span layoutId="kind" transition={glide} className="absolute inset-x-0 -bottom-px h-[3px] rounded-full bg-accent" />}
                </button>
              )
            })}
          </div>
        </LayoutGroup>
        <p className="sr-only" aria-live="polite">Showing {items.length} projects</p>
      </div>

      <div className="mx-auto mt-6 max-w-[112rem] px-3 lg:mt-8 lg:px-6">
        <AnimatePresence mode="wait" initial={false}>
          <motion.ul
            key={group}
            variants={{ ...stagger(0.1), exit: { opacity: 0, y: -24, transition: { duration: 0.22 } } }}
            initial="hidden"
            whileInView="show"
            exit="exit"
            viewport={inViewOnce}
            className="grid gap-3 lg:grid-cols-12 lg:gap-5"
          >
            {items.map((project, i) => (
              <ProjectCard key={project.id} project={project} onOpen={onOpen} {...shapeFor(i, items.length)} />
            ))}
          </motion.ul>
        </AnimatePresence>
      </div>
    </section>
  )
}
