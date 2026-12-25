import { MapPin } from 'lucide-react'
import { shot, shotSet, src as cdn, srcSet as cdnSet } from './images'

/** A project's output. Fills its parent, which owns the size, so nothing shifts while it loads. */
export default function Preview({ project, sizes = '100vw', eager = false }) {
  const loading = { sizes, alt: '', loading: eager ? 'eager' : 'lazy', decoding: 'async' }

  if (project.shot) {
    return (
      <img
        src={shot(project.id, 960)}
        srcSet={shotSet(project.id)}
        {...loading}
        fetchPriority={eager ? 'high' : undefined}
        className="size-full object-cover object-top"
      />
    )
  }
  if (project.image) {
    const { at = '50% 50%', zoom = 1 } = project.focus ?? {}
    return (
      <img
        src={cdn(project.image, 1024)}
        srcSet={cdnSet(project.image, true)}
        {...loading}
        style={{ objectPosition: at, transformOrigin: at, scale: zoom }}
        className="size-full object-cover"
      />
    )
  }
  const Art = art[project.cover.kind]
  return (
    <div aria-hidden="true" className="art size-full overflow-hidden select-none">
      <Art {...project.cover} />
    </div>
  )
}

/* Drawn previews for work without a screenshot. They carry no made-up data. */
const Line = ({ w, className = 'bg-white/15' }) => <span style={{ width: `${w}%` }} className={`h-[1.6cqw] rounded-full ${className}`} />

const art = {
  stat: ({ value, label }) => (
    <div className="flex size-full flex-col items-center justify-center gap-[2cqw] bg-[#13282c]">
      <span className="font-display text-[17cqw] leading-none">{value}</span>
      <span className="text-[max(11px,3.4cqw)] text-muted">{label}</span>
    </div>
  ),

  glass: () => (
    <div className="relative size-full bg-linear-to-br from-[#27506b] via-[#4f8ea3] to-[#e2a06c]">
      <span className="absolute top-[12%] right-[17%] size-[24cqw] rounded-full bg-[#ffdf9e]" />
      <div className="absolute inset-x-[14%] bottom-[14%] flex h-[44%] items-end justify-between rounded-[3cqw] border border-white/40 bg-white/15 p-[4cqw] backdrop-blur-md">
        {[45, 70, 100, 80, 55, 35].map((h) => (
          <span key={h} style={{ height: `${h}%` }} className="w-[4cqw] rounded-full bg-white/70" />
        ))}
      </div>
    </div>
  ),

  zine: () => (
    <div className="flex size-full items-center justify-center bg-[#5b2a3c]">
      <div className="flex h-[72%] w-[30cqw] items-end bg-[#ff9db0] p-[3cqw] font-display text-[7cqw] leading-none text-[#3a1222]">
        Zine me
      </div>
      <div className="flex h-[72%] w-[30cqw] flex-col gap-[2cqw] bg-[#fff4ee] p-[3cqw]">
        <span className="h-1/2 bg-[#5b2a3c]" />
        <Line w={100} className="bg-[#5b2a3c]/35" />
        <Line w={100} className="bg-[#5b2a3c]/35" />
        <Line w={62} className="bg-[#5b2a3c]/35" />
      </div>
    </div>
  ),

  map: () => (
    <div className="relative size-full bg-[#20352f]">
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="size-full">
        <path d="M-20 90 L420 40 M-20 230 L420 190 M110 -20 L150 320 M290 -20 L320 320" stroke="#3b574e" strokeWidth="22" fill="none" />
        {[165, 192, 219, 246].map((x) => (
          <rect key={x} x={x} y="100" width="20" height="44" rx="3" fill={x === 219 ? '#7fe0b0' : '#ffffff2e'} />
        ))}
      </svg>
      <MapPin className="absolute top-[10%] left-1/2 ml-[1cqw] size-[13cqw] fill-[#7fe0b0] text-[#20352f]" strokeWidth={1.5} />
    </div>
  ),

  letters: () => (
    <div className="flex size-full items-center justify-center gap-[4cqw] bg-[#f4ead6] font-display text-[26cqw] leading-none text-[#2c3a5a]">
      <span>b</span>
      <span className="text-[#e0693e]">d</span>
      <span>p</span>
    </div>
  ),

  condense: () => (
    <div className="flex size-full flex-col justify-center gap-[3cqw] bg-[#2a2740] px-[14cqw]">
      {[100, 92, 97, 84, 95].map((w) => (
        <Line key={w} w={w} />
      ))}
      <span className="mt-[3cqw] h-[4cqw] w-[45%] rounded-full bg-[#b9acff]" />
    </div>
  ),

  diff: () => (
    <div className="flex size-full flex-col justify-center gap-[2.5cqw] bg-[#13212e] px-[10cqw] text-[6cqw] leading-none">
      {[
        ['', 80],
        ['−', 62],
        ['+', 74],
        ['+', 50],
        ['', 88],
      ].map(([sign, w]) => (
        <div key={w} className="flex items-center gap-[3cqw]">
          <span className="w-[5cqw] text-white/70">{sign}</span>
          <span
            style={{ width: `${w}%` }}
            className={`h-[4cqw] rounded-[1cqw] ${sign === '+' ? 'bg-[#6fd3a0]' : sign ? 'bg-[#f08a7e]' : 'bg-white/10'}`}
          />
        </div>
      ))}
    </div>
  ),

  erd: () => (
    <div className="size-full bg-[#1b2745]">
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="size-full">
        <path d="M150 100 H200 V200 H250 M150 115 H225 V75 H250" fill="none" stroke="#8fb0ff" strokeWidth="2" />
        {[
          [50, 70],
          [250, 45],
          [250, 165],
        ].map(([x, y]) => (
          <g key={y}>
            <rect x={x} y={y} width="100" height="82" rx="6" fill="#26365e" />
            <path d={`M${x} ${y + 20}v-14a6 6 0 0 1 6-6h88a6 6 0 0 1 6 6v14z`} fill="#8fb0ff" />
            <path d={`M${x + 12} ${y + 36}h56M${x + 12} ${y + 51}h70M${x + 12} ${y + 66}h44`} stroke="#6f86bd" strokeWidth="3" />
          </g>
        ))}
      </svg>
    </div>
  ),
}
