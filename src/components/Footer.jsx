export default function Footer() {
  return (
    <footer className="w-full bg-pitch-black text-stark-white">
      <div className="w-full px-6 md:px-12 lg:px-20 py-20 lg:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-10">
            <div className="space-y-4">
              <span className="text-[11px] font-mono font-bold text-safety-orange uppercase tracking-widest">
                [PORTFOLIO • 2026]
              </span>
              <h2 className="font-display text-[clamp(48px,7vw,96px)] uppercase tracking-tighter leading-none text-stark-white">
                BRIDGING WEB DEVELOPMENT & SYSTEM DESIGN.
              </h2>
            </div>
            <p className="text-[18px] text-hairline-gray/70 max-w-xl leading-relaxed font-sans font-serif-accent italic">
              IT Project Assistant and Web Developer specialized in React, PHP, Webflow, and WordPress. Focused on delivering robust web solutions and structured system architectures.
            </p>
          </div>

          {/* Index nodes */}
          <div className="lg:col-span-3 space-y-6">
            <div className="text-[11px] font-mono font-bold uppercase text-subtle-muted tracking-widest">
              [INDEX NODES]
            </div>
            <ul className="space-y-3 text-[11px] font-mono uppercase">
              {[
                ['#manifesto', '01 // MANIFESTO'],
                ['#services', '02 // TECHNICAL CAPABILITIES'],
                ['#work', '03 // FEATURED WORK & CASE STUDIES'],
                ['#recognition', '04 // TECH STACK & TOOLKIT'],
                ['#contact', '05 // RESEARCH & INTELLECTUAL OUTPUT'],
              ].map(([href, label]) => (
                <li key={label}>
                  <a href={href} className="text-hairline-gray/60 hover:text-safety-orange transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coordinates */}
          <div className="lg:col-span-3 space-y-6">
            <div className="text-[11px] font-mono font-bold uppercase text-subtle-muted tracking-widest">
              [LOCATION & DIRECT]
            </div>
            <div className="space-y-2 text-[11px] font-mono text-hairline-gray/60 uppercase">
              <p className="text-stark-white font-bold">ANISSA ALIFIA PUTRI.</p>
              <p>MALANG, INDONESIA</p>
              <p>OPEN FOR FULL-TIME ROLES</p>
              <a href="mailto:anissaalifia15@gmail.com" className="inline-block text-safety-orange hover:text-stark-white transition-colors pt-2 normal-case">
                anissaalifia15@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-20 pt-6 border-t border-stark-white/10 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div className="text-[11px] font-mono text-subtle-muted uppercase">
            © 2026 ANISSA ALIFIA PUTRI. ALL RIGHTS RESERVED.
          </div>
          <div className="flex items-center gap-6 text-[11px] font-mono uppercase">
            {['TERMS OF DIALECTIC', 'SECURITY VECTOR', 'INDEX SPEC'].map((item) => (
              <a key={item} href="#" className="text-subtle-muted hover:text-safety-orange transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}