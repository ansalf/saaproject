import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { contactLinks, EMAIL, openTo } from '../data/site'
import { fade, glide, inViewOnce, settle, stagger } from '../motion/presets'
import CopyButton from '../ui/CopyButton'

const panel = {
  hidden: { scale: 0.95, y: 48 },
  show: {
    scale: 1,
    y: 0,
    transition: { ...glide, stiffness: 80, damping: 18, opacity: fade, staggerChildren: 0.08, delayChildren: 0.1 },
  },
}

export default function Closing() {
  return (
    <footer id="contact" className="overflow-x-clip px-2 pb-24 sm:px-4 lg:pb-28">
      <motion.div
        variants={panel}
        initial="hidden"
        whileInView="show"
        viewport={inViewOnce}
        data-tone="cms"
        className="mx-auto max-w-[94rem] rounded-[28px] bg-(--tone) p-5 pt-12 sm:p-10 lg:p-16"
      >
        <motion.h2 variants={settle} className="max-w-4xl text-section">What should we map out next?</motion.h2>

        <motion.div variants={settle} className="mt-10 flex flex-wrap items-center gap-3">
          <a href={`mailto:${EMAIL}`} className="btn btn-solid max-w-full">
            <span className="truncate">{EMAIL}</span> <ArrowUpRight size={18} aria-hidden="true" className="shrink-0" />
          </a>
          <CopyButton text={EMAIL} label="Copy address" className="btn" />
        </motion.div>

        <motion.div variants={stagger(0.06)} className="mt-16 grid gap-8 lg:mt-24 lg:grid-cols-[1fr_auto] lg:items-end">
          <motion.div variants={settle}>
            <p className="text-meta">Open to roles as</p>
            <p className="mt-1 text-xl leading-snug font-semibold">{openTo.join(', ')}</p>
          </motion.div>
          <motion.ul variants={settle} className="flex flex-wrap gap-x-7">
            {contactLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  {...(link.external && { target: '_blank', rel: 'noopener noreferrer' })}
                  className="inline-flex min-h-11 items-center font-semibold underline decoration-2 underline-offset-4 hover:decoration-4"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </motion.ul>
        </motion.div>
        <p className="mt-10 text-meta">© 2026 Anissa Alifia Putri</p>
      </motion.div>
    </footer>
  )
}
