import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { stackItems } from '../data/stackData'
import { useRazor } from '../motion/hooks'
import { snap } from '../motion/presets'
import Feed from '../ui/Feed'
import Headline from '../ui/Headline'
import ProjectMedia from '../ui/ProjectMedia'

const tabId = (id) => `tool-${id}`

/** Switchboard: throw a switch, the monitor shows what that tool built. */
export default function Tools({ onOpen }) {
  const [{ activeId, frontId, direction }, setSelection] = useState({
    activeId: stackItems[0].id,
    frontId: stackItems[0].projects[0].id,
    direction: 1,
  })
  const active = stackItems.find((item) => item.id === activeId)

  const select = (item) => {
    if (item.id === activeId) return
    setSelection({
      activeId: item.id,
      frontId: item.projects[0]?.id ?? null,
      direction: stackItems.indexOf(item) > stackItems.indexOf(active) ? 1 : -1,
    })
  }

  // Arrows move focus, Enter or Space selects (native button behaviour).
  const handleKeyDown = (event) => {
    const index = stackItems.findIndex((item) => tabId(item.id) === event.target.id)
    const count = stackItems.length
    const target = {
      ArrowRight: (index + 1) % count,
      ArrowDown: (index + 1) % count,
      ArrowLeft: (index - 1 + count) % count,
      ArrowUp: (index - 1 + count) % count,
      Home: 0,
      End: count - 1,
    }[event.key]
    if (index === -1 || target === undefined) return
    event.preventDefault()
    document.getElementById(tabId(stackItems[target].id))?.focus()
  }

  return (
    <section id="tools" aria-labelledby="tools-title" className="border-b border-steel py-16 lg:py-24">
      <div className="wrap">
        <Headline id="tools-title" lines={['Pick a tool.', 'See its output.']} />

        <div
          role="tablist"
          aria-label="Tools"
          onKeyDown={handleKeyDown}
          className="mt-10 grid grid-cols-2 gap-px border border-steel bg-steel lg:grid-cols-5"
        >
          {stackItems.map((item) => {
            const isActive = item.id === activeId
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                id={tabId(item.id)}
                aria-selected={isActive}
                aria-controls="tool-panel"
                tabIndex={isActive ? 0 : -1}
                onClick={() => select(item)}
                className="relative flex min-h-12 flex-col justify-center gap-2 bg-obsidian p-3 text-left -outline-offset-4 hover:bg-plate focus-visible:outline-bone lg:min-h-26 lg:justify-between lg:p-4"
              >
                {isActive && <motion.span layoutId="tool-active" transition={snap} className="absolute inset-0 bg-signal" />}
                <span className={`relative hidden text-meta lg:block ${isActive ? 'text-obsidian' : 'text-ash'}`}>{item.domain}</span>
                <span className={`relative font-display text-cell transition-colors duration-100 ${isActive ? 'text-obsidian' : ''}`}>
                  {item.name}
                </span>
              </button>
            )
          })}
        </div>

        <Monitor
          item={active}
          frontId={frontId}
          direction={direction}
          onFront={(id) => setSelection((s) => ({ ...s, frontId: id }))}
          onOpen={onOpen}
        />
      </div>
    </section>
  )
}

function Monitor({ item, frontId, direction, onFront, onOpen }) {
  const razor = useRazor()
  const project = item.projects.find((p) => p.id === frontId)

  return (
    <div
      id="tool-panel"
      role="tabpanel"
      aria-labelledby={tabId(item.id)}
      className="grid border border-t-0 border-steel lg:grid-cols-[1.7fr_1fr]"
    >
      <div aria-hidden="true" data-monitor className="marks relative aspect-3/2 border-b border-steel lg:aspect-auto lg:min-h-[32rem] lg:border-r lg:border-b-0">
        <Feed id={project?.id ?? item.id}>
          {project ? (
            <ProjectMedia project={project} sizes="(min-width: 1024px) 58vw, 100vw" />
          ) : (
            <div className="hazard grid size-full place-items-center">
              <span className="bg-obsidian px-6 py-4 font-display text-panel">{item.name}</span>
            </div>
          )}
        </Feed>
      </div>

      <div className="flex min-h-96 flex-col">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.p
            key={item.id}
            custom={direction}
            variants={razor}
            initial="hidden"
            animate="show"
            exit="exit"
            className="min-h-24 p-4 leading-relaxed font-medium lg:p-6"
          >
            {item.role ?? 'In my toolbox, not tied to a listed project yet.'}
          </motion.p>
        </AnimatePresence>

        {project && (
          <>
            <ul aria-label={`Projects using ${item.name}`} className="border-t border-steel">
              {item.projects.map((p) => {
                const isFront = p.id === frontId
                return (
                  <li key={p.id} className="border-b border-steel">
                    <button
                      type="button"
                      aria-pressed={isFront}
                      onClick={() => onFront(p.id)}
                      className={`relative flex min-h-14 w-full items-center px-4 text-left -outline-offset-4 hover:bg-plate lg:px-6 ${isFront ? '' : 'text-ash'}`}
                    >
                      {isFront && (
                        <motion.span layoutId="front-active" transition={snap} className="absolute inset-y-0 left-0 w-2 bg-signal" />
                      )}
                      <span className="truncate font-display text-xl">{p.title.split(':')[0]}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
            <div className="mt-auto flex flex-wrap gap-3 p-4 lg:p-6">
              <button
                type="button"
                onClick={(e) => onOpen(project.id, e.currentTarget.closest('[role=tabpanel]').firstElementChild)}
                className="btn btn-signal"
              >
                Details
              </button>
              {project.links[0] && (
                <a href={project.links[0].url} target="_blank" rel="noopener noreferrer" className="btn">
                  {project.links[0].label} <ArrowUpRight size={18} aria-hidden="true" />
                </a>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
