import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router'
import { getCase, projectPath } from '../data/cases'
import { docById } from '../data/docs'
import { shortTitle } from '../data/showcase'
import { ease, inViewOnce, reveal, stagger } from '../motion/presets.ts'
import Footer from '../sections/Footer'
import Header from '../sections/Header'
import { Lines, LoadWords } from '../ui/Bits'
import { CaptureImage } from '../ui/Capture'
import { CardLink, ViewPill, Zoom } from '../ui/CardLink'
import { Phone } from '../ui/Frames'
import { src, srcSet, tall, tallSet } from '../ui/images'
import Page from '../ui/Page'
import Scene from '../ui/Scene'
import NotFound from './NotFound'

export default function ProjectPage() {
  const study = getCase(useParams().slug)
  if (!study) return <NotFound />
  const { project, next } = study
  if (docById.has(project.id)) return <Navigate to={projectPath(project)} replace />
  const name = shortTitle(project)

  return (
    <Page title={`${name} | Anissa Alifia Putri`} skip={{ hash: '#showcase', label: 'Skip to visuals' }}>
      <div className="noir relative">
        <Header />
        <main>
          <Intro study={study} name={name} />
          <Showcase project={project} name={name} />
          <About about={study.about} />
          <Screens study={study} />
          <Gallery study={study} name={name} />
          <Breakdown study={study} />
          <NextProject project={next} />
        </main>
        <Footer />
      </div>
    </Page>
  )
}

