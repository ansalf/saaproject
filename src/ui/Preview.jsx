import { Award, Cloud, CloudRain, CloudSun, MapPin, Sun, Wind } from 'lucide-react'
import { shot, shotSet, src as cdn, srcSet as cdnSet } from './images'

/** A project's output as one picture. Fills its parent, which owns the size. */
export default function Preview({ project, sizes = '100vw', eager = false }) {
  const loading = { sizes, alt: '', loading: eager ? 'eager' : 'lazy', decoding: 'async' }

  if (project.shot) {
    return <img src={shot(project.id, 960)} srcSet={shotSet(project.id)} {...loading} className="size-full object-cover object-top" />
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

// The official colours of the 17 UN Sustainable Development Goals.
const GOALS = ['#e5243b', '#dda63a', '#4c9f38', '#c5192d', '#ff3a21', '#26bde2', '#fcc30b', '#a21942', '#fd6925', '#dd1367', '#fd9d24', '#bf8b2e', '#3f7e44', '#0a97d9', '#56c02b', '#00689d', '#19486a']

const art = {
  goals: ({ value, label }) => (
    <div className="flex size-full flex-col justify-center gap-[7cqh] bg-linear-to-b from-[#17265c] to-[#0c1538] px-[8cqw]">
      <div>
        <p className="font-display text-[min(19cqw,38cqh)] leading-[0.85]">{value}</p>
        <p className="mt-[3cqh] text-[max(11px,min(3.6cqw,6cqh))] text-[#b9c6ff]">{label}</p>
      </div>
      <div className="flex h-[16cqh] gap-[1cqw]">
        {GOALS.map((colour) => (
          <span key={colour} style={{ background: colour }} className="flex-1 rounded-[0.6cqw]" />
        ))}
      </div>
    </div>
  ),

  // Filter names and panel titles are the ones on the real dashboard.
  dashboard: ({ value, label }) => (
    <div className="grid size-full grid-cols-[1fr_2.4fr] gap-[2.5cqw] bg-linear-to-b from-[#e9f1f7] to-[#c9dbe8] p-[5cqw] text-[#14303f]">
      <div className="flex flex-col gap-[3cqh]">
        {['Region', 'Province', 'Category', 'Sub category'].map((name) => (
          <span key={name} className="flex flex-1 items-center rounded-[1cqw] bg-white px-[2cqw] text-[max(8px,min(2.4cqw,5cqh))] shadow-sm">{name}</span>
        ))}
      </div>
      <div className="grid grid-cols-2 grid-rows-[1.5fr_1fr] gap-[2.5cqw]">
        <div className="col-span-2 flex flex-col justify-center rounded-[1.4cqw] bg-[#14303f] px-[4cqw] text-white">
          <span className="font-display text-[min(13cqw,24cqh)] leading-none">{value}</span>
          <span className="mt-[1.5cqh] text-[max(9px,min(2.8cqw,5cqh))] text-[#a9c9db]">{label}</span>
        </div>
        {['Sales over time', 'Sales by province'].map((name) => (
          <div key={name} className="rounded-[1.4cqw] bg-white p-[2cqw] text-[max(8px,min(2.2cqw,4.5cqh))] shadow-sm">{name}</div>
        ))}
      </div>
    </div>
  ),

  glass: () => (
    <div className="relative size-full bg-linear-to-br from-[#174766] via-[#3f8fae] to-[#f0aa72]">
      <span className="absolute top-[8%] right-[12%] size-[44cqh] rounded-full bg-radial from-[#fff1c4] to-[#ffcf7a] shadow-[0_0_14cqh_#ffdf9e]" />
      <div className="absolute inset-x-[10%] bottom-[12%] flex h-[46%] items-center justify-around rounded-[4cqh] border border-white/45 bg-white/20 shadow-[inset_0_1px_0_rgb(255_255_255/0.6),0_6cqh_12cqh_-4cqh_rgb(8_40_60/0.6)] backdrop-blur-lg">
        {[Sun, CloudSun, Cloud, CloudRain, Wind].map((Icon, i) => (
          <Icon key={i} strokeWidth={1.5} className={`size-[min(9cqw,20cqh)] text-white ${i === 1 ? '' : 'opacity-75'}`} />
        ))}
      </div>
    </div>
  ),

  zine: () => (
    <div className="flex size-full items-center justify-center bg-linear-to-br from-[#7d2743] to-[#38101f]">
      <div className="flex h-[74cqh] w-[52cqh] -rotate-3 items-end rounded-l-[1cqh] bg-linear-to-r from-[#ff9fb4] from-80% to-[#d8708a] p-[5cqh] font-display text-[14cqh] leading-[0.85] text-[#3a1222] shadow-2xl">
        Zine me
      </div>
      <div className="flex h-[74cqh] w-[52cqh] rotate-2 flex-col gap-[4cqh] rounded-r-[1cqh] bg-linear-to-l from-[#fff6f0] from-80% to-[#d9c4bb] p-[5cqh] shadow-2xl">
        <span className="h-1/2 bg-linear-to-br from-[#f0587f] to-[#ffb35c]" />
        {[100, 100, 62].map((w, i) => (
          <span key={i} style={{ width: `${w}%` }} className="h-[2.4cqh] bg-[#7d2743]/30" />
        ))}
      </div>
    </div>
  ),

  map: () => (
    <div className="relative size-full bg-[#143029]">
      <svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" className="size-full">
        <g fill="#1d463b">
          <path d="M-10 -10H100L112 75L-10 88ZM135 -10H280L286 45L140 64ZM305 -10H410V26L310 38ZM-10 118L118 104L132 206L-10 220ZM310 72L410 60V178L320 186ZM-10 250L136 236L142 310H-10ZM162 234L300 222L308 310H168ZM326 218L410 210V310H334Z" />
        </g>
        {[162, 191, 220, 249].map((x) => (
          <rect key={x} x={x} y="98" width="23" height="58" rx="4" fill={x === 220 ? '#6ff0bd' : '#ffffff24'} stroke="#ffffff55" />
        ))}
        {[162, 191, 220, 249].map((x) => (
          <rect key={x} x={x} y="164" width="23" height="34" rx="4" fill="#ffffff14" stroke="#ffffff33" />
        ))}
      </svg>
      <MapPin className="absolute top-[14%] left-1/2 ml-[3cqh] size-[30cqh] fill-[#6ff0bd] text-[#0c211c] drop-shadow-[0_4cqh_4cqh_rgb(0_0_0/0.5)]" strokeWidth={1.25} />
    </div>
  ),

  letters: () => (
    <div className="flex size-full items-center justify-center gap-[5cqh] bg-linear-to-b from-[#fbf2df] to-[#ecd9b4] font-display text-[62cqh] leading-none text-[#26365c]">
      <span>b</span>
      <span className="text-[#e0693e]">d</span>
      <span>p</span>
    </div>
  ),

  faces: () => (
    <div className="flex size-full items-center justify-center gap-[5cqh] bg-linear-to-b from-[#ffcf6e] to-[#f08f3c]">
      {[
        ['#ff6b5e', 'M30 66Q50 84 70 66'],
        ['#3a6ff0', 'M32 72H68'],
        ['#2fa36b', 'M30 76Q50 58 70 76'],
      ].map(([colour, mouth]) => (
        <svg key={colour} viewBox="0 0 100 100" className="h-[46cqh] max-w-[27cqw] drop-shadow-[0_3cqh_3cqh_rgb(120_50_0/0.35)]">
          <circle cx="50" cy="50" r="48" fill={colour} />
          <circle cx="34" cy="42" r="6" fill="#fff" />
          <circle cx="66" cy="42" r="6" fill="#fff" />
          <path d={mouth} stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
        </svg>
      ))}
    </div>
  ),

  award: ({ value, label }) => (
    <div className="flex size-full items-center justify-center gap-[6cqw] bg-linear-to-br from-[#5a4210] to-[#1f1704]">
      <Award strokeWidth={1} className="size-[min(52cqh,34cqw)] text-[#ffd97a]" />
      <div>
        <p className="font-display text-[min(15cqw,30cqh)] leading-none">{value}</p>
        <p className="mt-[3cqh] text-[max(10px,min(3cqw,6cqh))] text-[#f0d9a0]">{label}</p>
      </div>
    </div>
  ),

  condense: () => (
    <div className="flex size-full items-center gap-[5cqw] bg-linear-to-br from-[#33277a] to-[#150f38] px-[8cqw]">
      <div className="flex flex-1 flex-col gap-[4.5cqh]">
        {[100, 92, 97, 84, 95, 88, 60].map((w) => (
          <span key={w} style={{ width: `${w}%` }} className={`h-[3cqh] rounded-full ${w === 97 || w === 88 ? 'bg-[#c3b6ff]' : 'bg-white/18'}`} />
        ))}
      </div>
      <div className="flex w-[34cqw] flex-col gap-[4.5cqh] rounded-[4cqh] bg-white/10 p-[4cqw] shadow-[inset_0_1px_0_rgb(255_255_255/0.3)]">
        <span className="h-[3cqh] rounded-full bg-[#c3b6ff]" />
        <span className="h-[3cqh] w-3/5 rounded-full bg-[#c3b6ff]" />
      </div>
    </div>
  ),

  diff: () => (
    <div className="flex size-full flex-col justify-center gap-[3.5cqh] bg-linear-to-b from-[#12352a] to-[#081a14] px-[8cqw] text-[8cqh] leading-none">
      {[
        ['', 80],
        ['−', 62],
        ['+', 74],
        ['+', 50],
        ['', 88],
      ].map(([sign, w]) => (
        <div key={w} className={`flex items-center gap-[3cqw] rounded-[1.5cqh] px-[2cqw] py-[2.5cqh] ${sign === '+' ? 'bg-[#4be39a]/18' : sign ? 'bg-[#ff7a6b]/18' : ''}`}>
          <span className="w-[5cqh] text-white/80">{sign}</span>
          <span style={{ width: `${w}%` }} className={`h-[4cqh] rounded-full ${sign === '+' ? 'bg-[#4be39a]' : sign ? 'bg-[#ff7a6b]' : 'bg-white/20'}`} />
        </div>
      ))}
    </div>
  ),

  erd: () => (
    <div className="size-full bg-linear-to-br from-[#1f3372] to-[#0c1433]">
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="size-full">
        <path d="M150 90 H200 V180 H250 M150 105 H225 V62 H250" fill="none" stroke="#9db8ff" strokeWidth="2" />
        {[
          [50, 60],
          [250, 32],
          [250, 146],
        ].map(([x, y]) => (
          <g key={y}>
            <rect x={x} y={y} width="100" height="84" rx="7" fill="#2b4288" />
            <path d={`M${x} ${y + 20}v-13a7 7 0 0 1 7-7h86a7 7 0 0 1 7 7v13z`} fill="#9db8ff" />
            <path d={`M${x + 12} ${y + 36}h56M${x + 12} ${y + 52}h72M${x + 12} ${y + 68}h44`} stroke="#8ea6ea" strokeWidth="4" strokeLinecap="round" />
          </g>
        ))}
      </svg>
    </div>
  ),
}
