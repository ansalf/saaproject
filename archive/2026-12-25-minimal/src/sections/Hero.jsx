import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { heroProjects, intro } from '../data/showcase'
import { glide, reveal, stagger, swap } from '../motion/presets.ts'
import { preloadShot } from '../ui/images'
import Preview from '../ui/Preview'

// Keep in step with the preload link in index.html.
const HERO_SIZES = '(min-width: 88rem) 81rem, 94vw'
const tabId = (project) => `hero-tab-${project.id}`

/** One line of identity, one action, and the real work straight away. */
export default function Hero({ onOpen }) {
  const [index, setIndex] = useState(0)
  const project = heroProjects[index]

  const handleKeyDown = (event) => {
    const last = heroProjects.length - 1
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    setIndex(next)
    document.getElementById(tabId(heroProjects[next]))?.focus()
  }

  return (
    <motion.section
      id="home"
      aria-label="Introduction"
      variants={stagger(0.08)}
      initial="hidden"
      animate="show"
      className="wrap pt-6 pb-20 lg:pt-8 lg:pb-32"
    >
      <motion.div variants={reveal} className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <div>
          <h1 className="text-hero">{intro.headline}</h1>
          <p className="mt-3 text-muted lg:text-lg">{intro.line}</p>
        </div>
        <a href="#contact" className="btn btn-accent">Get in touch</a>
      </motion.div>

      <motion.div variants={reveal} className="mt-8 lg:mt-10">
        <div role="tablist" aria-label="Featured projects" onKeyDown={handleKeyDown} className="-mx-4 flex gap-6 overflow-x-auto px-4 [scrollbar-width:none] sm:gap-8">
          {heroProjects.map((p, i) => {
            const selected = i === index
            return (
              <button
                key={p.id}
                id={tabId(p)}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="hero-preview"
                tabIndex={selected ? 0 : -1}
                onClick={() => setIndex(i)}
                onPointerEnter={() => preloadShot(p, HERO_SIZES)}
                onFocus={() => preloadShot(p, HERO_SIZES)}
                className={`relative min-h-12 shrink-0 font-medium whitespace-nowrap -outline-offset-2 transition-colors duration-200 ${
                  selected ? '' : 'text-muted hover:text-text'
                }`}
              >
                {p.title.split(':')[0]}
                {selected && <motion.span layoutId="hero-tab" transition={glide} className="absolute inset-x-0 bottom-0 h-0.5 bg-accent" />}
              </button>
            )
          })}
        </div>

        <div id="hero-preview" role="tabpanel" aria-labelledby={tabId(project)}>
          <div className="frame mt-3 aspect-16/10 lg:aspect-auto lg:h-[clamp(24rem,62svh,46rem)]">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={project.id} variants={swap} initial="hidden" animate="show" exit="exit" className="size-full">
                <Preview project={project} sizes={HERO_SIZES} eager />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="mt-2 flex items-center justify-between gap-6">
            <p className="text-muted">{project.hook}</p>
            <div className="flex gap-6">
              <button type="button" onClick={() => onOpen(project.id)} className="link">Details</button>
              <a href={project.links[0].url} target="_blank" rel="noopener noreferrer" className="link">
                Visit <ArrowUpRight size={18} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.section>
  )
}
