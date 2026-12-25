import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { swap } from '../motion/presets.ts'
import Preview from './Preview'

/** Everything the page itself leaves out: context, stack and links. */
export default function ProjectDetails({ project }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={project.id} variants={swap} initial="hidden" animate="show" exit="exit">
        <div className="frame aspect-16/10">
          <Preview project={project} sizes="(min-width: 42rem) 38rem, 92vw" eager />
        </div>
        <p className="mt-8 text-sm text-muted">{[project.badge, project.year].filter(Boolean).join(', ')}</p>
        <h2 id="drawer-title" className="mt-1 text-3xl leading-tight">{project.title}</h2>
        <p className="mt-4 max-w-prose leading-relaxed">{project.detail}</p>
        <ul aria-label="Built with" className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <li key={item} className="rounded-md border border-line px-2.5 py-1 text-sm text-muted">{item}</li>
          ))}
        </ul>
        {project.links.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-3">
            {project.links.map((link, i) => (
              <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className={`btn ${i === 0 ? 'btn-accent' : ''}`}>
                {link.label} <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            ))}
          </div>
        )}
      </motion.div>
    </AnimatePresence>
  )
}
