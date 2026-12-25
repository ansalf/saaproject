import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { animate, AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import { glide, wipe } from '../motion/presets'
import ProjectMedia from './ProjectMedia'

const OPEN = 'inset(0px 0px 0px 0px round 24px)'

/** Clip the panel down to the on-screen rectangle it was opened from. */
function clipTo(origin, panel) {
  const box = panel.getBoundingClientRect()
  const from = origin?.isConnected ? origin.getBoundingClientRect() : null
  if (!from) return 'inset(40px 40px 40px 40px round 24px)'
  return `inset(${from.top - box.top}px ${box.right - from.right}px ${box.bottom - from.bottom}px ${from.left - box.left}px round 20px)`
}

/**
 * Native <dialog>: focus trap, inert page and focus return come from the browser.
 * The panel is unmasked with clip-path from the card you clicked, and folds back into it.
 */
export default function ProjectModal({ project, origin, onClose, onStep }) {
  const reduced = useReducedMotion()
  const dialogRef = useRef(null)
  const panelRef = useRef(null)
  const scrimRef = useRef(null)
  const closing = useRef(false)
  const [direction, setDirection] = useState(1)
  const isOpen = Boolean(project)

  useLayoutEffect(() => {
    if (!isOpen) return
    const panel = panelRef.current
    closing.current = false
    dialogRef.current.showModal()
    animate(scrimRef.current, { opacity: [0, 1] }, { duration: 0.25 })
    if (reduced) animate(panel, { opacity: [0, 1] }, { duration: 0.2 })
    else animate(panel, { clipPath: [clipTo(origin, panel), OPEN] }, glide)
    // Runs once per open; stepping between projects must not replay it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen])

  // Covers the browser force-closing the dialog without a cancel event.
  useEffect(() => {
    const dialog = dialogRef.current
    dialog.addEventListener('close', onClose)
    return () => dialog.removeEventListener('close', onClose)
  }, [onClose])

  const close = async () => {
    if (closing.current) return
    closing.current = true
    const panel = panelRef.current
    animate(scrimRef.current, { opacity: 0 }, { duration: 0.25 })
    if (reduced) await animate(panel, { opacity: 0 }, { duration: 0.15 })
    else {
      animate(panel, { opacity: 0 }, { delay: 0.18, duration: 0.14 })
      await animate(panel, { clipPath: clipTo(origin, panel) }, { duration: 0.32, ease: [0.4, 0, 0.2, 1] })
    }
    dialogRef.current?.close()
  }

  const step = (delta) => {
    setDirection(delta)
    onStep(delta)
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="modal-title"
      onCancel={(e) => {
        e.preventDefault()
        close()
      }}
      className="modal"
    >
      {project && (
        <div className="grid h-full place-items-center p-3 sm:p-8">
          <div ref={scrimRef} onClick={close} className="absolute inset-0 bg-ink/70" />
          <div
            ref={panelRef}
            data-tone={project.group}
            className="relative flex max-h-full w-full max-w-6xl flex-col overflow-hidden rounded-3xl bg-(--tone) transition-colors duration-300 lg:h-[34rem]"
          >
            <div className="flex items-center justify-between p-3 lg:absolute lg:inset-x-0 lg:top-0 lg:z-10 lg:justify-end">
              <div className="flex">
                <button type="button" className="icon-btn" aria-label="Previous project" onClick={() => step(-1)}>
                  <ArrowLeft size={20} />
                </button>
                <button type="button" className="icon-btn" aria-label="Next project" onClick={() => step(1)}>
                  <ArrowRight size={20} />
                </button>
              </div>
              <button type="button" className="icon-btn" aria-label="Close project" onClick={close}>
                <X size={22} />
              </button>
            </div>

            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.div
                key={project.id}
                custom={direction}
                variants={wipe}
                initial="enter"
                animate="center"
                exit="exit"
                className="min-h-0 flex-1 overflow-y-auto lg:grid lg:grid-cols-[1.15fr_1fr] lg:overflow-hidden"
              >
                <div className="aspect-3/2 bg-ink lg:aspect-auto lg:min-h-0">
                  <ProjectMedia project={project} sizes="(min-width: 1024px) 40rem, 100vw" eager />
                </div>
                <div className="flex flex-col gap-5 p-5 sm:p-8 lg:overflow-y-auto lg:pt-20">
                  <div>
                    <p className="text-meta font-semibold">
                      {[project.badge, project.year].filter(Boolean).join(', ')}
                    </p>
                    <h2 id="modal-title" className="mt-2 text-panel">{project.title}</h2>
                  </div>
                  <p className="leading-relaxed">{project.detail}</p>
                  <ul aria-label="Built with" className="flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <li key={item} className="rounded-lg bg-ink/10 px-2.5 py-1 text-meta">{item}</li>
                    ))}
                  </ul>
                  {project.links.length > 0 && (
                    <div className="mt-auto flex flex-wrap gap-3 pt-2">
                      {project.links.map((link, i) => (
                        <a
                          key={link.url}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`btn ${i === 0 ? 'btn-solid' : ''}`}
                        >
                          {link.label} <ArrowUpRight size={18} aria-hidden="true" />
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      )}
    </dialog>
  )
}
