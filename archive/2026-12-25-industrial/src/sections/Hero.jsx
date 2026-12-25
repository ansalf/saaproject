import { useEffect, useRef, useState } from 'react'
import {
  animate,
  motion,
  MotionConfig,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { heroCopy, heroItems } from '../data/heroData'
import { projects } from '../data/projects'
import { openTo } from '../data/site'
import { stackItems } from '../data/stackData'
import { useSectionProgress } from '../motion/hooks'
import { cut, glide, slam, snap } from '../motion/presets'
import Feed from '../ui/Feed'
import { preloadProjectMedia } from '../ui/images'
import ProjectMedia from '../ui/ProjectMedia'

const SIZES = '100vw'
const optionId = (project) => `slit-${project.id}`

/**
 * Oversized stencil + spec rail. The name is two armour plates. They start shut, slam apart
 * to open a slit onto the work, and clamp for a moment each time the build changes.
 */
export default function Hero({ onOpen }) {
  const ref = useRef(null)
  const feedRef = useRef(null)
  const reduced = useReducedMotion()
  const [index, setIndex] = useState(0)
  const item = heroItems[index]

  // One value drives both plates and the slit: 1 = shut, 0 = open.
  const jaw = useMotionValue(reduced ? 0 : 1)
  const slit = useMotionTemplate`inset(calc(${jaw} * 50%) 0%)`
  const topPlate = useMotionTemplate`translateY(calc(${jaw} * var(--travel)))`
  const lowPlate = useMotionTemplate`translateY(calc(${jaw} * var(--travel) * -1))`

  const progress = useSectionProgress(ref, ['start start', 'end start'], 0)
  const shearLeft = useTransform(progress, [0, 1], ['0%', '-14%'])
  const shearRight = useTransform(progress, [0, 1], ['0%', '10%'])
  const feedY = useTransform(progress, [0, 1], ['0%', '14%'])

  useEffect(() => {
    if (reduced) return
    const controls = animate(jaw, 0, { ...slam, delay: 0.35 })
    return () => controls.stop()
  }, [jaw, reduced])

  // Fetch the other pictures once the page is quiet, so the slit never opens onto a blank.
  useEffect(() => {
    if (navigator.connection?.saveData) return
    const timer = setTimeout(() => heroItems.forEach((h) => preloadProjectMedia(h.project, SIZES)), 2000)
    return () => clearTimeout(timer)
  }, [])

  const select = (next) => {
    if (next === index) return
    setIndex(next)
    if (!reduced) animate(jaw, [0, 0.16, 0], { duration: 0.42, times: [0, 0.3, 1], ease: ['easeIn', cut.ease] })
  }

  const [first, rest] = heroCopy.name

  return (
    <MotionConfig reducedMotion="user" transition={glide}>
      <section ref={ref} id="home" aria-label="Introduction" className="rig">
        <h1 className="sr-only">{heroCopy.name.join(' ')}</h1>

        <div className="relative z-2 flex items-end justify-between gap-8 px-4 pt-5 lg:px-8 lg:pt-7">
          <motion.div aria-hidden="true" style={{ transform: topPlate }}>
            <motion.div style={{ x: shearLeft }} className="-mb-3"><Plate>{first}</Plate></motion.div>
          </motion.div>
          <Readout className="hidden lg:grid" />
        </div>

        <motion.div style={{ clipPath: slit }} className="rig-slit">
          <Selector index={index} onSelect={select} />
          <div ref={feedRef} aria-hidden="true" className="rig-feed marks">
            <motion.div style={{ y: feedY }} className="absolute inset-0">
              <Feed id={item.project.id}>
                <Picture item={item} />
              </Feed>
            </motion.div>
          </div>
        </motion.div>

        <motion.div aria-hidden="true" style={{ transform: lowPlate }} className="relative z-2 px-4 lg:px-8">
          <motion.div style={{ x: shearRight }} className="pt-3 pb-4 lg:-mt-3 lg:flex lg:gap-[calc(var(--name)*0.18)] lg:pt-0 lg:pb-5">
            {rest.split(' ').map((word) => (
              <Plate key={word}>{word}</Plate>
            ))}
          </motion.div>
        </motion.div>

        <SpecRail item={item} onOpen={() => onOpen(item.project.id, feedRef.current)} />
      </section>
    </MotionConfig>
  )
}

function Plate({ children }) {
  return <span className="rig-line">{children}</span>
}

/** Fixed facts, set like the plate on a machine. */
function Readout({ className }) {
  return (
    <dl className={`grid-cols-[auto_auto] gap-x-6 gap-y-1 pb-6 text-meta uppercase ${className}`}>
      <dt className="text-ash">Base</dt>
      <dd>Malang, Indonesia</dd>
      <dt className="text-ash">Grid</dt>
      <dd>7.98° S, 112.63° E</dd>
      <dt className="text-ash">Open to</dt>
      <dd>
        {openTo.map((role) => (
          <span key={role} className="block">{role}</span>
        ))}
      </dd>
    </dl>
  )
}

function Selector({ index, onSelect }) {
  const handleKeyDown = (event) => {
    const last = heroItems.length - 1
    const forward = index === last ? 0 : index + 1
    const back = index === 0 ? last : index - 1
    const next = { ArrowDown: forward, ArrowRight: forward, ArrowUp: back, ArrowLeft: back }[event.key]
    if (next === undefined) return
    event.preventDefault()
    onSelect(next)
    document.getElementById(optionId(heroItems[next].project))?.focus()
  }

  return (
    <div
      role="radiogroup"
      aria-label="Kind of work shown"
      onKeyDown={handleKeyDown}
      className="order-last grid grid-cols-4 divide-x divide-steel border-t border-steel lg:order-none lg:grid-cols-1 lg:divide-x-0 lg:divide-y lg:border-t-0 lg:border-r"
    >
      {heroItems.map(({ project, code, label }, i) => {
        const checked = i === index
        return (
          <button
            key={project.id}
            id={optionId(project)}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={label}
            tabIndex={checked ? 0 : -1}
            onPointerEnter={() => preloadProjectMedia(project, SIZES)}
            onClick={() => onSelect(i)}
            className="relative flex min-h-12 items-center justify-center -outline-offset-4 hover:bg-steel/40 focus-visible:outline-bone lg:min-h-0 lg:justify-start lg:px-8"
          >
            {checked && <motion.span layoutId="slit-active" transition={snap} className="absolute inset-0 bg-signal" />}
            <span className={`relative font-display text-cell transition-colors duration-100 ${checked ? 'text-obsidian' : ''}`}>
              <span className="lg:hidden">{code}</span>
              <span className="hidden lg:inline">{label}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}

function Picture({ item }) {
  const { project, slit } = item
  if (!project.image) {
    return (
      <div className="flex size-full items-center justify-center gap-[3%] bg-bone text-obsidian [container-type:size]">
        <span className="font-display text-[min(78cqh,24cqw)] leading-none">{project.cover.value}</span>
        <span className="max-w-32 text-meta font-bold uppercase">{project.cover.label}</span>
      </div>
    )
  }
  return (
    <div style={{ '--at': slit }} className="size-full brightness-90 contrast-125 grayscale [&_img]:object-(--at)">
      <ProjectMedia project={project} sizes={SIZES} eager large />
    </div>
  )
}

function SpecRail({ item, onOpen }) {
  const { project, title } = item
  return (
    <div className="relative z-2 grid grid-cols-2 border-t border-steel bg-obsidian lg:grid-cols-[1.5fr_auto_1.3fr_auto] lg:divide-x lg:divide-steel">
      <Cell label="Role" className="col-span-2 border-b border-steel lg:col-span-1 lg:border-b-0">
        <span className="lg:hidden">{heroCopy.hook}</span>
        <span className="hidden lg:inline">Frontend and Webflow developer</span>
      </Cell>
      <Cell label="Stack" className="hidden lg:block">{stackItems.length} tools</Cell>
      <button
        type="button"
        onClick={onOpen}
        className="group relative px-4 py-3 text-left -outline-offset-4 lg:px-8 lg:py-5"
      >
        <span aria-hidden="true" className="sweep" />
        <span className="relative block transition-colors group-hover:text-obsidian group-focus-visible:text-obsidian">
          <span className="block text-meta text-ash uppercase group-hover:text-obsidian group-focus-visible:text-obsidian">Active build</span>
          <span className="mt-1 flex items-center justify-between gap-3 font-bold">
            <span><span className="sr-only">Open </span>{title}{project.year && <span className="hidden sm:inline">, {project.year}</span>}</span>
            <ArrowUpRight size={18} aria-hidden="true" className="shrink-0" />
          </span>
        </span>
      </button>
      <a
        href="#work"
        className="flex items-center justify-between gap-4 bg-signal px-4 font-bold text-obsidian -outline-offset-4 hover:bg-bone focus-visible:outline-obsidian lg:px-8"
      >
        See all {projects.length} projects <ArrowDown size={18} aria-hidden="true" className="shrink-0" />
      </a>
    </div>
  )
}

function Cell({ label, className = '', children }) {
  return (
    <div className={`px-4 py-3 lg:px-8 lg:py-5 ${className}`}>
      <p className="text-meta text-ash uppercase">{label}</p>
      <p className="mt-1 font-bold">{children}</p>
    </div>
  )
}
