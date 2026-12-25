import { motion } from 'framer-motion'
import { useParallax } from '../motion/useDepth'
import Capture from './Capture'
import { PageWindow, Phone } from './Frames'
import Preview from './Preview'

/** A project's real screens, standing on a stage. Parts drift at different speeds as `target` scrolls by. */
export default function Scene({ project, scene = 'both', target }) {
  const slow = useParallax(target, [50, -50])
  const fast = useParallax(target, [70, -70])

  if (project.capture) return <Capture project={project} y={slow} />
  if (!project.shot) return <Preview project={project} sizes="100vw" />
  if (scene === 'phone') {
    return (
      <>
        <motion.div style={{ y: slow }} className="absolute top-[24%] -left-[8%] hidden w-[42%] opacity-45 lg:block">
          <PageWindow project={project} sizes="42vw" className="aspect-16/11" />
        </motion.div>
        <motion.div style={{ y: slow }} className="absolute top-[24%] -right-[8%] hidden w-[42%] opacity-45 lg:block">
          <div className="window aspect-16/11"><Preview project={project} sizes="42vw" /></div>
        </motion.div>
        <motion.div style={{ y: fast }} className="absolute top-[23%] left-1/2 h-[82%] -translate-x-1/2 lg:top-[10%] lg:h-[88%]">
          <Phone project={project} className="h-full" />
        </motion.div>
      </>
    )
  }
  const both = scene === 'both'
  return (
    <>
      <motion.div style={{ y: slow }} className={`absolute top-[30%] left-[6%] w-[88%] lg:top-[15%] ${both ? 'lg:left-[16%] lg:w-[59%]' : 'lg:left-[19%] lg:w-[62%]'}`}>
        <PageWindow project={project} sizes="(min-width: 64rem) 62vw, 88vw" className="aspect-4/5 lg:aspect-16/11" />
      </motion.div>
      {both && (
        <motion.div style={{ y: fast }} className="absolute right-[4%] bottom-[14%] w-[34%] lg:top-[30%] lg:right-[13%] lg:bottom-auto lg:w-[18%]">
          <Phone project={project} />
        </motion.div>
      )}
    </>
  )
}
