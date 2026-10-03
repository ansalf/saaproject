import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const articles = [
  {
    vol: 'PUB // SEP 2025',
    tag: 'PUBLISHED JOURNAL',
    title: 'Detecting Partial Updates in Elsevier\'s SDG Mappings',
    desc: 'Awarded by ICEEIE for research on Diff-Based Workflows for Efficient Version-Aware Reprocessing in academic mappings.',
    readTime: 'VIEW DETAILS',
    pdfUrl: 'https://drive.google.com/file/d/1S7-2GC5KQvKZ4tf_RjvlR-Y_Z0nGCWwW/view?usp=sharing',
  },
  {
    vol: 'CERT // APR 2026',
    tag: 'PROFESSIONAL CERTIFICATION',
    title: 'Associate Data Scientist – Artificial Intelligence',
    desc: 'Artificial Intelligence Professional Certification. Certificate No. 147900006.',
    readTime: 'VIEW CERTIFICATE',
    pdfUrl: 'https://drive.google.com/file/d/1R8fNKs3eS9n_jbi2sJVDi39jC5Gtei6P/view?usp=sharing',
  },
  {
    vol: 'IPR // APR 2024',
    tag: 'INTELLECTUAL PROPERTY',
    title: 'SIDIKAR: Web Based Information System for Dinoyo Ceramic',
    desc: 'Awarded by the Director General of Intellectual Property for the computer program innovation.',
    readTime: 'VIEW DETAILS',
    pdfUrl: 'https://drive.google.com/drive/folders/1o3j1tyK-DqtAwLBkNYgV1hoZ3YT66et1?usp=sharing',
  },
  {
    vol: 'IPR // AUG 2023',
    tag: 'INTELLECTUAL PROPERTY',
    title: 'Moputa: Interactive Educational Game',
    desc: 'Awarded by the Director General of Intellectual Property for addressing social and emotional impact on children from broken homes.',
    readTime: 'VIEW DETAILS',
    pdfUrl: 'https://drive.google.com/drive/folders/1ilv0ojtOOvc43DD-r25yrniffkFmw1Da?usp=sharing',
  },
  {
    vol: 'AWARD // SEP 2025',
    tag: 'NATIONAL FINALIST',
    title: 'DyslexiMate - Student Creativity Program (PKM-KC)',
    desc: 'Awarded by the Faculty of Engineering, Universitas Negeri Malang for the DyslexiMate innovation in PKM-KC.',
    readTime: 'VIEW DETAILS',
    pdfUrl: 'https://drive.google.com/drive/folders/12kKI5gcW00eeIa_l7vcxz9WR1I5s_pTW?usp=sharing',
  },
]

export default function Research() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      id="research"
      className="w-full bg-electric-blue text-stark-white py-24 lg:py-36 px-6 md:px-12 lg:px-20"
    >
      {/* Section label */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        className="flex items-center gap-3 mb-12"
      >
        <span className="w-3 h-3 rounded-full bg-stark-white inline-block" />
        <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-stark-white/80">
          [05 // ACHIEVEMENTS & CERTIFICATIONS]
        </span>
      </motion.div>

      {/* Headline */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mb-14"
      >
        <h2 className="font-display text-[clamp(28px,4.5vw,56px)] leading-tight uppercase tracking-tight text-stark-white">
          BRIDGING ACADEMIC RESEARCH WITH PRACTICAL IT SOLUTIONS.
        </h2>
      </motion.div>

      {/* Article cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.map((a, i) => (
          <motion.a
            key={`${a.title}-${i}`}
            href={a.pdfUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
            whileHover={{ y: -6, transition: { duration: 0.2 } }}
            className="bg-stark-white text-pitch-black p-8 flex flex-col justify-between cursor-pointer group no-underline"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-[11px] font-mono text-subtle-muted uppercase">
                <span>{a.vol}</span>
                <span className="text-safety-orange font-bold">{a.tag}</span>
              </div>
              <h3 className="font-display text-[18px] md:text-[20px] uppercase tracking-tight text-pitch-black group-hover:text-electric-blue transition-colors leading-snug">
                {a.title}
              </h3>
              <p className="text-[13px] text-subtle-muted leading-relaxed font-sans">
                {a.desc}
              </p>
            </div>
            <div className="pt-8 border-t border-hairline-gray flex items-center justify-between text-[11px] font-mono uppercase mt-6">
              <span>{a.readTime}</span>
              <ArrowUpRight size={18} className="text-safety-orange group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </div>
          </motion.a>
        ))}
      </div>

      {/* Archive link */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ delay: 0.7 }}
        className="mt-12 text-center"
      >
      </motion.div>
    </section>
  )
}