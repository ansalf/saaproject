import { useCallback, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { projectById, projects } from './data/projects'
import { glide } from './motion/presets.ts'
import Contact from './sections/Contact'
import Header from './sections/Header'
import Hero from './sections/Hero'
import SelectedWork from './sections/SelectedWork'
import Skills from './sections/Skills'
import AboutDetails from './ui/AboutDetails'
import Drawer from './ui/Drawer'
import ProjectDetails from './ui/ProjectDetails'

const ABOUT = 'about'
const projectFromUrl = () =>
  typeof window === 'undefined' ? null : new URLSearchParams(window.location.search).get('project')

/** What the drawer shows: a project id, ABOUT or null. Projects are mirrored to ?project=<id> for sharing. */
function useDrawer() {
  const [view, setView] = useState(() => {
    const id = projectFromUrl()
    return projectById.has(id) ? id : null
  })
  const show = useCallback((next) => {
    setView(next)
    const url = new URL(window.location.href)
    if (projectById.has(next)) url.searchParams.set('project', next)
    else url.searchParams.delete('project')
    window.history.replaceState(window.history.state, '', url)
  }, [])
  return [view, show]
}

export default function App() {
  const [view, show] = useDrawer()
  const close = useCallback(() => show(null), [show])
  const project = projectById.get(view)

  const step = (delta) => {
    const next = (projects.indexOf(project) + delta + projects.length) % projects.length
    show(projects[next].id)
  }

  return (
    <MotionConfig reducedMotion="user" transition={glide}>
      <a href="#work" className="skip-link btn btn-accent">Skip to work</a>
      <Header onAbout={() => show(ABOUT)} />
      <main>
        <Hero onOpen={show} />
        <SelectedWork onOpen={show} />
        <Skills onOpen={show} />
      </main>
      <Contact />
      <Drawer
        open={view !== null}
        onClose={close}
        labelledBy="drawer-title"
        glow={project?.glow ?? '#7a35ff'}
        actions={
          project && (
            <>
              <button type="button" aria-label="Previous project" onClick={() => step(-1)} className="link size-11 justify-center">
                <ArrowLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next project" onClick={() => step(1)} className="link size-11 justify-center">
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </>
          )
        }
      >
        {project ? <ProjectDetails project={project} /> : <AboutDetails />}
      </Drawer>
    </MotionConfig>
  )
}
