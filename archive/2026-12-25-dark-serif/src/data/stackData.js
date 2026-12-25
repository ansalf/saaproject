import { projectById } from './projects'

/**
 * Stack index. `projectIds` is the proof: projects in projects.js whose listed stack,
 * description or link shows the tool in use. `depth` is derived from it (number of
 * listed projects), so it is never a self-rated score.
 *
 * Caps: name ≤ 3 words · domain ≤ 2 words · role ≤ 12 words, restating project facts only.
 * To add proof for a tool, add a project id. `role: null` shows the empty state.
 */
export const stackCategories = [
  { id: 'all', label: 'All' },
  { id: 'interface', label: 'Interface' },
  { id: 'data', label: 'Data' },
  { id: 'systems', label: 'Systems' },
]

const items = [
  {
    id: 'react',
    name: 'React & Vite',
    category: 'interface',
    domain: 'Frontend',
    role: 'Interfaces for weather, digital zines, parking and dyslexia support.',
    projectIds: ['weather-liquid-glass', 'zineme', 'parkipin', 'dysleximate'],
  },
  {
    id: 'webflow',
    name: 'Webflow CMS',
    category: 'interface',
    domain: 'No-code',
    role: 'Global classes, conditional CMS filters and Lottie interactions.',
    projectIds: ['flowzy', 'stravy', 'seogorilla'],
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    category: 'interface',
    domain: 'Styling',
    role: 'Liquid-glass surfaces and print-inspired layouts.',
    projectIds: ['weather-liquid-glass', 'zineme'],
  },
  {
    id: 'typescript',
    name: 'TypeScript',
    category: 'interface',
    domain: 'Language',
    role: null,
    projectIds: [],
  },
  {
    id: 'motion',
    name: 'GSAP / Motion',
    category: 'interface',
    domain: 'Animation',
    role: 'Page-turning micro-interactions, built with Framer Motion.',
    projectIds: ['zineme'],
  },
  {
    id: 'mysql',
    name: 'MySQL & ERD',
    category: 'data',
    domain: 'Database',
    role: 'Full MySQL schema, ERD mapping and third-normal-form tables.',
    projectIds: ['sidikar', 'database-specs'],
  },
  {
    id: 'python',
    name: 'Python & AI',
    category: 'data',
    domain: 'Data / ML',
    role: 'BERT and Bi-LSTM models, published research and a national certification.',
    projectIds: ['bert-sdg', 'bi-lstm', 'diff-sdg', 'associate-data-scientist'],
  },
  {
    id: 'uml',
    name: 'UML & SRS',
    category: 'systems',
    domain: 'Architecture',
    role: 'UML scopes and developer specifications.',
    projectIds: ['database-specs', 'sidikar'],
  },
  {
    id: 'apis',
    name: 'Zapier & APIs',
    category: 'systems',
    domain: 'Automation',
    role: 'Weather data and IoT sensor readings, brought into the browser.',
    projectIds: ['um-hijau', 'weather-liquid-glass'],
  },
  {
    id: 'git',
    name: 'Git & Agile',
    category: 'systems',
    domain: 'Workflow',
    role: 'Game source kept in a GitHub repository.',
    projectIds: ['flappy-bro'],
  },
]

export const stackItems = items.map(({ projectIds, ...item }) => ({
  ...item,
  projects: projectIds.map((id) => projectById.get(id)),
  depth: projectIds.length,
}))
