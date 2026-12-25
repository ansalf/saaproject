import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { projectGroups, projects } from '../data/projects'
import { useIsWide } from '../motion/hooks'
import { slam, snap } from '../motion/presets'
import Headline from '../ui/Headline'
import ProjectMedia from '../ui/ProjectMedia'

/** One rack per kind of work. Every project is a blade; pull one and the rest slide aside. */
export default function WorkRack({ onOpen }) {
  const [group, setGroup] = useState(projectGroups[0].id)
  const items = projects.filter((p) => p.group === group)

  return (
    <section id="work" aria-labelledby="work-title" className="border-b border-steel py-16 lg:py-24">
      <div className="wrap">
        <Headline id="work-title" lines={[`${projects.length} projects.`, 'Pull one.']} />

        <div role="group" aria-label="Kind of work" className="mt-10 grid grid-cols-2 gap-px border border-b-0 border-steel bg-steel lg:grid-cols-4">
          {projectGroups.map((g) => {
            const pressed = g.id === group
            return (
              <button
                key={g.id}
                type="button"
                aria-pressed={pressed}
                onClick={() => setGroup(g.id)}
                className="group relative flex min-h-14 items-center justify-between gap-3 bg-obsidian px-4 text-left -outline-offset-4 hover:bg-plate focus-visible:outline-bone lg:min-h-18 lg:px-5"
              >
                {pressed && <motion.span layoutId="rack-active" transition={snap} className="absolute inset-0 bg-signal" />}
                <span className={`relative font-display text-cell transition-colors duration-100 ${pressed ? 'text-obsidian' : ''}`}>{g.label}</span>
                <span className={`relative text-meta font-bold ${pressed ? 'text-obsidian' : 'text-ash'}`}>
                  {projects.filter((p) => p.group === g.id).length}
                </span>
              </button>
            )
          })}
        </div>

        <Rack key={group} items={items} onOpen={onOpen} />
      </div>
    </section>
  )
}

function Rack({ items, onOpen }) {
  const [open, setOpen] = useState(0)
  const wide = useIsWide()

  return (
    <ul style={{ '--n': items.length }} className="rack">
      {items.map((project, i) => {
        const offset = i > open ? '100%' : '0%'
        return (
          <motion.li
            key={project.id}
            style={{ '--i': i, zIndex: i }}
            initial={wide ? { x: '130%', y: '0%' } : { x: '0%', y: '130%' }}
            animate={wide ? { x: offset, y: '0%' } : { x: '0%', y: offset }}
            transition={slam}
            className="blade"
          >
            <Blade project={project} isOpen={i === open} onPull={() => setOpen(i)} onOpen={onOpen} />
          </motion.li>
        )
      })}
    </ul>
  )
}

function Blade({ project, isOpen, onPull, onOpen }) {
  const title = project.title.split(':')[0]
  return (
    <div data-blade className="blade-body">
      <h3 className="contents">
        <button
          type="button"
          aria-expanded={isOpen}
          onClick={onPull}
          className={`blade-spine -outline-offset-4 transition-colors duration-100 focus-visible:outline-bone ${
            isOpen ? 'bg-signal text-obsidian' : 'bg-obsidian hover:bg-steel'
          }`}
        >
          <span className="min-h-0 min-w-0 truncate text-cell uppercase">{title}</span>
          <span className="shrink-0 font-sans text-meta font-bold tracking-normal">{project.year}</span>
        </button>
      </h3>
      <div inert={!isOpen} className="flex min-h-0 min-w-0 flex-1 flex-col">
        <div className="min-h-0 flex-1">
          <ProjectMedia project={project} sizes="(min-width: 1024px) 65vw, 100vw" />
        </div>
        <div className="flex items-stretch justify-between border-t border-steel bg-obsidian">
          <p className="self-center px-4 py-3 text-meta font-bold uppercase lg:px-6 lg:text-sm">{project.hook}</p>
          <button
            type="button"
            onClick={(e) => onOpen(project.id, e.currentTarget.closest('[data-blade]').lastElementChild)}
            className="flex min-h-12 shrink-0 items-center gap-3 bg-bone px-4 text-meta font-bold text-obsidian uppercase -outline-offset-4 hover:bg-signal focus-visible:outline-obsidian lg:min-h-16 lg:px-6"
          >
            Open <span className="sr-only">{title}</span> <ArrowUpRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  )
}