function Intro({ study, name }) {
  const { project, role, summary } = study
  const facts = [
    role ? ['Role', role] : ['Type', project.category],
    ['Year', project.year],
    ['Stack', project.stack.join(', ')],
  ].filter(([, value]) => value)

  return (
    <div className="n-wrap pt-32 pb-12 lg:pt-44 lg:pb-16">
      <Link to="/#work" className="link">
        <ArrowLeft size={18} aria-hidden="true" /> All projects
      </Link>
      <div className="mt-6 grid items-end gap-x-16 gap-y-8 lg:mt-10 lg:grid-cols-[1fr_minmax(18rem,26rem)]">
        <Lines
          as="h1"
          onLoad
          className={name.length > 16 ? 'n-h1-long' : 'n-h1'}
          lines={[<span key="a" className="n-fade inline-block">{name}</span>]}
        />
        <div>
          {project.status && <p className="n-tag mb-5 h-9! px-4!">{project.status}</p>}
          <LoadWords text={summary} className="text-xl leading-tight lg:pb-4 lg:text-2xl lg:leading-tight" />
        </div>
      </div>
      <motion.dl
        variants={stagger(0.08, 0.35)}
        initial="hidden"
        animate="show"
        className="mt-12 grid grid-cols-2 gap-x-8 gap-y-7 border-t border-line pt-6 lg:mt-16 lg:grid-cols-[2fr_1fr_2fr_auto]"
      >
        {facts.map(([label, value]) => (
          <motion.div key={label} variants={reveal} className={label === 'Year' ? '' : 'max-lg:col-span-2'}>
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="mt-1.5 max-w-xs text-pretty">{value}</dd>
          </motion.div>
        ))}
        {project.links.length > 0 && (
          <motion.div variants={reveal} className="max-lg:col-span-2 lg:col-start-4">
            <dt className="text-sm text-muted">Links</dt>
            <dd className="flex flex-wrap gap-x-6 lg:flex-col">
              {project.links.map((link) => (
                <a key={link.url} href={link.url} target="_blank" rel="noopener noreferrer" className="link min-h-9! text-text! underline decoration-line underline-offset-4 hover:decoration-text">
                  {link.label} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </dd>
          </motion.div>
        )}
      </motion.dl>
    </div>
  )
}

function Showcase({ project, name }) {
  const ref = useRef(null)
  return (
    <div id="showcase" tabIndex={-1} className="n-bleed outline-none">
      <motion.figure
        ref={ref}
        initial={{ opacity: 0, y: 90, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1.1, ease, delay: 0.25 }}
        style={{ '--glow': project.glow }}
        className="n-frame"
      >
        <div role="img" aria-label={project.capture?.alt ?? (project.cover ? `Illustration of ${name}` : `${name} on screen`)} className="n-stage relative h-[max(26rem,105vw)] max-h-[40rem] overflow-hidden rounded-[inherit] lg:h-[clamp(32rem,53vw,60rem)] lg:max-h-none">
          <Scene project={project} target={ref} />
        </div>
        {project.capture?.caption && <figcaption className="pt-4 text-center text-sm text-muted">{project.capture.caption}</figcaption>}
      </motion.figure>
    </div>
  )
}

const aboutRows = [['what', 'What it is'], ['who', 'Who it’s for'], ['focus', 'Core focus']]

function About({ about }) {
  if (!about) return null
  return (
    <motion.section
      aria-labelledby="about-title"
      variants={stagger(0.1)}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
      className="n-wrap grid gap-x-16 gap-y-8 py-16 lg:grid-cols-[1fr_2fr] lg:py-24"
    >
      <motion.h2 variants={reveal} id="about-title" className="n-h2">About</motion.h2>
      <dl>
        {aboutRows.map(([key, label]) => (
          <motion.div key={key} variants={reveal} className="grid gap-x-8 gap-y-1 border-t border-line py-5 sm:grid-cols-[9rem_1fr]">
            <dt className="text-sm text-muted sm:pt-1">{label}</dt>
            <dd className="text-lg leading-snug text-pretty">{about[key]}</dd>
          </motion.div>
        ))}
      </dl>
    </motion.section>
  )
}

/** Supplied screenshots, whole and never enlarged. Tall pages take two rows beside the short ones. */
function Screens({ study }) {
  const { project, screens } = study
  if (!screens) return null

  return (
    <section aria-label="Screens" className="n-bleed grid gap-3 pt-6 lg:grid-cols-2">
      {screens.map((screen) => {
        const [width, height] = screen.size
        return (
          <motion.figure
            key={screen.file}
            variants={reveal}
            initial="hidden"
            whileInView="show"
            viewport={inViewOnce}
            style={{ '--glow': project.glow }}
            className={`n-stage flex flex-col items-center justify-center gap-5 rounded-[clamp(1.5rem,2.8vw,2.5rem)] p-5 lg:p-10 ${height > width ? 'lg:row-span-2' : ''}`}
          >
            <div className="window w-full" style={{ maxWidth: width }}>
              <CaptureImage capture={screen} sizes="(min-width: 64rem) 40rem, 92vw" className="h-auto w-full" />
            </div>
            <figcaption className="text-sm text-text/75">{screen.caption}</figcaption>
          </motion.figure>
        )
      })}
    </section>
  )
}

/** Mockups and page captures, wide and narrow in turn. Projects without any simply skip it. */
function Gallery({ study, name }) {
  const { project, gallery, page } = study
  if (!gallery) return null
  const [first, second] = gallery

  return (
    <section aria-label="Gallery" className="n-bleed grid gap-3 pt-3 lg:grid-cols-12">
      <Shot className="lg:col-span-7"><Mockup file={first} alt={`${name} shown on a device`} sizes="(min-width: 64rem) 57vw, 96vw" /></Shot>
      {/* <Shot className="lg:col-span-5"><Mockup file={second} alt={`Another page of ${name}`} sizes="(min-width: 64rem) 66vw, 96vw" /></Shot> */}
      {page && (
        <>
          <Shot tall className="n-stage grid place-items-center p-10 lg:col-span-5 lg:p-14" glow={project.glow}>
            <div role="img" aria-label={`${name} on a phone`} className="w-full max-w-72"><Phone project={project} /></div>
          </Shot>
          <Shot tall className="n-stage p-5 pb-0 lg:col-span-7 lg:p-14 lg:pb-0" glow={project.glow}>
            <img
              src={tall(project.id, 800)}
              srcSet={tallSet(project.id)}
              sizes="(min-width: 64rem) 50vw, 90vw"
              width={page[0]}
              height={page[1]}
              alt={`${name}, full page`}
              loading="lazy"
              decoding="async"
              className="h-auto w-full rounded-t-xl shadow-[0_0_0_1px_rgb(255_255_255/0.16)]"
            />
          </Shot>
        </>
      )}
    </section>
  )
}

function Shot({ tall: isTall = false, glow, className, children }) {
  return (
    <motion.div
      variants={reveal}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
      style={{ '--glow': glow }}
      className={`overflow-hidden rounded-[clamp(1.5rem,2.8vw,2.5rem)] ${isTall ? 'lg:max-h-[56rem]' : 'aspect-4/3 lg:aspect-auto lg:h-[40vw] lg:max-h-[44rem]'} ${className}`}
    >
      {children}
    </motion.div>
  )
}

function Mockup({ file, alt, sizes }) {
  return <img src={src(file, 1024)} srcSet={srcSet(file, true)} sizes={sizes} alt={alt} loading="lazy" decoding="async" className="size-full object-cover" />
}

function Breakdown({ study }) {
  const blocks = ['problem', 'approach', 'result'].filter((key) => study[key])
  return (
    <motion.section
      aria-label="Breakdown"
      variants={stagger(0.12)}
      initial="hidden"
      whileInView="show"
      viewport={inViewOnce}
      className="n-wrap grid gap-x-12 gap-y-10 py-20 lg:grid-cols-3 lg:py-32"
    >
      {blocks.map((key) => (
        <motion.div key={key} variants={reveal} className="border-t border-line pt-5">
          <h2 className="n-serif text-2xl text-muted capitalize">{key}</h2>
          <p className="mt-4 text-lg leading-snug lg:text-xl lg:leading-snug">{study[key]}</p>
        </motion.div>
      ))}
    </motion.section>
  )
}

function NextProject({ project }) {
  const ref = useRef(null)
  return (
    <section aria-label="Next project" className="n-bleed">
      <motion.div ref={ref} variants={reveal} initial="hidden" whileInView="show" viewport={inViewOnce}>
        <CardLink project={project} className="n-panel n-stage h-[26rem] lg:h-[clamp(28rem,40vw,42rem)]">
          <div style={{ '--glow': project.glow }} aria-hidden="true" className="n-stage absolute inset-0 -z-1 overflow-hidden">
            <Zoom><Scene project={project} scene="window" target={ref} /></Zoom>
          </div>
          <div aria-hidden="true" className="n-frost absolute inset-x-0 bottom-0 h-3/5" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 pb-7 lg:p-14">
            <div>
              <p className="text-muted">Next project</p>
              <h2 className="n-h2 mt-2"><span className="n-fade inline-block">{shortTitle(project)}</span></h2>
            </div>
            <ViewPill className="hidden! lg:inline-flex!" />
          </div>
        </CardLink>
      </motion.div>
    </section>
  )
}
