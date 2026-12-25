import { projectById } from './projects'

/**
 * Hero stage, in tab order. These need page captures in public/work:
 * <id>-tall-1600.webp, <id>-tall-800.webp and <id>-phone.webp.
 */
export const heroProjects = ['stravy', 'um-hijau', 'seogorilla', 'gudang-backstage'].map((id) => projectById.get(id))

export const intro = {
  headline: ['Anissa', 'builds for', 'the browser.'],
  line: 'Frontend and Webflow developer in Malang, Indonesia.',
}

/** The project that gets the full-width scene in each category of the Work section. */
export const leadByGroup = { cms: 'flowzy', web: 'sidikar', data: 'bert-sdg', games: 'flappy-bro' }
