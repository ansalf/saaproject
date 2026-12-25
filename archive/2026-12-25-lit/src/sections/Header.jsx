export default function Header({ onAbout }) {
  return (
    <header className="wrap absolute inset-x-0 top-0 z-20 flex min-h-20 items-center justify-between gap-4 lg:min-h-24">
      <a href="#home" className="font-display text-lg font-bold tracking-tight">Anissa Alifia Putri</a>
      <nav aria-label="Main" className="flex gap-4 text-sm sm:gap-8 sm:text-base">
        <a href="#work" className="link text-text">Work</a>
        <a href="#skills" className="link text-text">Skills</a>
        <button type="button" onClick={onAbout} className="link text-text">About</button>
      </nav>
    </header>
  )
}
