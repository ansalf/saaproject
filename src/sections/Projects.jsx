import { useRef } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { Award, Calendar, ChevronDown } from 'lucide-react'
import { summaryOf } from '../data/cases'
import { buildGroups, builds } from '../data/docs'
import { panels, shortTitle } from '../data/showcase'
import { ease, glide, inViewOnce, reveal, stagger } from '../motion/presets.ts'
import { CardLink, OnHover, ViewPill, Zoom } from '../ui/CardLink'
import Thumb from '../ui/Thumb'
import Scene from '../ui/Scene'

const filters = [{ id: 'all', label: 'All' }, ...buildGroups]

export default function Projects({ browse, onBrowse }) {
  const { expanded, filter } = browse

  return (
    <section id="work" aria-label="Projects" tabIndex={-1} className="n-bleed pt-3 outline-none">
      <ul className="grid gap-3">
        {panels.map((panel) => (
          <Panel key={panel.project.id} {...panel} />
        ))}
      </ul>
      <div className="flex justify-center py-10">
        <button type="button" aria-expanded={expanded} aria-controls="all-projects" onClick={() => onBrowse({ ...browse, expanded: !expanded })} className="btn btn-accent">
          {expanded ? 'Show fewer' : 'View all projects'}
          <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={glide} className="block">
            <ChevronDown size={20} aria-hidden="true" />
          </motion.span>
        </button>
      </div>
      <div id="all-projects">{expanded && <AllProjects filter={filter} onFilter={(id) => onBrowse({ ...browse, filter: id })} />}</div>
    </section>
  )
}

/** One project across the page: its real screens on a stage in its own colour. */
function Panel({ project, scene }) {
  const ref = useRef(null)

  return (
    <motion.li
      ref={ref}
      initial={{ opacity: 0, y: 90, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={inViewOnce}
      transition={{ duration: 1.1, ease }}
      style={{ '--glow': project.glow }}
    >
      <CardLink project={project} className="n-panel n-stage h-[max(34rem,125vw)] max-h-[44rem] lg:h-[clamp(38rem,calc(100svh-1.5rem),58rem)] lg:max-h-none">
        <div aria-hidden="true" className="absolute inset-0 -z-1 overflow-hidden">
          <Zoom><Scene project={project} scene={scene} target={ref} /></Zoom>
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
              <span className="n-fade inline-block">{shortTitle(project)}</span>
            </motion.h2>
            <motion.p variants={reveal} className="mt-2 text-text/75">{summaryOf(project)}</motion.p>
          </div>
        </motion.div>
        <ViewPill className="absolute! right-14 bottom-16 hidden! lg:inline-flex!" />
      </CardLink>
    </motion.li>
  )
}

function AllProjects({ filter, onFilter }) {
  const items = builds.filter((p) => filter === 'all' || p.group === filter)

  return (
    <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="pb-16 lg:pb-24">
      <LayoutGroup id="work">
        <div role="group" aria-label="Kind of project" className="mb-8 flex flex-wrap justify-center gap-1">
          {filters.map((f) => {
            const pressed = f.id === filter
            return (
              <button key={f.id} type="button" aria-pressed={pressed} onClick={() => onFilter(f.id)} className="relative min-h-11 rounded-full px-5 text-sm">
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
            <motion.li key={project.id} variants={reveal}>
              <CardLink project={project} className="n-edge h-full overflow-hidden rounded-3xl bg-panel">
                <div className="relative aspect-16/10 overflow-hidden">
                  <Zoom><Thumb project={project} sizes="(min-width: 64rem) 31vw, 95vw" /></Zoom>
                  <OnHover className="absolute inset-0 bg-linear-to-t from-black/60 to-transparent to-60%" />
                  <ViewPill className="absolute! bottom-5 left-5 z-3" />
                </div>
                <div className="flex items-baseline justify-between gap-4 px-6 pt-6">
                  <h3 className="min-w-0 text-xl leading-snug tracking-tight!">{shortTitle(project)}</h3>
                  <span className="flex shrink-0 items-baseline gap-3 text-sm text-muted">
                    {project.status && <span className="rounded-full bg-raised px-3 py-1 text-xs text-text">{project.status}</span>}
                    {project.year}
                  </span>
                </div>
                <p className="px-6 pt-2 pb-6 text-sm text-pretty text-muted">{summaryOf(project)}</p>
              </CardLink>
            </motion.li>
          ))}
        </motion.ul>
      </AnimatePresence>
    </motion.div>
  )
}
