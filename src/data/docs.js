import { offWall, projectGroups, projects } from './projects'

/**
 * Splits projects.js in two: visual builds (Projects, /projects/:slug) and written work (/docs).
 * projects.js itself stays whole because the skills wall shows everything.
 * To move an entry to Docs, add its id here. Array order is display order.
 * `embed` shows the linked PDF inside the reader. The certificate stays a link: its scan carries a signature.
 */
const entries = [
  { id: 'bert-sdg', kind: 'Thesis' },
  { id: 'diff-sdg', kind: 'Paper', embed: 'https://drive.google.com/file/d/1S7-2GC5KQvKZ4tf_RjvlR-Y_Z0nGCWwW/preview' },
  { id: 'bi-lstm', kind: 'Paper' },
  { id: 'database-specs', kind: 'Specification' },
  { id: 'sales-dashboard', kind: 'BI report' },
  { id: 'associate-data-scientist', kind: 'Certificate' },
]

const byId = new Map(projects.map((p) => [p.id, p]))
export const docs = entries.map(({ id, ...entry }) => ({ ...entry, project: byId.get(id) }))
export const docById = new Map(docs.map((d) => [d.project.id, d]))

// Entries kept off the skills wall sit with the other web apps, ahead of the weather app.
export const builds = projects
  .flatMap((p) => (p.id === 'weather-liquid-glass' ? [...offWall, p] : [p]))
  .filter((p) => !docById.has(p.id))
export const buildGroups = projectGroups
  .filter((g) => builds.some((p) => p.group === g.id))
  .map((g) => (g.id === 'games' ? { ...g, label: 'Games' } : g))
