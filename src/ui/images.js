const CDN = 'https://framerusercontent.com/images/'
// `scale-down-to` is the CDN's resize parameter; without it each file is a 2-5 MB, 4000px PNG.
export const src = (file, width) => {
  if (!file) return ''
  return file.startsWith('/') ? file : `${CDN}${file}?scale-down-to=${width}`
}

export const srcSet = (file, large) => {
  if (!file) return ''
  return file.startsWith('/')
    ? `${file} 1280w`
    : [512, 1024, ...(large ? [1600, 2048] : [])].map((w) => `${src(file, w)} ${w}w`).join(', ')
}

/** Warms the cache for a full-stage picture, e.g. when its tab is hovered. */
export function preloadProjectMedia(project, sizes) {
  if (!project.image) return
  const img = new Image()
  img.sizes = sizes
  img.srcset = srcSet(project.image, true)
}

/** Captures of live project pages, stored in public/work. */
export const shot = (id, width) => `/work/${id}-${width}.webp`
export const shotSet = (id) => `${shot(id, 960)} 960w, ${shot(id, 1920)} 1920w`

/** Screenshots supplied by the owner, stored in public/images. */
export const captureSrc = ({ file }) => `/images/${file}.png`
export const captureSet = ({ file, widths }) => widths.map((w) => `/images/${file}-${w}.webp ${w}w`).join(', ')

/** Fetches a page capture ahead of time, e.g. when its tab is hovered. */
export function preloadShot(project, sizes) {
  const img = new Image()
  img.sizes = sizes
  img.srcset = shotSet(project.id)
}

/** Long page capture (scrolls inside its frame) and the phone version. */
export const tall = (id, width) => `/work/${id}-tall-${width}.webp`
export const tallSet = (id) => `${tall(id, 800)} 800w, ${tall(id, 1600)} 1600w`
export const phone = (id) => `/work/${id}-phone.webp`

export function preloadPage(project, sizes) {
  const page = new Image()
  page.sizes = sizes
  page.srcset = tallSet(project.id)
  new Image().src = phone(project.id)
}

/** Address shown in a browser window's bar. */
export const host = (project) => new URL(project.links[0].url).hostname
