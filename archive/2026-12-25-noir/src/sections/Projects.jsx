import { useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowUpRight, Award, Calendar, ChevronDown } from 'lucide-react'
import { projectGroups, projects } from '../data/projects'
import { panels, shortTitle } from '../data/showcase'
import { ease, glide, inViewOnce, reveal, stagger } from '../motion/presets.ts'
import { useParallax } from '../motion/useDepth'
import { PageWindow, Phone } from '../ui/Frames'
import Preview from '../ui/Preview'

const filters = [{ id: 'all', label: 'All' }, ...projectGroups]

export default function Projects({ onOpen }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <section id="work" aria-label="Projects" className="n-bleed pt-3">
      <ul className="grid gap-3">
        {panels.map((panel) => (
          <Panel key={panel.project.id} {...panel} onOpen={onOpen} />
        ))}
      </ul>
      <div className="flex justify-center py-10">
        <button type="button" aria-expanded={expanded} aria-controls="all-projects" onClick={() => setExpanded(!expanded)} className="btn btn-accent">
          {expanded ? 'Show fewer' : 'View all projects'}
          <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={glide} className="block">
            <ChevronDown size={20} aria-hidden="true" />
          </motion.span>
        </button>
      </div>
      <div id="all-projects">{expanded && <AllProjects onOpen={onOpen} />}</div>
    </section>
  )
}

/** One project across the page: its real screens on a stage in its own colour. */
function Panel({ project, scene, onOpen }) {
  const ref = useRef(null)
  const slow = useParallax(ref, [50, -50])
  const fast = useParallax(ref, [70, -70])

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, y: 90, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={inViewOnce}
      transition={{ duration: 1.1, ease }}
      style={{ '--glow': project.glow }}
      className="n-panel n-stage card h-[max(34rem,125vw)] max-h-[44rem] lg:h-[clamp(38rem,calc(100svh-1.5rem),58rem)] lg:max-h-none"
    >
      <div className="absolute inset-0 -z-1">
        {scene === 'phone' ? (
          <>
            <motion.div style={{ y: slow }} className="absolute top-[24%] -left-[8%] hidden w-[42%] opacity-45 lg:block">
              <PageWindow project={project} sizes="42vw" className="aspect-16/11" />
            </motion.div>
            <motion.div style={{ y: slow }} className="absolute top-[24%] -right-[8%] hidden w-[42%] opacity-45 lg:block">
              <div className="window aspect-16/11"><Preview project={project} sizes="42vw" /></div>
            </motion.div>
            <motion.div style={{ y: fast }} className="absolute top-[23%] left-1/2 h-[82%] -translate-x-1/2 lg:top-[10%] lg:h-[88%]">
              <Phone project={project} className="h-full" />
            </motion.div>
          </>
        ) : (
          <>
            <motion.div style={{ y: slow }} className={`absolute top-[30%] lg:top-[15%] ${scene === 'both' ? 'left-[6%] w-[88%] lg:left-[16%] lg:w-[59%]' : 'left-[6%] w-[88%] lg:left-[19%] lg:w-[62%]'}`}>
              <PageWindow project={project} sizes="(min-width: 64rem) 62vw, 88vw" className="aspect-4/5 lg:aspect-16/11" />
            </motion.div>
            {scene === 'both' && (
              <motion.div style={{ y: fast }} className="absolute right-[4%] bottom-[14%] w-[34%] lg:right-[13%] lg:bottom-auto lg:top-[30%] lg:w-[18%]">
                <Phone project={project} />
              </motion.div>
            )}
          </>
        )}
      </div>

      <div className="flex items-start justify-between gap-4 p-5 lg:p-14">
        <ul aria-label="Built with" className="flex flex-col items-start gap-2">
          {project.stack.slice(-2).map((item) => <li key={item} className="n-tag">{item}</li>)}
        </ul>
        <ul aria-label="Facts" className="hidden w-48 divide-y divide-white/20 text-sm lg:block">
          <li className="flex items-center gap-4 pb-5"><Award size={28} strokeWidth={1.25} aria-hidden="true" /> {project.badge}</li>
          <li className="flex items-center gap-4 pt-5"><Calendar size={28} strokeWidth={1.25} aria-hidden="true" /> {project.year}</li>
        </ul>
      </div>

      <div aria-hidden="true" className="n-frost absolute inset-x-0 bottom-0 h-[42%] lg:h-[36%]" />
      <motion.div variants={stagger(0.1, 0.25)} initial="hidden" whileInView="show" viewport={inViewOnce} className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 pb-7 lg:p-14">
        <div>
          <motion.p variants={reveal}>{project.category}</motion.p>
          <motion.h2 variants={reveal} className="n-h2 mt-2">
            <button type="button" onClick={() => onOpen(project.id)} className="card-button text-left">
              <span className="n-fade inline-block">{shortTitle(project)}</span>
            </button>
          </motion.h2>
        </div>
        <motion.span aria-hidden="true" variants={reveal} className="n-round size-14! shrink-0"><ArrowUpRight size={24} /></motion.span>
      </motion.div>
    </motion.li>
  )
}

function AllProjects({ onOpen }) {
  const [filter, setFilter] = useState('all')
  const items = projects.filter((p) => filter === 'all' || p.group === filter)

  return (
    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="pb-16 lg:pb-24">
      <LayoutGroup id="work">
        <div role="group" aria-label="Kind of project" className="mb-8 flex flex-wrap justify-center gap-1">
          {filters.map((f) => {
            const pressed = f.id === filter
            return (
              <button key={f.id} type="button" aria-pressed={pressed} onClick={() => setFilter(f.id)} className="relative min-h-11 rounded-full px-5 text-sm">
                {pressed && <motion.span layoutId="kind" transition={glide} className="absolute inset-0 rounded-full bg-raised shadow-[inset_1.5px_1.5px_2px_rgb(255_255_255/0.15)]" />}
                <span className={`relative transition-colors ${pressed ? '' : 'text-muted hover:text-text'}`}>{f.label}</span>
              </button>
            )
          })}
        </div>
      </LayoutGroup>
      <p className="sr-only" aria-live="polite">Showing {items.length} projects</p>
      <AnimatePresence mode="wait" initial={false}>
        <motion.ul
          key={filter}
          variants={{ ...stagger(0.05), exit: { opacity: 0, transition: { duration: 0.18 } } }}
          initial="hidden"
          animate="show"
          exit="exit"
          className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {items.map((project) => (
            <motion.li key={project.id} variants={reveal} className="n-edge card overflow-hidden rounded-3xl bg-panel">
              <div className="aspect-16/10 overflow-hidden">
                <div className="media size-full"><Preview project={project} sizes="(min-width: 64rem) 31vw, 95vw" /></div>
              </div>
              <div className="flex items-baseline justify-between gap-4 p-6">
                <h3 className="min-w-0 text-xl leading-snug tracking-tight!">
                  <button type="button" onClick={() => onOpen(project.id)} className="card-button text-left">{shortTitle(project)}</button>
                </h3>
                <span className="text-sm text-muted">{project.year}</span>
              </div>
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </motion.div>
  )
}
