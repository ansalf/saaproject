import { motion } from 'framer-motion'
import { captureSet, captureSrc, host } from './images'

export function CaptureImage({ capture, sizes, className = '' }) {
  const [width, height] = capture.size
  return (
    <img
      src={captureSrc(capture)}
      srcSet={captureSet(capture)}
      sizes={sizes}
      width={width}
      height={height}
      alt={capture.alt}
      loading="lazy"
      decoding="async"
      className={className}
    />
  )
}

/** A supplied screenshot on a stage, whole and in its own proportions. `y` is the scroll drift. */
export default function Capture({ project, y }) {
  const { capture } = project
  if (capture.phone) {
    return (
      <motion.div style={{ y }} className="absolute inset-0 grid place-items-center">
        <PhoneCapture capture={capture} sizes="26rem" className="h-[84%]" />
      </motion.div>
    )
  }
  if (capture.page) {
    return (
      <motion.div style={{ y }} className="absolute inset-0 grid place-items-center">
        <div className="window h-[88%]" style={{ aspectRatio: capture.size.join(' / ') }}>
          <CaptureImage capture={capture} sizes="40rem" className="size-full" />
        </div>
      </motion.div>
    )
  }
  return (
    <motion.div style={{ y }} className="absolute inset-0 grid place-items-center">
      <div className="window w-[92%] lg:w-[78%]">
        <div className="window-bar">{host(project)}</div>
        <CaptureImage capture={capture} sizes="(min-width: 64rem) 75vw, 90vw" className="h-auto w-full" />
      </div>
    </motion.div>
  )
}

/** Takes the screenshot's proportions instead of the standard phone's, so nothing is cut off. */
export function PhoneCapture({ capture, sizes, className = '' }) {
  return (
    <div className={`phone ${className}`} style={{ aspectRatio: capture.size.join(' / ') }}>
      <CaptureImage capture={capture} sizes={sizes} className="size-full object-cover object-top" />
    </div>
  )
}
