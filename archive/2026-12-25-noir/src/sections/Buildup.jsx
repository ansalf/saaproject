import { useRef } from 'react'
import { motion, useTransform } from 'framer-motion'
import { stats } from '../data/site'
import { useRazor, useSectionProgress } from '../motion/hooks'
import { inViewOnce, stagger } from '../motion/presets'
import Headline from '../ui/Headline'

/** Exploded view of a web build: three layers pull apart as you scroll. */
export default function Buildup() {
  const razor = useRazor()
  return (
    <section id="about" aria-labelledby="about-title" className="border-b border-steel bg-plate py-16 lg:py-24">
      <div className="wrap">
        <Headline id="about-title" lines={['From diagram', 'to working site']} />
        <div className="mt-10 grid items-center gap-x-12 gap-y-10 lg:mt-4 lg:grid-cols-[1.5fr_1fr]">
          <Exploded />
          <div>
            <p className="max-w-md leading-relaxed">Informatics Engineering graduate. I work on all three layers.</p>
            <motion.dl
              variants={stagger(0.07)}
              initial="hidden"
              whileInView="show"
              viewport={inViewOnce}
              className="mt-6 border-t border-steel"
            >
              {stats.map((stat) => (
                <div key={stat.label} className="border-b border-steel">
                  <motion.div variants={razor} custom={1} className="flex items-center justify-between gap-6 py-3">
                    <dt className="text-meta uppercase">{stat.label}</dt>
                    <dd className="font-display text-panel text-signal">{stat.value}</dd>
                  </motion.div>
                </div>
              ))}
            </motion.dl>
          </div>
        </div>
      </div>
    </section>
  )
}

const HALF = 190
// Maps a flat 100×100 drawing onto an isometric plate.
const iso = `matrix(${HALF / 100} ${HALF / 200} ${-HALF / 100} ${HALF / 200} 200 ${-HALF / 2})`

const layers = [
  {
    label: 'Frontend',
    y: 110,
    art: (
      <>
        <path d="M0 14H100" />
        <rect x="8" y="24" width="50" height="38" className="fill-signal" />
        <path d="M66 28H92M66 38H92M66 48H82M8 74H92M8 84H70" />
      </>
    ),
  },
  { label: 'Webflow CMS', y: 270, art: <path d="M33 0V100M67 0V100M0 33H100M0 67H100" /> },
  {
    label: 'Architecture',
    y: 430,
    art: (
      <>
        <rect x="8" y="10" width="30" height="34" />
        <rect x="60" y="10" width="30" height="34" />
        <rect x="60" y="58" width="30" height="34" />
        <path d="M8 20H38M60 20H90M60 68H90M38 27H60M49 27V75H60" />
      </>
    ),
  },
]

function Exploded() {
  const ref = useRef(null)
  const progress = useSectionProgress(ref, ['start 0.95', 'center 0.65'])
  return (
    <div ref={ref}>
      <svg
        viewBox="0 -10 690 560"
        role="img"
        aria-label="A web build in three layers: frontend on top, Webflow CMS in the middle, system architecture underneath"
        className="w-full"
      >
        {[...layers].reverse().map((layer) => (
          <Layer key={layer.label} layer={layer} progress={progress} />
        ))}
      </svg>
    </div>
  )
}

function Layer({ layer, progress }) {
  const packed = 270 + (layer.y - 270) * 0.14
  const y = useTransform(progress, [0, 1], [packed, layer.y])
  const labelOpacity = useTransform(progress, [0.55, 0.8], [0, 1])
  return (
    <motion.g style={{ y }}>
      <path
        d={`M${200 - HALF} 0V14L200 ${HALF / 2 + 14}L${200 + HALF} 14V0`}
        className="fill-steel stroke-bone"
      />
      <g transform={iso} className="fill-none stroke-bone *:[vector-effect:non-scaling-stroke]" strokeWidth="1.5">
        <rect width="100" height="100" className="fill-obsidian" />
        {layer.art}
      </g>
      <motion.g style={{ opacity: labelOpacity }}>
        <path d={`M${200 + HALF} 7H436`} className="stroke-signal" strokeWidth="2" />
        <text x="446" y="20" className="fill-bone font-display text-[40px]">{layer.label}</text>
      </motion.g>
    </motion.g>
  )
}
