import { projectById } from './projects'

/** What leads on the page. Reorder or swap ids freely; every project stays reachable under Skills. */
const pick = (ids) => ids.map((id) => projectById.get(id))

/** Hero preview: projects with a capture of the real page (`shot` in projects.js). */
export const heroProjects = pick(['stravy', 'um-hijau', 'seogorilla', 'gudang-backstage'])

export const selectedProjects = pick(['flowzy', 'bert-sdg', 'sidikar', 'faculty-portals', 'flappy-bro', 'dysleximate'])

export const intro = {
  headline: 'Anissa builds for the browser.',
  line: 'Frontend and Webflow developer in Malang, Indonesia.',
}
