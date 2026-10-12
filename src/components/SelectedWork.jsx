'use client'

import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const projects = [
  {
    num: '001',
    category: 'WEB APP & SYSTEM ANALYSIS',
    badge: { label: 'AWARD WINNING & IPR', color: 'bg-electric-blue' },
    title: 'SIDIKAR - MSME BUSINESS MANAGEMENT PLATFORM',
    desc: 'Analyzed MSME needs, designed system scope with UML, and implemented a MySQL database managing products, custom designs, carts, and transactions. Won Bronze Medal at International Capstone Expo and registered as IPR.',
    metric: 'SYSTEM ANALYST',
    stack: 'MYSQL • UML • FLOWCHARTS • ERD • DDL/DML',
    links: [],
  },
  {
    num: '002',
    category: 'WEB & IOT',
    badge: { label: 'SILVER MEDAL', color: 'bg-pitch-black' },
    title: 'UM HIJAU - IOT SMART GARDEN',
    desc: 'Led a team to build a sensor-based soil monitoring website (SDG 11) with projected water savings of 30-50%. Won Silver Medal at Hackathon SDGs UM.',
    metric: 'TEAM LEADER',
    stack: 'WEB DEVELOPMENT • IOT INTEGRATION',
    links: [],
  },
  {
    num: '003',
    category: 'FRONT-END & CMS',
    badge: { label: 'PROFESSIONAL WORK', color: 'bg-pitch-black' },
    title: 'ILLIYIN STUDIO & CLIENT PROJECTS',
    desc: 'Developing responsive, high-performing websites using Webflow and WordPress. Built automated data flows with Zapier (saving ~5 hours/week) and optimized UI/UX through Google Analytics tracking.',
    metric: 'WEBFLOW / WP',
    stack: 'WEBFLOW • WORDPRESS • GSAP • ZAPIER • GOOGLE ANALYTICS',
    links: [
      {
        label: 'VISIT PORTFOLIO',
        url: 'https://anissa.framer.website/',
      },
    ],
  },
  {
    num: '004',
    category: 'CONTENT MGMT & UI/UX',
    badge: { label: '5 PORTALS', color: 'bg-pitch-black' },
    title: 'ENGINEERING FACULTY PORTALS REDESIGN',
    desc: 'Revamped the main faculty portal and 4 department websites, standardizing templates across all 5 portals. Analyzed user behavior to guide redesign, raising monthly visitors by 59.36%.',
    metric: '+59% VISITORS',
    stack: 'WORDPRESS • UI/UX • CONTENT STRATEGY • ANALYTICS',
    links: [
      {
        label: 'VISIT Website',
        url: 'https://ft.um.ac.id/',
      },
    ],
  },
  {
    num: '004',
    category: 'NLP & MACHINE LEARNING',
    badge: { label: 'THESIS RESEARCH', color: 'bg-electric-blue' },
    title: 'KLASIFIKASI BERT MULTI-LABEL DATASET PADA SDG MAPPING ELSEVIER',
    desc: 'Classifying 138.784 Elsevier publications into multi-label SDG categories using hyperparameter-optimized BERT (AdamW) to resolve semantic overlap in complex datasets.',
    metric: 'OPTIMIZED BERT',
    stack: 'BERT • PYTORCH • ADAMW • RADAM • MULTI-LABEL NLP',
    links: [
      {
        label: 'EDA NOTEBOOK',
        url: 'https://drive.google.com/file/d/1MbRXvu6R306eB-cL3zf6kJO35use7pg0/view?usp=sharing',
      },
      {
        label: 'UNION NOTEBOOK',
        url: 'https://drive.google.com/file/d/1LLV0knUn98lwsE9yeuv0gx4eYJGsCOcm/view?usp=sharing',
      },
      {
        label: 'MULTI-LABEL MODELING',
        url: 'https://colab.research.google.com/drive/1gl5xuCeZDHHGWIONCkEPfvEe9SoNbGr9?usp=sharing',
      },
    ],
  },
  {
    num: '006',
    category: 'NLP',
    badge: { label: 'UNPUBLISHED JOURNAL', color: 'bg-pitch-black' },
    title: 'PENGEMBANGAN MODEL RINGKASAN TEKS ABSTRAKTIF BERBASIS BI-LSTM DAN ATTENTION UNTUK CERITA MAHABHARATA',
    desc: 'PENGEMBANGAN MODEL RINGKASAN TEKS ABSTRAKTIF BERBASIS BI-LSTM DAN ATTENTION UNTUK CERITA MAHABHARATA',
    metric: 'SCRAPING',
    stack: 'PYTHON • TENSORFLOW • KERAS • BI-LSTM • PANDAS • NUMPY • SCIKIT-LEARN • MATPLOTLIB • RE • HEAPQ',
    links: [
      {
        label: 'VIEW COLAB',
        url: 'https://colab.research.google.com/drive/1Bs3LEA609J60jqmcvLi8f7euR-qJoXvG?usp=sharing',
      },
    ],
  },
  {
    num: '007',
    category: 'Data Analyst',
    badge: { label: 'Data Visualization', color: 'bg-pitch-black' },
    title: 'Sales Dashboard',
    desc: 'An interactive executive sales dashboard built using Looker Studio to visualize comprehensive business metrics, including total sales (4.9bn), profit performance, order volume, customer segmentation, regional breakdown, and top-performing product performance tables.',
    metric: 'LOOKER STUDIO',
    stack: 'LOOKER STUDIO • GOOGLE DATA STUDIO • DATA VISUALIZATION • SQL • BUSINESS INTELLIGENCE',
    links: [
      {
        label: 'VIEW Looker Studio',
        url: 'https://datastudio.google.com/s/gg_GuPkxZvY',
      },
    ],
  },
]

