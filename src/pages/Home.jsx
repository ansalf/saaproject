import { useCallback, useState } from 'react'
import { Navigate, useSearchParams } from 'react-router'
import { projectPath } from '../data/cases'
import { projectById } from '../data/projects'
import About from '../sections/About'
import Contact from '../sections/Contact'
import Experience from '../sections/Experience'
import Footer from '../sections/Footer'
import Header from '../sections/Header'
import Hero from '../sections/Hero'
import Projects from '../sections/Projects'
import Services from '../sections/Services'
import Skills from '../sections/Skills'
import AboutDetails from '../ui/AboutDetails'
import Drawer from '../ui/Drawer'
import Page from '../ui/Page'

/** `browse` lives in App, so the project list is as it was when a visitor comes back to it. */
export default function Home({ onOpen, browse, onBrowse }) {
  const [showCertificates, setShowCertificates] = useState(false)
  const close = useCallback(() => setShowCertificates(false), [])

  // Links shared before projects had their own pages.
  const [params] = useSearchParams()
  const shared = projectById.get(params.get('project'))
  if (shared) return <Navigate to={projectPath(shared)} replace />

  return (
    <Page title="Anissa Alifia Putri | Web & IT Project Portfolio" skip={{ hash: '#work', label: 'Skip to work' }}>
      <div className="noir relative">
        <Header />
      </div>
      <main>
        <div className="noir">
          <Hero onOpen={onOpen} />
          <Services />
          <About onMore={() => setShowCertificates(true)} />
          <Projects browse={browse} onBrowse={onBrowse} />
        </div>
        {/* Kept as it was: stays outside .noir so it keeps its own colours and type. */}
        <Skills onOpen={onOpen} />
        <div className="noir">
          <Experience />
          <Contact />
        </div>
      </main>
      <div className="noir">
        <Footer />
        <Drawer open={showCertificates} onClose={close} labelledBy="drawer-title" glow="#777">
          <AboutDetails />
        </Drawer>
      </div>
    </Page>
  )
}
