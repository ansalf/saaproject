const CDN = 'https://framerusercontent.com/images/'
// `scale-down-to` is the CDN's resize parameter; without it each file is a 2-5 MB, 4000px PNG.
export const src = (file, width) => `${CDN}${file}?scale-down-to=${width}`

export const srcSet = (file, large) =>
  [512, 1024, ...(large ? [1600, 2048] : [])].map((w) => `${src(file, w)} ${w}w`).join(', ')

/** Warms the cache for a full-stage picture, e.g. when its tab is hovered. */
export function preloadProjectMedia(project, sizes) {
  if (!project.image) return
  const img = new Image()
  img.sizes = sizes
  img.srcset = srcSet(project.image, true)
}
