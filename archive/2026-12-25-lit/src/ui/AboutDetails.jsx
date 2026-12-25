import { ArrowUpRight } from 'lucide-react'
import { credentials, CV_URL, openTo, stats } from '../data/site'
import { stackItems } from '../data/stackData'

/** Background facts, kept off the page itself. */
export default function AboutDetails() {
  return (
    <>
      <h2 id="drawer-title" className="text-5xl leading-none">Anissa Alifia Putri</h2>
      <p className="mt-4 max-w-prose leading-relaxed">
        Informatics Engineering graduate working across frontend craft, Webflow CMS automation and relational
        system architecture.
      </p>
      <p className="mt-3 text-muted">Open to roles as {openTo.join(', ')}.</p>

      <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse">
            <dt className="text-sm text-muted">{stat.label}</dt>
            <dd className="font-display text-5xl leading-none">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <h3 className="mt-10 text-xl">Certificates and publications</h3>
      <ul className="mt-3 divide-y divide-line border-y border-line">
        {credentials.map((item) => (
          <li key={item.title}>
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-4">
              <span>
                <span className="block font-medium group-hover:text-accent">{item.title}</span>
                <span className="mt-0.5 block text-sm text-muted">{[item.issuer, item.badge, item.year].join(', ')}</span>
              </span>
              <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-muted" />
            </a>
          </li>
        ))}
      </ul>

      <h3 className="mt-10 text-xl">Toolbox</h3>
      <p className="mt-3 leading-relaxed text-muted">{stackItems.map((item) => item.name).join(', ')}</p>

      <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="btn btn-accent mt-8">
        Résumé (PDF) <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    </>
  )
}
