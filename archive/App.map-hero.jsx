import { useCallback, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { projectById, projects } from './data/projects'
import { glide } from './motion/presets'
import Dock from './sections/Dock'
import MapHero from './sections/MapHero'
import WorkCanvas from './sections/WorkCanvas'
import AboutDeal from './sections/AboutDeal'
import Tools from './sections/Tools'
import Proof from './sections/Proof'
import Closing from './sections/Closing'
import ProjectModal from './ui/ProjectModal'

const projectFromUrl = () =>
  typeof window === 'undefined' ? null : new URLSearchParams(window.location.search).get('project')

/** Open project, mirrored to ?project=<id> so a single project can be shared as a link. */
function useOpenProject() {
  const [state, setState] = useState(() => ({ id: projectFromUrl(), origin: null }))

  const open = useCallback((id, origin) => {
    setState((prev) => ({ id, origin: origin === undefined ? prev.origin : origin }))
    const url = new URL(window.location.href)
    if (id) url.searchParams.set('project', id)
    else url.searchParams.delete('project')
    window.history.replaceState(window.history.state, '', url)
  }, [])

  return [projectById.get(state.id) ?? null, state.origin, open]
}

export default function App() {
  const [project, origin, openProject] = useOpenProject()
  const close = useCallback(() => openProject(null, null), [openProject])

  // `origin` is the element that was clicked; stepping keeps it so the modal folds back there.
  const step = (delta) => {
    const next = (projects.indexOf(project) + delta + projects.length) % projects.length
    openProject(projects[next].id)
  }

  return (
    <MotionConfig reducedMotion="user" transition={glide}>
      <a href="#work" className="skip-link btn btn-solid">Skip to work</a>
      <Dock />
      <main>
        <MapHero onOpen={openProject} />
        <WorkCanvas onOpen={openProject} />
        <AboutDeal />
        <Tools onOpen={openProject} />
        <Proof />
      </main>
      <Closing />
      <ProjectModal project={project} origin={origin} onClose={close} onStep={step} />
    </MotionConfig>
  )
}
