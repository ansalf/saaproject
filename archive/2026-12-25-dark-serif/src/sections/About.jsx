import { Download } from 'lucide-react'
import { CV_URL, stats } from '../data/site'

export default function About() {
  return (
    <section id="manifesto" aria-labelledby="about-title" className="section">
      <div className="wrap">
        <div className="reveal grid gap-x-12 gap-y-8 lg:grid-cols-2">
          <h2 id="about-title" className="font-serif text-headline">
            A developer <em className="block text-ash">who ships.</em>
          </h2>
          <div className="max-w-xl space-y-6 lg:pt-3">
            <p className="text-xl leading-snug">
              Informatics Engineering graduate bridging clean frontend craft, Webflow CMS automation, and
              relational system architecture.
            </p>
            <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              Download CV <Download size={16} aria-hidden="true" />
            </a>
          </div>
        </div>

        <dl className="reveal mt-16 grid grid-cols-2 gap-y-10 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse gap-2">
              <dt className="text-label text-ash">{stat.label}</dt>
              <dd className="font-serif text-stat">
                {stat.value}
                <span className="text-ember">{stat.suffix}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
