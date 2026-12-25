import { useCallback, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { projectById, projects } from './data/projects'
import { glide } from './motion/presets.ts'
import About from './sections/About'
import Contact from './sections/Contact'
import Experience from './sections/Experience'
import Header from './sections/Header'
import Hero from './sections/Hero'
import Projects from './sections/Projects'
import Services from './sections/Services'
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
      <div className="noir relative">
        <a href="#work" className="skip-link btn btn-accent">Skip to work</a>
        <Header />
      </div>
      <main>
        <div className="noir">
          <Hero onOpen={show} />
          <Services onOpen={show} />
          <About onMore={() => show(ABOUT)} />
          <Projects onOpen={show} />
        </div>
        {/* Kept as it was: stays outside .noir so it keeps its own colours and type. */}
        <Skills onOpen={show} />
        <div className="noir">
          <Experience />
        </div>
      </main>
      <div className="noir">
        <Contact />
        <Drawer
          open={view !== null}
          onClose={close}
          labelledBy="drawer-title"
          glow={project?.glow ?? '#777'}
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
      </div>
    </MotionConfig>
  )
}
