import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { glide, reveal } from '../motion/presets.ts'
import { useParallax } from '../motion/useDepth'
import { PageWindow, Phone } from './Frames'
import Preview from './Preview'

const shortTitle = (project) => project.title.split(':')[0].split(' — ')[0]

/**
 * One project as a lit scene. `feature` spans the page with type beside the work,
 * `card` puts type above it. The whole scene opens the drawer.
 */
export default function ProjectCard({ project, onOpen, feature = false, className = '' }) {
  const ref = useRef(null)
  const drift = useParallax(ref, feature ? [70, -70] : [36, -36])
  const sizes = feature ? '(min-width: 64rem) 58vw, 86vw' : '(min-width: 64rem) 46vw, 86vw'

  const title = shortTitle(project)
  const titleSize = !feature
    ? 'text-[1.75rem] leading-none lg:text-4xl'
    : title.length > 20 // long names need a smaller cut to break well
      ? 'text-[1.75rem] leading-none lg:text-5xl'
      : 'text-[2rem] leading-none sm:text-feature'

  return (
    <motion.li ref={ref} variants={reveal} className={className}>
      <motion.article
        whileHover={{ y: -8 }}
        whileTap={{ scale: 0.99 }}
        transition={glide}
        style={{ '--glow': project.glow, '--lx': feature ? '78%' : '50%' }}
        className={`card lit h-[27rem] sm:h-[32rem] ${feature ? 'lg:h-[clamp(34rem,82svh,48rem)]' : 'lg:h-[clamp(30rem,42vw,42rem)]'}`}
      >
        <div
          className={`relative z-2 flex items-start justify-between gap-4 p-5 sm:p-7 ${
            feature ? 'lg:h-full lg:w-[36%] lg:flex-col lg:p-10' : ''
          }`}
        >
          <div className={feature ? 'lg:order-last' : ''}>
            <h3 className={titleSize}>
              <button type="button" onClick={() => onOpen(project.id)} className="card-button">{title}</button>
            </h3>
            <p className="mt-2 text-text/75 lg:text-lg">{project.hook}</p>
          </div>
          <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 shadow-[inset_0_1px_0_rgb(255_255_255/0.25)]">
            <ArrowUpRight size={20} />
          </span>
        </div>

        <motion.div
          style={{ y: drift }}
          className={`absolute inset-x-5 top-32 -bottom-12 sm:inset-x-7 sm:top-36 ${
            feature ? 'lg:inset-y-14 lg:right-[-3rem] lg:left-[37%]' : ''
          }`}
        >
          {project.shot ? (
            <>
              <PageWindow project={project} sizes={sizes} className="size-full" />
              <Phone
                project={project}
                className={`absolute right-[6%] bottom-[8%] w-[22%] max-w-44 ${feature ? 'lg:right-[14%] lg:bottom-[-4%] lg:max-w-52' : ''}`}
              />
            </>
          ) : (
            <div className="window size-full">
              <div className="media size-full">
                <Preview project={project} sizes={sizes} />
              </div>
            </div>
          )}
        </motion.div>
      </motion.article>
    </motion.li>
  )
}
