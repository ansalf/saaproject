import { EMAIL, LINKEDIN_URL } from '../data/site'

export default function SiteFooter() {
  return (
    <footer className="border-t border-white/10 py-8 text-label text-ash">
      <div className="wrap flex flex-wrap justify-between gap-x-8 gap-y-4">
        <p>© 2026 Anissa Alifia Putri. Est. 2022</p>
        <div className="flex gap-6">
          <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-ember">LinkedIn</a>
          <a href={`mailto:${EMAIL}`} className="hover:text-ember">Email</a>
          <a href="#hero" className="hover:text-ember">Back to top</a>
        </div>
      </div>
    </footer>
  )
}
