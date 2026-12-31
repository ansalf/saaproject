import { CaptureImage, PhoneCapture } from './Capture'
import Preview from './Preview'

/** Project card picture: the supplied screenshot if there is one, otherwise the usual preview. */
export default function Thumb({ project, sizes }) {
  if (project.image) return <Preview project={project} sizes={sizes} />
  const { capture } = project
  if (!capture) return <Preview project={project} sizes={sizes} />
  if (capture.phone) {
    return (
      <div style={{ '--glow': project.glow }} className="n-stage grid size-full place-items-center">
        <PhoneCapture capture={capture} sizes="12rem" className="h-[88%] rounded-2xl! border-4!" />
      </div>
    )
  }
  return <CaptureImage capture={capture} sizes={sizes} className={`size-full object-cover ${capture.page ? 'object-top' : ''}`} />
}
