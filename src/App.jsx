import { useCallback, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import { Route, Routes, useLocation, useNavigate } from 'react-router'
import { projectPath } from './data/cases'
import { glide } from './motion/presets.ts'
import DocPage from './pages/DocPage'
import DocsPage from './pages/DocsPage'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import ProjectPage from './pages/ProjectPage'

export default function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const [browse, setBrowse] = useState({ expanded: false, filter: 'all' })
  const openProject = useCallback((id) => navigate(projectPath({ id })), [navigate])

  return (
    <MotionConfig reducedMotion="user" transition={glide}>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home onOpen={openProject} browse={browse} onBrowse={setBrowse} />} />
          <Route path="/projects/:slug" element={<ProjectPage />} />
          <Route path="/docs" element={<DocsPage />} />
          <Route path="/docs/:slug" element={<DocPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </MotionConfig>
  )
}
