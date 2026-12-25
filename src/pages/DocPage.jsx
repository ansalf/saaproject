import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'
import { getCase, projectPath } from '../data/cases'
import { docById } from '../data/docs'
import { reveal, stagger } from '../motion/presets.ts'
import Footer from '../sections/Footer'
import Header from '../sections/Header'
import Page from '../ui/Page'
import NotFound from './NotFound'

/** Reader view: facts on the side, one column of text, then the document itself where it can be shown. */
export default function DocPage() {
  const study = getCase(useParams().slug)
  if (!study) return <NotFound />
  const { project, next, role, summary } = study
  const doc = docById.get(project.id)
  if (!doc) return <Navigate to={projectPath(project)} replace />

  const facts = [
    ['Category', doc.kind],
    ['Year', project.year],
    ['Role', role],
    ['Skills', project.stack.join(', ')],
  ].filter(([, value]) => value)
  const parts = ['problem', 'approach', 'result'].filter((key) => study[key])

  return (
    <Page title={`${project.title} | Anissa Alifia Putri`} skip={{ hash: '#reader', label: 'Skip to document' }}>
      <div className="noir relative">
        <Header />
        <main className="n-wrap pt-32 lg:pt-44">
          <Link to="/docs" className="link"><ArrowLeft size={18} aria-hidden="true" /> All docs</Link>
          <motion.article id="reader" tabIndex={-1} variants={stagger(0.08, 0.1)} initial="hidden" animate="show" className="mt-6 grid gap-x-16 gap-y-10 outline-none lg:mt-10 lg:grid-cols-[14rem_minmax(0,48rem)]">
            <motion.header variants={reveal} className="lg:col-start-2">
              <h1 className="text-3xl leading-tight text-balance lg:text-5xl lg:leading-tight">{project.title}</h1>
              <p className="mt-5 text-xl leading-snug text-muted">{summary}</p>
            </motion.header>

            <motion.div variants={reveal} className="lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:pt-3">
              <dl className="grid grid-cols-2 gap-6 border-y border-line py-6 lg:grid-cols-1 lg:border-0 lg:py-0">
                {facts.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-sm text-muted">{label}</dt>
                    <dd className="mt-1 text-pretty">{value}</dd>
                  </div>
                ))}
              </dl>
            </motion.div>

            <motion.div variants={reveal} className="lg:col-start-2">
              <div className="grid gap-8 border-line lg:border-t lg:pt-10">
                {parts.map((key) => (
                  <section key={key}>
                    <h2 className="n-serif text-2xl text-muted capitalize">{key}</h2>
                    <p className="mt-2 text-lg leading-relaxed lg:text-xl lg:leading-relaxed">{study[key]}</p>
                  </section>
                ))}
              </div>
              {project.links.length > 0 && (
                <div className="mt-10 flex flex-wrap gap-3">
                  {project.links.map((link) => (
                    <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="btn">
                      {link.label} <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              )}
              {doc.embed && (
                <iframe src={doc.embed} title={`${project.title} (PDF)`} loading="lazy" className="mt-10 h-[80svh] w-full rounded-2xl border border-line bg-panel" />
              )}
            </motion.div>
          </motion.article>

          <Link to={projectPath(next)} className="group mt-20 flex items-center justify-between gap-6 border-t border-line py-8 lg:mt-28">
            <span>
              <span className="block text-sm text-muted">Next document</span>
              <span className="mt-1 block text-xl leading-snug group-hover:underline lg:text-2xl">{next.title}</span>
            </span>
            <ArrowRight size={24} aria-hidden="true" className="shrink-0 transition-transform motion-safe:group-hover:translate-x-1" />
          </Link>
        </main>
        <Footer />
      </div>
    </Page>
  )
}
