import { useState } from 'react'
import { flushSync } from 'react-dom'
import { projectGroups, projects } from '../data/projects'
import ProjectMedia from '../ui/ProjectMedia'

const INITIAL_COUNT = 10

/** Column spans on a 12-col grid: rows alternate 2-up and 3-up and never leave a hole. */
function spansFor(count) {
  const spans = []
  let pairs = 0
  let wantPair = true
  while (spans.length < count) {
    const left = count - spans.length
    let take = Math.min(wantPair ? 2 : 3, left)
    if (left - take === 1) take = take === 2 ? 3 : 2
    if (take === 1) spans.push(12)
    else if (take === 3) spans.push(4, 4, 4)
    else spans.push(...(pairs++ % 2 ? [5, 7] : [7, 5]))
    wantPair = !wantPair
  }
  return spans
}

const spanClass = { 4: 'lg:col-span-4', 5: 'lg:col-span-5', 7: 'lg:col-span-7', 12: 'lg:col-span-12' }

/** Morphs tiles between layouts where the View Transitions API exists; updates instantly elsewhere. */
function withTransition(update) {
  if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return update()
  document.startViewTransition(() => flushSync(update))
}

export default function Work({ onOpen }) {
  const [group, setGroup] = useState('all')
  const [expanded, setExpanded] = useState(false)

  const matching = group === 'all' ? projects : projects.filter((p) => p.group === group)
  const visible = group === 'all' && !expanded ? matching.slice(0, INITIAL_COUNT) : matching
  const spans = spansFor(visible.length)

  return (
    <section id="work" aria-labelledby="work-title" className="section pt-0!">
      <div className="wrap">
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <h2 id="work-title" className="font-serif text-headline">
            Things I've <em className="text-ash">built.</em>
          </h2>
          <div role="group" aria-label="Filter projects" className="filter-row">
            {projectGroups.map((g) => (
              <button
                key={g.id}
                type="button"
                aria-pressed={group === g.id}
                onClick={() => withTransition(() => setGroup(g.id))}
                className="filter"
              >
                {g.label}
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {visible.length} of {projects.length} projects
        </p>

        <ul className="grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-12">
          {visible.map((project, i) => (
            <li
              key={project.id}
              className={`group relative ${spanClass[spans[i]]}`}
              style={{ viewTransitionName: `tile-${project.id}` }}
            >
              <div className={`media-frame aspect-3/2 lg:aspect-auto ${spans[i] === 4 ? 'lg:h-72' : 'lg:h-112'}`}>
                <ProjectMedia
                  project={project}
                  sizes={`(min-width: 1024px) ${Math.round((spans[i] / 12) * 100)}vw, (min-width: 640px) 50vw, 100vw`}
                />
              </div>
              <div className="mt-4 flex items-baseline justify-between gap-4">
                <h3 className="font-serif text-card text-balance">
                  <button type="button" onClick={() => onOpen(project.id)} className="tile-button">
                    {project.title}
                  </button>
                </h3>
                {project.year && <span className="text-label text-ash">{project.year}</span>}
              </div>
              <p className="mt-1 text-label text-ash">{project.hook}</p>
            </li>
          ))}
        </ul>

        {group === 'all' && !expanded && (
          <div className="mt-14 text-center">
            <button type="button" className="btn btn-ghost" onClick={() => setExpanded(true)}>
              Show all {projects.length} projects
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
