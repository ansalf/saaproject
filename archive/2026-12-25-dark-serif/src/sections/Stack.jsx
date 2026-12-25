import { useRef, useState } from 'react'
import {
  AnimatePresence,
  LayoutGroup,
  LazyMotion,
  MotionConfig,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import * as m from 'framer-motion/m'
import { ArrowUpRight } from 'lucide-react'
import { stackCategories, stackItems } from '../data/stackData'
import ProjectDeck from '../ui/ProjectDeck'

const loadFeatures = () => import('../ui/motionFeatures').then((mod) => mod.default)

// Snappy for indicators the eye tracks, heavier for rows changing place.
const INDICATOR = { type: 'spring', stiffness: 480, damping: 36, mass: 0.7 }
const REFLOW = { type: 'spring', stiffness: 340, damping: 34, mass: 0.9 }

const tabId = (id) => `stack-tab-${id}`
const inCategory = (category) =>
  category === 'all' ? stackItems : stackItems.filter((item) => item.category === category)

export default function Stack({ onOpen }) {
  const sectionRef = useRef(null)
  const [category, setCategory] = useState('all')
  const [{ activeId, frontId, direction }, setSelection] = useState({
    activeId: stackItems[0].id,
    frontId: stackItems[0].projects[0].id,
    direction: 1,
  })

  const visible = inCategory(category)
  const active = stackItems.find((item) => item.id === activeId)

  // Brings a half-visible tool into view on the phone rail; does nothing on desktop.
  const handleSelect = (item, event) => {
    event.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' })
    select(item)
  }

  const select = (item) => {
    if (item.id === activeId) return
    setSelection({
      activeId: item.id,
      frontId: item.projects[0]?.id ?? null,
      direction: stackItems.indexOf(item) > stackItems.indexOf(active) ? 1 : -1,
    })
  }

  const filter = (next) => {
    setCategory(next)
    const items = inCategory(next)
    if (!items.includes(active)) select(items[0])
  }

  // Arrows move focus, Enter or Space selects (native button behaviour).
  const handleKeyDown = (event) => {
    const index = visible.findIndex((item) => tabId(item.id) === event.target.id)
    const last = visible.length - 1
    const target = {
      ArrowDown: index === last ? 0 : index + 1,
      ArrowRight: index === last ? 0 : index + 1,
      ArrowUp: index === 0 ? last : index - 1,
      ArrowLeft: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    }[event.key]
    if (index === -1 || target === undefined) return
    event.preventDefault()
    document.getElementById(tabId(visible[target].id))?.focus()
  }

  return (
    <LazyMotion features={loadFeatures} strict>
      <MotionConfig reducedMotion="user" transition={REFLOW}>
        <section
          ref={sectionRef}
          id="stack"
          aria-labelledby="stack-title"
          className="section overflow-x-clip pt-0!"
        >
          <div className="wrap">
            <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <h2 id="stack-title" className="font-serif text-headline">
                The stack <em className="text-ash">I reach for.</em>
              </h2>
              <CategoryFilter value={category} onChange={filter} />
            </div>

            <div className="grid grid-cols-1 gap-x-16 gap-y-8 lg:grid-cols-12">
              <LayoutGroup id="stack-index">
                {/* Phones: a one-line rail. Desktop: a vertical index. */}
                <m.div
                  layoutScroll
                  role="tablist"
                  aria-label="Tools"
                  aria-orientation="vertical"
                  onKeyDown={handleKeyDown}
                  className="stack-index lg:col-span-6"
                >
                  <AnimatePresence mode="popLayout" initial={false}>
                    {visible.map((item) => (
                      <StackRow
                        key={item.id}
                        item={item}
                        isActive={item.id === activeId}
                        onSelect={(event) => handleSelect(item, event)}
                      />
                    ))}
                  </AnimatePresence>
                </m.div>
              </LayoutGroup>

              <div className="lg:col-span-6">
                <Inspector
                  item={active}
                  frontId={frontId}
                  direction={direction}
                  sectionRef={sectionRef}
                  onFront={(id) => setSelection((s) => ({ ...s, frontId: id }))}
                  onOpen={onOpen}
                />
              </div>
            </div>
          </div>
        </section>
      </MotionConfig>
    </LazyMotion>
  )
}

function CategoryFilter({ value, onChange }) {
  return (
    <LayoutGroup id="stack-filter">
      <div role="group" aria-label="Filter tools" className="flex gap-6">
        {stackCategories.map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={value === c.id}
            onClick={() => onChange(c.id)}
            className="relative min-h-11 text-label text-ash transition-colors hover:text-ivory aria-pressed:text-ivory"
          >
            {c.label}
            {value === c.id && (
              <m.span
                layoutId="underline"
                transition={INDICATOR}
                className="absolute inset-x-0 bottom-1.5 h-0.5 bg-ember"
              />
            )}
          </button>
        ))}
      </div>
    </LayoutGroup>
  )
}

