import { useEffect, useRef, useState } from 'react'
import { animate, motion, motionValue, useMotionValue, useReducedMotion, useTransform } from 'framer-motion'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { projectById } from '../data/projects'
import { stackItems } from '../data/stackData'
import { CV_URL, mapHub, mapProjects, mapTools } from '../data/site'
import { useIsWide } from '../motion/hooks'
import { glide, lineRise, settle, snap, stagger } from '../motion/presets'
import ProjectMedia from '../ui/ProjectMedia'

const toolById = new Map(stackItems.map((item) => [item.id, item]))

export default function MapHero({ onOpen }) {
  return (
    <section id="map" aria-label="Introduction" className="relative overflow-clip lg:h-svh lg:min-h-[44rem]">
      <motion.div
        variants={stagger(0.09, 0.05)}
        initial="hidden"
        animate="show"
        className="wrap pointer-events-none relative z-10 pt-10 lg:pt-14"
      >
        <h1 className="text-name">
          {['Anissa', 'Alifia Putri'].map((line) => (
            <span key={line} className="-mb-[0.12em] block overflow-hidden pb-[0.12em]">
              <motion.span variants={lineRise} className="block">{line}</motion.span>
            </span>
          ))}
        </h1>
        <motion.p variants={settle} className="mt-6 max-w-md text-xl leading-snug">
          Frontend and Webflow developer in Malang, Indonesia. I map the system, then build the interface.
        </motion.p>
        <motion.div variants={settle} className="pointer-events-auto mt-7 flex w-fit flex-wrap gap-3">
          <a href="#work" className="btn btn-solid">
            See the work <ArrowDown size={18} aria-hidden="true" />
          </a>
          <a href={CV_URL} target="_blank" rel="noopener noreferrer" className="btn">
            Résumé <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </motion.div>
      </motion.div>
      <Stage onOpen={onOpen} />
    </section>
  )
}

/** Measures the canvas, then mounts the map for the current breakpoint. */
function Stage({ onOpen }) {
  const ref = useRef(null)
  const wide = useIsWide()
  const [size, setSize] = useState(null)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      setSize({ w: entry.contentRect.width, h: entry.contentRect.height })
    })
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      role="group"
      aria-label="Map of tools and the projects built with them"
      className="relative mx-auto mt-6 h-[29rem] max-w-[96rem] lg:absolute lg:inset-x-0 lg:top-0 lg:mt-0 lg:h-full"
    >
      {size && <SystemMap key={String(wide)} size={size} wide={wide} stageRef={ref} onOpen={onOpen} />}
    </div>
  )
}

function SystemMap({ size, wide, stageRef, onOpen }) {
  const [lit, setLit] = useState(null)
  const place = (node) => {
    const [x, y] = wide ? node.at : node.atSmall
    return { x: (x / 100) * size.w, y: (y / 100) * size.h }
  }
  const shown = (node) => wide || node.atSmall

  const hub = place(mapHub)
  // Positions live in motion values, so dragging re-renders nothing: lines read them directly.
  const tools = mapTools.filter(shown)
  const projects = mapProjects.filter(shown)
  const [offsets, settled] = useNodeOffsets([...tools, ...projects], place, hub)

  const point = (node) => ({ ...place(node), offset: offsets.get(node.id) })
  const edges = tools.flatMap((tool) => [
    { id: tool.id, from: { ...hub }, to: point(tool), ends: [tool.id] },
    ...projects
      .filter((p) => toolById.get(tool.id).projects.some((q) => q.id === p.id))
      .map((p) => ({ id: `${tool.id}-${p.id}`, from: point(tool), to: point(p), ends: [tool.id, p.id] })),
  ])

  const nodeProps = (node) => ({
    position: place(node),
    offset: offsets.get(node.id),
    stageRef,
    draggable: wide && settled, // drag setup would cancel the entrance
    onLight: (on) => setLit(on ? node.id : null),
  })

  return (
    <>
      <svg aria-hidden="true" width={size.w} height={size.h} className="absolute inset-0 text-ink">
        {edges.map((edge) => (
          <Edge key={edge.id} from={edge.from} to={edge.to} lit={edge.ends.includes(lit)} />
        ))}
      </svg>

      <div style={{ left: hub.x, top: hub.y }} className="absolute">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={glide}
          className="-ml-10 -mt-10 grid size-20 place-items-center rounded-full bg-ink lg:-ml-14 lg:-mt-14 lg:size-28"
        >
          <img src="/logo.png" alt="" width="888" height="281" className="w-[92%]" />
        </motion.div>
      </div>

      {tools.map((node) => (
        <Node key={node.id} {...nodeProps(node)}>
          <span className="block rounded-xl border-2 border-ink bg-paper px-3 py-1.5 text-meta font-semibold whitespace-nowrap lg:px-4 lg:py-2 lg:text-base">
            {toolById.get(node.id).name}
          </span>
        </Node>
      ))}

      {projects.map((node) => {
        const project = projectById.get(node.id)
        return (
          <Node key={node.id} {...nodeProps(node)} onOpen={(el) => onOpen(project.id, el)}>
            <span
              data-tone={project.group}
              className="group block w-23 rounded-xl bg-(--tone) p-1 text-left lg:w-44 lg:rounded-2xl lg:p-1.5"
            >
              <span className="block aspect-3/2 overflow-hidden rounded-lg lg:rounded-xl">
                <ProjectMedia project={project} sizes="(min-width: 1024px) 11rem, 6rem" eager />
              </span>
              <span className="block truncate px-1 pt-1 text-xs font-semibold lg:px-1.5 lg:py-1 lg:text-meta">
                {node.label ?? project.title.split(':')[0]}
              </span>
            </span>
          </Node>
        )
      })}
    </>
  )
}

