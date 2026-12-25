export default function Header({ onAbout }) {
  return (
    <header className="wrap flex min-h-16 items-center justify-between gap-4 lg:min-h-20">
      <a href="#home" className="font-display font-semibold">Anissa Alifia Putri</a>
      <nav aria-label="Main" className="flex gap-4 text-sm sm:gap-7 sm:text-base">
        <a href="#work" className="link">Work</a>
        <a href="#skills" className="link">Skills</a>
        <button type="button" onClick={onAbout} className="link">About</button>
      </nav>
    </header>
  )
}
