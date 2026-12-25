import { ArrowUpRight } from 'lucide-react'
import { credentials } from '../data/site'

/** The one light section: a tonal break between the dark work area and the contact close. */
export default function Credentials() {
  return (
    <section id="research" aria-labelledby="credentials-title" className="section bg-ivory text-ink">
      <div className="wrap">
        <h2 id="credentials-title" className="reveal font-serif text-headline">
          Verified <em className="text-ember-deep">milestones.</em>
        </h2>
        <ul className="mt-12 grid border-t border-ink/20 sm:grid-cols-2 lg:grid-cols-5">
          {credentials.map((item) => (
            <li key={item.title} className="border-b border-ink/20 lg:border-r lg:border-b-0 lg:last:border-r-0">
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="credential group">
                <span className="flex items-start justify-between font-serif text-5xl leading-none">
                  {item.year}
                  <ArrowUpRight size={20} aria-hidden="true" className="credential-arrow" />
                </span>
                <span className="text-label font-semibold text-ember-deep lg:mt-16">{item.badge}</span>
                <span className="text-lg leading-snug font-medium">{item.title}</span>
                <span className="text-label text-ink/70">{item.issuer}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
