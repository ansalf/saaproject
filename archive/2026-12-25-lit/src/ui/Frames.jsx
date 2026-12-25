import { phone, tall, tallSet } from './images'

const host = (project) => new URL(project.links[0].url).hostname

/** Browser window around the long capture of a real page. */
export function PageWindow({ project, sizes, eager = false, className = '', children }) {
  return (
    <div className={`window ${className}`}>
      <div className="window-bar">{host(project)}</div>
      <div className="window-view">{children ?? <LongPage project={project} sizes={sizes} eager={eager} />}</div>
    </div>
  )
}

export function LongPage({ project, sizes, eager = false }) {
  return (
    <img
      src={tall(project.id, 800)}
      srcSet={tallSet(project.id)}
      sizes={sizes}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding="async"
      className="page"
    />
  )
}

/** The same project, as its real phone layout. */
export function Phone({ project, eager = false, className = '' }) {
  return (
    <div className={`phone ${className}`}>
      <img src={phone(project.id)} alt="" loading={eager ? 'eager' : 'lazy'} decoding="async" className="size-full object-cover object-top" />
    </div>
  )
}