/**
 * One {x, y} pair per node. On mount every node starts at the hub and glides out,
 * so the lines draw themselves as the map unfolds.
 */
function useNodeOffsets(nodes, place, hub) {
  const reduced = useReducedMotion()
  const [settled, setSettled] = useState(false)
  const [offsets] = useState(
    () =>
      new Map(
        nodes.map((node) => {
          const p = place(node)
          return [
            node.id,
            { x: motionValue(reduced ? 0 : hub.x - p.x), y: motionValue(reduced ? 0 : hub.y - p.y) },
          ]
        })
      )
  )

  useEffect(() => {
    const controls = [...offsets.values()].flatMap(({ x, y }, i) => {
      const transition = { ...glide, stiffness: 90, damping: 19, delay: 0.25 + i * 0.045 }
      return [animate(x, 0, transition), animate(y, 0, transition)]
    })
    let cancelled = false
    Promise.all(controls).then(() => !cancelled && setSettled(true))
    return () => {
      cancelled = true
      controls.forEach((c) => c.stop())
    }
  }, [offsets])

  return [offsets, settled]
}

function Node({ position, offset, stageRef, draggable, onLight, onOpen, children }) {
  const dragged = useRef(false)
  const Tag = onOpen ? motion.button : motion.div
  return (
    <div style={{ left: position.x, top: position.y }} className="absolute">
      <Tag
        type={onOpen ? 'button' : undefined}
        style={{ x: offset.x, y: offset.y, translate: '-50% -50%' }}
        drag={draggable}
        dragConstraints={stageRef}
        dragElastic={0.08}
        dragMomentum={false}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.98 }}
        transition={snap}
        onHoverStart={() => onLight(true)}
        onHoverEnd={() => onLight(false)}
        onFocus={() => onLight(true)}
        onBlur={() => onLight(false)}
        onPointerDown={() => (dragged.current = false)}
        onDragStart={() => (dragged.current = true)}
        onClick={onOpen && ((e) => !dragged.current && onOpen(e.currentTarget))}
        className={`absolute block rounded-2xl [&_img]:pointer-events-none ${draggable ? 'cursor-grab active:cursor-grabbing' : ''}`}
      >
        {children}
      </Tag>
    </div>
  )
}

function Edge({ from, to, lit }) {
  const still = useMotionValue(0)
  const fx = from.offset?.x ?? still
  const fy = from.offset?.y ?? still
  const d = useTransform([fx, fy, to.offset.x, to.offset.y], ([ax, ay, bx, by]) => {
    const x1 = from.x + ax
    const y1 = from.y + ay
    const x2 = to.x + bx
    const y2 = to.y + by
    const mid = (x1 + x2) / 2
    return `M${x1} ${y1} C${mid} ${y1} ${mid} ${y2} ${x2} ${y2}`
  })
  return (
    <motion.path
      d={d}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      initial={false}
      animate={{ opacity: lit ? 1 : 0.3 }}
      transition={{ duration: 0.2 }}
    />
  )
}
