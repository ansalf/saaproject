import { useRef, useState } from 'react'
import { motion, useTransform } from 'framer-motion'
import { ArrowUpRight, ChevronDown, FileText, Mail } from 'lucide-react'
import { heroProjects, intro, shortTitle } from '../data/showcase'
import { CV_URL, EMAIL } from '../data/site'
import { ease, float, reveal, stagger } from '../motion/presets.ts'
import { useParallax, usePointer } from '../motion/useDepth'
import { Lines } from '../ui/Bits'
import DotWave from '../ui/DotWave'
import { phone } from '../ui/images'
import Layers from '../ui/Layers'
import Preview from '../ui/Preview'

const count = heroProjects.length
const word = { hidden: { opacity: 0.2 }, show: { opacity: 1, transition: { duration: 0.6 } } }

/** Where a phone stands, by its distance from the front one: -2, -1, 0, 1, 2. */
const spots = {
  0: { x: '0%', y: '0%', scale: 1 },
  1: { x: '82%', y: '7%', scale: 0.84 },
  2: { x: '130%', y: '15%', scale: 0.68 },
}
function spotFor(offset) {
  const spot = spots[Math.abs(offset)]
  return offset < 0 ? { ...spot, x: `-${spot.x}` } : spot
}

export default function Hero({ onOpen }) {
  const ref = useRef(null)
  const [front, setFront] = useState(0)
  const project = heroProjects[front]
  const pointer = usePointer()
  const leave = ['start start', 'end start']
  const fanY = useParallax(ref, [0, -70], leave)
  const waveY = useParallax(ref, [0, 110], leave)
  const waveX = useTransform(pointer.x, (v) => v * -24)
  const fanX = useTransform(pointer.x, (v) => v * 14)

  return (
    <section
      ref={ref}
      id="home"
      aria-label="Introduction"
      onPointerMove={pointer.onPointerMove}
      onPointerLeave={pointer.onPointerLeave}
      className="n-hero"
    >
      <motion.div aria-hidden="true" style={{ y: waveY, x: waveX }} className="absolute -inset-x-8 top-[38%] -z-2 h-[42%]">
        <DotWave className="size-full" />
      </motion.div>

      <div className="n-wrap grid gap-x-10 gap-y-10 pt-32 lg:grid-cols-[1fr_minmax(20rem,28rem)] lg:pt-[clamp(8.5rem,24svh,16rem)]">
        <Lines
          as="h1"
          onLoad
          className="n-h1"
          lines={[intro.headline[0], <span key="b" className="n-serif n-fade n-fade-up inline-block whitespace-nowrap">{intro.headline[1]}</span>]}
        />
        <motion.div variants={stagger(0.05, 0.5)} initial="hidden" animate="show" className="lg:pt-6">
          <p className="indent-16 text-xl leading-tight lg:text-2xl lg:leading-tight">
            {intro.line.split(' ').map((w, i) => (
              <motion.span key={i} variants={word}>{w} </motion.span>
            ))}
          </p>
          <motion.div variants={reveal} className="mt-6 flex items-center justify-between border-t border-line pt-5">
            <a href="#contact" className="link text-lg font-semibold text-text!">Contact me</a>
            <span className="flex gap-2">
              <a href={`mailto:${EMAIL}`} aria-label="Email Anissa" className="n-round"><Mail size={18} aria-hidden="true" /></a>
              <a href={CV_URL} target="_blank" rel="noopener noreferrer" aria-label="Résumé (PDF)" className="n-round"><FileText size={18} aria-hidden="true" /></a>
            </span>
          </motion.div>
        </motion.div>
      </div>

      <motion.div style={{ y: fanY }} className="n-fan">
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, y: 160 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease, delay: 0.2 }}
          className="n-arch"
        />
        <motion.div style={{ x: fanX }} role="group" aria-label="Featured projects">
          {heroProjects.map((p, i) => {
            const offset = ((i - front + count + 2) % count) - 2
            return (
              <motion.button
                key={p.id}
                type="button"
                aria-label={offset === 0 ? `Open ${shortTitle(p)}` : `Bring ${shortTitle(p)} to the front`}
                onClick={() => (offset === 0 ? onOpen(p.id) : setFront(i))}
                initial={{ x: '0%', y: '90%', scale: 0.8, opacity: 0 }}
                animate={{ ...spotFor(offset), opacity: 1 }}
                whileHover={{ y: offset === 0 ? '-3%' : '2%' }}
                transition={{ ...float, opacity: { duration: 0.5 } }}
                style={{ zIndex: 3 - Math.abs(offset) }}
                className="n-phone"
              >
                {/* Grey underneath, colour fading in on top for the front one. */}
                <img src={phone(p.id)} alt="" className="absolute inset-0 size-full object-cover object-top brightness-[0.55] grayscale" />
                <motion.img
                  src={phone(p.id)}
                  alt=""
                  initial={false}
                  animate={{ opacity: offset === 0 ? 1 : 0 }}
                  transition={{ duration: 0.6 }}
                  className="absolute inset-0 size-full object-cover object-top"
                />
              </motion.button>
            )
          })}
        </motion.div>
      </motion.div>
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 -z-1 hidden h-44 bg-linear-to-t from-black to-transparent lg:block" />

      <motion.div
        variants={stagger(0.12, 0.7)}
        initial="hidden"
        animate="show"
        className="n-wrap pointer-events-none mt-4 flex flex-col gap-8 pb-10 *:pointer-events-auto lg:mt-auto lg:flex-row lg:items-end lg:justify-between"
      >
        <motion.div variants={reveal} className="lg:w-[min(19vw,17rem)]">
          <h2 className="text-base tracking-normal!">I work with</h2>
          <ul className="mt-3 grid grid-cols-2 gap-y-3 border-t border-line pt-4 text-muted">
            {intro.focus.map((item, i) => (
              <li key={item} className={i % 2 ? 'relative pl-4 before:absolute before:top-0 before:left-0 before:h-5 before:w-px before:rotate-20 before:bg-text' : ''}>{item}</li>
            ))}
          </ul>
        </motion.div>
        <motion.div variants={reveal} className="hidden w-[min(19vw,17rem)] lg:block">
          <h2 className="border-b border-line pb-3 text-base tracking-normal!">Featured</h2>
          <button type="button" onClick={() => onOpen(project.id)} className="group mt-4 block w-full text-left">
            <span className="relative block aspect-14/9 overflow-hidden rounded-xl bg-raised">
              <Layers id={project.id}><Preview project={project} sizes="17rem" eager /></Layers>
            </span>
            <span className="mt-3 flex items-center justify-between text-sm">
              {shortTitle(project)}
              <ArrowUpRight size={16} aria-hidden="true" className="text-muted group-hover:text-text" />
            </span>
          </button>
        </motion.div>
      </motion.div>

      <a href="#services" aria-label="Scroll to services" className="absolute bottom-8 left-1/2 hidden h-11 w-24 -translate-x-1/2 place-items-center rounded-full bg-black/40 shadow-[inset_0_0_0_1px_rgb(255_255_255/0.25)] backdrop-blur-md lg:grid">
        <ChevronDown size={24} aria-hidden="true" />
      </a>
    </section>
  )
}
