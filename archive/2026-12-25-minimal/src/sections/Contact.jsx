import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { contactLinks, EMAIL } from '../data/site'
import { inViewOnce, reveal, stagger } from '../motion/presets.ts'
import CopyButton from '../ui/CopyButton'

export default function Contact() {
  return (
    <footer id="contact" className="border-t border-line">
      <motion.div variants={stagger()} initial="hidden" whileInView="show" viewport={inViewOnce} className="wrap pt-24 pb-10 lg:pt-40">
        <motion.h2 variants={reveal} className="text-hero">Your project next?</motion.h2>
        <motion.p variants={reveal} className="mt-4 text-muted lg:text-lg">Open to frontend, Webflow and IT project roles.</motion.p>
        <motion.div variants={reveal} className="mt-8 flex flex-wrap gap-3">
          <a href={`mailto:${EMAIL}`} className="btn btn-accent">{EMAIL}</a>
          <CopyButton text={EMAIL} label="Copy" className="btn" />
        </motion.div>
        <div className="mt-24 flex flex-wrap items-center justify-between gap-x-8 gap-y-2 text-sm lg:mt-40">
          <p className="text-muted">© 2026 Anissa Alifia Putri</p>
          <ul className="flex flex-wrap gap-x-7">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a href={link.href} {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })} className="link">
                  {link.label} {link.external && <ArrowUpRight size={16} aria-hidden="true" />}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </footer>
  )
}
