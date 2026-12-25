import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/site'

/** Highlights the section crossing the middle of the viewport. */
function useActiveSection() {
  const [active, setActive] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id)
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    )
    for (const id of ['hero', ...navLinks.map((l) => l.id)]) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }
    return () => observer.disconnect()
  }, [])

  return active
}

const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Jakarta',
  hour: '2-digit',
  minute: '2-digit',
})

function LocalTime() {
  const [time, setTime] = useState(() => clock.format(new Date()))
  useEffect(() => {
    const timer = setInterval(() => setTime(clock.format(new Date())), 10_000)
    return () => clearInterval(timer)
  }, [])
  return <span className="tabular-nums">{time} WIB</span>
}

export default function SiteHeader() {
  const [open, setOpen] = useState(false)
  const active = useActiveSection()

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/85 backdrop-blur-xl">
      <div className="wrap flex h-18 items-center justify-between gap-6">
        <a href="#hero" aria-label="Anissa Alifia Putri, back to top" className="shrink-0">
          <img src="/logo.png" alt="" width="101" height="32" className="h-8 w-auto mix-blend-screen" />
        </a>

        <nav aria-label="Main" className="hidden gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              aria-current={active === link.id ? 'true' : undefined}
              className="nav-link"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          <p className="hidden items-center gap-2 text-label text-ash md:flex">
            <span className="size-2 rounded-full bg-ember" aria-hidden="true" />
            <span>Available, <LocalTime /></span>
          </p>
          <a href="#contact" className="btn btn-light hidden sm:inline-flex">Let's talk</a>
          <button
            type="button"
            className="icon-btn lg:hidden"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      <nav id="mobile-menu" aria-label="Mobile" hidden={!open} className="wrap border-t border-white/10 py-4 lg:hidden">
        {navLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={() => setOpen(false)}
            className="block py-2.5 font-serif text-4xl hover:text-ember"
          >
            {link.label}
          </a>
        ))}
      </nav>
    </header>
  )
}
