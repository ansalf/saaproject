import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowUp } from 'lucide-react'
import { socials } from '../data/showcase'
import { contactLinks, EMAIL } from '../data/site'
import { inViewOnce, reveal, stagger } from '../motion/presets.ts'
import { useParallax } from '../motion/useDepth'
import { Lines } from '../ui/Bits'
import CopyButton from '../ui/CopyButton'
import DotWave from '../ui/DotWave'

const [linkedin, telephone, resume] = contactLinks
const columns = [
  { title: 'Contact', links: [{ label: EMAIL, href: `mailto:${EMAIL}` }, telephone] },
  { title: 'Links', links: [{ label: 'About', href: '#about' }, { label: 'Work', href: '#work' }, resume] },
  { title: 'Socials', links: [linkedin, ...socials.map((s) => ({ ...s, external: true }))] },
]

/** There is no server behind this form: it writes the email and hands it to the visitor's mail app. */
function composeEmail(event) {
  event.preventDefault()
  const { name, message } = Object.fromEntries(new FormData(event.currentTarget))
  window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(`Project enquiry from ${name}`)}&body=${encodeURIComponent(message)}`
}

export default function Contact() {
  const ref = useRef(null)
  const waveY = useParallax(ref, [60, -60])

  return (
    <footer id="contact" className="overflow-clip">
      <motion.div ref={ref} variants={stagger(0.12)} initial="hidden" whileInView="show" viewport={inViewOnce} className="n-bleed grid gap-3 lg:grid-cols-2">
        <motion.div variants={reveal} className="n-panel n-edge flex min-h-[26rem] flex-col justify-end bg-[#0c0c0c] bg-[radial-gradient(60%_50%_at_90%_100%,rgb(255_255_255/0.1),transparent)] p-6 lg:min-h-[43rem] lg:p-12">
          <motion.div aria-hidden="true" style={{ y: waveY, rotate: -14, scale: 1.3 }} className="absolute inset-x-0 top-0 -z-1 h-3/4">
            <DotWave className="size-full" />
          </motion.div>
          <Lines className="n-h2" lines={['Ready to', <span key="b" className="n-serif n-fade inline-block">work together?</span>]} />
          <p className="mt-4 text-muted">Freelance projects, collaborations and full-time roles.</p>
        </motion.div>

        <motion.div variants={reveal} style={{ '--edge': 'linear-gradient(135deg, #333 75%, #6e6e6e 97%)' }} className="n-panel n-edge flex flex-col justify-center p-6 py-12 lg:p-12">
          <h3 className="text-[2rem] leading-tight text-muted">Tell me about it</h3>
          <form onSubmit={composeEmail} className="mt-10">
            <label className="block font-semibold">
              Your name
              <input name="name" required autoComplete="name" placeholder="Enter your full name" className="n-field font-normal" />
            </label>
            <label className="mt-8 block font-semibold">
              About the project
              <textarea name="message" required rows={4} placeholder="What do you need built?" className="n-field resize-y font-normal" />
            </label>
            <button type="submit" className="btn btn-accent mt-8 w-full">Write the email</button>
            <p className="mt-3 text-center text-sm text-muted">Opens in your email app, ready to send.</p>
          </form>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-6">
            <a href={`mailto:${EMAIL}`} className="link text-text!">{EMAIL}</a>
            <CopyButton text={EMAIL} label="Copy" className="btn min-h-11!" />
          </div>
        </motion.div>
      </motion.div>

      <div className="n-wrap relative isolate pt-16 lg:pt-28">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[2fr_1fr_1fr]">
          {columns.map((column, i) => (
            <div key={column.title} className={i === 0 ? 'col-span-2 lg:col-span-1' : ''}>
              <h3 className="text-base tracking-normal! text-muted">{column.title}</h3>
              <ul className="mt-2">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })} className="link text-text!">{link.label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex items-center justify-between border-t border-line py-5 text-sm text-muted">
          <p>© 2026 Anissa Alifia Putri</p>
          <a href="#home" className="link">Back to top <ArrowUp size={16} aria-hidden="true" /></a>
        </div>
        <p aria-hidden="true" className="n-serif -mb-[0.22em] bg-linear-to-b from-white/35 to-white/3 bg-clip-text text-center text-[27vw] leading-[1.05] text-transparent select-none">Anissa</p>
      </div>
    </footer>
  )
}
