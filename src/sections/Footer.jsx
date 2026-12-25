import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router'
import { socials } from '../data/showcase'
import { contactLinks, EMAIL } from '../data/site'
import Logo from '../ui/Logo'

const [linkedin, telephone, resume] = contactLinks
const columns = [
  { title: 'Contact', links: [{ label: EMAIL, href: `mailto:${EMAIL}` }, telephone] },
  { title: 'Links', links: [{ label: 'About', to: '/#about' }, { label: 'Work', to: '/#work' }, { label: 'Docs', to: '/docs' }, resume] },
  { title: 'Socials', links: [linkedin, ...socials.map((s) => ({ ...s, external: true }))] },
]

export default function Footer() {
  return (
    <footer className="n-wrap pt-16 lg:pt-28">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[2fr_1fr_1fr]">
        {columns.map((column, i) => (
          <div key={column.title} className={i === 0 ? 'col-span-2 lg:col-span-1' : ''}>
            <h3 className="text-base tracking-normal! text-muted">{column.title}</h3>
            <ul className="mt-2">
              {column.links.map((link) => (
                <li key={link.label}>
                  {link.to ? (
                    <Link to={link.to} className="link text-text!">{link.label}</Link>
                  ) : (
                    <a href={link.href} {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })} className="link text-text!">{link.label}</a>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mt-12 flex items-center justify-between border-t border-line py-5 text-sm text-muted">
        <p>© 2026 Anissa Alifia Putri</p>
        <Link to={{ hash: '' }} className="link">Back to top <ArrowUp size={16} aria-hidden="true" /></Link>
      </div>
      <Logo className="n-sink mx-auto w-[min(80%,36rem)]" />
    </footer>
  )
}