// `ref` is forwarded because AnimatePresence popLayout measures its direct children.
function StackRow({ ref, item, isActive, onSelect }) {
  return (
    <m.button
      ref={ref}
      layout="position"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      whileTap={{ scale: 0.98 }}
      type="button"
      role="tab"
      id={tabId(item.id)}
      aria-selected={isActive}
      aria-controls="stack-inspector"
      tabIndex={isActive ? 0 : -1}
      onClick={onSelect}
      className="stack-row"
    >
      {isActive && (
        <m.span layoutId="active" transition={INDICATOR} className="absolute inset-0 rounded-full bg-ivory" />
      )}
      <span className="relative font-medium lg:text-xl">{item.name}</span>
      <span className="stack-row-meta">{item.domain}</span>
      <span className="stack-row-meta text-right tabular-nums">
        {item.depth > 0 && `${item.depth} ${item.depth === 1 ? 'project' : 'projects'}`}
      </span>
    </m.button>
  )
}

/** Text swaps like a shutter that travels the way the selection moved. */
const shutter = {
  enter: ({ dir, reduced }) => ({
    opacity: 0,
    ...(!reduced && { y: dir * 14, clipPath: dir > 0 ? 'inset(100% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' }),
  }),
  show: ({ reduced }) => ({ opacity: 1, ...(!reduced && { y: 0, clipPath: 'inset(0% 0% 0% 0%)' }) }),
  exit: ({ dir, reduced }) => ({
    opacity: 0,
    ...(!reduced && { y: dir * -14, clipPath: dir > 0 ? 'inset(0% 0% 100% 0%)' : 'inset(100% 0% 0% 0%)' }),
    transition: { type: 'spring', stiffness: 700, damping: 50, mass: 0.5 },
  }),
}

function Inspector({ item, frontId, direction, sectionRef, onFront, onOpen }) {
  const reduced = useReducedMotion()
  const custom = { dir: direction, reduced }
  const project = item.projects.find((p) => p.id === frontId)

  // Depth shift on the preview frame only: ±28px on desktop, ±8px on phones.
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, (progress) => {
    if (reduced) return 0
    const range = globalThis.innerWidth >= 1024 ? 56 : 16
    return (0.5 - progress) * range
  })

  return (
    <div
      id="stack-inspector"
      role="tabpanel"
      aria-labelledby={tabId(item.id)}
      className="lg:sticky lg:top-24"
    >
      <m.div style={{ y }}>
        {project ? (
          <ProjectDeck
            projects={item.projects}
            frontId={frontId}
            direction={direction}
            onFront={onFront}
            onOpen={onOpen}
          />
        ) : (
          <div className="mx-3 mt-9 flex aspect-3/2 items-end lg:aspect-video rounded-xl border border-dashed border-white/25 p-6">
            <p className="font-serif text-title">{item.name}</p>
          </div>
        )}
      </m.div>

      <div className="mt-8 min-h-92 lg:min-h-68">
        <AnimatePresence mode="wait" initial={false} custom={custom}>
          <m.p
            key={item.id}
            custom={custom}
            variants={shutter}
            initial="enter"
            animate="show"
            exit="exit"
            className="min-h-14 max-w-md text-xl leading-snug"
          >
            {item.role ?? 'In the toolbox, not tied to a listed project yet.'}
          </m.p>
        </AnimatePresence>

        {project && (
          <>
            <div role="group" aria-label={`Projects using ${item.name}`} className="relative mt-5 flex flex-wrap gap-2">
              <AnimatePresence mode="popLayout" initial={false}>
                {item.projects.map((p) => (
                  <m.button
                    key={p.id}
                    layout="position"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.8 }}
                    whileTap={{ scale: 0.95 }}
                    type="button"
                    aria-pressed={p.id === frontId}
                    onClick={() => onFront(p.id)}
                    className="stack-chip"
                  >
                    {p.title.split(':')[0]}
                  </m.button>
                ))}
              </AnimatePresence>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <p className="mr-auto text-label text-ash">
                {[project.hook, project.year].filter(Boolean).join(', ')}
              </p>
              {project.links[0] && (
                <a href={project.links[0].url} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                  {project.links[0].label} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              )}
              <button type="button" onClick={() => onOpen(project.id)} className="btn btn-light">
                View details
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
