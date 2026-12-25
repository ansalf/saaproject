import { ArrowUpRight } from 'lucide-react'
import { credentials, CV_URL, openTo } from '../data/site'
import { stackItems } from '../data/stackData'

/** Background facts, kept off the page itself. */
export default function AboutDetails() {
  return (
    <>
      <h2 id="drawer-title" className="text-4xl leading-tight sm:text-5xl">
        Certificates <span className="n-serif">and publications</span>
      </h2>
      <ul className="mt-6 divide-y divide-line border-y border-line">
        {credentials.map((item) => (
          <li key={item.title}>
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between gap-4 py-4">
              <span>
                <span className="block font-medium group-hover:underline">{item.title}</span>
                <span className="mt-0.5 block text-sm text-muted">{[item.issuer, item.badge, item.year].join(', ')}</span>
              </span>
              <ArrowUpRight size={18} aria-hidden="true" className="shrink-0 text-muted" />
            </a>
          </li>
        ))}
      </ul>

      <h3 className="mt-10 text-xl">Toolbox</h3>
      <p className="mt-3 leading-relaxed text-muted">{stackItems.map((item) => item.name).join(', ')}</p>
      <h3 className="mt-8 text-xl">Open to</h3>
      <p className="mt-3 text-muted">{openTo.join(', ')}</p>

      <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="btn btn-accent mt-8">
        Résumé (PDF) <ArrowUpRight size={18} aria-hidden="true" />
      </a>
    </>
  )
}
