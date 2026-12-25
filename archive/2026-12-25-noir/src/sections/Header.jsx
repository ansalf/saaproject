import { ArrowRight } from 'lucide-react'

const links = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Skills', href: '#skills' },
]

export default function Header() {
  return (
    <header className="n-wrap absolute inset-x-0 top-0 z-20 grid grid-cols-[1fr_auto] items-center gap-4 pt-5 lg:grid-cols-[1fr_auto_1fr] lg:pt-10">
      <a href="#home" className="n-serif justify-self-start py-1 text-3xl lg:text-[2.625rem]">
        <span className="n-fade inline-block leading-none">Anissa</span>
      </a>
      <nav
        aria-label="Main"
        className="flex h-13 items-center rounded-full bg-[linear-gradient(-8deg,#000_50%,#292929_124%)] px-2 text-sm shadow-[inset_0.5px_0.5px_0_rgb(134_134_134/0.5)] lg:px-3"
      >
        {links.map((link) => (
          <a key={link.href} href={link.href} className="link px-3 lg:px-6">{link.label}</a>
        ))}
      </nav>
      <a href="#contact" className="btn btn-accent hidden! justify-self-end lg:inline-flex!">
        Get in touch <ArrowRight size={20} aria-hidden="true" />
      </a>
    </header>
  )
}
