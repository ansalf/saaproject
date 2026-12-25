import Preview from './Preview'

const shortTitle = (project) => project.title.split(':')[0].split(' — ')[0]

/** Picture first, then a title and one tag. The whole card opens the drawer. */
export default function ProjectCard({ project, onOpen, sizes, frameClass, compact = false }) {
  return (
    <article className="card relative">
      <div className={`frame ${frameClass}`}>
        <div className="media size-full">
          <Preview project={project} sizes={sizes} />
        </div>
      </div>
      <h3 className={compact ? 'mt-3 truncate font-sans! text-sm font-medium! tracking-normal!' : 'mt-4 text-xl lg:text-2xl'}>
        <button type="button" onClick={() => onOpen(project.id)} className={`card-button ${compact ? 'max-w-full truncate' : ''}`}>
          {shortTitle(project)}
        </button>
      </h3>
      <p className={`truncate text-muted ${compact ? 'text-sm' : 'mt-1'}`}>{project.hook}</p>
    </article>
  )
}
