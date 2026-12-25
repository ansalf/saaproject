import { ArrowDown } from 'lucide-react'
import { heroProjectIds, projectById } from '../data/projects'
import { marquee } from '../data/site'
import ProjectMedia from '../ui/ProjectMedia'

const heroProjects = heroProjectIds.map((id) => projectById.get(id))

export default function Hero({ onOpen }) {
  return (
    <section id="hero" aria-label="Introduction" className="overflow-hidden pt-18">
      <div className="wrap grid items-end gap-x-12 gap-y-7 pt-10 pb-10 lg:grid-cols-[1fr_22rem] lg:pt-14">
        <h1 className="font-serif text-display">
          Anissa
          <span className="block whitespace-nowrap text-ash italic">
            Alifia <span className="text-ember">Putri.</span>
          </span>
        </h1>
        <div className="space-y-6 lg:pb-3">
          <p className="text-lg leading-snug">
            Frontend & Webflow developer in Malang, Indonesia.{' '}
            <span className="text-ash">Currently shipping at scale.</span>
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#work" className="btn btn-primary">
              Selected work <ArrowDown size={16} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-ghost">Get in touch</a>
          </div>
        </div>
      </div>

      <ul className="hero-strip" aria-label="Project highlights">
        {heroProjects.map((project) => (
          <li key={project.id}>
            <button type="button" onClick={() => onOpen(project.id)} className="media-frame group size-full">
              <ProjectMedia project={project} sizes="(min-width: 1024px) 34vw, 78vw" eager />
              <span className="hero-caption">{project.title}</span>
            </button>
          </li>
        ))}
      </ul>

      <div className="marquee border-y border-white/10 py-4 text-label text-ash">
        {[false, true].map((clone) => (
          <ul key={String(clone)} aria-hidden={clone || undefined}>
            {marquee.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}
