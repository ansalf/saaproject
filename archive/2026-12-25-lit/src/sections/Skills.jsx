import { useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { projects } from '../data/projects'
import { stackItems } from '../data/stackData'
import { glide, inViewOnce, reveal, stagger, swap } from '../motion/presets.ts'
import { useIsWide } from '../motion/hooks'
import { useParallax } from '../motion/useDepth'
import Headline from '../ui/Headline'
import Preview from '../ui/Preview'

// Only skills with a listed project can light something up; the rest are named in the About drawer.
const skills = stackItems.filter((item) => item.projects.length > 0)

/** A wall of everything built. Picking a skill lights up the pieces made with it. */
export default function Skills({ onOpen }) {
  const wallRef = useRef(null)
  const [active, setActive] = useState(skills.find((s) => s.id === 'webflow'))
  const columns = useIsWide() ? 5 : 3
  const rise = useParallax(wallRef, [50, -50])
  const sink = useParallax(wallRef, [-10, 30])
  const lit = new Set(active.projects.map((p) => p.id))

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative isolate overflow-clip bg-panel py-24 lg:py-40">
      <AnimatePresence initial={false}>
        <motion.div
          key={active.id}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{ '--glow': active.projects[0].glow }}
          className="absolute inset-0 -z-1 bg-[radial-gradient(60%_60%_at_50%_70%,color-mix(in_oklab,var(--glow)_45%,transparent),transparent)]"
        />
      </AnimatePresence>

      <div className="wrap">
        <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[1.1fr_1fr] lg:items-end">
          <Headline id="skills-title" lines={['Pick a skill,', 'light the wall']} />
          <div>
            <LayoutGroup id="skills">
              <div role="group" aria-label="Skills" className="-mx-1 flex flex-wrap gap-1">
                {skills.map((skill) => {
                  const pressed = skill.id === active.id
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      aria-pressed={pressed}
                      onClick={() => setActive(skill)}
                      className="relative min-h-11 rounded-xl px-4 font-semibold"
                    >
                      {pressed && <motion.span layoutId="skill" transition={glide} className="absolute inset-0 rounded-xl bg-accent" />}
                      <span className={`relative transition-colors duration-200 ${pressed ? 'text-ground' : 'text-muted hover:text-text'}`}>{skill.name}</span>
                    </button>
                  )
                })}
              </div>
            </LayoutGroup>
            <div aria-live="polite" className="mt-4 min-h-14 px-3">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p key={active.id} variants={swap} initial="hidden" animate="show" exit="exit" className="text-lg text-text/85">
                  {active.role}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <motion.ul
          ref={wallRef}
          variants={stagger(0.035)}
          initial="hidden"
          whileInView="show"
          viewport={inViewOnce}
          className="mt-16 grid grid-cols-3 gap-2 lg:mt-24 lg:grid-cols-5 lg:gap-4"
        >
          {projects.map((project, i) => (
            <motion.li key={project.id} variants={reveal}>
              <motion.div style={{ y: (i % columns) % 2 ? rise : sink }}>
                <Tile project={project} isLit={lit.has(project.id)} onOpen={onOpen} />
              </motion.div>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}

function Tile({ project, isLit, onOpen }) {
  return (
    <motion.button
      type="button"
      aria-label={`${project.title}${isLit ? ', uses this skill' : ''}`}
      onClick={() => onOpen(project.id)}
      initial={false}
      animate={{ opacity: isLit ? 1 : 0.3, scale: isLit ? 1.04 : 0.94 }}
      whileHover={{ opacity: 1, scale: 1.06 }}
      whileFocus={{ opacity: 1 }}
      transition={{ ...glide, opacity: { duration: 0.4 } }}
      className="group relative block aspect-4/3 w-full overflow-hidden rounded-xl bg-raised lg:rounded-2xl"
    >
      <Preview project={project} sizes="(min-width: 64rem) 19vw, 31vw" />
      <motion.span
        aria-hidden="true"
        initial={false}
        animate={{ opacity: isLit ? 1 : 0 }}
        className="absolute inset-0 rounded-[inherit] shadow-[inset_0_0_0_2px_var(--color-accent)]"
      />
    </motion.button>
  )
}
