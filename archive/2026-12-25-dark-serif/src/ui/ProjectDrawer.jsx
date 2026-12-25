import { useEffect, useRef } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react'
import ProjectMedia from './ProjectMedia'

/**
 * Native <dialog>: the browser handles the focus trap, Esc, the inert background
 * and returning focus to the tile that opened it.
 */
export default function ProjectDrawer({ project, onClose, onStep }) {
  const ref = useRef(null)
  const scrollRef = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
    scrollRef.current?.scrollTo(0, 0)
  }, [project])

  return (
    <dialog
      ref={ref}
      aria-labelledby="drawer-title"
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && e.currentTarget.close()}
      className="drawer"
    >
      {project && (
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
            <div className="flex gap-1">
              <button type="button" className="icon-btn" aria-label="Previous project" onClick={() => onStep(-1)}>
                <ArrowLeft size={18} />
              </button>
              <button type="button" className="icon-btn" aria-label="Next project" onClick={() => onStep(1)}>
                <ArrowRight size={18} />
              </button>
            </div>
            <button type="button" className="icon-btn" aria-label="Close project" onClick={() => ref.current.close()}>
              <X size={20} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto overscroll-contain">
            <div className="aspect-3/2 bg-raised">
              <ProjectMedia key={project.id} project={project} sizes="(min-width: 640px) 36rem, 100vw" eager />
            </div>

            <div className="space-y-6 p-5 sm:p-8">
              <div>
                <p className="text-label text-ember">
                  {[project.badge, project.year].filter(Boolean).join(', ')}
                </p>
                <h2 id="drawer-title" className="mt-2 font-serif text-title text-balance">
                  {project.title}
                </h2>
              </div>
              <p className="text-lg leading-snug">{project.headline}</p>
              <p className="leading-relaxed text-ash">{project.detail}</p>

              <div>
                <h3 className="font-sans text-label tracking-normal text-ash">{project.category}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <li key={item} className="chip">{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {project.links.length > 0 && (
            <div className="flex flex-wrap gap-3 border-t border-white/10 p-5">
              {project.links.map((link, i) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`btn ${i === 0 ? 'btn-primary' : 'btn-ghost'}`}
                >
                  {link.label} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              ))}
            </div>
          )}
        </div>
      )}
    </dialog>
  )
}
