import { ArrowRight } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import Logo from '../ui/Logo'

const links = [
  { label: 'About', to: '/#about' },
  { label: 'Work', to: '/#work' },
  { label: 'Skills', to: '/#skills' },
  { label: 'Docs', to: '/docs' },
]

export default function Header() {
  const { pathname } = useLocation()
  return (
    <header className="n-wrap absolute inset-x-0 top-0 z-20 grid grid-cols-[1fr_auto] items-center gap-4 pt-5 max-[23.5rem]:gap-2 lg:grid-cols-[1fr_auto_1fr] lg:pt-10">
      <Link to="/" className="justify-self-start py-1.5">
        <Logo alt="SAAP, Anissa Alifia Putri: home" className="w-22 lg:w-29" />
      </Link>
      <nav
        aria-label="Main"
        className="flex h-13 items-center rounded-full bg-[linear-gradient(-8deg,#000_50%,#292929_124%)] px-2 text-sm max-[23.5rem]:px-1 shadow-[inset_0.5px_0.5px_0_rgb(134_134_134/0.5)] lg:px-3"
      >
        {links.map((link) => (
          <Link key={link.to} to={link.to} aria-current={pathname.startsWith(link.to) ? 'page' : undefined} className="link px-2 max-[23.5rem]:px-1 aria-[current]:text-text! sm:px-3 lg:px-6">{link.label}</Link>
        ))}
      </nav>
      <Link to="/#contact" className="btn btn-accent hidden! justify-self-end lg:inline-flex!">
        Get in touch <ArrowRight size={20} aria-hidden="true" />
      </Link>
    </header>
  )
}
