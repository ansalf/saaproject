import { useEffect, useId, useRef, useState } from 'react'
import {
  animate,
  AnimatePresence,
  motion,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { heroCopy, heroItems } from '../data/heroData'
import { projects } from '../data/projects'
import { fade, glide, lineRise, snap, stagger } from '../motion/presets'
import { preloadProjectMedia } from '../ui/images'
import ProjectMedia from '../ui/ProjectMedia'

/**
 * Typographic aperture. The name is a window: the current project shows through the
 * letters, and a round lens shows it sharp. Turning the lens ring changes the project,
 * and the new picture opens outwards from the lens and through the name.
 */
const iris = { ...glide, stiffness: 60, damping: 16 }
// Lens, letters and preloading all ask for the same file, so each picture downloads once.
const SIZES = '100vw'
const optionId = (project) => `lens-${project.id}`

// Node positions on the ring, in degrees clockwise from 12 o'clock (all on its left side).
const ANGLES = [322, 297, 272, 247]

/**
 * Line sizes come from the measured outlines of Anybody 800, so each line spans the
 * full width: size = width / ink width, x = minus the left side bearing.
 */
const WIDE = {
  height: 366,
  lines: [
    { text: 'Anissa', size: 212.3, x: -8.5, y: 166, stretch: '125%' },
    { text: 'Alifia Putri', size: 218.9, x: -3.7, y: 363, stretch: '75%' },
  ],
}
const NARROW = {
  height: 1064,
  lines: [
    { text: 'Anissa', size: 354.5, x: -6, y: 276, stretch: '75%' },
    { text: 'Alifia', size: 464.9, x: -7.9, y: 667, stretch: '75%' },
    { text: 'Putri', size: 472.6, x: -10.9, y: 1059, stretch: '75%' },
  ],
}

export default function Hero({ onOpen }) {
  const ref = useRef(null)
  const lensRef = useRef(null)
  const [index, setIndex] = useState(0)
  const depth = useDepth(ref)
  const item = heroItems[index]
  const { project, title } = item

  // Fetch the other pictures once the page is quiet, so the iris never opens onto a blank.
  useEffect(() => {
    if (navigator.connection?.saveData) return
    const timer = setTimeout(() => heroItems.forEach((h) => preloadProjectMedia(h.project, SIZES)), 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <MotionConfig reducedMotion="user" transition={glide}>
      <section
        ref={ref}
        id="home"
        aria-label="Introduction"
        data-tone={project.group}
        onPointerMove={depth.onPointerMove}
        onPointerLeave={depth.onPointerLeave}
        className="aperture-hero"
      >
        <h1 className="sr-only">{heroCopy.name.join(' ')}</h1>
        <LetterWindow shape={WIDE} item={item} depth={depth} className="hidden md:block" />
        <LetterWindow shape={NARROW} item={item} depth={depth} className="md:hidden" />

        <motion.div
          variants={stagger(0.08, 0.35)}
          initial="hidden"
          animate="show"
          className="aperture-copy"
        >
          <div className="overflow-hidden">
            <motion.p variants={lineRise} className="text-[clamp(0.8125rem,1.5vw,1.375rem)] font-medium">
              {heroCopy.hook}
            </motion.p>
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 sm:gap-x-7 lg:mt-6">
            <a href="#work" className="btn btn-solid rounded-full! px-4! sm:px-6!">
              See all {projects.length} projects <ArrowDown size={18} aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onOpen(project.id, lensRef.current)}
              className="inline-flex min-h-11 items-center gap-1.5 font-semibold underline decoration-2 underline-offset-4 hover:decoration-4"
            >
              Open {title} <ArrowUpRight size={18} aria-hidden="true" />
            </button>
          </div>
        </motion.div>

        <Lens lensRef={lensRef} index={index} onSelect={setIndex} depth={depth} />
      </section>
    </MotionConfig>
  )
}

/** Stacks pictures; each new one opens as a growing circle from `origin`. */
function Iris({ item, origin, children }) {
  const reduced = useReducedMotion()
  // Every change gets a new layer. Keyed by project, going A, B, A quickly would bring back
  // the old A underneath B.
  const [layer, setLayer] = useState({ id: item.project.id, turn: 0 })
  if (layer.id !== item.project.id) setLayer({ id: item.project.id, turn: layer.turn + 1 })

  return (
    <AnimatePresence>
      <motion.div
        key={layer.turn}
        // Reduced motion does not cover clip-path, so it gets a plain fade instead.
        initial={reduced ? { opacity: 0 } : { clipPath: `circle(0% at ${origin})` }}
        animate={reduced ? { opacity: 1 } : { clipPath: `circle(150% at ${origin})` }}
        exit={{ opacity: 0.99, transition: { duration: 1.4 } }} // stays put while it is covered
        transition={reduced ? fade : iris}
        className="absolute inset-0 overflow-hidden"
      >
        {children}
      </motion.div>
    </AnimatePresence>
  )
}

/** A page-coloured plate with the name cut out of it, over the moving picture. */
function LetterWindow({ shape, item, depth, className }) {
  const maskId = useId()
  const { project, fill } = item
  return (
    <div
      aria-hidden="true"
      style={{ '--ratio': 1000 / shape.height }}
      className={`aperture-letters ${className}`}
    >
      <div className="absolute inset-px overflow-hidden">
        <Iris item={item} origin="82% 125%">
          <motion.div style={{ x: depth.x, y: depth.y, scale: 1.08 }} className="size-full bg-ink">
            {project.image ? (
              <>
                <Picture project={project} framing={fill} className="saturate-150" />
                {/* Keeps pale pictures dark enough for the name to stay readable. */}
                <div style={{ opacity: fill.dim }} className="absolute inset-0 bg-ink mix-blend-multiply" />
              </>
            ) : (
              <NumberField value={project.cover.value} />
            )}
          </motion.div>
        </Iris>
      </div>
      <svg viewBox={`0 0 1000 ${shape.height}`} className="absolute inset-0 size-full">
        <mask id={maskId}>
          <rect width="1000" height={shape.height} fill="white" />
          {shape.lines.map((line) => (
            <text
              key={line.text}
              x={line.x}
              y={line.y}
              fontSize={line.size}
              style={{ fontFamily: 'var(--font-display)', fontWeight: 800, fontStretch: line.stretch }}
            >
              {line.text}
            </text>
          ))}
        </mask>
        <rect x="-2" y="-2" width="1004" height={shape.height + 4} mask={`url(#${maskId})`} className="fill-ground" />
      </svg>
    </div>
  )
}

/** Round preview with a selector ring: the marker travels along the ring to the chosen kind. */
function Lens({ lensRef, index, onSelect, depth }) {
  const item = heroItems[index]
  const { project, lens } = item
  const reduced = useReducedMotion()
  const angle = useMotionValue(ANGLES[0])

  useEffect(() => {
    const controls = animate(angle, ANGLES[index], reduced ? { duration: 0 } : { ...snap, stiffness: 160, damping: 23 })
    return () => controls.stop()
  }, [angle, index, reduced])

  const handleKeyDown = (event) => {
    const last = heroItems.length - 1
    const next = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowRight: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      ArrowLeft: index === 0 ? last : index - 1,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    onSelect(next)
    document.getElementById(optionId(heroItems[next].project))?.focus()
  }

  return (
    <div className="aperture-lens">
      <motion.div
        ref={lensRef}
        aria-hidden="true"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ ...iris, delay: 0.1 }}
        className="absolute inset-0 overflow-hidden rounded-full bg-ink"
      >
        <Iris item={item} origin="50% 50%">
          <motion.div style={{ x: depth.nearX, y: depth.nearY, scale: 1.08 }} className="size-full bg-ink">
            {project.image ? (
              <Picture project={project} framing={lens} />
            ) : (
              <div className="@container grid size-full place-content-center text-center text-(--tone)">
                <span className="font-display text-[14cqw] leading-none">{project.cover.value}</span>
                <span className="mt-[3cqw] text-[max(0.75rem,5cqw)] text-paper">{project.cover.label}</span>
              </div>
            )}
          </motion.div>
        </Iris>
      </motion.div>

      <svg aria-hidden="true" viewBox="0 0 100 100" className="aperture-ring -rotate-90">
        <motion.circle
          cx="50"
          cy="50"
          r="49.6"
          fill="none"
          stroke="currentColor"
          strokeWidth="0.55"
          pathLength="1"
          strokeDasharray="1"
          initial={{ strokeDashoffset: reduced ? 0 : 1 }}
          animate={{ strokeDashoffset: 0 }}
          transition={{ ...iris, delay: 0.3 }}
        />
      </svg>

      <motion.div aria-hidden="true" style={{ rotate: angle }} className="aperture-ring pointer-events-none">
        <span className="absolute top-0 left-1/2 size-8 -translate-1/2 rounded-full border-2 border-ink bg-(--tone) transition-colors duration-300" />
      </motion.div>

      <div role="radiogroup" aria-label="Kind of work shown" onKeyDown={handleKeyDown} className="aperture-ring">
        {heroItems.map(({ project: option, label }, i) => {
          const radians = (ANGLES[i] * Math.PI) / 180
          const checked = i === index
          return (
            <motion.button
              key={option.id}
              id={optionId(option)}
              type="button"
              role="radio"
              aria-checked={checked}
              tabIndex={checked ? 0 : -1}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ ...fade, delay: 0.6 + i * 0.07 }}
              data-tone={option.group}
              onPointerEnter={() => preloadProjectMedia(option, SIZES)}
              onFocus={() => preloadProjectMedia(option, SIZES)}
              onClick={() => onSelect(i)}
              style={{ left: `${50 + 50 * Math.sin(radians)}%`, top: `${50 - 50 * Math.cos(radians)}%` }}
              className={`aperture-option ${checked ? 'font-bold' : 'hover:underline'}`}
            >
              {label}
              <span
                aria-hidden="true"
                className={`size-4 rounded-full border-2 border-ink bg-(--tone) transition-opacity ${checked ? 'opacity-0' : ''}`}
              />
            </motion.button>
          )
        })}
      </div>
    </div>
  )
}

