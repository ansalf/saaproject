import { motion } from 'framer-motion'
import { PencilRuler } from 'lucide-react'
import { services, shortTitle } from '../data/showcase'
import { inViewOnce, reveal, stagger } from '../motion/presets.ts'
import { Label, Lines } from '../ui/Bits'
import { CardLink, OnHover, Zoom } from '../ui/CardLink'
import Preview from '../ui/Preview'

/** Joined cells, each proving a service with the project behind it. */
export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" tabIndex={-1} className="n-wrap outline-none border-t border-white/20 [border-image:linear-gradient(90deg,transparent,rgb(255_255_255/0.45),transparent)_1] pt-24 pb-16 lg:pt-32 lg:pb-28">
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
            className="n-edge -mt-px bg-[linear-gradient(rgb(255_255_255/0.1),transparent_24%)] first:rounded-t-3xl last:rounded-b-3xl sm:-ml-px sm:rounded-none! sm:last:col-span-2 lg:first:rounded-l-3xl! lg:last:col-span-1 lg:last:rounded-r-3xl!"
          >
            <CardLink project={project} className="grid grid-cols-[2fr_3fr] items-center gap-x-5 p-4 sm:flex sm:h-full sm:flex-col sm:items-stretch sm:p-6 lg:p-7">
              {/* Grey picture underneath, colour fading in over it. */}
              <span className="relative block aspect-4/3 overflow-hidden rounded-xl">
                <Zoom>
                  <span className="block size-full grayscale"><Preview project={project} sizes="(min-width: 64rem) 17vw, 90vw" /></span>
                  <OnHover className="absolute inset-0"><Preview project={project} sizes="(min-width: 64rem) 17vw, 90vw" /></OnHover>
                </Zoom>
              </span>
              <div>
                <h3 className="text-lg leading-tight tracking-tight! sm:mt-8 sm:text-2xl sm:leading-tight lg:mt-14 lg:min-h-[2.5em]">{title}</h3>
                <p className="mt-2 text-sm text-muted sm:mt-4 sm:text-base">{proof}</p>
                <p className="mt-2 text-sm sm:mt-4 sm:text-base">{name}</p>
              </div>
            </CardLink>
          </motion.li>
        ))}
      </motion.ul>
    </section>
  )
}
