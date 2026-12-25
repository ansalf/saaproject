import { useCallback, useState } from 'react'
import { projectById, projects } from './data/projects'
import SiteHeader from './sections/SiteHeader'
import Hero from './sections/Hero'
import About from './sections/About'
import Work from './sections/Work'
import Stack from './sections/Stack'
import Credentials from './sections/Credentials'
import Contact from './sections/Contact'
import SiteFooter from './sections/SiteFooter'
import ProjectDrawer from './ui/ProjectDrawer'
import CursorRing from './ui/CursorRing'

const projectFromUrl = () =>
  typeof window === 'undefined' ? null : new URLSearchParams(window.location.search).get('project')

/** Open project, mirrored to ?project=<id> so a single project can be shared as a link. */
function useOpenProject() {
  const [id, setId] = useState(projectFromUrl)

  const open = useCallback((next) => {
    setId(next)
    const url = new URL(window.location.href)
    if (next) url.searchParams.set('project', next)
    else url.searchParams.delete('project')
    window.history.replaceState(window.history.state, '', url)
  }, [])

  return [projectById.get(id) ?? null, open]
}

export default function App() {
  const [project, openProject] = useOpenProject()

  const step = (delta) => {
    const next = (projects.indexOf(project) + delta + projects.length) % projects.length
    openProject(projects[next].id)
  }

  return (
    <>
      <a href="#work" className="skip-link">Skip to work</a>
      <SiteHeader />
      <main>
        <Hero onOpen={openProject} />
        <About />
        <Work onOpen={openProject} />
        <Stack onOpen={openProject} />
        <Credentials />
        <Contact />
      </main>
      <SiteFooter />
      <ProjectDrawer project={project} onClose={() => openProject(null)} onStep={step} />
      <CursorRing />
    </>
  )
}
