import { useRef } from 'react'
import { motion, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { contactLinks, EMAIL } from '../data/site'
import { heroProjects } from '../data/showcase'
import { inViewOnce, reveal, stagger } from '../motion/presets.ts'
import { useParallax } from '../motion/useDepth'
import CopyButton from '../ui/CopyButton'
import Headline from '../ui/Headline'
import Preview from '../ui/Preview'

/** Closing scene: the four stage pages fan out from behind the edge as you arrive. */
export default function Contact() {
  const ref = useRef(null)
  const spread = useParallax(ref, [0.25, 1], ['start end', 'end end'], 1)

  return (
    <footer id="contact" className="px-3 py-3 lg:px-6 lg:py-6">
      <div ref={ref} style={{ '--glow': '#7a35ff', '--lx': '18%' }} className="lit mx-auto flex max-w-[112rem] flex-col items-center px-5 pt-20 text-center lg:pt-32">
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-1 bg-[radial-gradient(55%_70%_at_85%_100%,rgb(31_99_255/0.55),transparent),radial-gradient(40%_50%_at_50%_100%,rgb(18_144_156/0.5),transparent)]"
        />
        <Headline lines={['Your project', 'next?']} className="text-hero!" />
        <motion.div variants={stagger(0.1, 0.2)} initial="hidden" whileInView="show" viewport={inViewOnce}>
          <motion.p variants={reveal} className="mt-6 text-lg text-text/85">Open to frontend, Webflow and IT project roles.</motion.p>
          <motion.div variants={reveal} className="mt-8 flex flex-wrap justify-center gap-3">
            <a href={`mailto:${EMAIL}`} className="btn btn-accent">{EMAIL}</a>
            <CopyButton text={EMAIL} label="Copy" className="btn" />
          </motion.div>
        </motion.div>

        <div aria-hidden="true" className="relative mt-16 h-[34vw] w-full max-w-6xl lg:mt-20 lg:h-[19rem]">
          {heroProjects.map((project, i) => (
            <FanCard key={project.id} project={project} position={i - 1.5} spread={spread} />
          ))}
        </div>

        <div className="relative z-2 -mx-5 flex w-[calc(100%+2.5rem)] flex-wrap items-center justify-between gap-x-8 gap-y-1 bg-ground/85 px-5 py-4 text-sm lg:px-10">
          <p className="text-muted">© 2026 Anissa Alifia Putri</p>
          <ul className="flex flex-wrap gap-x-7">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })} className="link text-text">
                  {link.label} {link.external && <ArrowUpRight size={16} />}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

function FanCard({ project, position, spread }) {
  const x = useTransform(spread, (s) => `${-50 + position * 56 * s}%`)
  const rotate = useTransform(spread, (s) => position * 6 * s)
  const y = useTransform(spread, (s) => `${(1 - s) * 45 + Math.abs(position) * 9}%`)
  return (
    <motion.div style={{ x, y, rotate }} className="window absolute top-0 left-1/2 aspect-16/10 w-[40%]">
      <Preview project={project} sizes="(min-width: 64rem) 29rem, 40vw" />
    </motion.div>
  )
}
