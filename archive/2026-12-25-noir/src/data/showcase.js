import { projectById } from './projects'

/** Copy and picks for the page sections. About, services and history come from anissa.framer.website. */

/** Phones in the hero, first one in front. They need public/work/<id>-phone.webp (first one is preloaded in index.html). */
export const heroProjects = ['stravy', 'um-hijau', 'seogorilla', 'gudang-backstage', 'flowzy'].map((id) => projectById.get(id))

export const intro = {
  headline: ['I build for', 'the browser'],
  line: 'I’m Anissa Alifia. I build clean, high-performance and scalable digital products.',
  focus: ['Webflow', 'WordPress', 'Full-stack', 'Databases'],
}

/** Each service is shown by a project that used it. */
export const services = [
  { title: 'Full-stack development', project: 'sidikar', proof: 'A shop and tourism platform' },
  { title: 'Webflow & WordPress', project: 'flowzy', proof: 'A CMS site with live filters' },
  { title: 'Database management', project: 'database-specs', name: 'Database specs', proof: 'Schemas in third normal form' },
  { title: 'UX / UI design', project: 'seogorilla', proof: 'Logo, identity and website' },
  { title: 'Custom web applications', project: 'um-hijau', proof: 'A live garden sensor dashboard' },
].map((service) => ({ ...service, project: projectById.get(service.project) }))

export const about = {
  statement:
    'I craft digital experiences through frontend development, Webflow and database management, combining technical precision with thoughtful design.',
  background: 'Informatics Engineering, Universitas Negeri Malang',
  stats: [
    { label: 'Projects', value: '20+' },
    { label: 'Years of experience', value: '3.5' },
    { label: 'Portals & CMS builds', value: '5+' },
  ],
}

/** Full-width project panels. `scene` picks the composition in sections/Projects.jsx. */
export const panels = [
  { id: 'stravy', scene: 'phone' },
  { id: 'um-hijau', scene: 'window' },
  { id: 'seogorilla', scene: 'both' },
  { id: 'gudang-backstage', scene: 'window' },
].map(({ id, scene }) => ({ project: projectById.get(id), scene }))

export const experience = [
  { company: 'Illiyin Studio', role: 'Junior Webflow Developer', years: '2025 – Present' },
  { company: 'Various clients', role: 'Freelance Web Developer', years: '2023 – Present' },
  { company: 'FT UM', role: 'WordPress Developer', years: '2022 – 2025' },
  { company: 'Backstage', role: 'WordPress Developer', years: '2025' },
]

export const socials = [
  { label: 'GitHub', href: 'https://github.com/ansalf' },
  { label: 'Instagram', href: 'https://www.instagram.com/anissa.aliv/' },
]

export const shortTitle = (project) => project.title.split(':')[0]