/** `framing` = { at, zoom }: which point of the picture to centre on, and how close. */
function Picture({ project, framing, className = '' }) {
  return (
    <div
      style={{ '--at': framing.at, '--zoom': framing.zoom }}
      className={`size-full [&_img]:origin-(--at) [&_img]:scale-(--zoom) [&_img]:object-(--at) ${className}`}
    >
      <ProjectMedia project={project} sizes={SIZES} eager large />
    </div>
  )
}

/** Rows of the project's real number, so letters have texture without a screenshot. */
function NumberField({ value }) {
  return (
    <div className="@container size-full overflow-hidden font-display text-[13cqw] leading-[0.92] whitespace-nowrap text-(--tone)">
      {[0, -22, -9, -31, -4, -17, -27].map((shift) => (
        <div key={shift} style={{ marginLeft: `${shift}cqw` }}>
          {Array(4).fill(value).join('  ')}
        </div>
      ))}
    </div>
  )
}

/** Pointer moves the two pictures in opposite directions; scrolling adds a slow drift. */
function useDepth(ref) {
  const reduced = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const x = useSpring(px, { stiffness: 90, damping: 20 })
  const pointerY = useSpring(py, { stiffness: 90, damping: 20 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  return {
    x: useTransform(x, (v) => v * -20),
    y: useTransform([pointerY, scrollYProgress], ([v, s]) => (reduced ? 0 : v * -6 + s * 12)),
    nearX: useTransform(x, (v) => v * 8),
    nearY: useTransform(pointerY, (v) => v * 8),
    onPointerMove: (event) => {
      if (reduced || event.pointerType !== 'mouse') return
      const box = event.currentTarget.getBoundingClientRect()
      px.set(((event.clientX - box.left) / box.width) * 2 - 1)
      py.set(((event.clientY - box.top) / box.height) * 2 - 1)
    },
    onPointerLeave: () => {
      px.set(0)
      py.set(0)
    },
  }
}
