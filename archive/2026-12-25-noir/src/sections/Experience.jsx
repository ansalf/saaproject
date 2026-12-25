import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'
import { experience } from '../data/showcase'
import { inViewOnce, reveal, stagger } from '../motion/presets.ts'
import { Label } from '../ui/Bits'

export default function Experience() {
  return (
    <section aria-label="Experience" className="n-wrap flex flex-col items-center py-24 lg:py-32">
      <Label icon={Briefcase}>Experience</Label>
      <motion.ul variants={stagger(0.1)} initial="hidden" whileInView="show" viewport={inViewOnce} className="mt-10 w-full max-w-7xl lg:mt-16">
        {experience.map((job) => (
          <motion.li
            key={job.role + job.company}
            variants={reveal}
            className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1 border-b border-line py-6 text-muted lg:grid-cols-[1fr_2fr_1fr] lg:py-9"
          >
            <h3 className="col-span-2 text-xl tracking-tight! text-text lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:text-center lg:text-2xl">{job.role}</h3>
            <p className="lg:col-start-1 lg:row-start-1">{job.company}</p>
            <p className="text-right lg:col-start-3 lg:row-start-1">{job.years}</p>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
