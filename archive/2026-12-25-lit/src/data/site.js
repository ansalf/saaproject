/** All non-project copy. Caps: headings ≤ 7 words, body ≤ 25 words, labels ≤ 4 words. */

export const CV_URL =
  'https://drive.google.com/file/d/17wicIvK4N362VAKvpZLtCYJVhdV1Yr13/view?usp=sharing'
export const EMAIL = 'anissaalifia15@gmail.com'
export const LINKEDIN_URL = 'https://www.linkedin.com/in/anissa-alifia-2431071b4/'

export const navLinks = [
  { label: 'Home', id: 'home' },
  { label: 'Work', id: 'work' },
  { label: 'About', id: 'about' },
  { label: 'Tools', id: 'tools' },
  { label: 'Proof', id: 'proof' },
  { label: 'Contact', id: 'contact' },
]

/**
 * Map hero (sections/MapHero.jsx, currently not mounted). Positions are % of the stage: `at` on wide screens, `atSmall` on phones
 * (omit it to hide the node there). Links are only drawn between a tool and a project
 * that stackData.js already connects.
 */
export const mapHub = { at: [54, 58], atSmall: [50, 50] }
export const mapTools = [
  { id: 'react', at: [66, 34], atSmall: [44, 25] },
  { id: 'apis', at: [76, 54], atSmall: [72, 36] },
  { id: 'webflow', at: [67, 76], atSmall: [71, 72] },
  { id: 'python', at: [41, 77], atSmall: [37, 79] },
  { id: 'mysql', at: [25, 71], atSmall: [22, 45] },
]
export const mapProjects = [
  { id: 'zineme', at: [73, 12], atSmall: [15, 12] },
  { id: 'weather-liquid-glass', at: [90, 27], atSmall: [80, 13] },
  { id: 'um-hijau', at: [92, 54], atSmall: [86, 56] },
  { id: 'seogorilla', at: [92, 80] },
  { id: 'flowzy', at: [78, 90], atSmall: [83, 90] },
  { id: 'bert-sdg', at: [26, 90], atSmall: [15, 91], label: 'BERT for SDGs' },
  { id: 'sidikar', at: [10, 82], atSmall: [14, 64] },
]

/** `tone` only where the fact belongs to one kind of work. */
export const stats = [
  { value: '12+', label: 'projects' },
  { value: '3.5+', label: 'years of experience' },
  { value: '5+', label: 'portals & CMS builds', tone: 'cms' },
  { value: 'BNSP', label: 'certified in AI', tone: 'data' },
]

export const credentials = [
  {
    year: '2026',
    title: 'Associate Data Scientist — Artificial Intelligence',
    issuer: 'BNSP National Certification',
    badge: 'Cert. 147900006',
    tone: 'data',
    url: 'https://drive.google.com/file/d/1R8fNKs3eS9n_jbi2sJVDi39jC5Gtei6P/view?usp=sharing',
  },
  {
    year: '2025',
    title: 'ICEEIE Published Paper — Diff-Based SDG Mappings',
    issuer: 'Elsevier SDG Research',
    badge: 'Published',
    tone: 'data',
    url: 'https://drive.google.com/file/d/1S7-2GC5KQvKZ4tf_RjvlR-Y_Z0nGCWwW/view?usp=sharing',
  },
  {
    year: '2025',
    title: 'DyslexiMate — PKM-KC National Finalist',
    issuer: 'Faculty of Engineering, UM',
    badge: 'Finalist',
    tone: 'web',
    url: 'https://drive.google.com/drive/folders/12kKI5gcW00eeIa_l7vcxz9WR1I5s_pTW?usp=sharing',
  },
  {
    year: '2024',
    title: 'SIDIKAR Computer Program Copyright (HAKI)',
    issuer: 'DJKI Ministry of Law & Human Rights',
    badge: 'Official IPR',
    tone: 'web',
    url: 'https://drive.google.com/drive/folders/1o3j1tyK-DqtAwLBkNYgV1hoZ3YT66et1?usp=sharing',
  },
  {
    year: '2023',
    title: 'Moputa Educational Game Copyright (HAKI)',
    issuer: 'DJKI Ministry of Law & Human Rights',
    badge: 'Official IPR',
    tone: 'games',
    url: 'https://drive.google.com/drive/folders/1ilv0ojtOOvc43DD-r25yrniffkFmw1Da?usp=sharing',
  },
]

export const openTo = ['Frontend Developer', 'Webflow Specialist', 'IT Technical Project']

export const contactLinks = [
  { label: 'LinkedIn', href: LINKEDIN_URL, external: true },
  { label: '+62 812 1679 3838', href: 'tel:+6281216793838' },
  { label: 'Résumé (PDF)', href: CV_URL, external: true },
]
