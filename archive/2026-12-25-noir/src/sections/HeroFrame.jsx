import { useRef, useState } from 'react'
import {
  AnimatePresence,
  LayoutGroup,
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

const STAGE_SIZES = '100vw'
const tabId = (project) => `hero-tab-${project.id}`

/** The incoming picture is uncovered from the side you moved towards; the old one drifts under it. */
const uncover = {
  enter: (dir) => ({ clipPath: dir > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)', zIndex: 1 }),
  center: { clipPath: 'inset(0% 0% 0% 0%)', x: '0%', zIndex: 1 },
  exit: (dir) => ({ x: `${dir * -12}%`, zIndex: 0 }),
}
const counterMove = {
  enter: (dir) => ({ x: `${dir * 18}%` }),
  center: { x: '0%' },
}
const slowGlide = { ...glide, stiffness: 95, damping: 20 }

export default function HeroFrame({ onOpen }) {
  const ref = useRef(null)
  const [{ index, direction }, setState] = useState({ index: 0, direction: 1 })
  const { project, focus, zoom, title } = heroItems[index]
  const depth = useDepth(ref)

  const select = (next) => {
    if (next !== index) setState({ index: next, direction: next > index ? 1 : -1 })
  }

  return (
    <MotionConfig reducedMotion="user" transition={glide}>
      <section
        ref={ref}
        id="home"
        aria-label="Introduction"
        data-tone={project.group}
        onPointerMove={depth.onPointerMove}
        onPointerLeave={depth.onPointerLeave}
        className="hero-frame"
      >
        <motion.div
          id="hero-stage"
          role="tabpanel"
          aria-labelledby={tabId(project)}
          initial={{ clipPath: 'inset(12% 8% 12% 38% round 28px)' }}
          animate={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
          transition={slowGlide}
          className="hero-stage"
        >
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={project.id}
              custom={direction}
              variants={uncover}
              initial="enter"
              animate="center"
              exit="exit"
              transition={slowGlide}
              className="absolute inset-0 overflow-hidden bg-ink"
            >
              <motion.div custom={direction} variants={counterMove} transition={slowGlide} className="size-full">
                <motion.div
                  style={{ x: depth.x, y: depth.y, scale: 1.05, '--focus': focus, '--zoom': zoom }}
                  className="size-full [&_img]:origin-[0%_40%] [&_img]:object-(--focus) lg:[&_img]:scale-(--zoom)"
                >
                  {project.image ? (
                    <ProjectMedia project={project} sizes={STAGE_SIZES} eager large />
                  ) : (
                    <Figure {...project.cover} />
                  )}
                </motion.div>
              </motion.div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        <Switcher index={index} onSelect={select} />

        <motion.div variants={stagger(0.08, 0.15)} initial="hidden" animate="show" className="hero-plate">
          <h1 className="text-[clamp(2.6rem,5.4vw,5.75rem)] leading-[0.98]">
            {heroCopy.name.map((line) => (
              <span key={line} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
                <motion.span variants={lineRise} className="block">{line}</motion.span>
              </span>
            ))}
          </h1>
          <div className="mt-4 overflow-hidden">
            <motion.p variants={lineRise} className="text-[clamp(0.875rem,1.4vw,1.25rem)] sm:whitespace-nowrap">
              {heroCopy.hook}
            </motion.p>
          </div>
          <a href="#work" className="btn btn-solid mt-6">
            See all {projects.length} projects <ArrowDown size={18} aria-hidden="true" />
          </a>
        </motion.div>

        <motion.div style={{ x: depth.nearX, y: depth.nearY }} className="hero-caption">
          <motion.button
            layout
            type="button"
            style={{ borderRadius: 16 }}
            whileTap={{ scale: 0.98 }}
            onClick={(e) => onOpen(project.id, e.currentTarget)}
            className="flex items-center gap-4 bg-(--tone) py-3 pr-4 pl-5 text-left transition-colors duration-300"
          >
            <motion.span layout="position" key={project.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={fade}>
              <span className="block font-semibold lg:text-lg">{title}</span>
              <span className="block text-meta">{project.hook}</span>
            </motion.span>
            <motion.span layout="position"><ArrowUpRight size={24} aria-hidden="true" /></motion.span>
            <span className="sr-only">, open project</span>
          </motion.button>
        </motion.div>
      </section>
    </MotionConfig>
  )
}

/** Tabs sit in a notch cut from the frame. On phones only the active tab shows its label. */
function Switcher({ index, onSelect }) {
  const handleKeyDown = (event) => {
    const last = heroItems.length - 1
    const next = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (next === undefined) return
    event.preventDefault()
    onSelect(next)
    document.getElementById(tabId(heroItems[next].project))?.focus()
  }

  return (
    <LayoutGroup id="hero">
      <motion.div
        role="tablist"
        aria-label="Kinds of work"
        initial={{ y: '-110%' }}
        animate={{ y: '0%' }}
        transition={{ ...glide, delay: 0.25 }}
        onKeyDown={handleKeyDown}
        className="hero-switcher"
      >
        {heroItems.map(({ project, label }, i) => {
          const isActive = i === index
          return (
            <motion.button
              key={project.id}
              layout
              style={{ borderRadius: 12 }}
              type="button"
              role="tab"
              id={tabId(project)}
              aria-label={label}
              aria-selected={isActive}
              aria-controls="hero-stage"
              tabIndex={isActive ? 0 : -1}
              data-tone={project.group}
              onPointerEnter={() => preloadProjectMedia(project, STAGE_SIZES)}
              onFocus={() => preloadProjectMedia(project, STAGE_SIZES)}
              onClick={() => onSelect(i)}
              className="relative flex min-h-11 min-w-11 items-center justify-center gap-2 px-3 text-meta font-semibold whitespace-nowrap lg:px-4"
            >
              {isActive && (
                <motion.span
                  layoutId="hero-tab"
                  transition={snap}
                  style={{ borderRadius: 12 }}
                  className="absolute inset-0 bg-(--tone)"
                />
              )}
              <motion.span
                layout="position"
                aria-hidden="true"
                className="relative size-3.5 rounded-sm border-2 border-ink bg-(--tone)"
              />
              <motion.span layout="position" className={`relative ${isActive ? '' : 'hidden lg:inline'}`}>
                {label}
              </motion.span>
            </motion.button>
          )
        })}
      </motion.div>
    </LayoutGroup>
  )
}

/** Full-stage version of a number cover, for lead projects without a screenshot. */
function Figure({ value, label }) {
  return (
    <div className="@container size-full">
      <p className="px-[6cqw] pt-[max(5.5rem,9cqw)] text-(--tone)">
        <span className="block font-display text-[15.5cqw] leading-none">{value}</span>
        <span className="mt-[1.5cqw] block text-[max(1.125rem,2.2cqw)] text-paper">{label}</span>
      </p>
    </div>
  )
}

/**
 * Two depth planes from the pointer, plus a slow scroll drift on the picture.
 * Mouse only; still under reduced motion. No React renders while moving.
 */
function useDepth(ref) {
  const reduced = useReducedMotion()
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const x = useSpring(px, { stiffness: 90, damping: 20 })
  const pointerY = useSpring(py, { stiffness: 90, damping: 20 })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })

  return {
    x: useTransform(x, (v) => v * -16),
    y: useTransform([pointerY, scrollYProgress], ([v, s]) => (reduced ? 0 : v * -10 + s * 14)),
    nearX: useTransform(x, (v) => v * 8),
    nearY: useTransform(pointerY, (v) => v * 6),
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
