import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, LayoutGroup, motion, useMotionTemplate, useTransform } from 'framer-motion'
import { heroProjects, intro } from '../data/showcase'
import { ease, float, glide, reveal, rise, stagger } from '../motion/presets.ts'
import { useParallax, usePointer } from '../motion/useDepth'
import { LongPage, PageWindow, Phone } from '../ui/Frames'
import { preloadPage } from '../ui/images'
import Layers from '../ui/Layers'
import Preview from '../ui/Preview'

// Keep in step with the preload link in index.html.
const HERO_SIZES = '(min-width: 64rem) 60vw, 92vw'
const tabId = (project) => `hero-tab-${project.id}`
const shortTitle = (project) => project.title.split(':')[0]

/** The work is the light source: the page on stage lights the whole opening in its own colour. */
export default function Hero({ onOpen }) {
  const ref = useRef(null)
  const [index, setIndex] = useState(0)
  const project = heroProjects[index]
  const pointer = usePointer()

  const leave = ['start start', 'end start']
  const pan = useParallax(ref, [0, 1], leave)
  const page = useMotionTemplate`translateY(calc((100cqh - 100%) * ${pan}))`
  const stageY = useParallax(ref, [0, 120], leave)
  const phoneY = useParallax(ref, [0, -90], leave)
  const rotateY = useTransform(pointer.x, (v) => -7 + v * 4)
  const rotateX = useTransform(pointer.y, (v) => 3 - v * 3)
  const phoneX = useTransform(pointer.x, (v) => v * -22)
  const phoneTilt = useTransform(pointer.y, (v) => v * -14)

  // Fetch the other pages once things are quiet, so a switch never opens onto a blank.
  useEffect(() => {
    if (navigator.connection?.saveData) return
    const timer = setTimeout(() => heroProjects.forEach((p) => preloadPage(p, HERO_SIZES)), 2500)
    return () => clearTimeout(timer)
  }, [])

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
      ref={ref}
      id="home"
      aria-label="Introduction"
      variants={stagger(0.1, 0.1)}
      initial="hidden"
      animate="show"
      onPointerMove={pointer.onPointerMove}
      onPointerLeave={pointer.onPointerLeave}
      className="hero"
    >
      <AnimatePresence initial={false}>
        <motion.div
          key={project.id}
          aria-hidden="true"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.9, ease: 'easeInOut' }}
          style={{ '--glow': project.glow }}
          className="absolute inset-0 -z-2 bg-[radial-gradient(70%_75%_at_72%_45%,color-mix(in_oklab,var(--glow)_55%,transparent),transparent),radial-gradient(45%_50%_at_5%_100%,color-mix(in_oklab,var(--glow)_28%,transparent),transparent)]"
        />
      </AnimatePresence>

      <div className="wrap pt-24 lg:pt-32">
        <h1 className="text-hero drop-shadow-[0_4px_30px_rgb(11_17_20/0.55)]">
          {intro.headline.map((line, i) => (
            <span key={line} className="-mb-[0.18em] block overflow-hidden pb-[0.18em]">
              <motion.span variants={rise} className="block">
                {line}
                {i < intro.headline.length - 1 && ' '}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div variants={reveal} className="mt-6 max-w-sm lg:mt-8">
          <p className="text-lg text-text/85">{intro.line}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#contact" className="btn btn-accent">Get in touch</a>
            <button type="button" onClick={() => onOpen(project.id)} className="btn">Open {shortTitle(project)}</button>
          </div>
        </motion.div>
      </div>

      <div id="hero-stage" role="tabpanel" aria-labelledby={tabId(project)} className="hero-stage">
        <motion.div style={{ y: stageY }} className="hero-window">
          <motion.div
            variants={{ hidden: { opacity: 0, y: 180, scale: 0.92 }, show: { opacity: 1, y: 0, scale: 1, transition: { duration: 1.4, ease } } }}
            style={{ rotateX, rotateY }}
            className="size-full"
          >
            <PageWindow project={project} className="size-full">
              <Layers id={project.id}>
                <motion.div style={{ transform: page }}>
                  <LongPage project={project} sizes={HERO_SIZES} eager />
                </motion.div>
              </Layers>
            </PageWindow>
          </motion.div>
        </motion.div>

        <motion.div style={{ y: phoneY }} className="hero-phone">
          <motion.div
            variants={{ hidden: { opacity: 0, y: 260, rotate: 8 }, show: { opacity: 1, y: 0, rotate: 0, transition: { ...float, delay: 0.55, opacity: { duration: 0.4, delay: 0.55 } } } }}
          >
            <motion.div style={{ x: phoneX, y: phoneTilt }} className="relative aspect-390/844">
              <Layers id={project.id} delay={0.12}>
                <Phone project={project} eager className="size-full" />
              </Layers>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div variants={reveal} className="wrap mt-auto pb-6 lg:pb-8">
        <LayoutGroup id="hero">
          <div
            role="tablist"
            aria-label="Featured projects"
            onKeyDown={handleKeyDown}
            className="grid grid-cols-2 gap-1.5 rounded-2xl bg-raised/90 p-1.5 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.09),inset_0_1px_0_rgb(255_255_255/0.2),0_30px_60px_-20px_rgb(0_0_0/0.8)] lg:grid-cols-4"
          >
            {heroProjects.map((p, i) => {
              const selected = i === index
              return (
                <button
                  key={p.id}
                  id={tabId(p)}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  aria-controls="hero-stage"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setIndex(i)}
                  onPointerEnter={() => preloadPage(p, HERO_SIZES)}
                  className="group relative flex min-h-14 items-center gap-4 rounded-xl p-2 text-left"
                >
                  {selected && (
                    <motion.span
                      layoutId="on-stage"
                      transition={glide}
                      className="absolute inset-0 rounded-xl bg-white/12 shadow-[inset_0_0_0_1px_var(--color-accent)]"
                    />
                  )}
                  <span className="relative hidden aspect-16/10 h-16 shrink-0 overflow-hidden rounded-lg lg:block">
                    <span className="block size-full transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none">
                      <Preview project={p} sizes="7rem" eager />
                    </span>
                  </span>
                  <span className="relative min-w-0 px-2 lg:px-0">
                    <span className="block truncate font-semibold">{shortTitle(p)}</span>
                    <span className="block truncate text-sm text-muted">{p.hook}</span>
                  </span>
                </button>
              )
            })}
          </div>
        </LayoutGroup>
      </motion.div>
    </motion.section>
  )
}
