import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import { projectPath } from '../data/cases'
import { docs } from '../data/docs'
import { reveal, stagger } from '../motion/presets.ts'
import Footer from '../sections/Footer'
import Header from '../sections/Header'
import { Lines } from '../ui/Bits'
import Page from '../ui/Page'

const columns = 'lg:grid lg:grid-cols-[1fr_11rem_5rem_1.5rem] lg:items-baseline lg:gap-x-8'

/** Index of written work: one row per document, no pictures. */
export default function DocsPage() {
  return (
    <Page title="Docs | Anissa Alifia Putri" skip={{ hash: '#docs', label: 'Skip to documents' }}>
      <div className="noir relative">
        <Header />
        <main className="n-wrap min-h-svh pt-32 pb-16 lg:pt-44 lg:pb-24">
          <Lines as="h1" onLoad className="n-h1-long" lines={[<span key="a">Papers <span className="n-serif n-fade inline-block">&amp; specs</span></span>]} />
          <div id="docs" tabIndex={-1} className="mt-12 outline-none lg:mt-20">
            <div aria-hidden="true" className={`hidden border-b border-line pb-4 text-sm text-muted ${columns}`}>
              <span>Title</span><span>Category</span><span>Year</span>
            </div>
            <motion.ul variants={stagger(0.06, 0.25)} initial="hidden" animate="show" className="border-t border-line lg:border-t-0">
              {docs.map(({ project, kind }) => (
                <motion.li key={project.id} variants={reveal} className="border-b border-line">
                  <Link to={projectPath(project)} className={`group relative block py-6 pr-10 lg:py-7 lg:pr-0 ${columns}`}>
                    <span className="block text-xl leading-snug tracking-tight text-pretty underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-text lg:text-2xl lg:leading-snug">{project.title}</span>{' '}
                    <span className="mt-2 inline-block text-muted lg:mt-0">{kind}</span>{' '}
                    <span className="ml-3 text-muted tabular-nums lg:ml-0">{project.year}</span>
                    <ArrowRight size={20} aria-hidden="true" className="absolute top-7 right-0 text-muted transition-transform group-hover:text-text motion-safe:group-hover:translate-x-1 lg:static lg:self-center" />
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
          </div>
        </main>
        <Footer />
      </div>
    </Page>
  )
}
