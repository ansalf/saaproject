import { motion } from 'framer-motion'
import { PencilRuler } from 'lucide-react'
import { services, shortTitle } from '../data/showcase'
import { inViewOnce, reveal, stagger } from '../motion/presets.ts'
import { Label, Lines } from '../ui/Bits'
import Preview from '../ui/Preview'

/** Joined cells, each proving a service with the project behind it. */
export default function Services({ onOpen }) {
  return (
    <section id="services" aria-labelledby="services-title" className="n-wrap border-t border-white/20 [border-image:linear-gradient(90deg,transparent,rgb(255_255_255/0.45),transparent)_1] pt-24 pb-16 lg:pt-32 lg:pb-28">
      <Label icon={PencilRuler}>Services</Label>
      <Lines
        id="services-title"
        className="n-h2 mt-8"
        lines={[<span key="a"><span className="n-serif">What</span> <span className="n-fade inline-block">I do</span></span>]}
      />
      <motion.ul
        variants={stagger(0.08)}
        initial="hidden"
        whileInView="show"
        viewport={inViewOnce}
        className="mt-10 grid sm:grid-cols-2 lg:mt-20 lg:grid-cols-5"
      >
        {services.map(({ title, proof, project, name = shortTitle(project) }) => (
          <motion.li
            key={title}
            variants={reveal}
            className="n-edge group -mt-px grid grid-cols-[2fr_3fr] items-center gap-x-5 bg-[linear-gradient(rgb(255_255_255/0.1),transparent_24%)] p-4 first:rounded-t-3xl last:rounded-b-3xl sm:-ml-px sm:flex sm:flex-col sm:items-stretch sm:rounded-none! sm:p-6 sm:last:col-span-2 lg:p-7 lg:first:rounded-l-3xl! lg:last:col-span-1 lg:last:rounded-r-3xl!"
          >
            <span className="block aspect-4/3 overflow-hidden rounded-xl">
              <span className="block size-full scale-105 grayscale transition-[filter,scale] duration-700 group-focus-within:grayscale-0 group-hover:scale-110 group-hover:grayscale-0 motion-reduce:scale-100! motion-reduce:transition-none">
                <Preview project={project} sizes="(min-width: 64rem) 17vw, 90vw" />
              </span>
            </span>
            <div>
              <h3 className="text-lg leading-tight tracking-tight! sm:mt-8 sm:text-2xl sm:leading-tight lg:mt-14 lg:min-h-[2.5em]">{title}</h3>
              <p className="mt-2 text-sm text-muted sm:mt-4 sm:text-base">{proof}</p>
              <button type="button" onClick={() => onOpen(project.id)} className="link min-h-9! text-sm sm:mt-3 sm:text-base text-left text-text! after:absolute after:inset-0 after:z-3">
                {name}
              </button>
            </div>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
