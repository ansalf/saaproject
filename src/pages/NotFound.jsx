import { Link } from 'react-router'
import Header from '../sections/Header'
import Page from '../ui/Page'

export default function NotFound() {
  return (
    <Page title="Page not found | Anissa Alifia Putri" skip={{ hash: '#missing', label: 'Skip to content' }}>
      <div className="noir relative">
        <Header />
        <main id="missing" tabIndex={-1} className="n-wrap flex min-h-svh flex-col items-start justify-center gap-8 outline-none">
          <h1 className="n-h2">That page isn’t <span className="n-serif">here</span></h1>
          <Link to="/#work" className="btn btn-accent">See all projects</Link>
        </main>
      </div>
    </Page>
  )
}
