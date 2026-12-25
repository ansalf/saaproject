import { MapPin } from 'lucide-react'
import { src, srcSet } from './images'

/** Fills its parent, which owns the size, so nothing shifts while images load. */
export default function ProjectMedia({ project, sizes = '100vw', eager = false, large = false }) {
  if (!project.image) return <Cover cover={project.cover} tone={project.group} />

  return (
    <img
      src={src(project.image, 1024)}
      srcSet={srcSet(project.image, large)}
      sizes={sizes}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={large ? 'high' : undefined}
      decoding="async"
      className="size-full object-cover"
    />
  )
}

/* Drawn covers for projects without a screenshot. Decorative: no invented UI data. */
function Cover({ cover, tone }) {
  const Art = art[cover.kind]
  return (
    <div aria-hidden="true" data-tone={tone} className="cover size-full overflow-hidden select-none">
      <Art {...cover} />
    </div>
  )
}

const art = {
  stat: ({ value, label }) => (
    <div className="flex size-full flex-col justify-end bg-ink p-[7cqw]">
      <span className="font-display text-[15cqw] leading-none text-paper">{value}</span>
      <span className="mt-[4cqw] text-[max(12px,3.6cqw)] @max-[10rem]:hidden text-(--tone)">{label}</span>
    </div>
  ),

  glass: () => (
    <div className="relative size-full bg-linear-to-br from-[#2b4162] via-[#4b7c8f] to-[#d98e5f]">
      <span className="absolute top-[14%] right-[16%] size-[30cqw] rounded-full bg-[#ffd9a0]" />
      <div className="absolute inset-x-[12%] bottom-[14%] flex h-[42%] items-end justify-between rounded-[5cqw] border border-white/40 bg-white/15 p-[5cqw] backdrop-blur-md">
        {[45, 70, 100, 80, 55, 35].map((h) => (
          <span key={h} style={{ height: `${h}%` }} className="w-[5cqw] rounded-full bg-white/60" />
        ))}
      </div>
    </div>
  ),

  zine: () => (
    <div className="flex size-full items-center justify-center bg-ink">
      <div className="flex h-[70%] w-[30cqw] -rotate-6 items-end bg-(--tone) p-[3cqw] font-display text-[6.5cqw] leading-none text-ink">
        Zine me
      </div>
      <div className="-ml-[4cqw] flex h-[70%] w-[30cqw] rotate-4 flex-col gap-[2cqw] bg-paper p-[3cqw]">
        <span className="h-1/2 bg-ink" />
        <span className="h-[1cqw] bg-ink/40" />
        <span className="h-[1cqw] bg-ink/40" />
        <span className="h-[1cqw] w-2/3 bg-ink/40" />
      </div>
    </div>
  ),

  map: () => (
    <div className="relative size-full bg-[#1d2622]">
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="size-full">
        <g stroke="#3b4a43" strokeWidth="22" fill="none">
          <path d="M-20 90 L420 40 M-20 230 L420 190 M110 -20 L150 320 M290 -20 L320 320" />
        </g>
        <g fill="#fafcf8" fillOpacity=".16">
          {[165, 192, 219, 246].map((x) => (
            <rect key={x} x={x} y="100" width="20" height="44" rx="3" />
          ))}
        </g>
        <rect x="219" y="100" width="20" height="44" rx="3" fill="var(--tone)" />
      </svg>
      <MapPin className="absolute top-[13%] left-1/2 ml-[2cqw] size-[13cqw] fill-(--tone) text-ink" strokeWidth={1.5} />
    </div>
  ),

  letters: () => (
    <div className="flex size-full items-center justify-center gap-[3cqw] bg-ink font-display text-[26cqw] leading-none text-paper">
      <span className="-rotate-6">b</span>
      <span className="text-(--tone)">d</span>
      <span className="rotate-6">p</span>
    </div>
  ),

  condense: () => (
    <div className="flex size-full flex-col justify-center gap-[3cqw] bg-ink px-[12cqw]">
      {[100, 92, 97, 84, 95].map((w) => (
        <span key={w} style={{ width: `${w}%` }} className="h-[1.6cqw] bg-paper/20" />
      ))}
      <span className="mt-[4cqw] h-[4cqw] w-[45%] bg-(--tone)" />
    </div>
  ),

  diff: () => (
    <div className="flex size-full flex-col justify-center gap-[2.5cqw] bg-ink px-[10cqw] text-[6cqw] leading-none">
      {[
        ['', 80],
        ['−', 62],
        ['+', 74],
        ['+', 50],
        ['', 88],
      ].map(([sign, w]) => (
        <div key={w} className="flex items-center gap-[3cqw]">
          <span className={`w-[5cqw] ${sign === '+' ? 'text-(--tone)' : 'text-paper/60'}`}>{sign}</span>
          <span
            style={{ width: `${w}%` }}
            className={`h-[4cqw] ${sign === '+' ? 'bg-(--tone)' : sign ? 'bg-paper/35' : 'bg-paper/10'}`}
          />
        </div>
      ))}
    </div>
  ),

  erd: () => (
    <div className="relative size-full bg-ink">
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <path d="M150 100 H200 V200 H250 M150 115 H225 V75 H250" fill="none" stroke="var(--tone)" strokeWidth="2" />
        {[
          [50, 70],
          [250, 45],
          [250, 165],
        ].map(([x, y]) => (
          <g key={y}>
            <rect x={x} y={y} width="100" height="82" fill="#12322a" stroke="#7f978e" />
            <rect x={x} y={y} width="100" height="20" fill="#fafcf8" />
            <path d={`M${x + 12} ${y + 36}h56M${x + 12} ${y + 51}h70M${x + 12} ${y + 66}h44`} stroke="#7f978e" strokeWidth="3" />
          </g>
        ))}
      </svg>
    </div>
  ),
}
