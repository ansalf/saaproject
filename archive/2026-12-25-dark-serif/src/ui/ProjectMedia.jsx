import { MapPin } from 'lucide-react'

const CDN = 'https://framerusercontent.com/images/'
// `scale-down-to` is the CDN's resize parameter; without it each file is a 2-5 MB, 4000px PNG.
const src = (file, width) => `${CDN}${file}?scale-down-to=${width}`

/** Fills its parent, which owns the size, so nothing shifts while images load. */
export default function ProjectMedia({ project, sizes = '100vw', eager = false }) {
  if (!project.image) return <Cover cover={project.cover} />

  return (
    <img
      src={src(project.image, 1024)}
      srcSet={`${src(project.image, 512)} 512w, ${src(project.image, 1024)} 1024w`}
      sizes={sizes}
      alt=""
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      className="size-full object-cover"
    />
  )
}

/* Drawn covers for projects without a screenshot. Decorative: no invented UI data. */
function Cover({ cover }) {
  const Art = art[cover.kind]
  return (
    <div aria-hidden="true" className="cover size-full overflow-hidden select-none">
      <Art {...cover} />
    </div>
  )
}

const art = {
  stat: ({ value, label }) => (
    <div className="flex size-full flex-col justify-end bg-raised p-[7cqw]">
      <span className="font-serif text-[26cqw] leading-[0.8] tracking-tight text-ivory">{value}</span>
      <span className="mt-[4cqw] text-[max(12px,3.6cqw)] text-ember">{label}</span>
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
    <div className="flex size-full items-center justify-center bg-[#d9d4c7]">
      <div className="flex h-[70%] w-[30cqw] -rotate-6 items-end bg-ember p-[3cqw] font-serif text-[11cqw] leading-[0.8] text-ink">
        Zine me
      </div>
      <div className="-ml-[4cqw] flex h-[70%] w-[30cqw] rotate-4 flex-col gap-[2cqw] bg-ivory p-[3cqw]">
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
        <g fill="#f1efea" fillOpacity=".16">
          {[165, 192, 219, 246].map((x) => (
            <rect key={x} x={x} y="100" width="20" height="44" rx="3" />
          ))}
        </g>
        <rect x="219" y="100" width="20" height="44" rx="3" fill="#ff4a1c" />
      </svg>
      <MapPin className="absolute top-[13%] left-1/2 ml-[2cqw] size-[13cqw] fill-ember text-ink" strokeWidth={1.5} />
    </div>
  ),

  letters: () => (
    <div className="flex size-full items-center justify-center gap-[3cqw] bg-[#e9dcc0] font-serif text-[34cqw] leading-none text-ink">
      <span className="-rotate-6">b</span>
      <span className="text-ember-deep">d</span>
      <span className="rotate-6">p</span>
    </div>
  ),

  condense: () => (
    <div className="flex size-full flex-col justify-center gap-[3cqw] bg-raised px-[12cqw]">
      {[100, 92, 97, 84, 95].map((w) => (
        <span key={w} style={{ width: `${w}%` }} className="h-[1.6cqw] bg-ivory/20" />
      ))}
      <span className="mt-[4cqw] h-[4cqw] w-[45%] bg-ember" />
    </div>
  ),

  diff: () => (
    <div className="flex size-full flex-col justify-center gap-[2.5cqw] bg-raised px-[10cqw] text-[6cqw] leading-none">
      {[
        ['', 80],
        ['−', 62],
        ['+', 74],
        ['+', 50],
        ['', 88],
      ].map(([sign, w]) => (
        <div key={w} className="flex items-center gap-[3cqw]">
          <span className={`w-[5cqw] ${sign === '+' ? 'text-ember' : 'text-ash'}`}>{sign}</span>
          <span
            style={{ width: `${w}%` }}
            className={`h-[4cqw] ${sign === '+' ? 'bg-ember' : sign ? 'bg-ivory/35' : 'bg-ivory/10'}`}
          />
        </div>
      ))}
    </div>
  ),

  erd: () => (
    <div className="relative size-full bg-raised">
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <path d="M150 100 H200 V200 H250 M150 115 H225 V75 H250" fill="none" stroke="#ff4a1c" strokeWidth="2" />
        {[
          [50, 70],
          [250, 45],
          [250, 165],
        ].map(([x, y]) => (
          <g key={y}>
            <rect x={x} y={y} width="100" height="82" fill="#08080a" stroke="#8b8a85" />
            <rect x={x} y={y} width="100" height="20" fill="#f1efea" />
            <path d={`M${x + 12} ${y + 36}h56M${x + 12} ${y + 51}h70M${x + 12} ${y + 66}h44`} stroke="#8b8a85" strokeWidth="3" />
          </g>
        ))}
      </svg>
    </div>
  ),
}
