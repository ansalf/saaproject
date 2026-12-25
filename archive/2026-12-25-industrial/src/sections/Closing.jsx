import { useRef } from 'react'
import { motion, useTransform } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { contactLinks, EMAIL, openTo } from '../data/site'
import { useSectionProgress } from '../motion/hooks'
import CopyButton from '../ui/CopyButton'
import Headline from '../ui/Headline'

/** The one slab of solid signal colour, behind a hazard line that travels with the scroll. */
export default function Closing() {
  const ref = useRef(null)
  const progress = useSectionProgress(ref, ['start end', 'end end'])
  const x = useTransform(progress, [0, 1], ['-20%', '0%'])

  return (
    <footer ref={ref} id="contact" aria-labelledby="contact-title" className="overflow-x-clip bg-signal text-obsidian">
      <motion.div aria-hidden="true" style={{ x }} className="hazard h-10 w-[125%] lg:h-14" />
      <div className="wrap py-14 lg:py-20">
        <Headline id="contact-title" lines={['Got a build?', 'Send the specs.']} className="text-[clamp(3.5rem,13vw,13rem)]!" />

        <div className="mt-10 flex flex-wrap gap-3">
          <a href={`mailto:${EMAIL}`} className="btn max-w-full border-obsidian bg-obsidian text-bone focus-visible:outline-obsidian">
            <span className="truncate normal-case">{EMAIL}</span> <ArrowUpRight size={18} aria-hidden="true" className="shrink-0" />
          </a>
          <CopyButton text={EMAIL} label="Copy address" className="btn on-signal" />
        </div>

        <div className="mt-14 grid gap-px border-2 border-obsidian bg-obsidian lg:grid-cols-[1.6fr_repeat(3,1fr)]">
          <p className="bg-signal p-4 lg:p-5">
            <span className="block text-meta uppercase">Open to roles as</span>
            <span className="mt-1 block font-bold">{openTo.join(', ')}</span>
          </p>
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
              className="flex min-h-14 items-center justify-between gap-4 bg-signal p-4 font-bold -outline-offset-4 transition-colors hover:bg-obsidian hover:text-bone focus-visible:outline-obsidian lg:p-5"
            >
              {link.label} <ArrowUpRight size={18} aria-hidden="true" className="shrink-0" />
            </a>
          ))}
        </div>
        <p className="mt-6 text-meta">© 2026 Anissa Alifia Putri</p>
      </div>
    </footer>
  )
}
