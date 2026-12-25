import { ArrowUpRight } from 'lucide-react'
import { contactLinks, EMAIL, openTo } from '../data/site'
import CopyButton from '../ui/CopyButton'

export default function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="section">
      <div className="wrap">
        <h2 id="contact-title" className="reveal font-serif text-display">
          Let's build <em className="block text-ember">something good.</em>
        </h2>

        <div className="mt-12 grid gap-x-16 gap-y-12 lg:grid-cols-2">
          <div className="space-y-8">
            <div>
              <p className="text-label text-ash">Open to</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {openTo.map((role) => (
                  <li key={role} className="chip">{role}</li>
                ))}
              </ul>
            </div>
            <div className="flex flex-wrap gap-3">
              <a href={`mailto:${EMAIL}`} className="btn btn-primary">
                Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <CopyButton text={EMAIL} label="Copy email" />
            </div>
            <p className="break-all text-ash">{EMAIL}</p>
          </div>

          <ul className="border-t border-white/15">
            {contactLinks.map((row) => (
              <li key={row.label} className="border-b border-white/15">
                <a
                  href={row.href}
                  {...(row.external && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="flex items-baseline justify-between gap-6 py-5 transition-colors hover:text-ember"
                >
                  <span className="text-label text-ash">{row.label}</span>
                  <span className="text-right">{row.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
