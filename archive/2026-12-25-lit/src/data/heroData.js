import { projectById, projectGroups } from './projects'

/**
 * Hero stage: one lead project per kind of work, in tab order.
 * Pick pictures that hold up at full screen: no placeholder text in the mockup.
 * To feature another project, change its id (it must belong to that group).
 * `slit`: CSS object-position inside the wide hero slit (Hero.jsx).
 * Everything else belongs to earlier heroes, kept in src/sections but not mounted.
 * `lens` / `fill`: framing inside the round lens and behind the letters (point to centre, zoom).
 * `fill.dim` darkens the picture behind the letters; raise it if the name gets hard to read.
 * `focus` and `zoom` belong to HeroFrame.jsx, which is not mounted.
 * `focus`: CSS object-position. `zoom`: desktop only, grows the picture from its left edge
 * to push the subject clear of the name plate. `title`: shorter caption for long names.
 */
const leads = [
  { projectId: 'um-hijau', slit: '50% 52%', focus: '50% 60%', zoom: 1.24, lens: { at: '58% 50%', zoom: 1 }, fill: { at: '58% 45%', zoom: 1.7, dim: 0.3 } },
  { projectId: 'seogorilla', slit: '50% 30%', focus: '50% 35%', lens: { at: '66% 45%', zoom: 1 }, fill: { at: '64% 34%', zoom: 2, dim: 0.5 } },
  { projectId: 'bert-sdg', title: 'BERT for SDGs' },
  { projectId: 'flappy-bro', slit: '50% 45%', focus: '50% 55%', zoom: 1.16, lens: { at: '58% 48%', zoom: 1 }, fill: { at: '56% 52%', zoom: 1.5, dim: 0.45 } },
]

export const heroItems = leads.map(({ projectId, focus = '50% 50%', zoom = 1, title, lens, fill, slit = '50% 50%' }) => {
  const project = projectById.get(projectId)
  const { code, label } = projectGroups.find((g) => g.id === project.group)
  return { project, focus, zoom, lens, fill, slit, code, label, title: title ?? project.title.split(':')[0] }
})

export const heroCopy = {
  name: ['Anissa', 'Alifia Putri'],
  hook: 'Frontend and Webflow developer in Malang, Indonesia',
}
