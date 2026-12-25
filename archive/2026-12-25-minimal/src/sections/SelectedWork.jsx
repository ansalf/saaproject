import { motion } from 'framer-motion'
import { selectedProjects } from '../data/showcase'
import { inViewOnce, reveal } from '../motion/presets.ts'
import ProjectCard from '../ui/ProjectCard'

// Wide and narrow frames trade sides on each row, at one shared height.
const wide = { cell: 'lg:col-span-7', sizes: '(min-width: 1024px) 56vw, 94vw' }
const narrow = { cell: 'lg:col-span-5', sizes: '(min-width: 1024px) 40vw, 94vw' }
const rhythm = [wide, narrow, narrow, wide]

export default function SelectedWork({ onOpen }) {
  return (
    <section id="work" aria-labelledby="work-title" className="wrap pb-24 lg:pb-40">
      <h2 id="work-title" className="text-section">Selected work</h2>
      <ul className="mt-8 grid gap-x-8 gap-y-12 lg:mt-12 lg:grid-cols-12 lg:gap-y-16">
        {selectedProjects.map((project, i) => {
          const { cell, sizes } = rhythm[i % rhythm.length]
          return (
            <motion.li
              key={project.id}
              variants={reveal}
              initial="hidden"
              whileInView="show"
              viewport={inViewOnce}
              className={cell}
            >
              <ProjectCard project={project} onOpen={onOpen} sizes={sizes} frameClass="aspect-16/10 lg:aspect-auto lg:h-[clamp(20rem,31vw,29rem)]" />
            </motion.li>
          )
        })}
      </ul>
    </section>
  )
}
