import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { credentials } from '../data/site'
import { useRazor } from '../motion/hooks'
import { inViewOnce, stagger } from '../motion/presets'
import Headline from '../ui/Headline'

/** Records cut in one after another; pointing at one floods it with signal colour. */
export default function Proof() {
  const razor = useRazor()
  return (
    <section id="proof" aria-labelledby="proof-title" className="py-16 lg:py-24">
      <div className="wrap">
        <Headline id="proof-title" lines={['Certified.', 'Published.', 'Registered.']} />
        <motion.ul
          variants={stagger(0.08)}
          initial="hidden"
          whileInView="show"
          viewport={inViewOnce}
          className="mt-10 border-t border-steel"
        >
          {credentials.map((item) => (
            <li key={item.title} className="border-b border-steel">
              <motion.div variants={razor} custom={1}>
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative block -outline-offset-4 focus-visible:outline-bone"
                >
                  <span aria-hidden="true" className="sweep" />
                  <span className="relative grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 py-5 group-hover:text-obsidian group-focus-visible:text-obsidian lg:grid-cols-[1fr_16rem_auto] lg:px-4">
                    <span>
                      <span className="block font-display text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none">{item.title}</span>
                      <span className="mt-2 block text-meta text-ash group-hover:text-obsidian group-focus-visible:text-obsidian">{item.issuer}</span>
                    </span>
                    <span className="col-start-1 justify-self-start border-2 border-signal px-2 py-1 text-meta font-bold text-signal uppercase group-hover:border-obsidian group-hover:text-obsidian group-focus-visible:border-obsidian group-focus-visible:text-obsidian lg:col-start-2">
                      {item.badge}, {item.year}
                    </span>
                    <ArrowUpRight size={32} aria-hidden="true" className="col-start-2 row-start-1 lg:col-start-3" />
                  </span>
                </a>
              </motion.div>
            </li>
          ))}
        </motion.ul>
      </div>
    </section>
  )
}
