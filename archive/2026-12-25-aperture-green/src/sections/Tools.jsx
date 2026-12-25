import { useState } from 'react'
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { stackCategories, stackItems } from '../data/stackData'
import { fade, glide, inViewOnce, snap, wipe } from '../motion/presets'
import ProjectDeck from '../ui/ProjectDeck'

const tabId = (id) => `tool-${id}`

/** Tool palette on top, the work it made below. */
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
    <section id="tools" aria-labelledby="tools-title" className="overflow-x-clip bg-ink py-20 text-paper lg:py-28">
      <div className="wrap">
        <motion.h2
          id="tools-title"
          initial={{ clipPath: 'inset(0% 100% 0% 0%)' }}
          whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          viewport={inViewOnce}
          transition={{ ...glide, stiffness: 70, damping: 17 }}
          className="pb-1 text-section"
        >
          Pick a tool, see what it made
        </motion.h2>

        <LayoutGroup id="tools">
          <div
            role="tablist"
            aria-label="Tools"
            onKeyDown={handleKeyDown}
            className="mt-10 grid gap-x-10 gap-y-6 lg:grid-cols-[1.5fr_1fr_1.2fr]"
          >
            {stackCategories.map((category) => (
              <div key={category.id} role="presentation">
                <p className="mb-3 text-meta text-paper/70">{category.label}</p>
                <div role="presentation" className="flex flex-wrap gap-2">
                  {stackItems
                    .filter((item) => item.category === category.id)
                    .map((item) => (
                      <ToolTab key={item.id} item={item} isActive={item.id === activeId} onSelect={() => select(item)} />
                    ))}
                </div>
              </div>
            ))}
          </div>
        </LayoutGroup>

        <Inspector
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

/** The active tab widens to show its domain; its neighbours slide over to make room. */
function ToolTab({ item, isActive, onSelect }) {
  return (
    <motion.button
      layout
      transition={glide}
      style={{ borderRadius: 12 }}
      whileTap={{ scale: 0.97 }}
      type="button"
      role="tab"
      id={tabId(item.id)}
      aria-selected={isActive}
      aria-controls="tool-panel"
      tabIndex={isActive ? 0 : -1}
      onClick={onSelect}
      className="relative flex min-h-12 items-center gap-2 border-2 border-paper/30 px-4 font-semibold hover:border-paper"
    >
      {isActive && (
        <motion.span
          layoutId="tool-active"
          transition={snap}
          style={{ borderRadius: 12 }}
          className="absolute -inset-0.5 bg-paper"
        />
      )}
      <motion.span
        layout="position"
        transition={glide}
        className={`relative transition-colors duration-200 ${isActive ? 'text-ink' : ''}`}
      >
        {item.name}
      </motion.span>
      {isActive && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ ...fade, delay: 0.12 }}
          className="relative text-meta font-normal text-moss"
        >
          {item.domain}
        </motion.span>
      )}
    </motion.button>
  )
}

function Inspector({ item, frontId, direction, onFront, onOpen }) {
  const project = item.projects.find((p) => p.id === frontId)

  return (
    <div
      id="tool-panel"
      role="tabpanel"
      aria-labelledby={tabId(item.id)}
      data-tone={project?.group}
      className="mt-14 grid grid-cols-1 items-center gap-x-16 gap-y-8 lg:grid-cols-2"
    >
      {project ? (
        <ProjectDeck
          projects={item.projects}
          frontId={frontId}
          direction={direction}
          onFront={onFront}
          onOpen={onOpen}
        />
      ) : (
        <div className="grid aspect-3/2 place-items-center rounded-2xl border-2 border-dashed border-paper/30 p-6">
          <p className="font-display text-panel">{item.name}</p>
        </div>
      )}

      <div className="min-h-92 lg:min-h-80">
        <AnimatePresence mode="wait" initial={false} custom={direction}>
          <motion.p
            key={item.id}
            custom={direction}
            variants={wipe}
            initial="enter"
            animate="center"
            exit="exit"
            className="min-h-16 max-w-lg text-2xl leading-snug font-medium"
          >
            {item.role ?? 'In my toolbox, not tied to a listed project yet.'}
          </motion.p>
        </AnimatePresence>

        {project && (
          <>
            <ul aria-label={`Projects using ${item.name}`} className="relative mt-6 border-t border-paper/25">
              <AnimatePresence mode="popLayout" initial={false}>
                {item.projects.map((p) => (
                  <motion.li
                    key={p.id}
                    layout="position"
                    initial={{ opacity: 0, x: direction * 24 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: direction * -24 }}
                    transition={{ ...glide, opacity: fade }}
                    data-tone={p.group}
                    className="border-b border-paper/25"
                  >
                    <button
                      type="button"
                      aria-pressed={p.id === frontId}
                      onClick={() => onFront(p.id)}
                      className="flex min-h-11 w-full items-center gap-3 text-left text-paper/75 transition-colors hover:text-paper aria-pressed:text-paper"
                    >
                      <span
                        aria-hidden="true"
                        className={`size-3 shrink-0 rounded-sm bg-(--tone) transition-opacity ${p.id === frontId ? '' : 'opacity-35'}`}
                      />
                      <span className="truncate">{p.title.split(':')[0]}</span>
                    </button>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={(e) => onOpen(project.id, e.currentTarget)} className="btn btn-tone">
                View details
              </button>
              {project.links[0] && (
                <a href={project.links[0].url} target="_blank" rel="noopener noreferrer" className="btn on-dark">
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
