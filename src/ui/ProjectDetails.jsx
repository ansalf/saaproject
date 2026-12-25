import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { reveal, stagger, swap } from '../motion/presets.ts'
import { PageWindow, Phone } from './Frames'
import Preview from './Preview'

const SIZES = '(min-width: 48rem) 44rem, 92vw'

/** Everything the page itself leaves out: context, stack and links. */
export default function ProjectDetails({ project }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div key={project.id} variants={stagger(0.07, 0.15)} initial="hidden" animate="show" exit="exit">
        <motion.div variants={{ ...reveal, exit: swap.exit }} className="card relative">
          {project.shot ? (
            <>
              <PageWindow project={project} sizes={SIZES} eager className="aspect-16/11" />
              <Phone project={project} eager className="absolute right-[5%] -bottom-6 w-[21%]" />
            </>
          ) : (
            <div className="window aspect-16/10">
              <Preview project={project} sizes={SIZES} eager />
            </div>
          )}
        </motion.div>
        <motion.div variants={{ ...reveal, exit: swap.exit }} className="mt-10">
          <p className="text-muted">{[project.badge, project.year].filter(Boolean).join(', ')}</p>
          <h2 id="drawer-title" className="mt-1 text-4xl leading-none sm:text-5xl">{project.title}</h2>
          <p className="mt-5 max-w-prose text-lg leading-relaxed">{project.detail}</p>
        </motion.div>
        <motion.div variants={{ ...reveal, exit: swap.exit }}>
          <ul aria-label="Built with" className="mt-6 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li key={item} className="rounded-lg bg-white/8 px-3 py-1.5 text-sm shadow-[inset_0_1px_0_rgb(255_255_255/0.14)]">{item}</li>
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
      </motion.div>
    </AnimatePresence>
  )
}
