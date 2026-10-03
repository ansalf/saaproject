import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Manifesto', href: '#manifesto' },
  { label: 'Technical Capabilities', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Tech Stack', href: '#recognition' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('Manifesto')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-pitch-black/95 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.3)]'
            : 'bg-canvas-cream/95 backdrop-blur-md'
        }`}
      >
        <div className="h-20 w-full px-6 md:px-12 lg:px-20 flex items-center justify-between gap-6">
          {/* Logo */}
          <div className="flex items-baseline gap-4">
            <a
              href="#"
              className={`font-display text-2xl font-bold uppercase tracking-tight transition-colors ${
                scrolled ? 'text-stark-white' : 'text-pitch-black'
              } hover:text-safety-orange`}
            >
              Anissa Alifia Putri
            </a>
            <span
              className={`hidden xl:inline-block text-[11px] font-mono uppercase tracking-widest transition-colors ${
                scrolled ? 'text-stark-white/50' : 'text-subtle-muted'
              }`}
            >
               Web & IT Project Portfolio
            </span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setActive(link.label)}
                className={`px-4 py-2 text-[11px] font-bold uppercase tracking-widest transition-all ${
                  active === link.label
                    ? 'bg-safety-orange text-stark-white'
                    : scrolled
                    ? 'text-stark-white/70 hover:bg-stark-white/10 hover:text-stark-white'
                    : 'text-subtle-muted hover:bg-pitch-black hover:text-stark-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA + Burger */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              className="relative hidden sm:inline-flex items-center justify-center bg-safety-orange text-stark-white px-6 py-2.5 text-[11px] font-bold uppercase tracking-widest hover:bg-pitch-black transition-colors"
            >
              <span>Let's Talk</span>
              <span className="absolute -top-1.5 -right-1.5 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric-blue opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-electric-blue" />
              </span>
            </a>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className={`lg:hidden w-10 h-10 flex items-center justify-center transition-colors ${
                scrolled ? 'text-stark-white' : 'text-pitch-black'
              }`}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-20 left-0 right-0 z-40 bg-pitch-black border-t border-safety-orange/30"
          >
            <nav className="flex flex-col py-6 px-6">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => {
                    setActive(link.label)
                    setMobileOpen(false)
                  }}
                  className="py-4 border-b border-stark-white/10 text-stark-white text-[11px] font-bold uppercase tracking-widest hover:text-safety-orange transition-colors flex items-center justify-between"
                >
                  <span>{`0${i + 1} // ${link.label}`}</span>
                  <span className="text-safety-orange">→</span>
                </motion.a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-6 bg-safety-orange text-stark-white py-4 text-center text-[11px] font-bold uppercase tracking-widest hover:bg-electric-blue transition-colors"
              >
                Initiate Transmission
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