export default function SelectedWork() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [hoveredIndex, setHoveredIndex] = useState(null)

  return (
    <section
      ref={ref}
      id="work"
      className="w-full bg-canvas-cream text-pitch-black py-24 lg:py-36 px-6 md:px-12 lg:px-20 border-t border-hairline-gray"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-16">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          className="flex items-center gap-3"
        >
          <span className="w-3 h-3 rounded-full bg-pitch-black inline-block" />
          <span className="text-[11px] font-mono font-bold tracking-widest uppercase text-subtle-muted">
            [03 // FEATURED WORK & CASE STUDIES]
          </span>
        </motion.div>
      </div>

      {/* Project list */}
      <div className="flex flex-col border-b border-hairline-gray">
        {projects.map((p, i) => (
          <motion.div
            key={p.num}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.1 }}
            onMouseEnter={() => setHoveredIndex(i)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="group relative py-10 md:py-14 border-t border-hairline-gray flex flex-col lg:flex-row lg:items-center justify-between gap-6 px-4 md:px-8 transition-colors hover:bg-stark-white"
          >
            {/* Sliding bg bar */}
            <motion.div
              className="absolute left-0 top-0 h-full w-1 bg-safety-orange"
              initial={{ scaleY: 0 }}
              animate={{ scaleY: hoveredIndex === i ? 1 : 0 }}
              style={{ originY: 0 }}
              transition={{ duration: 0.25 }}
            />

            {/* Left content */}
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-4 flex-wrap">
                <span className="text-[11px] font-mono font-bold text-safety-orange uppercase tracking-wider">
                  PROJECT {p.num} // {p.category}
                </span>
                <span className={`px-2 py-0.5 ${p.badge.color} text-stark-white text-[10px] font-mono font-bold uppercase`}>
                  {p.badge.label}
                </span>
              </div>

              <h3 className="font-display text-[clamp(36px,6vw,76px)] leading-none uppercase tracking-tighter text-pitch-black group-hover:text-electric-blue transition-colors">
                {p.title}
              </h3>

              <p className="text-[15px] text-subtle-muted leading-relaxed font-sans">
                {p.desc}
              </p>
            </div>

            {/* Right metadata & Action Buttons */}
            <div className="flex flex-col lg:items-end gap-3 text-[11px] font-mono uppercase text-subtle-muted shrink-0">
              <span className="text-pitch-black font-bold text-[18px]">{p.metric}</span>
              <span>{p.stack}</span>

              {/* Action Links */}
              <div className="flex flex-wrap lg:justify-end gap-2 mt-2">
                {p.links.map((linkItem) => (
                  <a
                    key={linkItem.label}
                    href={linkItem.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-pitch-black text-stark-white hover:bg-safety-orange transition-colors text-[10px] font-bold tracking-wider uppercase"
                  >
                    <span>{linkItem.label}</span>
                    <ArrowUpRight size={12} />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}